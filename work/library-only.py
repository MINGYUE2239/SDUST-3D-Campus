"""Produce an independent, fully packed library copy, leaving the campus intact.
Run with blender --background <campus.blend> --python-exit-code 1 -P library-only.py
and run on the new file with -- --check [--still] to verify after reopening.
"""
from pathlib import Path
import json, sys, bpy, math, gzip
from mathutils import Vector, Quaternion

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
    catalog = json.loads((base / '设施视角.json').read_text('utf-8'))
    group = bpy.data.collections.new('01 · 家具与设施视点')
    scene.collection.children.link(group)
    for entry in catalog:
        name = entry['name']
        data = bpy.data.cameras.new(name)
        d = entry['perspective']
        data.sensor_fit, data.sensor_width = 'HORIZONTAL', 36
        data.lens = 18 / (math.tan(d['yfov']*.5) * d['aspectRatio'])
        data.clip_start, data.clip_end, data.display_size = d['znear'], d['zfar'], .148
        obj = bpy.data.objects.new(name,data)
        group.objects.link(obj)
        x,y,z = entry['position']
        obj.location = (x,-z,y)
        obj.rotation_mode = 'QUATERNION'
        a,b,c,w = entry['rotation']
        # glTF right-handed Y-up camera to Blender right-handed Z-up.
        t = math.sqrt(.5)
        obj.rotation_quaternion = ((w-a)*t,(a+w)*t,(b-c)*t,(c+b)*t)
        obj['设施点位'] = entry['facility']
        obj['楼层'] = entry['floor']
        obj['估配说明'] = entry['note']
        obj['网页位置'] = '?facility='+entry['facility']
        cameras.append(obj)
    scene['设施近景'] = len(catalog)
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
    planfile = Path(__file__).parent / '.cache' / 'plan.gz'
    plan = json.loads(gzip.decompress(planfile.read_bytes()))
    # Local short-throw ceiling pools. The circulation lights in the full
    # model are outside these enclosed spaces.
    for kind in ['lifts', 'washrooms']:
        for j,part in enumerate(plan[kind]):
            cab = kind == 'lifts'
            u = 0 if cab else part['w']*.5
            v = -1.47 if cab else -part['depth']*.481
            f, a = part['f'],part['a']
            x = part['x'] + u*math.cos(a) + v*math.sin(a)
            z = part['z'] - u*math.sin(a) + v*math.cos(a)
            title = '轿厢' if cab else '洗手间'
            data = bpy.data.lights.new(f'{f:02d}F · {title} {j+1:02d}', 'AREA')
            data.use_shadow=False
            data.shape='DISK'
            data.size=1.12 if cab else 1.64
            data.energy=24 if cab else 41
            data.color=(1.,.941,.888)
            data.use_custom_distance=True
            data.cutoff_distance=2.91 if cab else 4.07
            data.specular_factor=.44
            obj=bpy.data.objects.new(data.name, data)
            obj.location=(x,433-z,plan['levels'][f]+(2.476 if cab else 2.757))
            bpy.data.collections[f'{f:02d}F · 室内布光'].objects.link(obj)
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
时间轴 1–{len(inside)} 帧为馆内固定视角，{len(inside)+1}–{len(inside)+10} 帧为外景，{len(inside)+11}–{len(cameras)} 帧为家具和设施。用左右方向键切换，各帧为独立镜头。
数字小键盘 0 切换相机和自由视图。在右上方集合面板中逐层显示或隐藏模型。可按楼层编辑家具与灯具。
共用家具保存在“90 · 原型库”中，编辑原型会影响所有楼层。在各层家具点位物体的编辑模式下可移动单件。
浏览器漫游中可以试坐、换座和乘梯。这里保留开放的静态模型，方便观察内部。卫生间内部和轿厢尺寸有估算。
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
    extra = sorted((o for o in scene.objects if o.type=='CAMERA' and o.get('设施点位')), key=lambda o:o.name)
    assert len(extra)==scene['设施近景']
    catalog=json.loads((base/'设施视角.json').read_text('utf-8'))
    assert len(catalog)==len(extra)
    up=Quaternion((1,0,0),math.pi/2)
    poserr,aimerr=[],[]
    for obj,ref in zip(extra,catalog):
        assert obj.name==ref['name'] and obj['设施点位']==ref['facility']
        x,y,z=ref['position']
        a,b,c,w=ref['rotation']
        poserr.append((obj.matrix_world.translation-Vector((x,-z,y))).length)
        aim=up@Quaternion((w,a,b,c))
        for v in (Vector((0,0,-1)),Vector((0,1,0))):
            aimerr.append((obj.matrix_world.to_quaternion()@v-aim@v).length)
        yfov=2*math.atan(18/(obj.data.lens*ref['perspective']['aspectRatio']))
        assert abs(yfov-ref['perspective']['yfov'])<1.e-5
    assert max(poserr)<.001 and max(aimerr)<1.e-5
    fixturelights=[o for o in scene.objects if o.type=='LIGHT' and ('轿厢' in o.name or '洗手间' in o.name)]
    assert len(fixturelights)==96
    cameras.extend(extra)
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
    meta=dict(cameras=len(cameras),rooms=len(inside),amenities=len(extra),facilityLights=len(fixturelights),
              maxFacilityPositionErrorM=max(poserr),maxFacilityAxisDelta=max(aimerr),placed=count,images=len(images),layers=len(interior.children),
              exterior=len(exterior.all_objects),first=scene.frame_current,frame=[c.name for c in cameras])
    (base/'图书馆工程检查.json').write_text(json.dumps(meta,indent=2,ensure_ascii=False),encoding='utf-8')
    print('CHECKED',count,len(cameras),len(images),flush=True)
    if '--still' in sys.argv:
        if '--facility' in sys.argv:
            label = sys.argv[sys.argv.index('--facility')+1]
            match = next(cam for cam in extra if cam['设施点位']==label)
            scene.frame_set(match['导览帧'])
        scene.render.resolution_percentage=60
        scene.eevee.taa_render_samples=10
        scene.render.filepath=str(base/'图书馆工程抽查.png')
        bpy.ops.render.render(write_still=True)
