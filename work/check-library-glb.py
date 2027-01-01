"""Round trip the standalone library in a fresh Blender background process."""
import bpy
from pathlib import Path
import json, math, hashlib, struct
from mathutils import Vector,Quaternion

assert bpy.app.background, "Run only in a separate background Blender process"
base = Path(__file__).resolve().parent.parent / 'outputs'
file = base / '图书馆室内外.glb'
bpy.ops.wm.read_factory_settings(use_empty=True)
result = bpy.ops.import_scene.gltf(filepath=str(file), import_pack_images=True)
assert 'FINISHED' in result
bpy.context.view_layer.update()
scene = bpy.context.scene
units = [o for o in scene.objects if o.type == 'MESH']
cams = {o.name: o for o in scene.objects if o.type == 'CAMERA'}
spec = json.loads((base / '图书馆glTF检查.json').read_text('utf8'))
assert len(cams) == spec['scene']['cameras']
assert len(bpy.data.meshes) == spec['scene']['meshes']
assert len(units) >= spec['scene']['fittings']
assert all(o.data.materials for o in units)
maps = [im for im in bpy.data.images if im.type == 'IMAGE']
assert maps and all(im.packed_file and im.size[0] > 0 for im in maps)
lo, hi = [1e6] * 3, [-1e6] * 3
for o in units:
    m = o.matrix_world
    for pt in o.bound_box:
        v = m @ Vector(pt)
        for j in range(3):
            assert math.isfinite(v[j])
            lo[j] = min(lo[j], v[j])
            hi[j] = max(hi[j], v[j])
extent = [round(b-a, 4) for a, b in zip(lo, hi)]
print('LIBRARY BOUNDS', lo, hi, extent, flush=True)
# The original library group includes the entire forecourt, paving,
# tree pits and rooftop equipment. Compare the actual full export,
# separately checking the principal facade against the project height.
with (base / '山东科技大学青岛校区.glb').open('rb') as source:
    header = source.read(20)
    original = json.loads(source.read(struct.unpack_from('<I',header,12)[0]).decode('utf8'))
group = next(q for q in original['nodes'] if q.get('name') == '图书信息中心')
raw_lo,raw_hi = [1e6]*3, [-1e6]*3
height = -1
for i in group['children']:
    node = original['nodes'][i]
    assert not any(k in node for k in ['matrix','translation','scale','rotation'])
    for prim in original['meshes'][node['mesh']]['primitives']:
        data = original['accessors'][prim['attributes']['POSITION']]
        if node['name']=='图书信息中心／主楼与裙楼':
            height = data['max'][1]
        for end in ['min','max']:
            x,y,z = data[end]
            for j,u in enumerate((x,-z-433,y-.6)):
                raw_lo[j] = min(raw_lo[j],u)
                raw_hi[j] = max(raw_hi[j],u)
assert abs(height-70) < .01,height
delta = max(abs(r-s) for r,s in zip(lo+hi,raw_lo+raw_hi))
assert delta < .002,(lo,hi,raw_lo,raw_hi,delta)
poses = json.loads((base / '视角.json').read_text('utf8'))
poses.extend(json.loads((base / '设施视角.json').read_text('utf8')))
diffs,aimdiffs = [],[]
up=Quaternion((1,0,0),math.pi/2)
for p in poses:
    if p['name'] in cams:
        x,y,z = p['position']
        d = (cams[p['name']].matrix_world.translation - Vector((x, -z-433, y-.6))).length
        diffs.append(d)
        if p.get('facility'):
            a,b,c,r=p['rotation']
            expected=up@Quaternion((r,a,b,c))
            actual=cams[p['name']].matrix_world.to_quaternion()
            for v in (Vector((0,0,-1)),Vector((0,1,0))):
                aimdiffs.append((actual@v-expected@v).length)
assert len(aimdiffs)>0 and max(aimdiffs)<.00001,(len(aimdiffs),max(aimdiffs,default=0))
assert len(diffs) == len(cams) and max(diffs) < .002, (len(diffs), max(diffs, default=0))
digest = hashlib.sha256(file.read_bytes()).hexdigest()
assert spec['sha256'] == digest
meta = dict(file=file.name, sha256=digest, importer='Blender '+bpy.app.version_string,
            objects=len(units), sharedMeshes=len(bpy.data.meshes), images=len(maps), cameras=len(cams),
            facilityCameras=len(aimdiffs)//2,maxFacilityAxisDelta=round(max(aimdiffs),8),
            maxCameraDistanceMetres=round(max(diffs), 7), sizeMetresIncludingExterior=extent, mainTopY=height, maxBoundDifference=round(delta,7),
            bounds=[list(map(lambda x: round(x,4), v)) for v in [lo,hi]])
print('ROUNDTRIP',meta,flush=True)
(base / '图书馆GLB导入检查.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
