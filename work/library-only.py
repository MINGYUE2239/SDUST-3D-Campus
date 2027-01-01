"""Produce an independent, fully packed library copy, leaving the campus intact.
Run with blender --background <campus.blend> --python-exit-code 1 -P library-only.py
and run on the new file with -- --check [--still] to verify after reopening.
"""
from pathlib import Path
import json, sys, bpy
from mathutils import Vector

source = Path(bpy.data.filepath)
base = source.parent
target = base / '图书馆室内外.blend'
scene = bpy.context.scene
interior = bpy.data.collections['11 · 图书馆室内']
exterior = bpy.data.collections['图书信息中心']
templates = bpy.data.collections['90 · 原型库']
cameras = sorted((c for c in scene.objects if c.type == 'CAMERA'
                  and (c.get('室内点位') or c.name.split('·')[-1].strip().startswith(('图书馆', '图书信息中心')))), key=lambda o: (o.get('室内点位') is None, o.name))
start = next(o for o in cameras if o.get('室内点位') == 'atrium')
inside = [o for o in cameras if o.get('室内点位')]
assert len(inside) == 63 and len(exterior.all_objects) >= 10
assert len(cameras) == len(inside) + 10, [c.name for c in cameras if c not in inside]
assert not bpy.data.libraries and len(interior.children) == 13
if '--check' not in sys.argv:
    assert source.name == '青岛校区建模工程.blend'
    keep = set(interior.all_objects) | set(exterior.all_objects) | set(cameras)
    keep.update(o for o in scene.objects if o.type == 'LIGHT' and o.data.type == 'SUN')
    # Only library furniture should drive the Geometry Nodes emitters.
    keep.update(o for o in scene.objects if o.get('kind',o.name).startswith('园林／图书信息中心'))
    emitters = [o for o in keep if o.get('原型')]
    scene['重复构件数'] = sum(o['数量'] for o in emitters)
    for obj in emitters:
        assert obj['原型'].startswith('proto_lib')
        keep.add(templates.objects[obj['原型']])
    scene.camera = start
    bpy.data.batch_remove(ids=list(set(scene.objects) - keep))
    for _ in range(6):
        empty = [c for c in bpy.data.collections if not c.objects and not c.children]
        if not empty:
            break
        bpy.data.batch_remove(ids=empty)
    bpy.data.orphans_purge(do_recursive=True)
    assert not list(scene.timeline_markers)
    scene.frame_start,scene.frame_end = 1,len(cameras)
    for j,o in enumerate(cameras,1):
        marker=scene.timeline_markers.new(o.name,frame=j)
        marker.camera=o
        o['导览帧']=j
    scene.frame_set(start['导览帧'])
    scene.camera=start
    scene.name='图书信息中心 · 青岛校区'
    # Screen-space bounce is affordable here because this separate project
    # has no mountain or district context. Leave the campus default lighter.
    e = scene.eevee
    e.use_raytracing = True
    e.fast_gi_method = 'GLOBAL_ILLUMINATION'
    e.fast_gi_quality = .592
    e.fast_gi_step_count = 12
    e.fast_gi_ray_count = 3
    e.fast_gi_distance = 1.789
    e.fast_gi_resolution = '2'
    e.ray_tracing_options.trace_max_roughness = .359
    e.ray_tracing_options.screen_trace_quality = .417
    e.ray_tracing_options.resolution_scale = '2'
    for o in scene.objects:
        if o.type=='LIGHT' and '漫射灯组' in o.data.name:
            o.data.energy *= 1.38
            o.data.color = (1.0, .871, .716)
    scene.render.filepath='//图书馆.png'
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type!='VIEW_3D':
                continue
            v=area.spaces.active
            v.camera=start
            v.clip_start=.035
            reg=v.region_3d
            reg.view_distance=9.5
            reg.view_location=start.matrix_world @ Vector((0,0,-9.5))
            reg.view_rotation=start.matrix_world.to_quaternion()
            reg.view_perspective='CAMERA'
            reg.view_camera_zoom=9
    for name in ('关于青岛校区.txt',):
        if name in bpy.data.texts:
            bpy.data.texts.remove(bpy.data.texts[name])
    bpy.data.texts.new('图书馆 · 使用说明.txt').write(f"""山东科技大学青岛校区 · 图书信息中心
本文件从完整校园工程分离，保留原始坐标和米制比例。主楼中心在 (0, 433, 0) 附近，X 向东、Y 向北、Z 向上。
时间轴 1–{len(inside)} 帧为馆内固定视角，{len(inside)+1}–{len(cameras)} 帧为外景。用左右方向键切换，各帧为独立镜头。
数字小键盘 0 切换相机和自由视图。在右上方集合面板中逐层显示或隐藏模型。可按楼层编辑家具与灯具。
共用家具保存在“90 · 原型库”中，编辑原型会影响所有楼层。在各层家具点位物体的编辑模式下可移动单件。
层高依据公开资料。墙体、分区、开间、家具、台阶和座席为照片推估。只绘制地上 1–8 层公共空间及上部可见构件。
参考学校“美丽科大云浏览 → 场景 → 图书馆室内” https://yyl.sdust.edu.cn/ 与校方活动照。
外景只保留建筑及附属前庭。其余景观请打开完整校园工程。本文件用于视觉呈现，不可据此导航、施工或直接打印。
""")
    bpy.context.preferences.filepaths.save_version=0
    bpy.context.view_layer.update()
    bpy.ops.wm.save_as_mainfile(filepath=str(target),compress=True,copy=True)
    print('EXTRACTED',target.name,len(keep),scene['重复构件数'],flush=True)
else:
    assert source == target and scene.camera == start
    assert len(scene.timeline_markers)==len(cameras)
    assert all(o.name.startswith('proto_lib') for o in templates.objects)
    assert all(o.type in ('MESH','LIGHT','CAMERA') for o in scene.objects)
    images=[im for im in bpy.data.images if im.source=='FILE']
    assert images and all(i.packed_file and i.size[0] and i.size[1] for i in images)
    for j,cam in enumerate(cameras,1):
        scene.frame_set(j)
        assert scene.camera == cam, (j,cam.name,scene.camera.name)
    scene.frame_set(start['导览帧'])
    deps=bpy.context.evaluated_depsgraph_get()
    count=sum(1 for ob in deps.object_instances if ob.is_instance)
    assert count == scene['重复构件数'] and count > 30000
    meta=dict(cameras=len(cameras),rooms=len(inside),placed=count,images=len(images),layers=len(interior.children),
              exterior=len(exterior.all_objects),first=scene.frame_current,frame=[c.name for c in cameras])
    (base/'图书馆工程检查.json').write_text(json.dumps(meta,indent=2,ensure_ascii=False),encoding='utf-8')
    print('CHECKED',count,len(cameras),len(images),flush=True)
    if '--still' in sys.argv:
        scene.render.resolution_percentage=60
        scene.eevee.taa_render_samples=10
        scene.render.filepath=str(base/'图书馆工程抽查.png')
        bpy.ops.render.render(write_still=True)
