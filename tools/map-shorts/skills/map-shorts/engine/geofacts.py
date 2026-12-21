"""Measure real map facts from Natural Earth data (so every number in the script is checked).

usage:
  python geofacts.py find "guinea"                 ADMIN names that match (use these exact names in specs)
  python geofacts.py area "France" "Texas"         true area in km2 (equal-area), countries or US states
  python geofacts.py compare "Alaska" "Germany"    how many times bigger
  python geofacts.py distance "Spain" "Morocco"    closest distance between two shapes (km)
  python geofacts.py neighbors "Germany"           countries sharing a land border
  python geofacts.py coast "Bosnia and Herzegovina" approximate coastline length (km, 10m data)
  python geofacts.py center "Chile"                lat, lon of the centre (for "view"/"fly" events)

Natural Earth is a simplified public-domain map: say "about" in the script and double-check famous
numbers against a real source (Wikipedia / CIA World Factbook) with WebSearch.
"""
import json
import math
import os
import sys

from shapely.geometry import shape
from shapely.ops import nearest_points, unary_union

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "data")
_cache = {}


def load(fname):
    if fname not in _cache:
        gj = json.load(open(os.path.join(DATA, fname), encoding="utf-8"))
        _cache[fname] = gj["features"]
    return _cache[fname]


def name_of(f):
    p = f["properties"]
    return p.get("ADMIN") or p.get("name") or p.get("NAME") or ""


def get(name):
    for fname in ("countries10m.geojson", "states.geojson", "mapunits10m.geojson"):
        for f in load(fname):
            p = f["properties"]
            names = {str(p.get(k, "")).lower() for k in ("ADMIN", "NAME", "NAME_LONG", "name", "GEOUNIT", "SUBUNIT")}
            if name.lower() in names:
                return shape(f["geometry"]), name_of(f), fname
    sys.exit(f"not found: {name}  (try: python geofacts.py find \"{name[:5]}\")")


def eq_area_km2(g):
    """Lambert cylindrical equal-area on the sphere, per polygon (good to ~1%)."""
    from shapely.ops import transform
    R = 6371.0088

    def f(x, y, z=None):
        lam = [math.radians(v) for v in (x if hasattr(x, "__iter__") else [x])]
        phi = [math.radians(v) for v in (y if hasattr(y, "__iter__") else [y])]
        xs = [R * l for l in lam]
        ys = [R * math.sin(p) for p in phi]
        return (xs, ys) if hasattr(x, "__iter__") else (xs[0], ys[0])
    return transform(f, g).area


def km(a, b):
    (lon1, lat1), (lon2, lat2) = a, b
    p1, p2 = math.radians(lat1), math.radians(lat2)
    d = math.sin((p2 - p1) / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(math.radians(lon2 - lon1) / 2) ** 2
    return 2 * 6371.0088 * math.asin(math.sqrt(d))


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        return
    cmd, args = sys.argv[1], sys.argv[2:]
    if cmd == "find":
        q = args[0].lower()
        for fname in ("countries10m.geojson", "states.geojson", "mapunits10m.geojson"):
            hits = sorted({name_of(f) for f in load(fname) if q in json.dumps(f["properties"]).lower()})
            if hits:
                print(f"{fname}: " + " | ".join(hits[:25]))
    elif cmd == "area":
        for n in args:
            g, nm, src = get(n)
            print(f"{nm:35s} {eq_area_km2(g):>12,.0f} km2  ({src})")
    elif cmd == "compare":
        (ga, na, _), (gb, nb, _) = get(args[0]), get(args[1])
        a, b = eq_area_km2(ga), eq_area_km2(gb)
        print(f"{na} {a:,.0f} km2 vs {nb} {b:,.0f} km2 -> {na} is {a / b:.2f}x {nb}")
    elif cmd == "distance":
        (ga, na, _), (gb, nb, _) = get(args[0]), get(args[1])
        if ga.intersects(gb):
            print(f"{na} and {nb} touch (distance 0 km)")
            return
        pa, pb = nearest_points(ga, gb)
        print(f"{na} -> {nb}: about {km((pa.x, pa.y), (pb.x, pb.y)):,.1f} km  "
              f"(closest points {pa.y:.3f},{pa.x:.3f} and {pb.y:.3f},{pb.x:.3f})")
    elif cmd == "neighbors":
        g, nm, _ = get(args[0])
        gb = g.buffer(0.01)
        ns = sorted(name_of(f) for f in load("countries10m.geojson")
                    if name_of(f) != nm and shape(f["geometry"]).intersects(gb))
        print(f"{nm}: {len(ns)} land neighbours -> {', '.join(ns)}")
    elif cmd == "coast":
        g, nm, _ = get(args[0])
        land = unary_union([shape(f["geometry"]).buffer(0.02) for f in load("countries10m.geojson") if name_of(f) != nm])
        edge = g.boundary.difference(land)
        tot, lines = 0.0, getattr(edge, "geoms", [edge])
        for ln in lines:
            cs = list(getattr(ln, "coords", []))
            tot += sum(km(cs[i], cs[i + 1]) for i in range(len(cs) - 1))
        print(f"{nm}: approx coastline {tot:,.0f} km (simplified map; real figures are usually longer)")
    elif cmd == "center":
        g, nm, _ = get(args[0])
        c = g.representative_point()
        print(f"{nm}: lat {c.y:.2f}, lon {c.x:.2f}  -> use [{c.y:.1f}, {c.x:.1f}, 3.5] in view/fly")
    else:
        print(__doc__)


if __name__ == "__main__":
    main()
