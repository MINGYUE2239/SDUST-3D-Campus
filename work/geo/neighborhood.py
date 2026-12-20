"""Optional regeneration. Run with a directory outside this repository.
Input 1: district-osm.json, from the OSM map API 0.6
https://api.openstreetmap.org/api/0.6/map.json?bbox=120.0900,35.9860,120.1420,36.0180
Input 2: processed_2781_20240920_all.{shp,shx,dbf} from the Shandong directory
of the CMAB mirror described in NOTICE.md. Requires pyshp 2.3 and shapely 2.
Only local geometry and display attributes enter the two independent outputs.
"""
from pathlib import Path
import json, sys, math, shapefile
from shapely.geometry import Polygon, LineString, box
from shapely.geometry.polygon import orient

base = Path(__file__).resolve().parent
folder = Path(sys.argv[1])
d = json.loads((base / 'campus.json').read_text(encoding='utf8'))
m, n = d['metersPerDegree']
lon, lat = d['origin']
co, si = math.cos(.1921), math.sin(.1921)
extent = box(-2625, -2010, 1950, 1190)

def place(a, b):
    x, z = (a-lon)*m - 295, (lat-b)*n - 223
    return (round(co*x-si*z, 2), round(si*x+co*z, 2))

def project(X, Y):
    return place(math.degrees(X/6378137), math.degrees(math.atan(math.sinh(Y/6378137))))

def contour(a):
    p = Polygon(a)
    if not p.is_valid:
        p = p.buffer(0)
    if p.is_empty:
        return
    if p.geom_type != 'Polygon':
        p = max(p.geoms, key=lambda q: q.area)
    return p

def serialize(p):
    return [[round(x, 2), round(z, 2)] for x,z in list(orient(p, -1).exterior.coords)[:-1]]

def emit(name, data):
    print(name, len(data['records']))
    (base / name).write_text(json.dumps(data, separators=(',',':'), ensure_ascii=False)+'\n', encoding='utf8')

def cmab():
    data = []
    r = shapefile.Reader(str(folder / 'processed_2781_20240920_all'))
    for f in r.iterShapes():
        l,b,u,t = f.bbox
        x,z = project((l+u)/2,(b+t)/2)
        far = not (-2625 <= x <= 1950 and -2010 <= z <= 1190)
        if far and not (-2160 <= x <= 2140 and -3920 <= z < -2010):
            continue
        p = contour([project(X,Y) for X,Y in f.points])
        if p is None or p.area < 7:
            continue
        q = r.record(f.oid)
        if far and ((q['Height'] or 0)<22 or p.area < 207):
            continue
        data.append({'id':q['merged_id'], 'p':serialize(p.simplify(2.7 if far else 1.41)),
                     'h':round(q['Height'] or 0,1), 'use':q['Function']})
    emit('cmab.json',{'source':'CMAB (Zhang, Zhao & Long, 2025) · doi:10.6084/m9.figshare.27992417 · CC BY 4.0 · Shandong 2781 · clipped, reprojected and simplified','records':data})

def osm():
    raw = json.loads((folder / 'district-osm.json').read_text(encoding='utf8'))
    verts = {e['id']:place(e['lon'], e['lat']) for e in raw['elements'] if e['type']=='node'}
    existing = {q['id'] for key in ['buildings','roads','waterways','waters','sports','plazas','greens'] for q in d[key]}
    data = []
    for q in raw['elements']:
        if q['type']!='way' or q['id'] in existing:
            continue
        t = q.get('tags',{})
        points = [verts[i] for i in q['nodes'] if i in verts]
        if len(points)<2:
            continue
        path = LineString(points)
        if not extent.intersects(path):
            continue
        kind = next((k for k in ('building','highway','natural','landuse','waterway','leisure') if k in t), None)
        if not kind:
            continue
        a = {'id':q['id'],'kind':kind,'type':t[kind]}
        if kind in ('highway','waterway'):
            if t[kind] in ('proposed','construction','abandoned','dam','steps') or t.get('tunnel'):
                continue
            a['p'] = points
            if t.get('lanes','').isdigit():
                a['lanes'] = int(t['lanes'])
            if t.get('bridge')=='yes':
                a['bridge'] = True
        else:
            if len(points)<4 or points[0]!=points[-1]:
                continue
            p = contour(points)
            if p is None or p.area<8:
                continue
            a['p'] = serialize(p.simplify(.42))
            if kind=='building' and t.get('building:levels','').isdigit():
                a['floors'] = int(t['building:levels'])
        data.append(a)
    emit('district.json', {'source':d['source'], 'bounds':raw.get('bounds'), 'records':data})

if __name__=='__main__':
    cmab()
    osm()
