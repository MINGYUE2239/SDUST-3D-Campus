"""Export four separate scenes. Each has its own four calibrated model cameras.
Run again with the blend already open and -- --check to verify the saved file.
"""
import bpy
import json
import math
import sys
from mathutils import Vector, Quaternion
from pathlib import Path

base = Path(__file__).resolve().parent.parent / 'outputs'
tag = '北门实景补录'
info = json.loads((base / (tag + '.json')).read_text(encoding='utf-8'))
out = base / (tag + '.blend')
poses = {p['name']: p for p in info['poses']}
stages = info['stages']
args = sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []


def place(x, y, z):
    return Vector((x, -z, y))


def make_collection(parent, label):
    c = bpy.data.collections.new(label)
    parent.children.link(c)
    return c


def light(collection, name, kind, color, energy, location, size):
    lamp = bpy.data.lights.new(name, kind)
    lamp.color = color
    lamp.energy = energy
    if kind == 'AREA':
        lamp.shape = 'DISK'
        lamp.size = size
    elif kind == 'POINT':
        lamp.shadow_soft_size = size
    src = bpy.data.objects.new(name, lamp)
    collection.objects.link(src)
    src.location = location
    return src


def configure(scene, i, stage):
    scene.name = f"{i+1:02} · {stage['title']}"
    scene['局部模型'] = i
    scene['拍摄线索'] = stage['date']
    scene['说明'] = info['note']
    scene['实拍可见'] = stage['seen']
    scene['待核'] = stage['gap']
    scene['片段入口'] = '?view=' + str(i+1)
    for j, (caption, link) in enumerate(stage['ref']):
        scene['资料' + str(j+1) + ' · ' + caption] = link
    scene.unit_settings.system = 'METRIC'
    scene.unit_settings.scale_length = 1
    scene.render.engine = 'BLENDER_EEVEE_NEXT'
    scene.eevee.gtao_distance = .774
    scene.eevee.gtao_quality = .83
    scene.eevee.taa_render_samples = 64
    scene.view_settings.view_transform = 'Khronos PBR Neutral'
    scene.view_settings.look = 'None'
    scene.render.resolution_x = 1920
    scene.render.resolution_y = 1080
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = 'PNG'
    scene.render.image_settings.color_mode = 'RGB'
    scene.render.filepath = '//' + stage['title'] + '.png'
    scene.frame_start, scene.frame_end = 1, 4
    scene.world = world = bpy.data.worlds.new(scene.name)
    world.use_nodes = True
    bg = next(n for n in world.node_tree.nodes if n.type == 'BACKGROUND')
    bg.inputs[0].default_value = [(.036, .068, .161, 1), (.784, .756, .714, 1), (.556, .687, .886, 1), (.749, .744, .698, 1)][i]
    bg.inputs[1].default_value = [.273, .43, .825, .317][i]
    root = scene.collection
    title = stage['title']
    art = make_collection(root, title + ' · 门面与设施')
    lights = make_collection(root, title + ' · 照明')
    cams = make_collection(root, title + ' · 查看片段')
    x = stage['x']
    for j, (u, y, v, color, p, distance) in enumerate(stage['lights']):
        rgb = [(int(color[k:k+2], 16)/255)**2.2 for k in [1, 3, 5]]
        spot = light(lights, f"{title} · 灯{j+1:02}", 'POINT', rgb, p * (6 if i in (1, 3) else 5),
                     place(x+u, y, v), .143)
        spot.data.use_custom_distance = True
        spot.data.cutoff_distance = distance
    if i == 2:
        sun = light(lights, title + ' · 日光', 'SUN', (1, .84, .689), 2.48, place(x+8, 14, 12), 1)
        sun.rotation_euler = (place(x, 1, 1) - sun.location).to_track_quat('-Z', 'Y').to_euler()
        sun.data.angle = .064
    soft = light(lights, title + ' · 反射光', 'AREA',
                 (.601, .744, 1.0) if not i else (1, .892, .79), [126, 128, 157, 18][i],
                 place(x, [6, 3.59, 8, 1.878][i], [6, 3.65, 8, -.56][i]), [8, 5, 11, 1.791][i])
    soft.rotation_euler = (place(x, 1.6, -3.7 if i == 3 else 0) - soft.location).to_track_quat('-Z', 'Y').to_euler()
    return art, cams


def build():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(base/(tag+'.glb')), import_pack_images=True)
    bpy.context.view_layer.update()
    originals = list(bpy.context.scene.objects)
    locations = {o.name: o.matrix_world.copy() for o in originals}
    scenes = [bpy.context.scene] + [bpy.data.scenes.new(str(i)) for i in range(1, len(stages))]
    groups = [configure(scenes[i], i, stage) for i, stage in enumerate(stages)]
    for o in originals:
        if o.type == 'EMPTY':
            continue
        assert o.type in ('MESH', 'CAMERA')
        o.parent = None
        o.matrix_world = locations[o.name]
        for old in list(o.users_collection):
            old.objects.unlink(o)
        if o.type == 'CAMERA':
            pose = poses[o.name]
            i, frame = divmod(pose['index'] - 1, 4)
            groups[i][1].objects.link(o)
            d = pose['perspective']
            o.data.sensor_fit = 'HORIZONTAL'
            o.data.sensor_width = 36
            o.data.lens = 18 / (math.tan(d['yfov']*.5) * d['aspectRatio'])
            o.data.clip_start, o.data.clip_end = d['znear'], d['zfar']
            o.data.display_size = .167
            scenes[i].timeline_markers.new(o.name, frame=frame+1).camera = o
            if frame == 0:
                scenes[i].camera = o
        else:
            i = int(o['study'])
            groups[i][0].objects.link(o)
        o['说明'] = {5: '八号楼南面 S006 局部', 72: '公寓 B 座斜角 S073 局部'}.get(stages[i].get('shop'), '独立片段，不代表地理位置')
    for o in originals:
        if o.type == 'EMPTY':
            bpy.data.objects.remove(o, do_unlink=True)
    for c in list(bpy.data.collections):
        if not c.objects and not c.children:
            bpy.data.collections.remove(c)
    for image in bpy.data.images:
        if image.source == 'FILE':
            if not image.packed_file:
                image.pack()
            image.filepath_raw = '//textures/' + Path(image.name).name + '.png'
    for mat in bpy.data.materials:
        if not mat.use_nodes or mat.name in ('灯带', '门窗玻璃', '接地阴影'):
            continue
        bsdf = next((n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        if not bsdf or mat.name.startswith('标识_'):
            continue
        color = bsdf.inputs['Base Color']
        if color.is_linked:
            tree = mat.node_tree
            original = color.links[0].from_socket
            ao = tree.nodes.new('ShaderNodeAmbientOcclusion')
            ao.inputs['Distance'].default_value = .66
            ao.samples = 6
            ao.location = (bsdf.location.x-610, bsdf.location.y-563)
            darken = tree.nodes.new('ShaderNodeMixRGB')
            darken.location = (bsdf.location.x-253, bsdf.location.y-263)
            darken.blend_type = 'MULTIPLY'
            darken.inputs[0].default_value = .83
            tree.links.new(original, darken.inputs[1])
            tree.links.new(ao.outputs[0], darken.inputs[2])
            tree.links.new(darken.outputs[0], color)
            tree.links.new(darken.outputs[0], bsdf.inputs['Emission Color'])
            bsdf.inputs['Emission Strength'].default_value = .111
    about = bpy.data.texts.new('先读我')
    about.write('四个独立场景可在顶部「场景」下拉框中切换。每个场景在时间线第 1 至 4 帧绑定四个相机。\n'
                '相机视图按小键盘 0，渲染按 F12。场景的自定义属性里有来源与待核内容。\n' + info['note'])
    for sc in scenes:
        sc.frame_set(1)
        for vl in sc.view_layers:
            vl.update()
    bpy.context.window.scene = scenes[0]
    for screen in bpy.data.screens:
        for a in screen.areas:
            if a.type == 'VIEW_3D':
                v = a.spaces.active
                v.overlay.show_overlays = False
                v.region_3d.view_perspective = 'CAMERA'
                v.region_3d.view_camera_zoom = 9
                v.shading.color_type = 'TEXTURE'
                v.shading.show_cavity = True
                v.shading.cavity_type = 'BOTH'
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(out), compress=True)


def verify():
    audit = {'stages': [], 'poses': 0, 'packed': 0, 'meshes': 0, 'blender': bpy.app.version_string}
    assert len(bpy.data.scenes) == len(stages) == 4
    for img in bpy.data.images:
        if img.source == 'FILE':
            assert img.packed_file and img.size[0] and img.size[1], img.name
            audit['packed'] += 1
    assert audit['packed'] > 0
    for scene in sorted(bpy.data.scenes, key=lambda s: s['局部模型']):
        i = scene['局部模型']
        bpy.context.window.scene = scene
        cameras = [o for o in scene.objects if o.type == 'CAMERA']
        meshes = [o for o in scene.objects if o.type == 'MESH']
        assert len(cameras) == len(scene.timeline_markers) == 4
        assert len(meshes) and all(o['study'] == i for o in meshes)
        assert scene.unit_settings.scale_length == 1
        audit['meshes'] += len(meshes)
        audit['stages'].append({'name': scene.name, 'meshes': len(meshes), 'cameras': len(cameras)})
        for frame in range(1, 5):
            scene.frame_set(frame)
            with bpy.context.temp_override(scene=scene, view_layer=scene.view_layers[0]):
                deps = bpy.context.evaluated_depsgraph_get()
                deps.update()
                cam = scene.camera.evaluated_get(deps)
            q = poses[cam.name]
            assert q['index'] == 4*i + frame
            assert (cam.matrix_world.translation-place(*q['position'])).length < .0003, (q['name'], cam.matrix_world.translation)
            axis = Vector((0, 0, -1))
            quat = q['rotation']
            aim = Quaternion((quat[3], *quat[:3])) @ axis
            assert (cam.matrix_world.to_quaternion() @ axis - place(*aim)).length < .0001
            d = q['perspective']
            fovy = 2 * math.atan(cam.data.sensor_width/(2*cam.data.lens*d['aspectRatio']))
            assert abs(fovy - d['yfov']) < .0001
            audit['poses'] += 1
        if '--still' in args:
            scene.frame_set(1)
            scene.render.resolution_percentage = 50
            scene.eevee.taa_render_samples = 8
            scene.render.filepath = str(base / ('Blender补录' + str(i+1) + '.png'))
            bpy.ops.render.render(write_still=True, scene=scene.name)
    assert audit['poses'] == len(info['poses']) == 16
    (base/(tag+'工程检查.json')).write_text(json.dumps(audit, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print('VERIFIED', audit)


if '--check' in args:
    verify()
else:
    build()
