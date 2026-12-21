"""Render a 1080x1920 map-animation Short: spinning globe -> satellite zoom -> site,
with pin, state highlight, distance line, info cards, word captions, HUD and end card.

usage:  python render.py <short_id> [--preview t1,t2,...]
"""
import json, math, os, sys, io, random, subprocess, threading, wave
from concurrent.futures import ThreadPoolExecutor
import urllib.request
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT = os.path.dirname(os.path.abspath(__file__))          # engine folder: data/ + fonts/ live here
# WORKSPACE = the user's channel folder; work/, out/ and cache/ are written there
WS = os.path.abspath(os.environ.get("MAP_SHORTS_WS") or os.getcwd())


def _find_ffmpeg():
    import shutil
    p = shutil.which("ffmpeg")
    if p:
        return p
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        return "ffmpeg"


FFMPEG = _find_ffmpeg()
W, H, FPS = 1080, 1920, 30
TILE_URL = "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg"
MAX_TILE_Z = 14
VOICE_DELAY = 0.30
END_CARD = 1.9
ATTRIB = "Imagery: Sentinel-2 cloudless 2016 by EOX (CC BY 4.0), Copernicus data  |  Globe: NASA Blue Marble"

ANTON = os.path.join(ROOT, "fonts", "Anton-Regular.ttf")
MONT = os.path.join(ROOT, "fonts", "Montserrat.ttf")

def font(path, size, weight=None):
    f = ImageFont.truetype(path, size)
    if weight is not None:
        try:
            f.set_variation_by_axes([weight])
        except Exception:
            pass
    return f

# ---------------------------------------------------------------- math helpers
def clamp(v, a, b):
    return a if v < a else b if v > b else v

def ease(u):
    u = clamp(u, 0.0, 1.0)
    return 0.5 - 0.5 * math.cos(math.pi * u)

def smoother(u):
    u = clamp(u, 0.0, 1.0)
    return u * u * u * (u * (u * 6 - 15) + 10)

def ease_out_back(u):
    u = clamp(u, 0.0, 1.0)
    c1, c3 = 1.70158, 2.70158
    return 1 + c3 * (u - 1) ** 3 + c1 * (u - 1) ** 2

def merc(lat, lon):
    """lon/lat -> world coords at zoom 0 (0..256)."""
    lat = clamp(lat, -85.0, 85.0)
    x = (lon + 180.0) / 360.0 * 256.0
    s = math.sin(math.radians(lat))
    y = (0.5 - math.log((1 + s) / (1 - s)) / (4 * math.pi)) * 256.0
    return x, y

def unmerc(x, y):
    lon = x / 256.0 * 360.0 - 180.0
    n = math.pi - 2 * math.pi * y / 256.0
    lat = math.degrees(math.atan(math.sinh(n)))
    return lat, lon

def haversine_mi(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 3958.8 * 2 * math.asin(math.sqrt(h))

def mpp(lat, z):
    return 156543.034 * math.cos(math.radians(lat)) / (2 ** z)

# ---------------------------------------------------------------- tiles
OCEAN = (17, 29, 51)

def unify_ocean(im):
    """Paint water pixels (blue-dominant) a uniform deep-ocean navy so coastal
    Sentinel tiles blend with the no-data ocean tiles."""
    a = np.asarray(im).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    s = b - np.maximum(r, g)
    w = np.clip((s - 1.0) / 7.0, 0, 1)
    w = w * w * (3 - 2 * w)
    lum = (r + g + b) / 3.0
    water = np.stack([np.full_like(r, OCEAN[0]), np.full_like(r, OCEAN[1]), np.full_like(r, OCEAN[2])], -1)
    water += ((lum - 45.0) * 0.08)[..., None]
    out = a * (1 - w[..., None]) + water * w[..., None]
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))

class Tiles:
    def __init__(self, ocean_fix=False):
        self.ocean_fix = ocean_fix
        self.dir = os.path.join(WS, "cache", "tiles")
        self.mem = {}
        self.lock = threading.Lock()

    def path(self, z, x, y):
        return os.path.join(self.dir, str(z), str(x), f"{y}.jpg")

    def fetch(self, key):
        z, x, y = key
        p = self.path(z, x, y)
        if os.path.exists(p) and os.path.getsize(p) > 0:
            return
        os.makedirs(os.path.dirname(p), exist_ok=True)
        url = TILE_URL.format(z=z, x=x, y=y)
        for attempt in range(4):
            try:
                req = urllib.request.Request(url, headers={"User-Agent": "map-shorts-renderer/1.0"})
                data = urllib.request.urlopen(req, timeout=30).read()
                open(p, "wb").write(data)
                return
            except Exception:
                if attempt == 3:
                    raise

    def prefetch(self, keys):
        keys = [k for k in keys if not os.path.exists(self.path(*k))]
        if not keys:
            return
        print(f"  downloading {len(keys)} tiles...", flush=True)
        with ThreadPoolExecutor(6) as ex:
            list(ex.map(self.fetch, keys))

    def get(self, z, x, y):
        n = 2 ** z
        x %= n
        if y < 0 or y >= n:
            return None
        key = (z, x, y)
        im = self.mem.get(key)
        if im is None:
            p = self.path(z, x, y)
            if not os.path.exists(p):
                self.fetch(key)
            try:
                with open(p, "rb") as fh:
                    blank = fh.read(4).startswith(b"\x89PNG")
                if blank:  # EOX returns an empty PNG where it has no data (open ocean / polar ice)
                    lat_c, _ = unmerc(0, (y + 0.5) * 256.0 / (2 ** z))
                    im = Image.new("RGB", (256, 256), (236, 242, 248) if lat_c < -72 else OCEAN)
                else:
                    im = Image.open(p).convert("RGB")
                    if self.ocean_fix and z >= 9:
                        im = unify_ocean(im)
            except Exception:
                im = Image.new("RGB", (256, 256), OCEAN)
            if len(self.mem) > 3000:
                self.mem.clear()
            self.mem[key] = im
        return im

def view_tiles(cx, cy, z):
    """tile keys needed for a view centered at world0 (cx,cy) at zoom z."""
    L = int(clamp(math.ceil(z - 0.15), 0, MAX_TILE_Z))
    s = 2 ** (z - L)
    k = 2 ** L
    wx, wy = cx * k, cy * k
    hw, hh = W / 2 / s, H / 2 / s
    x0, x1 = int(math.floor((wx - hw) / 256)), int(math.floor((wx + hw) / 256))
    y0, y1 = int(math.floor((wy - hh) / 256)), int(math.floor((wy + hh) / 256))
    keys = []
    for tx in range(x0, x1 + 1):
        for ty in range(y0, y1 + 1):
            if 0 <= ty < k:
                keys.append((L, tx % k, ty))
    return L, s, (wx, wy, hw, hh, x0, y0, x1, y1)

def render_map(tiles, cx, cy, z):
    L, s, (wx, wy, hw, hh, x0, y0, x1, y1) = view_tiles(cx, cy, z)
    mos = Image.new("RGB", ((x1 - x0 + 1) * 256, (y1 - y0 + 1) * 256), (8, 16, 30))
    for tx in range(x0, x1 + 1):
        for ty in range(y0, y1 + 1):
            im = tiles.get(L, tx, ty)
            if im is not None:
                mos.paste(im, ((tx - x0) * 256, (ty - y0) * 256))
    bx0 = wx - hw - x0 * 256
    by0 = wy - hh - y0 * 256
    box = (bx0, by0, bx0 + 2 * hw, by0 + 2 * hh)
    return mos.resize((W, H), Image.BILINEAR, box=box, reducing_gap=None)

# ---------------------------------------------------------------- globe
class Globe:
    def __init__(self):
        tex = Image.open(os.path.join(ROOT, "data", "bluemarble.jpg")).convert("RGB")
        self.tex = np.asarray(tex)
        self.th, self.tw = self.tex.shape[:2]
        rng = random.Random(7)
        sky = Image.new("RGB", (W, H), (2, 4, 10))
        d = ImageDraw.Draw(sky)
        for _ in range(900):
            x, y = rng.randrange(W), rng.randrange(H)
            b = rng.randint(60, 230)
            r = 1 if rng.random() < 0.85 else 2
            d.ellipse((x - r / 2, y - r / 2, x + r / 2, y + r / 2), fill=(b, b, min(255, b + 20)))
        self.sky = np.asarray(sky).astype(np.float32)
        yy, xx = np.mgrid[0:H, 0:W]
        self.xx = xx.astype(np.float32)
        self.yy = yy.astype(np.float32)

    def render(self, lat0, lon0, R, ccx, ccy):
        x = (self.xx - ccx) / R
        y = -(self.yy - ccy) / R
        rho2 = x * x + y * y
        inside = rho2 < 1.0
        out = self.sky.copy()
        # atmosphere glow
        rho = np.sqrt(rho2)
        glow = np.clip(1.0 - (rho - 1.0) / 0.10, 0, 1) * (rho >= 1.0)
        glow = glow ** 2
        out += glow[..., None] * np.array([40, 110, 255], np.float32) * 0.85
        if inside.any():
            xi, yi = x[inside], y[inside]
            zc = np.sqrt(1.0 - (xi * xi + yi * yi))
            p0, l0 = math.radians(lat0), math.radians(lon0)
            lat = np.arcsin(np.clip(zc * math.sin(p0) + yi * math.cos(p0), -1, 1))
            lon = l0 + np.arctan2(xi, zc * math.cos(p0) - yi * math.sin(p0))
            u = ((lon / (2 * math.pi) + 0.5) % 1.0) * (self.tw - 1)
            v = (0.5 - lat / math.pi) * (self.th - 1)
            col = self.tex[v.astype(np.int32), u.astype(np.int32)].astype(np.float32)
            shade = 0.45 + 0.55 * zc
            rim = np.clip((1 - zc) * 3.0, 0, 1) ** 2
            col = col * shade[:, None] + rim[:, None] * np.array([60, 120, 255], np.float32) * 0.35
            out[inside] = col
        return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))

def globe_project(lat, lon, lat0, lon0, R, ccx, ccy):
    p, l = math.radians(lat), math.radians(lon)
    p0, l0 = math.radians(lat0), math.radians(lon0)
    cosc = math.sin(p0) * math.sin(p) + math.cos(p0) * math.cos(p) * math.cos(l - l0)
    x = R * math.cos(p) * math.sin(l - l0)
    y = R * (math.cos(p0) * math.sin(p) - math.sin(p0) * math.cos(p) * math.cos(l - l0))
    return ccx + x, ccy - y, cosc > 0

def z_for_R(R, lat):
    return math.log2(R * 2 * math.pi * math.cos(math.radians(lat)) / 256.0)

# ---------------------------------------------------------------- shapes
def load_states():
    gj = json.load(open(os.path.join(ROOT, "data", "states.geojson"), encoding="utf-8"))
    out = {}
    for f in gj["features"]:
        p = f["properties"]
        if p.get("admin") != "United States of America":
            continue
        g = f["geometry"]
        polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]
        rings = []
        for poly in polys:
            ring = poly[0]
            rings.append(np.array([merc(la, lo) for lo, la in ring], np.float64))
        out[p["name"]] = rings
    return out

# ---------------------------------------------------------------- text
def text_img(text, f, fill=(255, 255, 255, 255), stroke=0, stroke_fill=(0, 0, 0, 255), shadow=0):
    d = ImageDraw.Draw(Image.new("RGBA", (1, 1)))
    l, t, r, b = d.textbbox((0, 0), text, font=f, stroke_width=stroke)
    pad = stroke + shadow + 4
    im = Image.new("RGBA", (r - l + 2 * pad, b - t + 2 * pad), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    if shadow:
        sh = Image.new("RGBA", im.size, (0, 0, 0, 0))
        ImageDraw.Draw(sh).text((pad - l + shadow, pad - t + shadow), text, font=f, fill=(0, 0, 0, 170),
                                stroke_width=stroke, stroke_fill=(0, 0, 0, 170))
        sh = sh.filter(ImageFilter.GaussianBlur(shadow * 0.8))
        im.alpha_composite(sh)
    dr.text((pad - l, pad - t), text, font=f, fill=fill, stroke_width=stroke, stroke_fill=stroke_fill)
    return im

def paste_c(base, im, cx, cy, alpha=1.0, scale=1.0):
    if scale != 1.0:
        im = im.resize((max(1, int(im.width * scale)), max(1, int(im.height * scale))), Image.BILINEAR)
    if alpha < 1.0:
        a = im.getchannel("A").point(lambda v: int(v * alpha))
        im = im.copy()
        im.putalpha(a)
    base.alpha_composite(im, (int(cx - im.width / 2), int(cy - im.height / 2)))

def norm(w):
    return "".join(ch for ch in w.lower() if ch.isalnum() or ch == "-")

# ---------------------------------------------------------------- short
class Short:
    def __init__(self, sid):
        scripts = json.load(open(os.path.join(ROOT, "tool", "scripts.json"), encoding="utf-8"))
        self.s = next(x for x in scripts if x["id"] == sid)
        self.work = os.path.join(WS, "work", sid)
        self.words = json.load(open(os.path.join(self.work, "words.json")))
        for w in self.words:
            w["t"] += VOICE_DELAY
        speech_end = self.words[-1]["t"] + self.words[-1]["d"]
        self.D = speech_end + END_CARD
        self.site = (self.s["lat"], self.s["lon"])
        self.city = (self.s["city"]["lat"], self.s["city"]["lon"])
        lf = self.s.get("line_from")
        self.line_from = (lf[0], lf[1]) if lf else self.site
        self.tiles = Tiles(ocean_fix=self.s.get("ocean_fix", False))
        self.globe = Globe()
        self.states = load_states()
        self.build_camera()
        self.build_captions()
        self.build_cards()
        self.f_title = font(ANTON, 58)
        self.f_hud = font(MONT, 26, 600)
        self.f_attr = font(MONT, 19, 500)
        self.f_label = font(MONT, 34, 800)
        self.f_city = font(MONT, 30, 700)
        self.f_dist = font(ANTON, 44)
        self.vignette = self.make_vignette()
        self.attr_img = text_img(ATTRIB, self.f_attr, fill=(255, 255, 255, 150), stroke=2, stroke_fill=(0, 0, 0, 140))
        self.lut = self.make_lut()

    # ---- camera
    def build_camera(self):
        s, site, city = self.s, self.site, self.city
        sx, sy = merc(*site)
        cx_, cy_ = merc(*city)
        mx, my = (sx + cx_) / 2, (sy + cy_) / 2
        dist_m = haversine_mi(site, city) * 1609.34
        self.dist_mi = haversine_mi(site, city)
        # zoom so the site-city distance spans ~520 px
        z_ctx = math.log2(156543.034 * math.cos(math.radians(site[0])) / max(dist_m / 520.0, 1e-6))
        self.z_ctx = clamp(z_ctx, 6.0, 12.6)
        sz = s["site_zoom"]
        self.R_end = 1350.0
        self.T_GLOBE = 6.2
        z0 = z_for_R(self.R_end, site[0])
        D = self.D
        tmid = 16.0 + (D - 2.0 - 16.0) * 0.52
        rng = random.Random(sum(map(ord, s["id"])))
        def off(px, py, z):  # pixel offset at zoom z -> world0 offset
            k = 2 ** z
            return px / k, py / k
        d1 = off(rng.choice([-1, 1]) * 140, -110, sz)
        d2 = off(rng.choice([-1, 1]) * 120, 120, sz)
        self.keys = [
            (self.T_GLOBE, sx, sy, z0),
            (10.6, mx, my, self.z_ctx),
            (12.0, mx, my, self.z_ctx + 0.15),
            (16.0, sx, sy, sz - 0.45),
            (tmid - 2.0, sx + d1[0], sy + d1[1], sz),
            (tmid + 0.8, sx, sy, sz - 1.9),
            (tmid + 2.8, sx, sy, sz - 2.0),
            (tmid + 5.6, sx + d2[0], sy + d2[1], sz + 0.15),
            (D - END_CARD, sx, sy, sz + 0.35),
            (D, sx, sy, max(sz - 3.0, 8.0)),
        ]
        self.tmid = tmid

    def cam(self, t):
        k = self.keys
        if t <= k[0][0]:
            return k[0][1:]
        for a, b in zip(k, k[1:]):
            if t <= b[0]:
                u = smoother((t - a[0]) / (b[0] - a[0]))
                return (a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, a[3] + (b[3] - a[3]) * u)
        return k[-1][1:]

    def globe_state(self, t):
        lat_t, lon_t = self.site
        u = ease(t / 5.0)
        lon0 = lon_t + 75.0 * (1 - u)
        lat0 = 12.0 + (lat_t - 12.0) * u
        if t < 3.4:
            R = 360 + 40 * (t / 3.4)
        else:
            v = clamp((t - 3.4) / (self.T_GLOBE - 3.4), 0, 1)
            v = v * v * (3 - 2 * v) * 0.6 + v * v * 0.4
            R = 400 * (self.R_end / 400) ** v
        ccy = 1010 - 50 * clamp((t - 3.4) / 2.8, 0, 1)
        return lat0, lon0, R, 540.0, ccy

    # ---- captions
    def build_captions(self):
        groups, cur = [], []
        for i, w in enumerate(self.words):
            txt = w["w"].upper()
            if cur:
                prev = self.words[cur[-1]]
                gap = w["t"] - (prev["t"] + prev["d"])
                chars = sum(len(self.words[j]["w"]) + 1 for j in cur) + len(txt)
                if len(cur) >= 3 or gap > 0.38 or chars > 17:
                    groups.append(cur)
                    cur = []
            cur.append(i)
        if cur:
            groups.append(cur)
        self.groups = groups
        self.gstart = [self.words[g[0]]["t"] for g in groups]
        self.cap_cache = {}
        self.f_cap = font(ANTON, 104)

    def caption_img(self, gi, active):
        key = (gi, active)
        if key in self.cap_cache:
            return self.cap_cache[key]
        g = self.groups[gi]
        size = 104
        while True:
            f = font(ANTON, size)
            parts = [self.words[j]["w"].upper() for j in g]
            widths = [f.getlength(p) for p in parts]
            spw = f.getlength(" ")
            total = sum(widths) + spw * (len(parts) - 1)
            if total < 940 or size < 60:
                break
            size -= 6
        imgs = []
        for j, p in zip(g, parts):
            col = (255, 222, 0, 255) if j == active else (255, 255, 255, 255)
            imgs.append(text_img(p, f, fill=col, stroke=9, shadow=6))
        hgt = max(i.height for i in imgs)
        wid = sum(i.width for i in imgs) - 18 * (len(imgs) - 1) + int(spw * 0.55) * (len(imgs) - 1)
        out = Image.new("RGBA", (wid, hgt), (0, 0, 0, 0))
        x = 0
        for im in imgs:
            out.alpha_composite(im, (x, (hgt - im.height) // 2))
            x += im.width - 18 + int(spw * 0.55)
        self.cap_cache[key] = out
        return out

    # ---- cards
    def build_cards(self):
        cards = []
        start = 0
        for trig, title, sub in self.s["cards"]:
            nt = norm(trig)
            hit = None
            # cards follow narration order: search after the previous card,
            # exact word match first, then substring (edge-tts sometimes merges tokens)
            for i in range(start, len(self.words)):
                if norm(self.words[i]["w"]) == nt:
                    hit = i
                    break
            if hit is None:
                for i in range(start, len(self.words)):
                    if nt in norm(self.words[i]["w"]).split() or nt in norm(self.words[i]["w"]):
                        hit = i
                        break
            if hit is None:
                print("  WARN card trigger not found:", trig)
                continue
            start = hit + 1
            cards.append((self.words[hit]["t"], title, sub))
        cards.sort()
        self.cards = []
        for k, (t, title, sub) in enumerate(cards):
            end = min(t + 4.2, cards[k + 1][0] - 0.15) if k + 1 < len(cards) else t + 4.2
            end = min(end, self.D - END_CARD)
            self.cards.append((t, end, self.card_img(title, sub)))

    def card_img(self, title, sub):
        ft = font(ANTON, 66)
        fs = font(MONT, 36, 700)
        ti = text_img(title, ft, stroke=0)
        si = text_img(sub, fs, fill=(235, 235, 235, 255)) if sub else None
        w = max(ti.width, si.width if si else 0) + 70
        h = ti.height + (si.height if si else 0) + 34
        im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        d.rounded_rectangle((0, 0, w - 1, h - 1), radius=18, fill=(10, 12, 18, 200))
        d.rounded_rectangle((0, 0, 14, h - 1), radius=7, fill=(232, 36, 44, 255))
        im.alpha_composite(ti, (38, 12))
        if si:
            im.alpha_composite(si, (40, 12 + ti.height - 6))
        return im

    # ---- static layers
    def make_vignette(self):
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        dx = (xx - W / 2) / (W / 2)
        dy = (yy - H / 2) / (H / 2)
        r = np.sqrt(dx * dx * 0.9 + dy * dy * 0.75)
        a = np.clip((r - 0.55) / 0.75, 0, 1) ** 1.6 * 175
        top = np.clip(1 - yy / 380, 0, 1) ** 1.5 * 120
        bot = np.clip((yy - (H - 520)) / 520, 0, 1) ** 1.5 * 90
        a = np.clip(a + top + bot, 0, 220).astype(np.uint8)
        v = np.zeros((H, W, 4), np.uint8)
        v[..., 3] = a
        return Image.fromarray(v, "RGBA")

    def make_lut(self):
        x = np.arange(256) / 255.0
        y = x ** 1.12                                   # slightly richer mids
        y = np.where(y > 0.70, 0.70 + (y - 0.70) * 0.62, y)  # soft highlight shoulder
        y = np.clip((y - 0.42) * 1.08 + 0.42, 0, 1)
        lut = (y * 255).astype(np.uint8).tolist()
        return lut * 3

    # ---- overlays
    def screen(self, lat, lon, cx, cy, z):
        x, y = merc(lat, lon)
        k = 2 ** z
        return W / 2 + (x - cx) * k, H / 2 + (y - cy) * k

    def draw_states(self, ov, cx, cy, z, alpha):
        if alpha <= 0.01:
            return
        d = ImageDraw.Draw(ov)
        k = 2 ** z
        for name, rings in self.states.items():
            target = name == self.s["state"]
            for ring in rings:
                pts = np.empty_like(ring)
                pts[:, 0] = W / 2 + (ring[:, 0] - cx) * k
                pts[:, 1] = H / 2 + (ring[:, 1] - cy) * k
                if pts[:, 0].max() < -50 or pts[:, 0].min() > W + 50 or pts[:, 1].max() < -50 or pts[:, 1].min() > H + 50:
                    continue
                pl = [tuple(p) for p in pts]
                if len(pl) < 3:
                    continue
                if target:
                    d.polygon(pl, fill=(235, 40, 40, int(42 * alpha)))
                    d.line(pl + [pl[0]], fill=(255, 70, 70, int(255 * alpha)), width=5, joint="curve")
                else:
                    d.line(pl + [pl[0]], fill=(255, 255, 255, int(110 * alpha)), width=2)

    def draw_pin(self, ov, x, y, t, t0, lift=0.0):
        if t < t0:
            return
        u = clamp((t - t0) / 0.55, 0, 1)
        drop = (1 - ease_out_back(u)) * -260 - lift
        d = ImageDraw.Draw(ov)
        if lift > 1:  # raised pin: stem down to the exact spot so the site stays visible
            d.line((x, y, x, y - lift), fill=(0, 0, 0, 140), width=6)
            d.line((x, y, x, y - lift), fill=(255, 255, 255, 235), width=3)
            d.ellipse((x - 7, y - 7, x + 7, y + 7), fill=(255, 255, 255, 255), outline=(232, 36, 44, 255), width=3)
        # pulse rings
        for ph in (0.0, 0.5):
            p = ((t - t0) / 1.6 + ph) % 1.0
            r = 18 + p * 90
            d.ellipse((x - r, y - r * 0.45, x + r, y + r * 0.45), outline=(255, 60, 60, int(200 * (1 - p))), width=4)
        d.ellipse((x - 16, y - 6, x + 16, y + 6), fill=(0, 0, 0, 110))
        py = y + drop
        hr = 30
        cy = py - 68
        d.polygon([(x - hr * 0.78, cy + hr * 0.6), (x + hr * 0.78, cy + hr * 0.6), (x, py)], fill=(232, 36, 44, 255))
        d.ellipse((x - hr, cy - hr, x + hr, cy + hr), fill=(232, 36, 44, 255), outline=(255, 255, 255, 255), width=4)
        d.ellipse((x - 11, cy - 11, x + 11, cy + 11), fill=(255, 255, 255, 255))

    def label(self, ov, text, x, y, f, alpha, bg=(232, 36, 44)):
        if alpha <= 0.01:
            return
        ti = text_img(text, f)
        w, h = ti.width + 26, ti.height + 8
        im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        ImageDraw.Draw(im).rounded_rectangle((0, 0, w - 1, h - 1), radius=12, fill=bg + (230,))
        im.alpha_composite(ti, (13, 4))
        x = clamp(x, 20, W - 20 - w)
        paste_c(ov, im, x + w / 2, y, alpha)

    def draw_distance(self, ov, cx, cy, z, alpha):
        if alpha <= 0.01:
            return
        x1, y1 = self.screen(*self.city, cx, cy, z)
        x2, y2 = self.screen(*self.line_from, cx, cy, z)
        d = ImageDraw.Draw(ov)
        L = math.hypot(x2 - x1, y2 - y1)
        alpha *= clamp((L - 150) / 110, 0, 1)  # hide while city and pin overlap
        if alpha <= 0.01:
            return
        n = int(L / 26)
        for i in range(n):
            if i % 2:
                continue
            a = i / n
            b = min((i + 1) / n, 1)
            p = (x1 + (x2 - x1) * a, y1 + (y2 - y1) * a, x1 + (x2 - x1) * b, y1 + (y2 - y1) * b)
            d.line(p, fill=(0, 0, 0, int(160 * alpha)), width=10)
            d.line(p, fill=(255, 255, 255, int(255 * alpha)), width=5)
        d.ellipse((x1 - 13, y1 - 13, x1 + 13, y1 + 13), fill=(255, 255, 255, int(255 * alpha)), outline=(0, 0, 0, int(200 * alpha)), width=3)
        self.label(ov, self.s["city"]["name"], x1 + 22, y1 + 34, self.f_city, alpha, bg=(20, 24, 32))
        mi = haversine_mi(self.line_from, self.city)
        txt = self.s.get("dist_label") or (f"{mi:.0f} MILES" if mi >= 10 else f"{mi:.1f} MILES")
        di = text_img(txt, self.f_dist, stroke=6, shadow=4)
        paste_c(ov, di, (x1 + x2) / 2 + 70, (y1 + y2) / 2, alpha)

    def hud(self, ov, cx, cy, z, alpha):
        lat, lon = unmerc(cx, cy)
        alt_km = mpp(lat, z) * H / 1.1 / 1000
        alt = f"{alt_km:,.0f} KM" if alt_km >= 10 else f"{alt_km:.1f} KM"
        txt = f"{abs(lat):.4f}° {'N' if lat >= 0 else 'S'}   {abs(lon):.4f}° {'W' if lon < 0 else 'E'}   ALT {alt}"
        paste_c(ov, text_img(txt, self.f_hud, fill=(255, 255, 255, 235), stroke=3, stroke_fill=(0, 0, 0, 180)), W / 2, 252, alpha)

    def title(self, ov, t, alpha):
        if alpha <= 0.01:
            return
        s1 = text_img(self.s["place"], self.f_title, stroke=0)
        s2 = text_img(self.s["region"], font(MONT, 28, 700), fill=(255, 220, 220, 255))
        w = max(s1.width, s2.width) + 90
        h = s1.height + s2.height + 6
        im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        d.rounded_rectangle((0, 0, w - 1, h - 1), radius=22, fill=(232, 36, 44, 235))
        # mini pin icon
        d.ellipse((22, 26, 50, 54), fill=(255, 255, 255, 255))
        d.polygon([(25, 46), (47, 46), (36, 70)], fill=(255, 255, 255, 255))
        d.ellipse((31, 35, 41, 45), fill=(232, 36, 44, 255))
        im.alpha_composite(s1, (66, 2))
        im.alpha_composite(s2, (68, s1.height - 8))
        u = ease((t - 6.2) / 0.5)
        paste_c(ov, im, W / 2, 150 - (1 - u) * 60, alpha * u)

    def hook(self, ov, t):
        if t > 3.6:
            return
        lines = self.s["hook"]
        f = font(ANTON, 118)
        for i, line in enumerate(lines):
            t0 = 0.15 + i * 0.28
            if t < t0:
                continue
            u = clamp((t - t0) / 0.25, 0, 1)
            sc = 0.6 + 0.4 * ease_out_back(u)
            fade = 1.0 - clamp((t - 3.2) / 0.4, 0, 1)
            col = (255, 222, 0, 255) if i == len(lines) - 1 else (255, 255, 255, 255)
            im = text_img(line, f, fill=col, stroke=10, shadow=8)
            if im.width > 1000:
                im = im.resize((1000, int(im.height * 1000 / im.width)), Image.BILINEAR)
            paste_c(ov, im, W / 2, 330 + i * 150, fade * u, sc)

    def end_card(self, base, t):
        t0 = self.D - END_CARD
        if t < t0:
            return base
        u = ease((t - t0) / 0.45)
        dark = Image.new("RGBA", (W, H), (0, 0, 0, int(150 * u)))
        base.alpha_composite(dark)
        f1 = font(ANTON, 200)
        f2 = font(ANTON, 72)
        a = text_img("FOLLOW", f1, fill=(255, 222, 0, 255), stroke=12, shadow=8)
        b = text_img("FOR MORE PLACES", f2, stroke=8, shadow=6)
        c = text_img("YOU'RE NOT ALLOWED TO SEE", f2, fill=(255, 90, 90, 255), stroke=8, shadow=6)
        sc = 0.7 + 0.3 * ease_out_back(clamp((t - t0) / 0.4, 0, 1))
        paste_c(base, a, W / 2, 760, u, sc)
        paste_c(base, b, W / 2, 940, u)
        paste_c(base, c, W / 2, 1030, u)
        return base

    # ---- frame
    def frame(self, t):
        TG = self.T_GLOBE
        fade0 = TG - 0.55
        if t < TG:
            lat0, lon0, R, ccx, ccy = self.globe_state(t)
            g = self.globe.render(lat0, lon0, R, ccx, ccy)
            if t > fade0:
                z = z_for_R(R, lat0)
                cx, cy = merc(lat0, lon0)
                m = render_map(self.tiles, cx, cy, z).point(self.lut)
                base = Image.blend(g, m, ease((t - fade0) / (TG - fade0)))
            else:
                base = g
            base = base.convert("RGBA")
            ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            # target state outline on globe
            if t > 1.0:
                d = ImageDraw.Draw(ov)
                a = clamp((t - 1.0) / 0.8, 0, 1) * (1 - clamp((t - fade0) / 0.4, 0, 1))
                for ring in self.states.get(self.s["state"], []):
                    pts = []
                    for wx, wy in ring[::2]:
                        la, lo = unmerc(wx, wy)
                        x, y, vis = globe_project(la, lo, lat0, lon0, R, ccx, ccy)
                        if vis:
                            pts.append((x, y))
                    if len(pts) > 2:
                        d.polygon(pts, fill=(235, 40, 40, int(90 * a)), outline=(255, 80, 80, int(255 * a)))
                px, py, vis = globe_project(*self.site, lat0, lon0, R, ccx, ccy)
                if vis and t > 2.2:
                    self.draw_pin(ov, px, py, t, 2.2)
            base.alpha_composite(self.vignette)
            base.alpha_composite(ov)
            self.hook(base, t)
            if t > fade0:
                self.title(base, t, 1.0)
            return base.convert("RGB")

        cx, cy, z = self.cam(t)
        base = render_map(self.tiles, cx, cy, z).point(self.lut).convert("RGBA")
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        st_alpha = clamp((10.4 - z) / 1.0, 0, 1)  # low-res borders: only at regional zoom
        self.draw_states(ov, cx, cy, z, st_alpha)
        dist_a = clamp((t - 8.2) / 0.6, 0, 1) * (1 - clamp((t - 13.6) / 0.6, 0, 1))
        self.draw_distance(ov, cx, cy, z, dist_a)
        px, py = self.screen(*self.site, cx, cy, z)
        lift = clamp((z - (self.s["site_zoom"] - 1.2)) / 0.8, 0, 1) * 110
        self.draw_pin(ov, px, py, t, 2.2, lift)
        lab_a = clamp((t - 12.5) / 0.5, 0, 1) * (1 - clamp((t - (self.D - END_CARD)) / 0.3, 0, 1))
        self.label(ov, self.s["place"], px + 44, py - 70 - lift, self.f_label, lab_a)
        base.alpha_composite(self.vignette)
        base.alpha_composite(ov)
        endfade = 1 - clamp((t - (self.D - END_CARD)) / 0.3, 0, 1)
        self.title(base, t, endfade)
        self.hud(base, cx, cy, z, endfade)
        paste_c(base, self.attr_img, W / 2, 292, 0.9 * endfade)
        # cards
        for (c0, c1, im) in self.cards:
            if c0 <= t <= c1 + 0.3:
                u = ease((t - c0) / 0.28)
                out = ease((t - c1) / 0.3)
                x = 60 + im.width / 2 - (1 - u) * 600 - out * 700
                paste_c(base, im, x, 420 + im.height / 2, u * (1 - out))
        base = self.end_card(base, t)
        return base.convert("RGB")

    def draw_captions(self, img, t):
        if t >= self.D - END_CARD + 0.1:
            return img
        gi = None
        for i, st in enumerate(self.gstart):
            if st <= t + 0.03:
                gi = i
            else:
                break
        if gi is None:
            return img
        g = self.groups[gi]
        last = self.words[g[-1]]
        if t > last["t"] + last["d"] + 0.6 and (gi + 1 >= len(self.groups) or True):
            if gi + 1 < len(self.groups) and self.gstart[gi + 1] - (last["t"] + last["d"]) > 0.6:
                return img
        active = g[0]
        for j in g:
            if self.words[j]["t"] <= t + 0.03:
                active = j
        cap = self.caption_img(gi, active)
        pop = 0.86 + 0.14 * ease_out_back(clamp((t - self.gstart[gi]) / 0.13, 0, 1))
        rgba = img.convert("RGBA")
        paste_c(rgba, cap, W / 2, 1265, 1.0, pop)
        return rgba.convert("RGB")

    # ---- prefetch
    def prefetch(self):
        keys = set()
        n = int(self.D * FPS)
        for i in range(0, n, 2):
            t = i / FPS
            if t < self.T_GLOBE - 0.6:
                continue
            if t < self.T_GLOBE:
                lat0, lon0, R, _, _ = self.globe_state(t)
                cx, cy = merc(lat0, lon0)
                z = z_for_R(R, lat0)
            else:
                cx, cy, z = self.cam(t)
            L, s, (wx, wy, hw, hh, x0, y0, x1, y1) = view_tiles(cx, cy, z)
            k = 2 ** L
            for tx in range(x0, x1 + 1):
                for ty in range(y0, y1 + 1):
                    if 0 <= ty < k:
                        keys.add((L, tx % k, ty))
        self.tiles.prefetch(sorted(keys))

    # ---- audio
    def audio(self, path):
        sr = 44100
        n = int((self.D + 0.5) * sr)
        t = np.arange(n) / sr
        rng = np.random.default_rng(3)
        # dark drone: A minor-ish pad with slow beating
        music = np.zeros(n)
        for f, a in ((55.0, 0.32), (82.41, 0.22), (110.0, 0.16), (130.81, 0.10), (164.81, 0.07)):
            lfo = 0.65 + 0.35 * np.sin(2 * np.pi * (0.05 + f / 4000) * t + f)
            music += a * lfo * (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * (f * 1.003) * t))
        # wind noise (lowpassed)
        noise = rng.standard_normal(n)
        k = 400
        wind = np.convolve(noise, np.ones(k) / k, mode="same") * 6
        wind *= 0.5 + 0.5 * np.sin(2 * np.pi * 0.07 * t) ** 2
        music += wind * 0.6
        # slow heartbeat pulse
        beat = np.zeros(n)
        period = 1.6
        for bt in np.arange(4.0, self.D - END_CARD, period):
            i0 = int(bt * sr)
            m = min(n - i0, int(0.35 * sr))
            tt = np.arange(m) / sr
            beat[i0:i0 + m] += np.sin(2 * np.pi * 48 * tt) * np.exp(-tt * 12) * 0.9
        music += beat
        fade = np.clip(t / 1.5, 0, 1) * np.clip((self.D + 0.4 - t) / 1.2, 0, 1)
        music *= fade
        sfx = np.zeros(n)
        def whoosh(t0, dur, amp):
            i0, m = int(t0 * sr), int(dur * sr)
            m = min(m, n - i0)
            nz = rng.standard_normal(m)
            env = np.sin(np.pi * np.linspace(0, 1, m)) ** 2
            kk = np.linspace(60, 6, m).astype(int)
            cs = np.cumsum(np.concatenate([[0], nz]))
            idx = np.arange(m)
            lo = np.clip(idx - kk, 0, m)
            sm = (cs[idx + 1] - cs[lo]) / np.maximum(idx + 1 - lo, 1)
            sfx[i0:i0 + m] += sm * env * amp
        def boom(t0, amp):
            i0 = int(t0 * sr)
            m = min(int(1.6 * sr), n - i0)
            tt = np.arange(m) / sr
            f = 70 * np.exp(-tt * 1.5) + 30
            sfx[i0:i0 + m] += np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-tt * 2.6) * amp
        whoosh(3.3, 3.0, 2.6)
        boom(self.T_GLOBE - 0.05, 0.9)
        whoosh(10.2, 2.4, 1.4)
        whoosh(12.0, 4.2, 1.8)
        boom(16.0, 0.45)
        whoosh(self.tmid - 0.5, 2.6, 1.2)
        whoosh(self.tmid + 2.6, 3.0, 1.2)
        for (c0, _, _) in self.cards:
            i0 = int(c0 * sr)
            m = min(int(0.09 * sr), n - i0)
            tt = np.arange(m) / sr
            sfx[i0:i0 + m] += np.sin(2 * np.pi * 1400 * tt) * np.exp(-tt * 60) * 0.35
        boom(self.D - END_CARD, 0.7)
        mix = music * 0.11 + sfx * 0.16
        mix = np.clip(mix, -1, 1)
        pcm = (mix * 32767).astype(np.int16)
        with wave.open(path, "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(sr)
            wf.writeframes(pcm.tobytes())

    # ---- full render
    def render(self, out_path):
        print(f"[{self.s['id']}] duration {self.D:.2f}s", flush=True)
        self.prefetch()
        bed = os.path.join(self.work, "bed.wav")
        self.audio(bed)
        voice = os.path.join(self.work, "voice.mp3")
        cmd = [FFMPEG, "-y", "-loglevel", "error",
               "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
               "-i", voice, "-i", bed,
               "-filter_complex",
               f"[1:a]adelay={int(VOICE_DELAY*1000)}|{int(VOICE_DELAY*1000)},volume=1.6[v];"
               f"[2:a]volume=1.0[b];[v][b]amix=inputs=2:duration=longest:normalize=0,"
               f"loudnorm=I=-14:TP=-1.5:LRA=11[a]",
               "-map", "0:v", "-map", "[a]",
               "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
               "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-t", f"{self.D:.3f}",
               "-movflags", "+faststart", out_path]
        p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        n = int(round(self.D * FPS))
        for i in range(n):
            t = i / FPS
            img = self.frame(t)
            img = self.draw_captions(img, t)
            p.stdin.write(img.tobytes())
            if i % 150 == 0:
                print(f"  [{self.s['id']}] frame {i}/{n}", flush=True)
        p.stdin.close()
        p.wait()
        print(f"[{self.s['id']}] done -> {out_path}", flush=True)

def main():
    sid = sys.argv[1]
    sh = Short(sid)
    if "--preview" in sys.argv:
        ts = [float(x) for x in sys.argv[sys.argv.index("--preview") + 1].split(",")]
        sh.prefetch()
        ims = []
        for t in ts:
            im = sh.draw_captions(sh.frame(t), t)
            ims.append(im.resize((360, 640)))
        sheet = Image.new("RGB", (360 * len(ims), 640))
        for i, im in enumerate(ims):
            sheet.paste(im, (i * 360, 0))
        outp = os.path.join(sh.work, "preview.jpg")
        sheet.save(outp, quality=88)
        print("preview ->", outp, "duration", round(sh.D, 2))
        return
    os.makedirs(os.path.join(WS, "out"), exist_ok=True)
    out = os.path.join(ROOT, "out", f"{sid}.mp4")
    sh.render(out)

if __name__ == "__main__":
    sys.exit("render.py is a helper library. Render a map Short with:  python geo_render2.py specs/<id>.json")
