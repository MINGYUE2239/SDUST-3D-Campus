"""Verify the saved .blend in a second Blender process. Add -- --still to render."""
import bpy
import json
from math import atan, atan2, isfinite, tan
from mathutils import Quaternion, Vector
from pathlib import Path
import sys

base = Path(bpy.data.filepath).parent
scene = bpy.context.scene
street = '--street' in sys.argv
poses = json.loads((base/('北门小吃街视角.json' if street else '视角.json')).read_text(encoding='utf-8'))
cameras = {o.name: o for o in scene.objects if o.type == 'CAMERA'}
assert len(cameras) == len(poses)
assert scene.camera == cameras[poses[1 if street else 0]['name']]
assert scene.unit_settings.scale_length == 1
for q in poses:
    cam = cameras[q['name']]
    x, y, z = q['position']
    rot = q['rotation']
    aim = Quaternion((rot[3], *rot[:3])) @ Vector((0, 0, -1))
    dest = Vector((aim.x, -aim.z, aim.y))
    actual = cam.matrix_world.to_quaternion() @ Vector((0, 0, -1))
    assert (actual - dest).length < .0001, (q['name'], actual, dest)
    assert (cam.matrix_world.translation-Vector((x, -z, y))).length < .0003, q['name']
    p = q['perspective']
    angle = 2*atan(cam.data.sensor_width/(2*cam.data.lens*p['aspectRatio']))
    assert abs(angle-p['yfov']) < .0001

inside = [q for q in poses if q['kind'] == '馆内']
if street:
    floors = []
    stores = [q for q in poses if q['kind'] == '店招']
    supplements = [q for q in poses if q['kind'] == '格位']
    assert len(supplements) == 90 and len(cameras) == 55 + len(stores) + len(supplements)
    assert {q['bay'] for q in stores + supplements} == set(range(174))
    for i, q in enumerate(supplements):
        assert q['name'].startswith(f'K{i+1:03d} · ')
        assert cameras[q['name']]['网页店招'] == '?bay=' + str(q['bay'])
    assert len(stores) == 84
    for i, q in enumerate(stores):
        assert cameras[q['name']]['网页店招'] == '?shop=' + str(i)
        assert q['index'] == i + 1 and q['sourcePlace'] in range(192, 240)
    rows = bpy.data.collections['41 · 北门小吃街']
    counts = json.loads((base/'北门小吃街模型检查.json').read_text(encoding='utf-8'))
    single = {(o.get('分区'),o.get('门面')) for o in rows.all_objects if o.get('门面')}
    assert counts['cabins'] + counts['bays'] + counts['vendors'] == counts['positions'] == scene['逐格镜头数'] == 174
    assert len(single) == counts['positions']-counts['openings'] == scene['可编辑门面数'] == 167, len(single)
    marks = [o for o in rows.all_objects if o.get('通道标记')]
    assert len(marks) == counts['openings'] == scene['通道与接缝数'] == 7
    assert {o['通道标记'] for o in marks} == {'K043','K044','K045','K046','S015','S016','S036'}
    assert any(o.get('附属立面') == 'S014' for o in rows.all_objects)
    slots = json.loads((base/'北门小吃街门面核对表.json').read_text(encoding='utf-8'))
    expected_by_key = {(s['row'], s['slot']): s for s in slots}
    linked = set()
    for obj in list(rows.all_objects) + [cameras[q['name']] for q in stores + supplements]:
        if not (obj.get('门面') or obj.get('通道标记') or obj.get('附属立面')) and obj.type != 'CAMERA':
            continue
        key = (obj['核对表街段'], obj['核对表格位'])
        u = expected_by_key[key]
        assert obj.get('网页店招', '') == u['href']
        assert obj['网页逐格'] == '?bay=' + str(u['bay'])
        assert obj['镜头前缀'] == u['cam'] and obj['参考链接'] == u['refs'][0][1]
        if u['kind'] == '通道与接缝' and obj.type != 'CAMERA':
            assert obj.type == 'EMPTY' and obj.hide_render
            assert max(abs(obj.location.x-u['x']), abs(obj.location.y-u['y'])) < .0002
        assert obj['实景线索'] == u['detail'] and obj['核对状态'] == u['tag']
        if obj.type == 'CAMERA':
            assert obj.name.startswith(u['cam'] + ' · ')
        else:
            linked.add(key)
    assert linked == set(expected_by_key)
    assert any('正新鸡排' in s for r,s in single)
    assert any('蜜雪冰城' in s for r,s in single)
    assert any('驴肉火烧' in s for r,s in single)
    assert all(len({o.get('门面') for o in c.objects if o.get('门面')}) <= 1 for c in rows.children_recursive)
    assert any('梨花韩食' in s for r,s in single)
    assert any('恰好食光' in s for r,s in single)
    assert sum(1 for r,s in single if r == '流动摊') == 5
    assert sum(1 for r,s in single if r == '八九号楼连棚') == 2
    assert len([o for o in rows.all_objects if o.type == 'LIGHT']) == 14
    assert len([o for o in cameras if o.startswith('F')]) == 7
    assert len([o for o in cameras if o.startswith('P')]) == 48
else:
    floors = bpy.data.collections['11 · 图书馆室内'].children
    assert len(floors) == 13, [c.name for c in floors]
    assert {q['floor'] for q in inside} == set(range(1, 9))
    for p in inside:
        o = cameras[p['name']]
        assert o.get('楼层') == p['floor'] and o.get('室内点位') == p['room']
    for number in range(1, 9):
        c = floors[f'{number:02d}F · 公共空间']
        assert any(o.type == 'LIGHT' for o in c.all_objects)
        assert any(o.type == 'MESH' and o.get('楼层') == number for o in c.all_objects)
images = [i for i in bpy.data.images if i.source == 'FILE']
missing = [i.name for i in images if not i.packed_file or not i.size[0] or not i.size[1]]
assert not missing and images, missing
assert any(i.name=='skylight.jpg' and i.size[0] == 4*i.size[1] for i in images)
sky = bpy.data.images['skylight.jpg']
assert sky.packed_files[0].filepath.replace(chr(92), '/') == '//textures/skylight.jpg'
assert scene.view_layers[0].use_pass_z and scene.view_layers[0].use_pass_mist
assert not bpy.data.libraries
scatter = [o for o in scene.objects if o.get('原型')]
assert all(o.type=='MESH' and len(o.data.vertices)==o.get('数量') for o in scatter)
expected = scene['重复构件数']
assert sum(len(o.data.vertices) for o in scatter) == expected
deps = bpy.context.evaluated_depsgraph_get()
instances = 0
for row in deps.object_instances:
    if row.is_instance:
        instances += 1
        assert all(isfinite(v) for v in row.matrix_world.translation)
print('INSTANCES', instances, 'EXPECTED', expected, flush=True)
assert expected == instances
report = {'cameras': len(cameras), 'packed': len(images), 'instances': instances,
          'libraryViews': len(inside), 'libraryCollections': len(floors),
          'objects': len(scene.objects), 'prototypeGroups': len(scatter), 'version': bpy.app.version_string}
print('CHECKED', report, flush=True)
if street:
    report['editable'] = len(single)
    report['openings'] = len(marks)
    report['registered'] = len(linked)
(base/('北门小吃街工程检查.json' if street else 'Blender检查.json')).write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
if '--still' in sys.argv:
    scene.render.resolution_percentage = 50
    scene.eevee.taa_render_samples = 8
    index = sys.argv.index('--still') + 1
    shot = sys.argv[index] if index < len(sys.argv) else ''
    if shot:
        scene.camera = next(o for name,o in cameras.items() if name.startswith(shot+' · '))
    scene.render.filepath = str(base/('Blender抽查'+shot+'.png'))
    bpy.ops.render.render(write_still=True)
