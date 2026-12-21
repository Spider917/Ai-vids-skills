"""High-energy geography Short renderer (v2).
Adds: spinning-globe intro/outro loop, stamp text + screen shake, zoom kicks,
true-size shape dragging over the sphere (with ghost + trail), continents,
count-up badges, music/SFX mix.

usage:
  python geo_render2.py geo/map_lies.json --preview 1,5,9
  python geo_render2.py geo/map_lies.json
"""
import json, math, os, sys, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render as R
import geo_render as G
from render import W, H, FPS, merc, clamp, ease, smoother, ease_out_back, text_img, paste_c, font, render_map, view_tiles
from shapely.geometry import Polygon, MultiPolygon
from shapely.ops import unary_union

ROOT = R.ROOT
LEAD = 0.15
TAIL = 1.15
def _sfx_dir():
    """user's own sounds in WORKSPACE/sfx win; else the generated set in WORKSPACE/cache/sfx (sfxgen.py)"""
    own = os.path.join(R.WS, "sfx")
    if os.path.isdir(own) and os.listdir(own):
        return own
    gen = os.path.join(R.WS, "cache", "sfx")
    if not os.path.exists(os.path.join(gen, "music_geo.wav")):
        import sfxgen
        sfxgen.make_all(gen)
    return gen


SFX_DIR = None  # resolved lazily in audio()
YELLOW = (255, 226, 40)

# ------------------------------------------------------------------ sphere helpers
def ll2v(lon, lat):
    lo, la = np.radians(lon), np.radians(lat)
    return np.stack([np.cos(la) * np.cos(lo), np.cos(la) * np.sin(lo), np.sin(la)], -1)

def v2ll(v):
    lat = np.degrees(np.arcsin(np.clip(v[..., 2], -1, 1)))
    lon = np.degrees(np.arctan2(v[..., 1], v[..., 0]))
    return lon, lat

def rot_matrix(a, b, frac):
    """rotation taking unit vector a toward b by fraction frac of the angle."""
    axis = np.cross(a, b)
    s = np.linalg.norm(axis)
    if s < 1e-9:
        return np.eye(3)
    axis /= s
    ang = math.atan2(s, float(np.dot(a, b))) * frac
    K = np.array([[0, -axis[2], axis[1]], [axis[2], 0, -axis[0]], [-axis[1], axis[0], 0]])
    return np.eye(3) + math.sin(ang) * K + (1 - math.cos(ang)) * (K @ K)

def merc_arr(lon, lat):
    lat = np.clip(lat, -85, 85)
    x = (lon + 180.0) / 360.0 * 256.0
    s = np.sin(np.radians(lat))
    y = (0.5 - np.log((1 + s) / (1 - s)) / (4 * math.pi)) * 256.0
    return np.stack([x, y], -1)

def geom_to_polys(g):
    if isinstance(g, Polygon):
        return [g]
    if isinstance(g, MultiPolygon):
        return list(g.geoms)
    return [p for p in getattr(g, "geoms", []) if isinstance(p, Polygon)]

# ------------------------------------------------------------------ audio helpers
def load_audio(path, sr=44100):
    raw = subprocess.run([R.FFMPEG, "-v", "error", "-i", path, "-f", "s16le", "-ac", "1", "-ar", str(sr), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0

class Shape:
    """A geographic shape (country/state/continent) in lon/lat, movable over the sphere."""
    def __init__(self, polys, simplify=0.0):
        self.rings = []        # list of (outer_lonlat Nx2, [holes])
        for p in polys:
            if simplify:
                p = p.simplify(simplify, preserve_topology=True)
            ext = np.array(p.exterior.coords)
            # drop pole / antimeridian cut points (Antarctica)
            keep = (np.abs(ext[:, 0]) < 179.99) & (ext[:, 1] > -89.9)
            ext = ext[keep] if keep.sum() > 3 else ext
            holes = [np.array(h.coords) for h in p.interiors]
            self.rings.append((ext, holes))
        allpts = np.concatenate([r[0] for r in self.rings])
        big = max(self.rings, key=lambda r: Polygon(r[0]).area if len(r[0]) > 3 else 0)[0]
        c = Polygon(big).centroid
        self.center = (c.y, c.x)    # lat, lon of the main part
        self.v = [(ll2v(e[:, 0], e[:, 1]), [ll2v(h[:, 0], h[:, 1]) for h in hs]) for e, hs in self.rings]

    def world(self, frac=0.0, to=None, ref_lon=None):
        """parts in world0 coords; if `to` given, rotated by `frac` toward target center."""
        if to is None or frac <= 0:
            M = np.eye(3)
        else:
            a = ll2v(np.array(self.center[1]), np.array(self.center[0]))
            b = ll2v(np.array(to[1]), np.array(to[0]))
            M = rot_matrix(a, b, frac)
            # keep north up (like thetruesize): spin around the new centre so local north stays north
            def north(v):
                lat = math.asin(clamp(float(v[2]), -1, 1)); lon = math.atan2(v[1], v[0])
                return np.array([-math.sin(lat) * math.cos(lon), -math.sin(lat) * math.sin(lon), math.cos(lat)])
            c = M @ a
            n1 = M @ north(a)
            n2 = north(c)
            ang = math.atan2(float(np.dot(c, np.cross(n1, n2))), float(np.dot(n1, n2)))
            K = np.array([[0, -c[2], c[1]], [c[2], 0, -c[0]], [-c[1], c[0], 0]])
            R2 = np.eye(3) + math.sin(ang) * K + (1 - math.cos(ang)) * (K @ K)
            M = R2 @ M
        # current center lon for unwrap
        a = ll2v(np.array(self.center[1]), np.array(self.center[0])) @ M.T
        clon = float(np.degrees(np.arctan2(a[1], a[0]))) if ref_lon is None else ref_lon
        parts = []
        for ev, hv in self.v:
            rings = []
            for vv in [ev] + hv:
                lon, lat = v2ll(vv @ M.T)
                # continuous unwrap along the ring
                d = (np.diff(lon) + 180) % 360 - 180
                lonu = lon[0] + np.concatenate([[0.0], np.cumsum(d)])
                close = (lon[0] - lonu[-1] + 180) % 360 - 180 + lonu[-1] - lonu[0]
                if abs(close) > 180:                      # ring encloses a pole -> open band
                    turn = 360.0 if close > 0 else -360.0
                    lonu = np.concatenate([lonu, lonu + turn])
                    lat = np.concatenate([lat, lat])
                    lonu = lonu + 360.0 * round((clon - lonu.mean()) / 360.0)
                    plat = -89.0 if lat.mean() < 0 else 89.0
                    lonu = np.concatenate([lonu, [lonu[-1], lonu[0]]])
                    lat = np.concatenate([lat, [plat, plat]])
                else:
                    lonu = lonu + 360.0 * round((clon - lonu.mean()) / 360.0)
                lon = lonu
                rings.append(merc_arr(lon, lat))
            parts.append(rings)
        return parts

class Geo2(G.Geo):
    def __init__(self, spec_path):
        _spec = json.load(open(spec_path, encoding="utf-8"))
        G.LEAD, G.TAIL = LEAD, _spec.get("tail", TAIL)
        super().__init__(spec_path)
        self.f_cap = font(G.MONT_I, 74, 800)
        self.f_stamp = font(R.ANTON, 150)
        self.f_badge2 = font(G.MONT_I, 120, 900)
        self.globe = R.Globe()
        self.build_shapes()
        self.intro = self.spec.get("intro", 1.0)
        self.outro_t = None
        for e in self.events:
            if "outro" in e:
                self.outro_t = e["t"] + e.get("delay", 0.0)

    # ---------------- shapes
    def build_shapes(self):
        import json as _j
        from shapely.geometry import shape as shp, box, Point
        res = self.spec.get("res", "50m")
        cfile = "countries10m.geojson" if res == "10m" else "countries.geojson"
        gj = _j.load(open(os.path.join(ROOT, "data", cfile), encoding="utf-8"))
        st = _j.load(open(os.path.join(ROOT, "data", "states.geojson"), encoding="utf-8"))
        self.shapes = {}
        self.geoms = {}
        for sid, d in self.spec["shapes"].items():
            if "poly" in d:                      # custom outline [[lon, lat], ...] when Natural Earth is too coarse
                from shapely.geometry import Polygon
                g = Polygon(d["poly"]).buffer(0)
            elif "country" in d:
                f = next(f for f in gj["features"] if f["properties"]["ADMIN"] == d["country"])
                g = shp(f["geometry"]).buffer(0)
                for extra in d.get("union", []):     # e.g. whole island of Cyprus = Cyprus + Northern Cyprus
                    f2 = next(f for f in gj["features"] if f["properties"]["ADMIN"] == extra)
                    g = g.union(shp(f2["geometry"]).buffer(0)).buffer(0.002).buffer(-0.002)
            elif "mapunit" in d:
                if not hasattr(self, "_mu"):
                    self._mu = _j.load(open(os.path.join(ROOT, "data", "mapunits10m.geojson"), encoding="utf-8"))
                f = next(f for f in self._mu["features"] if f["properties"].get("GEOUNIT") == d["mapunit"])
                g = shp(f["geometry"]).buffer(0)
            elif "state" in d:
                f = next(f for f in st["features"] if f["properties"]["name"] == d["state"] and f["properties"]["admin"] == d.get("admin", "United States of America"))
                g = shp(f["geometry"]).buffer(0)
            elif "continent" in d:
                gs = [shp(f["geometry"]).buffer(0) for f in gj["features"] if f["properties"]["CONTINENT"] == d["continent"]
                      and f["properties"]["ADMIN"] not in d.get("exclude", [])]
                g = unary_union(gs).buffer(0.05).buffer(-0.05)
            if "clip" in d:
                g = g.intersection(box(*d["clip"]))
            if "pick" in d or "drop" in d:           # keep / remove single polygons by a [lat, lon] inside them (exclaves)
                parts_ = list(getattr(g, "geoms", [g]))
                if "pick" in d:
                    parts_ = [q for q in parts_ if any(q.contains(Point(p[1], p[0])) for p in d["pick"])]
                if "drop" in d:
                    parts_ = [q for q in parts_ if not any(q.contains(Point(p[1], p[0])) for p in d["drop"])]
                g = unary_union(parts_)
            for c in d.get("carve", []):
                g = g.difference(Point(c[1], c[0]).buffer(c[2]))
            if d.get("simplify"):
                g = g.simplify(d["simplify"], preserve_topology=True)
            self.geoms[sid] = g
            polys = [q for q in geom_to_polys(g) if q.area > d.get("min_area", 0.02)]
            self.shapes[sid] = Shape(polys, 0.0)
            self.shapes[sid].spec = d

    def shape_state(self, sid, t):
        """returns (parts_world, frac_moved, drag_event) at time t"""
        drag = None
        for e in self.events:
            if e.get("drag") == sid and e["t"] <= t + 5:
                if e["t"] <= t:
                    drag = e
        sh = self.shapes[sid]
        if drag is None:
            return sh.world(), 0.0, None
        u = clamp((t - drag["t"]) / drag.get("dur", 1.6), 0, 1)
        frac = smoother(u)
        parts = sh.world(frac, drag["to"])
        if drag.get("scale", 1.0) != 1.0 and frac > 0:   # shrink/grow while moving (shape-twin overlays)
            k = 1 + (drag["scale"] - 1) * frac
            big = max(parts, key=lambda p: G.ring_area(p[0]))[0]
            bc = (big.min(0) + big.max(0)) / 2
            tc = np.array(merc_arr(np.array([drag["to"][1]]), np.array([drag["to"][0]]))).reshape(-1)[:2]
            c = bc * (1 - frac) + tc * frac
            parts = [[c + (r - c) * k for r in p] for p in parts]
        return parts, frac, drag

    # ---------------- drawing a shape (flag or colour fill)
    def draw_parts(self, base, parts, t, t0, alpha=1.0, iso=None, color=None, lift=9, pop=True):
        age = t - t0
        sc = (0.82 + 0.18 * ease_out_back(clamp(age / 0.38, 0, 1))) if pop else 1.0
        a_in = clamp(age / 0.2, 0, 1) * alpha
        if a_in <= 0.01:
            return None
        big = max(parts, key=lambda p: G.ring_area(p[0]))
        bx0, by0 = big[0].min(0)
        bx1, by1 = big[0].max(0)
        ccx, ccy = (bx0 + bx1) / 2, (by0 + by1) / 2
        if sc != 1.0:
            parts = [[np.column_stack([ccx + (r[:, 0] - ccx) * sc, ccy + (r[:, 1] - ccy) * sc]) for r in p] for p in parts]
            bx0, bx1 = ccx + (bx0 - ccx) * sc, ccx + (bx1 - ccx) * sc
            by0, by1 = ccy + (by0 - ccy) * sc, ccy + (by1 - ccy) * sc
        allpts = np.concatenate([p[0] for p in parts])
        x0, y0 = np.floor(allpts.min(0)).astype(int) - 30
        x1, y1 = np.ceil(allpts.max(0)).astype(int) + 30
        x0, y0, x1, y1 = max(x0, 0), max(y0, 0), min(x1, W), min(y1, H)
        if x1 - x0 < 2 or y1 - y0 < 2:
            return (ccx, ccy)
        cw, ch = x1 - x0, y1 - y0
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
        if iso:
            fl = self.flag_img(iso)
            fh_, fw_ = fl.shape[:2]
            yy, xx = np.mgrid[0:ch, 0:cw].astype(np.float32)
            fw, fh = max(bx1 - bx0, 8.0), max(by1 - by0, 8.0)
            u = (xx + x0 - bx0) / fw
            v = (yy + y0 + lift - by0) / fh
            ph = 2 * math.pi * (u * 1.4 + v * 0.35 - t * 0.75)
            u2 = u + 0.012 * np.sin(2 * math.pi * (v * 1.2 - t * 0.9))
            v2 = v + 0.02 * np.sin(ph)
            ui = (np.mod(u2, 1.0) * (fw_ - 1)).astype(np.int32)
            vi = (np.mod(v2, 1.0) * (fh_ - 1)).astype(np.int32)
            tex = fl[vi, ui].astype(np.float32)
            shade = 1.0 + 0.16 * np.sin(ph) + 0.06 * np.sin(ph * 0.5 + 1.3)
            tex = np.clip(tex * shade[..., None], 0, 255).astype(np.uint8)
            fill = Image.fromarray(tex, "RGB").convert("RGBA")
            fa = 1.0
        else:
            yy = np.linspace(1.08, 0.85, ch, dtype=np.float32)[:, None, None]
            arr = np.ones((ch, cw, 3), np.float32) * np.array(color, np.float32) * yy
            fill = Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), "RGB").convert("RGBA")
            fa = getattr(self, "_opacity", 0.82)
        fill.putalpha(mask.point(lambda q: int(q * a_in * fa)))
        sh = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        sh.putalpha(mask.filter(ImageFilter.GaussianBlur(9)).point(lambda q: int(q * 0.55 * a_in)))
        base.alpha_composite(sh, (int(x0 + 4), int(y0 + 10 + lift)))
        base.alpha_composite(fill, (x0, y0))
        glow = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        gd = ImageDraw.Draw(glow)
        ld_layer = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
        ld = ImageDraw.Draw(ld_layer)
        for p in parts:
            pts = [tuple(q) for q in (p[0] - [x0, y0 + lift])]
            if len(pts) > 2:
                gd.line(pts + [pts[0]], fill=YELLOW + (int(255 * a_in),), width=9, joint="curve")
                ld.line(pts + [pts[0]], fill=(255, 245, 150, int(255 * a_in)), width=3, joint="curve")
        gb = glow.filter(ImageFilter.GaussianBlur(7))
        base.alpha_composite(gb, (x0, y0))
        base.alpha_composite(gb, (x0, y0))
        base.alpha_composite(ld_layer, (x0, y0))
        return (ccx, ccy - lift)

    def ghost(self, base, parts, alpha):
        if alpha <= 0.01:
            return
        lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(lay)
        for p in parts:
            pts = p[0]
            if len(pts) < 3:
                continue
            d.polygon([tuple(q) for q in pts], fill=(255, 255, 255, int(45 * alpha)))
            # dashed outline
            seg = np.diff(np.vstack([pts, pts[:1]]), axis=0)
            L = np.hypot(seg[:, 0], seg[:, 1])
            acc = 0.0
            for i in range(len(seg)):
                if int(acc / 14) % 2 == 0:
                    d.line((tuple(pts[i]), tuple(pts[i] + seg[i])), fill=(255, 255, 255, int(230 * alpha)), width=4)
                acc += L[i]
        base.alpha_composite(lay)

    def trail(self, base, p0, p1, alpha):
        if alpha <= 0.01:
            return
        d = ImageDraw.Draw(base)
        mx, my = (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2
        dx, dy = p1[0] - p0[0], p1[1] - p0[1]
        L = math.hypot(dx, dy)
        if L < 30:
            return
        cx_, cy_ = mx - dy * 0.25, my + dx * 0.25
        pts = [((1 - s) ** 2 * p0[0] + 2 * (1 - s) * s * cx_ + s * s * p1[0],
                (1 - s) ** 2 * p0[1] + 2 * (1 - s) * s * cy_ + s * s * p1[1]) for s in np.linspace(0, 1, 40)]
        for i in range(0, 39, 2):
            d.line((pts[i], pts[i + 1]), fill=(0, 0, 0, int(140 * alpha)), width=10)
            d.line((pts[i], pts[i + 1]), fill=(255, 255, 255, int(255 * alpha)), width=6)
        ax, ay = pts[-1]
        bx, by = pts[-4]
        ang = math.atan2(ay - by, ax - bx)
        hs = 30
        head = [(ax + math.cos(ang) * 8, ay + math.sin(ang) * 8),
                (ax - math.cos(ang - 0.5) * hs, ay - math.sin(ang - 0.5) * hs),
                (ax - math.cos(ang + 0.5) * hs, ay - math.sin(ang + 0.5) * hs)]
        d.polygon(head, fill=(255, 255, 255, int(255 * alpha)), outline=(0, 0, 0, int(160 * alpha)))

    def stamp(self, base, text, t, t0, t1, color=(235, 30, 40)):
        age = t - t0
        a = clamp(age / 0.08, 0, 1) * (1 - clamp((t - t1) / 0.25, 0, 1))
        if a <= 0.01:
            return
        sc = 1.0 + 1.4 * (1 - ease(age / 0.18))
        lines = text.split("|")
        for i, ln in enumerate(lines):
            im = text_img(ln, self.f_stamp, fill=color + (255,), stroke=10, stroke_fill=(255, 255, 255, 255), shadow=10)
            if im.width > 1010:
                im = im.resize((1010, int(im.height * 1010 / im.width)), Image.BILINEAR)
            im = im.rotate(-6, resample=Image.BICUBIC, expand=True)
            paste_c(base, im, W / 2, 470 + i * 165, a, sc)

    def badge2(self, base, e, t):
        t0 = e["t"]
        t1 = t0 + e.get("hold", 2.2)
        age = t - t0
        a = clamp(age / 0.1, 0, 1) * (1 - clamp((t - t1) / 0.25, 0, 1))
        if a <= 0.01:
            return
        txt = e["badge2"]
        if "count" in e:
            c0, c1 = e["count"]
            v = c0 + (c1 - c0) * ease(age / 0.7)
            txt = txt.replace("{n}", f"{v:,.0f}")
        im = text_img(txt, self.f_badge2, fill=YELLOW + (255,), stroke=9, stroke_fill=(0, 0, 0, 255), shadow=10)
        if im.width > 1000:
            im = im.resize((1000, int(im.height * 1000 / im.width)), Image.BILINEAR)
        sc = 0.5 + 0.5 * ease_out_back(clamp(age / 0.32, 0, 1))
        wob = math.sin(age * 9) * 2.5 * (1 - clamp(age / 1.2, 0, 1))
        im = im.rotate(wob - 3, resample=Image.BICUBIC, expand=True)
        paste_c(base, im, W / 2, e.get("y", 560), a, sc)

    def width_bar(self, base, x0, x1, y, text, a, color=(255, 255, 255)):
        if a <= 0.01:
            return
        d = ImageDraw.Draw(base)
        for (xa, xb) in ((x0, x1),):
            d.line((xa, y, xb, y), fill=(0, 0, 0, int(160 * a)), width=10)
            d.line((xa, y, xb, y), fill=color + (int(255 * a),), width=5)
            for xx in (xa, xb):
                d.line((xx, y - 18, xx, y + 18), fill=color + (int(255 * a),), width=5)
        im = text_img(text, self.f_meas, fill=color + (255,), stroke=5, stroke_fill=(0, 0, 0, 230), shadow=4)
        paste_c(base, im, clamp((x0 + x1) / 2, 200, W - 200), y - 42, a)

    # ---------------- coastlines / arrows / crying face
    def coast_lines(self, name):
        cache = getattr(self, "_coast_cache", None)
        if cache is None:
            cache = self._coast_cache = {}
            owners = {}
            for adm, c in self.C.items():
                for poly in c["raw"]:
                    for p in poly[0]:
                        owners.setdefault((round(p[0], 3), round(p[1], 3)), set()).add(adm)
            self._owners = owners
        if name in cache:
            return cache[name]
        A = self.C[name]
        lines = []
        for pi, poly in enumerate(A["raw"]):
            ring, wring = poly[0], A["parts"][pi][0]
            cur_w, cur_ll = [], []
            for i, p in enumerate(ring):
                if self._owners.get((round(p[0], 3), round(p[1], 3)), set()) <= {name}:
                    cur_w.append(wring[i]); cur_ll.append(p)
                else:
                    if len(cur_w) > 1:
                        lines.append((np.array(cur_w), np.array(cur_ll)))
                    cur_w, cur_ll = [], []
            if len(cur_w) > 1:
                lines.append((np.array(cur_w), np.array(cur_ll)))
        cache[name] = lines
        return lines

    def draw_coast(self, base, e, t, cx, cy, z, alpha):
        age = t - e["t"]
        a = clamp(age / 0.15, 0, 1) * alpha
        if a <= 0.01:
            return
        k = 2 ** z
        if "polyline" in e:
            ll = np.array([[q[1], q[0]] for q in e["polyline"]], np.float64)
            lines = [(merc_arr(ll[:, 0], ll[:, 1]), ll)]
        else:
            lines = self.coast_lines(e["coast"])
        if "lat_min" in e:
            sel = []
            for w, ll in lines:
                idx = np.where(ll[:, 1] >= e["lat_min"])[0]
                if len(idx) > 1:
                    runs = np.split(idx, np.where(np.diff(idx) > 1)[0] + 1)
                    sel += [(w[r], ll[r]) for r in runs if len(r) > 1]
            lines = sel
        grow = ease(age / e.get("grow", 0.8))
        col = tuple(e.get("color", [255, 80, 30]))
        width = e.get("width", 9)
        lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        d = ImageDraw.Draw(lay)
        crisp = []
        longest, lmax = None, 0
        for w, ll in lines:
            sh_ = round((cx - w[:, 0].mean()) / 256.0) * 256.0
            pts = np.column_stack([W / 2 + (w[:, 0] + sh_ - cx) * k, H / 2 + (w[:, 1] - cy) * k])
            if pts[:, 0].max() < -50 or pts[:, 0].min() > W + 50 or pts[:, 1].max() < -50 or pts[:, 1].min() > H + 50:
                continue
            n = max(2, int(len(pts) * grow))
            pl = [tuple(q) for q in pts[:n]]
            d.line(pl, fill=col + (int(255 * a),), width=width * 2, joint="curve")
            crisp.append(pl)
            L = float(np.hypot(*np.diff(pts, axis=0).T).sum())
            if L > lmax:
                lmax, longest = L, pts
        g = lay.filter(ImageFilter.GaussianBlur(e.get("blur", 9)))
        base.alpha_composite(g)
        base.alpha_composite(g)
        d2 = ImageDraw.Draw(base)
        core = tuple(e.get("core", [255, 235, 170]))
        for pl in crisp:
            d2.line(pl, fill=core + (int(255 * a),), width=max(3, width // 2), joint="curve")
        if e.get("text") and longest is not None:
            self.along_text(base, e["text"], longest, t, e["t"] + 0.2, alpha, offset=e.get("offset", 60))

    def arrow_anim(self, base, e, t, cx, cy, z, alpha):
        age = t - e["t"]
        if age < 0:
            return
        k = 2 ** z
        def sp(ll):
            x, y = merc(*ll)
            x += round((cx - x) / 256.0) * 256.0
            return (W / 2 + (x - cx) * k, H / 2 + (y - cy) * k)
        p0, p1 = sp(e["arrow"][0]), sp(e["arrow"][1])
        f = ease(age / e.get("dur", 0.7))
        cv = e.get("curve", 0.3)
        mx, my = (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2
        dx, dy = p1[0] - p0[0], p1[1] - p0[1]
        c = (mx - dy * cv, my + dx * cv)
        ss = np.linspace(0, max(f, 0.02), 40)
        pts = [((1 - q) ** 2 * p0[0] + 2 * (1 - q) * q * c[0] + q * q * p1[0],
                (1 - q) ** 2 * p0[1] + 2 * (1 - q) * q * c[1] + q * q * p1[1]) for q in ss]
        d = ImageDraw.Draw(base)
        col = tuple(e.get("color", [255, 255, 255]))
        d.line(pts, fill=(0, 0, 0, int(150 * alpha)), width=16, joint="curve")
        d.line(pts, fill=col + (int(255 * alpha),), width=10, joint="curve")
        if f > 0.15:
            ax, ay = pts[-1]
            bx, by = pts[-4]
            ang = math.atan2(ay - by, ax - bx)
            hs = 38
            head = [(ax + math.cos(ang) * 12, ay + math.sin(ang) * 12),
                    (ax - math.cos(ang - 0.55) * hs, ay - math.sin(ang - 0.55) * hs),
                    (ax - math.cos(ang + 0.55) * hs, ay - math.sin(ang + 0.55) * hs)]
            d.polygon(head, fill=col + (int(255 * alpha),), outline=(0, 0, 0, int(160 * alpha)))

    def cry(self, base, e, t, cx, cy, z, alpha):
        age = t - e["t"]
        if age < 0:
            return
        k = 2 ** z
        x, y = merc(*e["cry"])
        sx, sy = W / 2 + (x - cx) * k, H / 2 + (y - cy) * k
        s = ease_out_back(clamp(age / 0.3, 0, 1)) * e.get("scale", 1.0)
        if s <= 0.01:
            return
        d = ImageDraw.Draw(base)
        a = int(255 * alpha)
        for dx in (-48, 48):
            ex, ey = sx + dx * s, sy
            r = 40 * s
            d.ellipse((ex - r, ey - r, ex + r, ey + r), fill=(255, 255, 255, a), outline=(0, 0, 0, a), width=5)
            d.ellipse((ex - 17 * s, ey + 2 * s, ex + 17 * s, ey + 34 * s), fill=(0, 0, 0, a))
            sgn = -1 if dx < 0 else 1
            d.line((ex - 34 * s, ey - 52 * s - sgn * 10 * s, ex + 34 * s, ey - 52 * s + sgn * 10 * s),
                   fill=(30, 20, 10, a), width=int(9 * s) + 1)
            for j in range(3):
                ph = ((age * 1.4) + j / 3) % 1.0
                tx = ex + sgn * 30 * s
                ty = ey + 40 * s + ph * 140 * s
                tr = 11 * s
                ta = int(a * (1 - ph))
                d.ellipse((tx - tr, ty - tr, tx + tr, ty + tr * 1.4), fill=(90, 190, 255, ta), outline=(255, 255, 255, ta))
        mw = 50 * s
        d.arc((sx - mw, sy + 70 * s, sx + mw, sy + 130 * s), 200, 340, fill=(30, 20, 10, a), width=int(9 * s) + 1)

    def gap_points(self, a, b):
        cache = getattr(self, "_gap_cache", None)
        if cache is None:
            cache = self._gap_cache = {}
        if (a, b) not in cache:
            from shapely.ops import nearest_points
            pa, pb = nearest_points(self.geoms[a], self.geoms[b])
            cache[(a, b)] = ((pa.y, pa.x), (pb.y, pb.x))
        return cache[(a, b)]

    def draw_gap(self, base, e, t, cx, cy, z, alpha):
        age = t - e["t"]
        if age < 0:
            return
        k = 2 ** z
        pa, pb = e.get("points") or self.gap_points(*e["gap"])
        def sp(ll):
            x, y = merc(*ll)
            x += round((cx - x) / 256.0) * 256.0
            return np.array([W / 2 + (x - cx) * k, H / 2 + (y - cy) * k])
        a_, b_ = sp(pa), sp(pb)
        v = b_ - a_
        L = float(np.hypot(*v))
        if L < 2:
            return
        u = v / L
        mn = e.get("min_px", 60)          # make tiny gaps readable
        if L < mn:
            m = (a_ + b_) / 2
            a_, b_ = m - u * mn / 2, m + u * mn / 2
            L = mn
        f = ease(age / 0.5)
        m = (a_ + b_) / 2
        p0, p1 = m - (m - a_) * f, m + (b_ - m) * f
        d = ImageDraw.Draw(base)
        al = int(255 * alpha)
        d.line((tuple(p0), tuple(p1)), fill=(0, 0, 0, int(170 * alpha)), width=12)
        d.line((tuple(p0), tuple(p1)), fill=(255, 255, 255, al), width=6)
        nrm = np.array([-u[1], u[0]])
        for p in (p0, p1):
            d.line((tuple(p - nrm * 20), tuple(p + nrm * 20)), fill=(255, 255, 255, al), width=6)
            d.ellipse((p[0] - 9, p[1] - 9, p[0] + 9, p[1] + 9), fill=(255, 60, 60, al), outline=(255, 255, 255, al), width=3)
        # pulsing ring
        r = 30 + 40 * ((age * 1.3) % 1.0)
        d.ellipse((m[0] - r, m[1] - r, m[0] + r, m[1] + r), outline=(255, 226, 40, int(al * (1 - (age * 1.3) % 1.0))), width=5)
        if e.get("text") and f > 0.6:
            im = text_img(e["text"], self.f_badge2 if e.get("big") else self.f_meas, fill=(255, 226, 40, 255) if e.get("big") else (255, 255, 255, 255),
                          stroke=6, stroke_fill=(0, 0, 0, 235), shadow=5)
            off = e.get("offset", 80)
            sgn = 1 if nrm[1] >= 0 else -1
            pos = m + nrm * off * sgn * e.get("side", 1)
            paste_c(base, im, clamp(pos[0], im.width / 2 + 20, W - im.width / 2 - 20), clamp(pos[1], 360, H - 640),
                    clamp((f - 0.6) / 0.3, 0, 1) * alpha, 0.85 + 0.15 * ease_out_back(clamp((age - 0.3) / 0.3, 0, 1)))

    def draw_dashline(self, base, e, t, cx, cy, z, alpha):
        age = t - e["t"]
        if age < 0:
            return
        k = 2 ** z
        def sp(ll):
            x, y = merc(*ll)
            x += round((cx - x) / 256.0) * 256.0
            return np.array([W / 2 + (x - cx) * k, H / 2 + (y - cy) * k])
        a_, b_ = sp(e["dashline"][0]), sp(e["dashline"][1])
        f = ease(age / 0.6)
        b2 = a_ + (b_ - a_) * f
        n = int(np.hypot(*(b2 - a_)) / 22) + 1
        d = ImageDraw.Draw(base)
        col = tuple(e.get("color", [255, 226, 40]))
        for i in range(n):
            if i % 2:
                continue
            q0 = a_ + (b2 - a_) * (i / n)
            q1 = a_ + (b2 - a_) * (min(i + 1, n) / n)
            d.line((tuple(q0), tuple(q1)), fill=(0, 0, 0, int(160 * alpha)), width=11)
            d.line((tuple(q0), tuple(q1)), fill=col + (int(255 * alpha),), width=6)
        if e.get("label") and f > 0.5:
            im = text_img(e["label"], self.f_meas, fill=col + (255,), stroke=5, stroke_fill=(0, 0, 0, 230), shadow=4)
            im = im.rotate(90, expand=True, resample=Image.BICUBIC) if e.get("vertical") else im
            pos = a_ + (b_ - a_) * e.get("label_at", 0.25)
            paste_c(base, im, clamp(pos[0] + e.get("label_dx", 40), 80, W - 80), clamp(pos[1], 360, H - 640), alpha)

    # ---------------- camera extras
    def kick(self, t):
        z = 0.0
        for e in self.events:
            if e.get("kick") and t >= e["t"]:
                age = t - e["t"]
                z += e.get("kick_amt", 0.22) * (1 - math.exp(-age * 30)) * math.exp(-age * 2.2)
        return z

    def shake(self, t):
        sx = sy = 0.0
        for e in self.events:
            if e.get("shake") and t >= e["t"]:
                age = t - e["t"]
                amp = e.get("shake_amt", 22) * math.exp(-age * 7)
                sx += amp * math.sin(age * 63)
                sy += amp * math.cos(age * 51)
        return sx, sy

    # ---------------- frame
    def frame(self, t):
        # intro / outro globe
        g_amt = 0.0
        if self.intro > 0 and t < self.intro + 0.25:      # intro 0 = start straight on the bright map
            g_amt = 1 - clamp((t - self.intro) / 0.25, 0, 1)
        if self.outro_t is not None and t > self.outro_t:
            g_amt = max(g_amt, clamp((t - self.outro_t) / 0.35, 0, 1))
        cx, cy, z = self.cam(t)
        z += self.kick(t)
        base = None
        if g_amt < 1.0:
            base = render_map(self.tiles, cx, cy, z)
            base = ImageEnhance.Color(base).enhance(1.4)
            base = ImageEnhance.Contrast(base).enhance(1.08)
            base = base.convert("RGBA")
            base.alpha_composite(self.vignette)
            self.overlays(base, t, cx, cy, z)
        if g_amt > 0.0:
            if t < self.intro + 0.3:
                u = clamp(t / self.intro, 0, 1)
                lon0 = -20 + 520 * (1 - (1 - u) ** 3) - 520
                R_ = 330 * (1500 / 330) ** (u ** 3)
                lat0 = 25
            else:
                u = clamp((t - self.outro_t) / (self.D - self.outro_t), 0, 1)
                lon0 = -20 + 300 * u ** 2
                R_ = 1500 * (330 / 1500) ** min(1.0, u * 1.6)
                lat0 = 25
            gl = self.globe.render(lat0, lon0, R_, 540, 960).convert("RGBA")
            base = gl if base is None else Image.blend(base, gl, g_amt)
        # white flash at the cut
        fl = 0.0
        for tf in ([self.intro] if self.intro > 0 else []) + ([self.outro_t] if self.outro_t else []):
            fl = max(fl, 1 - clamp(abs(t - tf) / 0.12, 0, 1))
        for e in self.events:
            if e.get("flash") is True and t >= e["t"]:
                fl = max(fl, 1 - clamp((t - e["t"]) / 0.15, 0, 1))
        if fl > 0:
            base.alpha_composite(Image.new("RGBA", (W, H), (255, 255, 255, int(200 * fl))))
        # top layers
        for e in self.events:
            if "stamp" in e:
                self.stamp(base, e["stamp"], t, e["t"], e["t"] + e.get("hold", 2.0))
            if "badge2" in e:
                self.badge2(base, e, t)
        self.watermark(base, t)
        paste_c(base, self.attr_img, W / 2, H - 30, 1.0)
        self.caption(base, t)
        sx, sy = self.shake(t)
        if abs(sx) + abs(sy) > 0.5:
            sh = Image.new("RGBA", (W, H), (0, 0, 0, 255))
            sh.alpha_composite(base, (int(sx), int(sy)))
            base = sh
        return base.convert("RGB")

    def overlays(self, base, t, cx, cy, z):
        k = 2 ** z
        def scr(parts):
            out = []
            for p in parts:
                sh_ = round((cx - p[0][:, 0].mean()) / 256.0) * 256.0
                out.append([np.column_stack([W / 2 + (r[:, 0] + sh_ - cx) * k, H / 2 + (r[:, 1] - cy) * k]) for r in p])
            return out
        centers = {}
        # flash highlight of many shapes (hook)
        for e in self.events:
            if "flashshapes" in e and t >= e["t"]:
                end = self.scene_end(e["t"])
                fade = 1 - clamp((t - end) / 0.25, 0, 1)
                cols = [(255, 60, 60), (170, 80, 255), (60, 220, 120), (40, 200, 255), (255, 150, 30)]
                lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
                d = ImageDraw.Draw(lay)
                for i, sid in enumerate(e["flashshapes"]):
                    tk = e["t"] + i * 0.14
                    if t < tk:
                        continue
                    a = clamp((t - tk) / 0.08, 0, 1) * (0.6 + 0.4 * abs(math.sin((t - tk) * 6))) * fade
                    for p in scr(self.shapes[sid].world()):
                        pts = [tuple(q) for q in p[0]]
                        if len(pts) > 2:
                            d.polygon(pts, fill=cols[i % 5] + (int(225 * a),))
                            d.line(pts + [pts[0]], fill=(255, 255, 255, int(255 * a)), width=3)
                base.alpha_composite(lay)
        # shapes (dragged ones drawn last = on top)
        shows = [e for e in self.events if "show" in e and t >= e["t"]]
        shows.sort(key=lambda e: (1 if self.shape_state(e["show"], t)[2] is not None else 0, self.shapes[e["show"]].spec.get("z", 0)))
        for e in shows:
            sid = e["show"]
            end = self.scene_end(e["t"])
            if t >= end + 0.3:
                continue
            fade = 1 - clamp((t - end) / 0.25, 0, 1)
            for f2 in self.events:
                if f2.get("fade_flags") and e["t"] < f2["t"] <= t and self.scene_end(f2["t"]) == end:
                    fade *= 1 - 0.8 * clamp((t - f2["t"]) / 0.5, 0, 1)
            spec = self.shapes[sid].spec
            parts_w, frac, drag = self.shape_state(sid, t)
            clean = 1.0
            if drag is not None and drag.get("clean"):    # fade ghost + trail once the drag has landed
                clean = 1 - clamp((t - drag["t"] - drag.get("dur", 1.6)) / 0.4, 0, 1)
            if drag is not None:
                ga = clamp((t - drag["t"]) / 0.3, 0, 1) * fade * clean
                self.ghost(base, scr(self.shapes[sid].world()), ga)
            self._opacity = spec.get("opacity", 0.82)
            c = self.draw_parts(base, scr(parts_w), t, e["t"], fade * spec.get("alpha", 1.0), iso=spec.get("iso"), color=spec.get("color"),
                                lift=int(9 + (14 * math.sin(math.pi * frac) if drag else 0)))
            if c:
                centers[sid] = (c, fade, e)
            if drag is not None and 0 < frac and c:
                o = scr(self.shapes[sid].world())
                big0 = max(o, key=lambda p: G.ring_area(p[0]))[0]
                p0 = ((big0[:, 0].min() + big0[:, 0].max()) / 2, (big0[:, 1].min() + big0[:, 1].max()) / 2)
                if clean > 0.01:
                    self.trail(base, p0, c, fade * clean * clamp((t - drag["t"]) / 0.2, 0, 1))
        # width bars
        for e in self.events:
            if "widths" in e and t >= e["t"]:
                end = self.scene_end(e["t"])
                a = clamp((t - e["t"]) / 0.25, 0, 1) * (1 - clamp((t - end) / 0.25, 0, 1))
                for j, (sid, txt, col, main) in enumerate(e["widths"]):
                    pw, _, _ = self.shape_state(sid, t)
                    big = max(scr(pw), key=lambda p: G.ring_area(p[0]))[0]
                    allp = big if main else np.concatenate([p[0] for p in scr(pw)])
                    x0, x1 = allp[:, 0].min(), allp[:, 0].max()
                    yb = big[:, 1].min() - 40 if j == 0 else big[:, 1].max() + 60
                    self.width_bar(base, x0, x1, yb, txt, a, tuple(col))
        # coastlines, arrows, faces
        for e in self.events:
            if t < e["t"]:
                continue
            end = self.scene_end(e["t"])
            if t >= end + 0.3:
                continue
            fade = 1 - clamp((t - end) / 0.25, 0, 1)
            if "coast" in e:
                self.draw_coast(base, e, t, cx, cy, z, fade)
            if "arrow" in e:
                self.arrow_anim(base, e, t, cx, cy, z, fade)
            if "cry" in e:
                self.cry(base, e, t, cx, cy, z, fade)
            if "gap" in e:
                self.draw_gap(base, e, t, cx, cy, z, fade)
            if "dashline" in e:
                self.draw_dashline(base, e, t, cx, cy, z, fade)
        # labels on top
        placed = []
        for sid, (c, fade, e) in centers.items():
            lab = self.shapes[sid].spec.get("label")
            end = self.scene_end(e["t"])
            for f2 in self.events:
                if f2.get("fade_labels") and e["t"] < f2["t"] <= t and self.scene_end(f2["t"]) == end:
                    fade *= 1 - clamp((t - f2["t"]) / 0.3, 0, 1)
            onscreen = -40 < c[0] < W + 40 and 150 < c[1] < H - 150
            if lab and t >= e["t"] + 0.1 and fade > 0.01 and onscreen:
                self.label(base, lab, c[0], c[1], t, e["t"] + 0.1, fade, placed)
        # explicit geo-anchored tags (for zoomed views where centroids are off-screen)
        for e in self.events:
            if "tag" not in e or t < e["t"]:
                continue
            end = self.scene_end(e["t"])
            if t >= end + 0.3:
                continue
            fade = 1 - clamp((t - end) / 0.25, 0, 1)
            x, y = merc(*e["pos"])
            x += round((cx - x) / 256.0) * 256.0
            sx, sy = W / 2 + (x - cx) * k, H / 2 + (y - cy) * k
            self.label(base, e["tag"], sx, sy, t, e["t"], fade, placed)

    # ---------------- audio mix (music + sfx)
    def audio(self, path):
        sr = 44100
        n = int((self.D + 0.4) * sr)
        mix = np.zeros(n, np.float32)
        sfx_dir = _sfx_dir()

        def find(name):
            for ext in (".mp3", ".wav"):
                p = os.path.join(sfx_dir, name + ext)
                if os.path.exists(p):
                    return p
            return None

        def add(name, t0, gain):
            p = find(name)
            if not p:
                return
            a = load_audio(p, sr) * gain
            i0 = int(max(t0, 0) * sr)
            m = min(len(a), n - i0)
            if m > 0:
                mix[i0:i0 + m] += a[:m]
        mus_p = self.spec.get("music") or find("music_geo")
        if mus_p and not os.path.isabs(mus_p):
            mus_p = os.path.join(R.WS, mus_p)
        if mus_p and os.path.exists(mus_p):
            m = load_audio(mus_p, sr)
            while len(m) < n:
                m = np.concatenate([m, m])
            m = m[:n]
            tt = np.arange(n) / sr
            env = np.clip(tt / 0.4, 0, 1) * np.clip((self.D + 0.3 - tt) / 0.8, 0, 1)
            mix += m * env * 0.20
        add("whoosh_long", 0.0, 0.7)
        add("glitch", max(0, self.intro - 0.25), 0.55)
        for e in self.events:
            t0 = e["t"]
            if "stamp" in e:
                add("stamp", t0, 0.9); add("boom", t0, 0.6)
            if "fly" in e:
                add("whoosh_fast", t0 - 0.35, 0.8)
            if "show" in e:
                add("pop", t0, 0.55)
            if "drag" in e:
                add("drag", t0, 0.6)
                if e.get("sfx"):
                    add(e["sfx"], t0 + e.get("sfx_delay", 0.3), 0.75)
            if "badge2" in e:
                add("ding", t0, 0.6); add("boom", t0, 0.35)
            if "flashshapes" in e:
                for i in range(len(e["flashshapes"])):
                    add("pop", t0 + i * 0.14, 0.45)
            if "outro" in e:
                add("riser", t0 - 0.9, 0.5); add("whoosh_long", t0, 0.7)
        pk = np.max(np.abs(mix)) or 1
        if pk > 0.98:
            mix *= 0.98 / pk
        import wave
        with wave.open(path, "wb") as wf:
            wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sr)
            wf.writeframes((mix * 32767).astype(np.int16).tobytes())

def main():
    spec = sys.argv[1]
    g = Geo2(spec)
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
        return
    if "--chunk" in sys.argv:
        i, n = map(int, sys.argv[sys.argv.index("--chunk") + 1].split("/"))
        g.render_chunk(i, n, os.path.join(g.work, f"chunk_{i:02d}.mp4"))
        return
    n = int(os.environ.get("CHUNKS", "8"))
    if "--mux" not in sys.argv:
        g.prefetch()
        procs = [subprocess.Popen([sys.executable, "-X", "utf8", os.path.abspath(__file__), spec, "--chunk", f"{i}/{n}"]) for i in range(n)]
        for p in procs:
            p.wait()
    lst = os.path.join(g.work, "chunks.txt")
    with open(lst, "w") as f:
        for i in range(n):
            f.write(f"file 'chunk_{i:02d}.mp4'\n")
    bed = os.path.join(g.work, "bed.wav")
    g.audio(bed)
    os.makedirs(os.path.join(R.WS, "out"), exist_ok=True)
    out = os.path.join(R.WS, "out", f"{g.id}.mp4")
    ms = int(LEAD * 1000)
    cmd = [R.FFMPEG, "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst,
           "-i", os.path.join(g.work, "voice.mp3"), "-i", bed,
           "-filter_complex", f"[1:a]adelay={ms}|{ms},volume=1.35,asplit=2[v1][v2];[2:a][v1]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=300[b];[v2][b]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-13:TP=-1.2:LRA=9[a]",
           "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
           "-t", f"{g.D:.3f}", "-movflags", "+faststart", out]
    subprocess.run(cmd, check=True)
    print("done ->", out, "D=%.2f" % g.D)

if __name__ == "__main__":
    main()
