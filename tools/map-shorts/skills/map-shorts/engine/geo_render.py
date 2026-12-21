"""Geography-explainer Short renderer (countries style):
satellite map + camera flights, waving-flag country fills with neon outlines,
label callouts, border measurements, cartoon extras, green karaoke captions.

usage:
  python geo_render.py geo/one_neighbor.json --preview 1,5,9
  python geo_render.py geo/one_neighbor.json            (full render, parallel chunks)
"""
import json, math, os, sys, subprocess, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render as R
from render import (W, H, FPS, merc, unmerc, clamp, ease, smoother, ease_out_back,
                    text_img, paste_c, font, render_map, view_tiles)

ROOT = R.ROOT
LEAD = 0.25          # silence before voice
TAIL = 0.9           # hold after last word
MONT_I = os.path.join(ROOT, "fonts", "Montserrat-Italic.ttf")


def flag_path(iso):
    """bundled flag, else workspace cache, else download it once from flagcdn.com"""
    p = os.path.join(ROOT, "data", "flags", f"{iso}.png")
    if os.path.exists(p):
        return p
    q = os.path.join(R.WS, "cache", "flags", f"{iso}.png")
    if not os.path.exists(q):
        import urllib.request
        os.makedirs(os.path.dirname(q), exist_ok=True)
        req = urllib.request.Request(f"https://flagcdn.com/w1280/{iso}.png", headers={"User-Agent": "map-shorts/1.0"})
        open(q, "wb").write(urllib.request.urlopen(req, timeout=30).read())
    return q
GREEN = (62, 226, 84, 255)
YELLOW = (255, 226, 40)
ATTRIB = "Imagery: Sentinel-2 cloudless 2016 by EOX (CC BY 4.0) | Borders: Natural Earth | Flags: flagcdn"

# ------------------------------------------------------------------ geo data
def load_countries():
    gj = json.load(open(os.path.join(ROOT, "data", "countries.geojson"), encoding="utf-8"))
    out = {}
    for f in gj["features"]:
        g = f["geometry"]
        polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
        parts = []
        for poly in polys:
            rings = [np.array([merc(la, lo) for lo, la in ring], np.float64) for ring in poly]
            parts.append(rings)            # [outer, hole, hole...]
        out[f["properties"]["ADMIN"]] = {"parts": parts,
                                         "raw": [[np.array(r) for r in poly] for poly in polys]}
    return out

def ring_area(r):
    x, y = r[:, 0], r[:, 1]
    return 0.5 * abs(np.dot(x, np.roll(y, 1)) - np.dot(y, np.roll(x, 1)))

def shared_border(A, B):
    """polylines (world0 coords) where country A's outer rings touch country B."""
    keyB = set()
    for poly in B["raw"]:
        for p in poly[0]:
            keyB.add((round(p[0], 4), round(p[1], 4)))
    lines = []
    for pi, poly in enumerate(A["raw"]):
        ring = poly[0]
        cur = []
        for i, p in enumerate(ring):
            if (round(p[0], 4), round(p[1], 4)) in keyB:
                cur.append(A["parts"][pi][0][i])
            else:
                if len(cur) > 1:
                    lines.append(np.array(cur))
                cur = []
        if len(cur) > 1:
            lines.append(np.array(cur))
    return lines

def point_in_ring(x, y, ring):
    inside = False
    n = len(ring)
    j = n - 1
    for i in range(n):
        xi, yi = ring[i]
        xj, yj = ring[j]
        if ((yi > y) != (yj > y)) and (x < (xj - xi) * (y - yi) / (yj - yi + 1e-12) + xi):
            inside = not inside
        j = i
    return inside

# ------------------------------------------------------------------ captions
NUMWORD = {"one": "1", "two": "2", "three": "3", "four": "4", "five": "5"}

def norm(w):
    return "".join(c for c in w.lower() if c.isalnum() or c in ".,-'")

def clean(w):
    return "".join(c for c in w.lower() if c.isalnum())

class Geo:
    def __init__(self, spec_path):
        self.spec = json.load(open(spec_path, encoding="utf-8"))
        self.id = self.spec["id"]
        self.work = os.path.join(R.WS, "work", self.id)
        self.words = json.load(open(os.path.join(self.work, "words.json")))
        for w in self.words:
            w["t"] += LEAD
        self.D = self.words[-1]["t"] + self.words[-1]["d"] + TAIL
        self.tiles = R.Tiles(ocean_fix=False)
        self.C = load_countries()
        self.flags = {}
        self.f_cap = font(MONT_I, 70, 800)
        self.f_label = font(R.MONT, 52, 800)
        self.f_meas = font(MONT_I, 44, 800)
        self.f_badge = font(MONT_I, 92, 900)
        self.f_wm = font(R.MONT, 30, 800)
        self.f_attr = font(R.MONT, 18, 500)
        self.attr_img = text_img(ATTRIB, self.f_attr, fill=(255, 255, 255, 120), stroke=2, stroke_fill=(0, 0, 0, 110))
        self.vignette = self.make_vignette()
        self.build_timeline()
        self.build_captions()
        self.cap_cache = {}

    # ---------------- timeline
    def find(self, phrase, start):
        target = clean(phrase)
        for i in range(start, len(self.words)):
            acc = ""
            for j in range(i, min(i + 6, len(self.words))):
                acc += clean(self.words[j]["w"])
                if acc == target or (j == i and len(target) > 3 and target == clean(self.words[i]["w"])[:len(target)]):
                    return i
                if len(acc) >= len(target):
                    break
        raise ValueError(f"trigger not found: {phrase!r} after word {start}")

    def build_timeline(self):
        evs, idx = [], 0
        last_at, last_i = None, None
        for e in self.spec["events"]:
            if e["at"] == last_at:          # several events on the same word
                i = last_i
            else:
                i = self.find(e["at"], idx)
            idx = i + 1
            last_at, last_i = e["at"], i
            e = dict(e)
            e["t"] = (self.words[i]["t"] if i > 0 else 0.0) + e.get("shift", 0.0)
            evs.append(e)
        self.events = evs
        # scenes: a new scene starts at each fly (or the first view)
        self.cam_keys = []
        cur = None
        for e in evs:
            if "view" in e:
                lat, lon, z = e["view"]
                x, y = merc(lat, lon)
                cur = (x, y, z)
                self.cam_keys.append(("hold", 0.0, cur))
            if "fly" in e or "zoom" in e:
                lat, lon, z = e.get("fly") or e.get("zoom")
                x, y = merc(lat, lon)
                dur = e.get("dur", 1.25 if "fly" in e else 1.1)
                t0 = max(0.0, e["t"] - (0.35 if "fly" in e else 0.1))
                self.cam_keys.append(("fly" if "fly" in e else "zoom", t0, (x, y, z), dur))
        # scene boundaries for overlay lifetimes
        self.scene_starts = [k[1] for k in self.cam_keys if k[0] == "fly"] + [self.D + 10]

    def scene_end(self, t):
        for s in self.scene_starts:
            if s > t + 1e-6:
                return s
        return self.D + 10

    def cam(self, t):
        cx, cy, z = self._cam(t)
        z = max(z, math.log2(H / 256.0) + 0.02)   # never smaller than the screen
        k = 2 ** z
        cy = clamp(cy, H / 2 / k, 256 - H / 2 / k)
        return cx, cy, z

    def _cam(self, t):
        keys = self.cam_keys
        state = keys[0][2]
        sx, sy, sz = state
        t_last = 0.0
        for k in keys[1:]:
            kind, t0, (x, y, z), dur = k
            if t < t0:
                break
            x = x + round((sx - x) / 256.0) * 256.0   # take the short way round
            # drift while holding (slow push-in) before this move
            u = clamp((t - t0) / dur, 0, 1)
            a = (sx, sy, sz + min(t0 - t_last, 6) * 0.035)
            s = smoother(u)
            if kind == "fly":
                k0 = 2 ** min(a[2], z)
                dist = math.hypot((x - a[0]) * k0, (y - a[1]) * k0)
                bump = max(0.0, math.log2(max(dist, 1) / 520.0) + 0.6) if dist > 300 else 0.3
                zz = a[2] + (z - a[2]) * s - bump * math.sin(math.pi * u)
            else:
                zz = a[2] + (z - a[2]) * s
            cx = a[0] + (x - a[0]) * s
            cy = a[1] + (y - a[1]) * s
            if u < 1:
                return cx, cy, zz
            sx, sy, sz = x, y, z
            t_last = t0 + dur
        return sx, sy, sz + min(t - t_last, 6) * 0.035

    # ---------------- captions (karaoke, green active word)
    def build_captions(self):
        text_words = self.spec["narration"].split()
        disp, breaks = [], []
        ti = 0
        for w in self.words:
            n_parts = len(w["w"].split())
            parts = text_words[ti:ti + n_parts]
            ti += n_parts
            raw = " ".join(parts) if parts else w["w"]
            breaks.append(raw[-1:] in ".?!,")
            disp.append(raw.strip(".,!?\"").replace(",", ","))
        # "Number five" -> "No. 5"
        for i in range(len(disp) - 1):
            if clean(disp[i]) == "number" and clean(disp[i + 1]) in NUMWORD:
                disp[i] = "No."
                disp[i + 1] = NUMWORD[clean(disp[i + 1])]
        self.disp = disp
        groups, cur = [], []
        for i, w in enumerate(self.words):
            if cur:
                prev = self.words[cur[-1]]
                gap = w["t"] - (prev["t"] + prev["d"])
                chars = sum(len(disp[j]) + 1 for j in cur) + len(disp[i])
                if len(cur) >= 3 or gap > 0.32 or chars > 19 or breaks[cur[-1]]:
                    groups.append(cur)
                    cur = []
            cur.append(i)
        if cur:
            groups.append(cur)
        self.groups = groups
        self.gstart = [self.words[g[0]]["t"] for g in groups]

    def caption(self, img, t):
        gi = None
        for i, s in enumerate(self.gstart):
            if s <= t + 0.02:
                gi = i
            else:
                break
        if gi is None:
            return
        g = self.groups[gi]
        last = self.words[g[-1]]
        if t > last["t"] + last["d"] + 0.5:
            return
        active = g[0]
        for j in g:
            if self.words[j]["t"] <= t + 0.02:
                active = j
        key = (gi, active)
        im = self.cap_cache.get(key)
        if im is None:
            pieces = []
            for j in g:
                col = GREEN if j == active else (255, 255, 255, 255)
                pieces.append(text_img(self.disp[j], self.f_cap, fill=col, stroke=4, stroke_fill=(0, 0, 0, 230), shadow=5))
            sp = 4
            wd = sum(p.width for p in pieces) + sp * (len(pieces) - 1)
            ht = max(p.height for p in pieces)
            im = Image.new("RGBA", (wd, ht), (0, 0, 0, 0))
            x = 0
            for p in pieces:
                im.alpha_composite(p, (x, (ht - p.height) // 2))
                x += p.width + sp
            if im.width > 1000:
                im = im.resize((1000, int(im.height * 1000 / im.width)), Image.BILINEAR)
            self.cap_cache[key] = im
        pop = 0.9 + 0.1 * ease_out_back(clamp((t - self.gstart[gi]) / 0.12, 0, 1))
        paste_c(img, im, W / 2, 1330, 1.0, pop)

    # ---------------- drawing helpers
    def proj(self, arr, cx, cy, z):
        k = 2 ** z
        out = np.empty_like(arr)
        out[:, 0] = W / 2 + (arr[:, 0] - cx) * k
        out[:, 1] = H / 2 + (arr[:, 1] - cy) * k
        return out

    def flag_img(self, iso):
        if iso not in self.flags:
            src = Image.open(flag_path(iso)).convert("RGBA")
            arr = np.asarray(src)
            opaque = arr[arr[..., 3] > 200][:, :3]
            if len(opaque) and (arr[..., 3] < 200).any():   # non-rectangular flag (Nepal): fill gaps with main colour
                vals, counts = np.unique(opaque.reshape(-1, 3), axis=0, return_counts=True)
                bg = Image.new("RGBA", src.size, tuple(int(c) for c in vals[counts.argmax()]) + (255,))
                bg.alpha_composite(src)
                src = bg
            im = src.convert("RGB")
            im = im.resize((800, int(800 * im.height / im.width)), Image.LANCZOS)
            self.flags[iso] = np.asarray(im)
        return self.flags[iso]

    def country_screen(self, name, cx, cy, z, scale=1.0):
        parts = []
        for rings in self.C[name]["parts"]:
            parts.append([self.proj(r, cx, cy, z) for r in rings])
        # biggest part (by screen area) -> centroid, flag mapping box
        big = max(parts, key=lambda p: ring_area(p[0]))
        bx0, by0 = big[0].min(0)
        bx1, by1 = big[0].max(0)
        ccx, ccy = (bx0 + bx1) / 2, (by0 + by1) / 2
        if scale != 1.0:
            parts = [[ccx + (r - [ccx, ccy]) * scale + [0, 0] for r in p] for p in parts]
            bx0, bx1 = ccx + (bx0 - ccx) * scale, ccx + (bx1 - ccx) * scale
            by0, by1 = ccy + (by0 - ccy) * scale, ccy + (by1 - ccy) * scale
        return parts, (bx0, by0, bx1, by1), (ccx, ccy)

    def draw_flag_country(self, base, name, iso, cx, cy, z, t, t0, alpha=1.0):
        age = t - t0
        sc = 0.82 + 0.18 * ease_out_back(clamp(age / 0.38, 0, 1))
        a_in = clamp(age / 0.2, 0, 1) * alpha
        if a_in <= 0.01:
            return None
        parts, (fx0, fy0, fx1, fy1), cen = self.country_screen(name, cx, cy, z, sc)
        allpts = np.concatenate([p[0] for p in parts])
        x0, y0 = np.floor(allpts.min(0)).astype(int) - 30
        x1, y1 = np.ceil(allpts.max(0)).astype(int) + 30
        x0, y0 = max(x0, 0), max(y0, 0)
        x1, y1 = min(x1, W), min(y1, H)
        if x1 - x0 < 2 or y1 - y0 < 2:
            return cen
        cw, ch = x1 - x0, y1 - y0
        lift = 9
        mask = Image.new("L", (cw, ch), 0)
        md = ImageDraw.Draw(mask)
        for p in parts:
            pts = [tuple(q) for q in (p[0] - [x0, y0 + lift])]
            if len(pts) > 2:
                md.polygon(pts, fill=255)
            for hole in p[1:]:
                hp = [tuple(q) for q in (hole - [x0, y0 + lift])]
                if len(hp) > 2:
                    md.polygon(hp, fill=0)
        # waving flag texture
        fl = self.flag_img(iso)
        fh_, fw_ = fl.shape[:2]
        yy, xx = np.mgrid[0:ch, 0:cw].astype(np.float32)
        fw = max(fx1 - fx0, 8.0)
        fh = max(fy1 - fy0, 8.0)
        u = (xx + x0 - fx0) / fw
        v = (yy + y0 + lift - fy0) / fh
        ph = 2 * math.pi * (u * 1.4 + v * 0.35 - t * 0.75)
        u2 = u + 0.012 * np.sin(2 * math.pi * (v * 1.2 - t * 0.9))
        v2 = v + 0.02 * np.sin(ph)
        ui = (np.mod(u2, 1.0) * (fw_ - 1)).astype(np.int32)
        vi = (np.mod(v2, 1.0) * (fh_ - 1)).astype(np.int32)
        tex = fl[vi, ui].astype(np.float32)
        shade = 1.0 + 0.16 * np.sin(ph) + 0.06 * np.sin(ph * 0.5 + 1.3)
        tex = np.clip(tex * shade[..., None], 0, 255).astype(np.uint8)
        flag = Image.fromarray(tex, "RGB").convert("RGBA")
        m = mask.point(lambda q: int(q * a_in))
        flag.putalpha(m)
        # drop shadow
        sh = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        shm = mask.filter(ImageFilter.GaussianBlur(9)).point(lambda q: int(q * 0.55 * a_in))
        sh.putalpha(shm)
        base.alpha_composite(sh, (x0 + 4, y0 + 14))
        base.alpha_composite(flag, (x0, y0))
        # neon outline
        glow = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        gd = ImageDraw.Draw(glow)
        for p in parts:
            pts = [tuple(q) for q in (p[0] - [x0, y0 + lift])]
            if len(pts) > 2:
                gd.line(pts + [pts[0]], fill=YELLOW + (int(255 * a_in),), width=9, joint="curve")
        glow_b = glow.filter(ImageFilter.GaussianBlur(7))
        base.alpha_composite(glow_b, (x0, y0))
        base.alpha_composite(glow_b, (x0, y0))
        line = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        ld = ImageDraw.Draw(line)
        for p in parts:
            pts = [tuple(q) for q in (p[0] - [x0, y0 + lift])]
            if len(pts) > 2:
                ld.line(pts + [pts[0]], fill=(255, 245, 150, int(255 * a_in)), width=3, joint="curve")
        base.alpha_composite(line, (x0, y0))
        return (cen[0], cen[1] - lift)

    def label(self, base, text, ax, ay, t, t0, alpha=1.0, placed=None):
        age = t - t0
        a = clamp(age / 0.25, 0, 1) * alpha
        if a <= 0.01:
            return
        ti = text_img(text, self.f_label, stroke=0)
        bw, bh = ti.width + 34, ti.height + 10
        box = Image.new("RGBA", (bw, bh), (0, 0, 0, 0))
        d = ImageDraw.Draw(box)
        d.rectangle((0, 0, bw - 1, bh - 1), fill=(10, 14, 22, 90), outline=(255, 255, 255, 255), width=4)
        box.alpha_composite(ti, (17, 5))
        lx = clamp(ax, bw / 2 + 24, W - bw / 2 - 24)
        top = clamp(ay - 230, 330, H - 760)
        if placed is not None:
            for _ in range(6):
                hit = [r for r in placed if not (lx + bw / 2 + 14 < r[0] or lx - bw / 2 - 14 > r[2] or top + bh + 12 < r[1] or top - 12 > r[3])]
                if not hit:
                    break
                r = hit[0]
                up = r[1] - bh - 18
                top = up if up >= 330 else r[3] + 18
            placed.append((lx - bw / 2, top, lx + bw / 2, top + bh))
        ly = top + bh
        d2 = ImageDraw.Draw(base)
        grow = ease(age / 0.35)
        ey = ly + (ay - 14 - ly) * grow
        if ey > ly:
            d2.line((lx, ly, lx + (ax - lx) * grow, ey), fill=(0, 0, 0, int(140 * a)), width=7)
            d2.line((lx, ly, lx + (ax - lx) * grow, ey), fill=(255, 255, 255, int(255 * a)), width=3)
        paste_c(base, box, lx, top + bh / 2, a, 0.85 + 0.15 * ease_out_back(clamp(age / 0.3, 0, 1)))

    def glow_line(self, base, pts, t, t0, color=(255, 120, 30), width=8, alpha=1.0):
        age = t - t0
        a = clamp(age / 0.2, 0, 1) * alpha
        if a <= 0.01 or len(pts) < 2:
            return
        n = max(2, int(len(pts) * ease(age / 0.6)))
        pl = [tuple(p) for p in pts[:n]]
        lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(lay)
        d.line(pl, fill=color + (int(255 * a),), width=width * 2, joint="curve")
        g = lay.filter(ImageFilter.GaussianBlur(9))
        base.alpha_composite(g)
        base.alpha_composite(g)
        d2 = ImageDraw.Draw(base)
        d2.line(pl, fill=(255, 235, 170, int(255 * a)), width=max(3, width // 2), joint="curve")

    def along_text(self, base, text, pts, t, t0, alpha=1.0, offset=46, away=None):
        a = clamp((t - t0 - 0.3) / 0.3, 0, 1) * alpha
        if a <= 0.01 or len(pts) < 2:
            return
        seg = np.diff(pts, axis=0)
        L = np.hypot(seg[:, 0], seg[:, 1])
        cum = np.concatenate([[0], np.cumsum(L)])
        mid = cum[-1] / 2
        i = int(np.searchsorted(cum, mid)) - 1
        i = clamp(i, 0, len(seg) - 1)
        # direction over a wider window for stability
        j0, j1 = max(0, i - 6), min(len(pts) - 1, i + 7)
        dx, dy = pts[j1] - pts[j0]
        ang = math.degrees(math.atan2(dy, dx))
        if ang > 90:
            ang -= 180
        if ang < -90:
            ang += 180
        px, py = pts[i]
        nx, ny = -math.sin(math.radians(ang)), math.cos(math.radians(ang))
        if away is not None and (nx * (away[0] - px) + ny * (away[1] - py)) > 0:
            nx, ny = -nx, -ny
        im = text_img(text, self.f_meas, stroke=5, stroke_fill=(0, 0, 0, 220), shadow=4)
        im = im.rotate(-ang, resample=Image.BICUBIC, expand=True)
        paste_c(base, im, clamp(px + nx * offset, 120, W - 120), clamp(py + ny * offset, 350, H - 650), a)

    def eyes(self, base, x, y, t, t0, look):
        age = t - t0
        if age < 0:
            return
        s = ease_out_back(clamp(age / 0.3, 0, 1))
        d = ImageDraw.Draw(base)
        blink = 1.0 if (age % 2.6) > 0.12 else 0.15
        for dx in (-38, 38):
            ex, ey = x + dx * s, y
            r = 34 * s
            d.ellipse((ex - r, ey - r * blink, ex + r, ey + r * blink), fill=(255, 255, 255, 255), outline=(0, 0, 0, 255), width=4)
            if blink > 0.5:
                px, py = ex + look[0] * 13 * s, ey + look[1] * 13 * s
                d.ellipse((px - 15 * s, py - 15 * s, px + 15 * s, py + 15 * s), fill=(0, 0, 0, 255))
                d.ellipse((px - 6 * s, py - 10 * s, px + 1 * s, py - 3 * s), fill=(255, 255, 255, 255))

    def hug(self, base, x, y, rad, t, t0):
        age = t - t0
        if age < 0:
            return
        g = ease(age / 0.6)
        d = ImageDraw.Draw(base)
        col = (245, 205, 160, 255)
        for sgn in (-1, 1):
            # arc from outside-left/right wrapping toward the top
            pts = []
            for k in range(26):
                a = math.radians(200 if sgn < 0 else -20) + sgn * math.radians(-120) * (k / 25) * g
                pts.append((x + math.cos(a) * rad * 1.35, y + math.sin(a) * rad * 1.15))
            d.line(pts, fill=(70, 40, 20, 255), width=40, joint="curve")
            d.line(pts, fill=col, width=30, joint="curve")
            hx, hy = pts[-1]
            d.ellipse((hx - 25, hy - 25, hx + 25, hy + 25), fill=col, outline=(70, 40, 20, 255), width=5)
        # heart
        hs = 34 * ease_out_back(clamp((age - 0.4) / 0.35, 0, 1))
        bob = math.sin(age * 4) * 6
        hx, hy = x, y - rad * 1.55 + bob
        if hs > 1:
            d.ellipse((hx - hs, hy - hs * 0.7, hx, hy + hs * 0.3), fill=(255, 60, 110, 255))
            d.ellipse((hx, hy - hs * 0.7, hx + hs, hy + hs * 0.3), fill=(255, 60, 110, 255))
            d.polygon([(hx - hs * 0.98, hy - hs * 0.05), (hx + hs * 0.98, hy - hs * 0.05), (hx, hy + hs * 1.15)], fill=(255, 60, 110, 255))

    def badge(self, base, text, t, t0, t1):
        a = clamp((t - t0) / 0.2, 0, 1) * (1 - clamp((t - t1) / 0.3, 0, 1))
        if a <= 0.01:
            return
        im = text_img(text, self.f_badge, fill=(255, 226, 40, 255), stroke=7, stroke_fill=(0, 0, 0, 255), shadow=8)
        sc = 0.6 + 0.4 * ease_out_back(clamp((t - t0) / 0.3, 0, 1))
        paste_c(base, im, W / 2, 520, a, sc)

    def watermark(self, base, t):
        txt = self.spec.get("watermark", "MAP FACTS")
        im = text_img(txt, self.f_wm, stroke=3, stroke_fill=(0, 0, 0, 160))
        bar = Image.new("RGBA", (im.width + 20, im.height), (0, 0, 0, 0))
        ImageDraw.Draw(bar).rectangle((0, 6, 7, im.height - 6), fill=YELLOW + (255,))
        bar.alpha_composite(im, (14, 0))
        corner = int(t // 9) % 2
        y = 210 if corner == 0 else H - 460
        base.alpha_composite(bar, (40, y))

    def make_vignette(self):
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        dx = (xx - W / 2) / (W / 2)
        dy = (yy - H / 2) / (H / 2)
        r = np.sqrt(dx * dx * 0.8 + dy * dy * 0.6)
        a = np.clip((r - 0.7) / 0.6, 0, 1) ** 1.7 * 150
        v = np.zeros((H, W, 4), np.uint8)
        v[..., 3] = a.astype(np.uint8)
        return Image.fromarray(v, "RGBA")

    # ---------------- frame
    def frame(self, t):
        cx, cy, z = self.cam(t)
        base = render_map(self.tiles, cx, cy, z)
        base = ImageEnhance.Color(base).enhance(1.38)
        base = ImageEnhance.Contrast(base).enhance(1.08)
        base = base.convert("RGBA")
        base.alpha_composite(self.vignette)

        flag_centers = {}
        for e in self.events:
            t0 = e["t"]
            if t < t0:
                continue
            end = self.scene_end(t0)
            if t >= end + 0.35:
                continue
            fade = 1 - clamp((t - end) / 0.3, 0, 1)
            if "flash" in e:
                cols = [(255, 60, 60), (170, 80, 255), (60, 220, 120), (40, 200, 255), (255, 150, 30)]
                lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
                d = ImageDraw.Draw(lay)
                for k, name in enumerate(e["flash"]):
                    tk = t0 + 0.35 + k * 0.32
                    if t < tk:
                        continue
                    a = clamp((t - tk) / 0.15, 0, 1) * (0.55 + 0.45 * abs(math.sin((t - tk) * 5))) * fade
                    parts = self.C[name]["parts"]
                    main = max(parts, key=lambda q: ring_area(q[0]))
                    for rings in parts:
                        p = self.proj(rings[0], cx, cy, z)
                        pts = [tuple(q) for q in p]
                        if len(pts) > 2:
                            d.polygon(pts, fill=cols[k] + (int(235 * a),))
                            d.line(pts + [pts[0]], fill=(255, 255, 255, int(255 * a)), width=3)
                    pm = self.proj(main[0], cx, cy, z)
                    if ring_area(pm) < 900:
                        mx, my = pm.mean(0)
                        r = 30 + 7 * math.sin((t - tk) * 6)
                        d.ellipse((mx - r, my - r, mx + r, my + r), outline=cols[k] + (int(255 * a),), width=7)
                base.alpha_composite(lay)
            if "flag" in e:
                fa = fade
                for f2 in self.events:
                    if f2.get("fade_flags") and f2["t"] <= t and f2["t"] > t0 and self.scene_end(f2["t"]) == end:
                        fa *= 1 - 0.85 * clamp((t - f2["t"]) / 0.6, 0, 1)
                c = self.draw_flag_country(base, e["flag"], e["iso"], cx, cy, z, t, t0, fa)
                if c:
                    flag_centers[e["flag"]] = c
            if "border" in e:
                A, B = self.C[e["border"][0]], self.C[e["border"][1]]
                lines = shared_border(A, B)
                if lines:
                    longest = max(lines, key=len)
                    for ln in lines:
                        self.glow_line(base, self.proj(ln, cx, cy, z), t, t0, alpha=fade)
                    ref = flag_centers.get(e["border"][0])
                    self.along_text(base, e["text"], self.proj(longest, cx, cy, z), t, t0, fade, offset=58, away=ref)
            if "width" in e:
                rings = max(self.C[e["width"]]["parts"], key=lambda p: ring_area(p[0]))[0]
                lon = e["lon"]
                xw = merc(0, lon)[0]
                ys = [merc(la, lon)[1] for la in np.linspace(12.5, 14.5, 400)]
                ins = [y for y in ys if point_in_ring(xw, y, rings)]
                if ins:
                    pa = self.proj(np.array([[xw, min(ins)], [xw, max(ins)]]), cx, cy, z)
                    a = clamp((t - t0) / 0.25, 0, 1) * fade
                    d = ImageDraw.Draw(base)
                    (x1, y1), (x2, y2) = pa
                    for (ax_, ay_, s) in ((x1, y1, 1), (x2, y2, -1)):
                        d.line((ax_ - 16, ay_, ax_ + 16, ay_), fill=(255, 255, 255, int(255 * a)), width=5)
                    d.line((x1, y1, x2, y2), fill=(0, 0, 0, int(150 * a)), width=9)
                    d.line((x1, y1, x2, y2), fill=(255, 255, 255, int(255 * a)), width=5)
                    im = text_img(e["text"], self.f_meas, stroke=5, stroke_fill=(0, 0, 0, 230), shadow=4)
                    paste_c(base, im, x1 + im.width / 2 + 26, (y1 + y2) / 2, a)
            if "badge" in e:
                self.badge(base, e["badge"], t, t0, min(end, t0 + 2.6))
            if "hug" in e:
                parts, bb, (hx, hy) = self.country_screen(e["hug"], cx, cy, z)
                rad = max(max(bb[2] - bb[0], bb[3] - bb[1]) / 2, 95)
                self.hug(base, hx, hy - 9, rad, t, t0)
                ex, ey = R.merc(*e["eyes"])
                k = 2 ** z
                sx, sy = W / 2 + (ex - cx) * k, H / 2 + (ey - cy) * k
                lk = (hx - sx, hy - sy)
                n = math.hypot(*lk) or 1
                self.eyes(base, sx, sy, t, t0, (lk[0] / n, lk[1] / n))
            if "hans" in e:
                lat, lon = e["hans"]
                x, y = merc(lat, lon)
                k = 2 ** z
                sx, sy = W / 2 + (x - cx) * k, H / 2 + (y - cy) * k
                a = clamp((t - t0) / 0.3, 0, 1) * fade
                L = 1300.0 / (156543.034 * math.cos(math.radians(lat)) / k)  # 1.3 km in px
                ang = math.radians(-72)
                p1 = (sx - math.cos(ang) * L / 2, sy - math.sin(ang) * L / 2)
                p2 = (sx + math.cos(ang) * L / 2, sy + math.sin(ang) * L / 2)
                g = ease((t - t0) / 0.6)
                pe = (p1[0] + (p2[0] - p1[0]) * g, p1[1] + (p2[1] - p1[1]) * g)
                self.glow_line(base, [p1, pe], t, t0, color=(255, 50, 50), width=7, alpha=fade)
                # two small flags either side
                for iso, off in (("ca", -1), ("dk", 1)):
                    fl = Image.fromarray(self.flag_img(iso)).resize((150, 75 if iso == "ca" else 113)).convert("RGBA")
                    fr = Image.new("RGBA", (fl.width + 8, fl.height + 8), (255, 255, 255, 255))
                    fr.alpha_composite(fl, (4, 4))
                    s = ease_out_back(clamp((t - t0 - 0.2) / 0.35, 0, 1))
                    paste_c(base, fr, sx + off * 210, sy - 40, a, max(s, 0.01))
                self.label(base, e.get("label", "Hans Island"), sx, sy - 30, t, t0, fade)
            if "hans_measure" in e:
                lat, lon = self.events_hans()
                x, y = merc(lat, lon)
                k = 2 ** z
                sx, sy = W / 2 + (x - cx) * k, H / 2 + (y - cy) * k
                L = 1300.0 / (156543.034 * math.cos(math.radians(lat)) / k)
                ang = math.radians(-72)
                pts = np.array([[sx - math.cos(ang) * L / 2, sy - math.sin(ang) * L / 2],
                                [sx + math.cos(ang) * L / 2, sy + math.sin(ang) * L / 2]])
                self.along_text(base, e["hans_measure"], pts, t, t0 - 0.3, fade, offset=70)
        # labels last (on top), avoiding overlaps
        placed = []
        for e in self.events:
            if "flag" in e and "label" in e and e["flag"] in flag_centers:
                end = self.scene_end(e["t"])
                fade = 1 - clamp((t - end) / 0.3, 0, 1)
                fa = fade
                for f2 in self.events:
                    if (f2.get("fade_flags") or f2.get("fade_labels")) and f2["t"] <= t and f2["t"] > e["t"] and self.scene_end(f2["t"]) == end:
                        fa *= 1 - clamp((t - f2["t"]) / 0.4, 0, 1)
                ax, ay = flag_centers[e["flag"]]
                if fa > 0.01 and t >= e["t"] + 0.1:
                    self.label(base, e["label"], ax, ay, t, e["t"] + 0.1, fa, placed)
        self.watermark(base, t)
        paste_c(base, self.attr_img, W / 2, H - 30, 1.0)
        self.caption(base, t)
        return base.convert("RGB")

    def events_hans(self):
        for e in self.events:
            if "hans" in e:
                return e["hans"]

    # ---------------- prefetch / audio / render
    def prefetch(self):
        keys = set()
        for i in range(0, int(self.D * FPS), 2):
            cx, cy, z = self.cam(i / FPS)
            L, s, (wx, wy, hw, hh, x0, y0, x1, y1) = view_tiles(cx, cy, z)
            k = 2 ** L
            for tx in range(x0, x1 + 1):
                for ty in range(y0, y1 + 1):
                    if 0 <= ty < k:
                        keys.add((L, tx % k, ty))
        self.tiles.prefetch(sorted(keys))

    def audio(self, path):
        sr = 44100
        n = int((self.D + 0.3) * sr)
        t = np.arange(n) / sr
        rng = np.random.default_rng(5)
        mus = np.zeros(n)
        bpm = 104
        beat = 60 / bpm
        notes = [261.63, 329.63, 392.0, 523.25, 440.0, 392.0, 329.63, 293.66]  # C-major pentatonic-ish arp
        step = beat / 2
        for i, st in enumerate(np.arange(0, self.D, step)):
            f = notes[i % len(notes)] * (0.5 if (i // 16) % 2 else 1.0)
            i0 = int(st * sr)
            m = min(int(0.45 * sr), n - i0)
            tt = np.arange(m) / sr
            env = np.exp(-tt * 9)
            mus[i0:i0 + m] += (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt)) * env * 0.25
        for st in np.arange(0, self.D, beat):  # soft kick
            i0 = int(st * sr)
            m = min(int(0.18 * sr), n - i0)
            tt = np.arange(m) / sr
            mus[i0:i0 + m] += np.sin(2 * np.pi * (110 * np.exp(-tt * 25) + 45) * tt) * np.exp(-tt * 20) * 0.5
        pad = sum(np.sin(2 * np.pi * f * t) for f in (130.81, 196.0, 261.63)) * 0.05
        mus += pad
        mus *= np.clip(t / 0.8, 0, 1) * np.clip((self.D + 0.2 - t) / 0.6, 0, 1)
        sfx = np.zeros(n)
        def whoosh(t0, dur, amp):
            i0, m = int(t0 * sr), int(dur * sr)
            m = min(m, n - i0)
            if m <= 0:
                return
            nz = rng.standard_normal(m)
            env = np.sin(np.pi * np.linspace(0, 1, m)) ** 2
            k = np.linspace(40, 4, m).astype(int)
            cs = np.cumsum(np.concatenate([[0], nz]))
            idx = np.arange(m)
            lo = np.clip(idx - k, 0, m)
            sm = (cs[idx + 1] - cs[lo]) / np.maximum(idx + 1 - lo, 1)
            sfx[i0:i0 + m] += sm * env * amp
        def pop(t0, amp=0.5):
            i0 = int(t0 * sr)
            m = min(int(0.12 * sr), n - i0)
            tt = np.arange(m) / sr
            sfx[i0:i0 + m] += np.sin(2 * np.pi * (300 + 900 * tt / 0.12) * tt) * np.exp(-tt * 30) * amp
        def ding(t0, amp=0.35):
            i0 = int(t0 * sr)
            m = min(int(0.5 * sr), n - i0)
            tt = np.arange(m) / sr
            sfx[i0:i0 + m] += (np.sin(2 * np.pi * 1318 * tt) + 0.5 * np.sin(2 * np.pi * 1976 * tt)) * np.exp(-tt * 7) * amp
        for k in self.cam_keys[1:]:
            whoosh(k[1], k[3] + 0.2, 2.2 if k[0] == "fly" else 1.4)
        for e in self.events:
            if "flag" in e or "hans" in e:
                pop(e["t"])
            if "border" in e or "width" in e or "badge" in e or "hans_measure" in e:
                ding(e["t"] + 0.3)
            if "hug" in e:
                pop(e["t"] + 0.4, 0.4)
        mix = mus * 0.10 + sfx * 0.22
        pcm = (np.clip(mix, -1, 1) * 32767).astype(np.int16)
        with wave.open(path, "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(sr)
            wf.writeframes(pcm.tobytes())

    def render_chunk(self, i, n, path):
        N = int(round(self.D * FPS))
        a, b = N * i // n, N * (i + 1) // n
        cmd = [R.FFMPEG, "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
               "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium",
               "-crf", "18", "-pix_fmt", "yuv420p", path]
        p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        for f in range(a, b):
            p.stdin.write(self.frame(f / FPS).tobytes())
            if (f - a) % 120 == 0:
                print(f"  chunk {i}: {f - a}/{b - a}", flush=True)
        p.stdin.close()
        p.wait()

def main():
    spec = sys.argv[1]
    g = Geo(spec)
    if "--preview" in sys.argv:
        ts = [float(x) for x in sys.argv[sys.argv.index("--preview") + 1].split(",")]
        g.prefetch()
        ims = [g.frame(t).resize((360, 640)) for t in ts]
        sheet = Image.new("RGB", (360 * len(ims), 640))
        for i, im in enumerate(ims):
            sheet.paste(im, (i * 360, 0))
        out = os.path.join(g.work, "preview.jpg")
        sheet.save(out, quality=88)
        print("preview ->", out, "D=%.2f" % g.D)
        for e in g.events:
            print("  %6.2f  %s" % (e["t"], {k: v for k, v in e.items() if k not in ("t",)}))
        return
    if "--chunk" in sys.argv:
        i, n = map(int, sys.argv[sys.argv.index("--chunk") + 1].split("/"))
        g.render_chunk(i, n, os.path.join(g.work, f"chunk_{i:02d}.mp4"))
        return
    # orchestrate: prefetch, parallel chunks, concat, mux audio
    g.prefetch()
    n = int(os.environ.get("CHUNKS", "6"))
    procs = [subprocess.Popen([sys.executable, "-X", "utf8", os.path.abspath(__file__), spec, "--chunk", f"{i}/{n}"])
             for i in range(n)]
    for p in procs:
        p.wait()
    lst = os.path.join(g.work, "chunks.txt")
    with open(lst, "w") as f:
        for i in range(n):
            f.write(f"file 'chunk_{i:02d}.mp4'\n")
    bed = os.path.join(g.work, "bed.wav")
    g.audio(bed)
    out = os.path.join(R.WS, "out", f"{g.id}.mp4")
    ms = int(LEAD * 1000)
    cmd = [R.FFMPEG, "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst,
           "-i", os.path.join(g.work, "voice.mp3"), "-i", bed,
           "-filter_complex", f"[1:a]adelay={ms}|{ms},volume=1.5[v];[v][2:a]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]",
           "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
           "-t", f"{g.D:.3f}", "-movflags", "+faststart", out]
    subprocess.run(cmd, check=True)
    print("done ->", out, "D=%.2f" % g.D)

if __name__ == "__main__":
    sys.exit("geo_render.py is the base library. Render a map Short with:  python geo_render2.py specs/<id>.json")
