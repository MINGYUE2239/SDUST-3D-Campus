"""Build an editable campus in Blender 4.4, without modifying the input GLB.

Geometry nodes hold one point for each original glTF placement. They keep the
outliner responsive without remeshing the plants or baking object transforms.
"""
from array import array
from collections import defaultdict
import json
import math
from pathlib import Path
import struct
from tempfile import TemporaryDirectory

import bpy
from mathutils import Vector

base = Path(__file__).resolve().parent.parent / 'outputs'
source = base / '山东科技大学青岛校区.glb'
destination = base / '青岛校区建模工程.blend'
bpy.ops.wm.read_factory_settings(use_empty=True)


def import_geometry():
    """Keep static geometry and cameras intact. Import one copy of each prototype."""
    with source.open('rb') as stream, TemporaryDirectory(prefix='sdust-') as folder:
        header = stream.read(20)
        magic, version, length, size, kind = struct.unpack('<4sIII4s', header)
        assert (magic, version, kind) == (b'glTF', 2, b'JSON')
        model = json.loads(stream.read(size))
        nodes = model['nodes']
        parent = next(node for node in nodes if node.get('name') == '绿化与设施')
        idx = parent['children']
        assert idx == list(range(idx[0], len(nodes))), 'Check glb.mjs hierarchy before exporting'
        groups = defaultdict(list)
        for i in idx:
            data = nodes[i]
            assert data['rotation'][0] == data['rotation'][2] == 0
            groups[data['mesh']].append(data)
        del nodes[idx[0]:]
        parent['children'] = []
        for mid in groups:
            name = model['meshes'][mid]['name']
            assert name.startswith('proto_')
            parent['children'].append(len(nodes))
            nodes.append({'name': name, 'mesh': mid})
        raw = json.dumps(model, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
        raw += b' ' * (-len(raw) % 4)
        path = Path(folder) / 'campus.glb'
        with path.open('wb') as output:
            output.write(struct.pack('<4sIII4s', magic, version, length-size+len(raw), len(raw), kind))
            output.write(raw)
            while chunk := stream.read(1048576):
                output.write(chunk)
        print('PLACEMENTS', len(idx), 'PROTOTYPES', len(groups), flush=True)
        bpy.ops.import_scene.gltf(filepath=str(path), import_pack_images=True)
        return {model['meshes'][i]['name']: rows for i, rows in groups.items()}


placements = import_geometry()
scene = bpy.context.scene
scene.name = '山东科技大学 · 青岛校区'
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = 1
scene.render.engine = 'BLENDER_EEVEE_NEXT'
scene.view_settings.view_transform = 'Standard'
scene.view_settings.look = 'None'
scene.render.resolution_x = 1920
scene.render.resolution_y = 1080
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGB'
scene.render.film_transparent = False
scene.render.filepath = '//校园鸟瞰.png'
scene['重复构件数'] = sum(map(len, placements.values()))
scene['长度单位'] = '米'
category = {}


def folder(path):
    if path not in category:
        parent, _, name = path.rpartition('/')
        target = folder(parent) if parent else scene.collection
        c = bpy.data.collections.new(name)
        target.children.link(c)
        category[path] = c
    return category[path]


def category_for(label):
    if label.startswith(('J', 'S1', '行政楼', '教学区', '西教学区', '学苑餐厅', '珠山园', '历山园', '图书')):
        return '10 · 教学与办公'
    if label in ('山海花园', '学生生活区', '北区', '大学生活动中心', '校医院', '学术交流中心', '餐厅'):
        return '20 · 生活服务'
    if label in ('科技园', '工程实训中心', '研究院', '科技创新中心', '科创园区'):
        return '30 · 东西园区'
    if any(term in label for term in ('门', '道路', '海天路', '边界', '设施', '校界', '南界')):
        return '40 · 道路与校门'
    if any(term in label for term in ('体育', '运动场', '操场')):
        return '50 · 运动场地'
    if label in ('地形', '周边'):
        return '70 · 地形与城市'
    return '60 · 广场与景观'


camera_info = {v['name']: v for v in json.loads((base/'视角.json').read_text(encoding='utf-8'))}
originals = list(scene.objects)
bpy.context.view_layer.update()
transforms = {o.name: o.matrix_world.copy() for o in originals}
masters = {}
principal = None
for obj in originals:
    if obj.type == 'EMPTY':
        continue
    label = obj.parent.name if obj.parent else '校园建筑'
    transform = transforms[obj.name]
    obj.parent = None
    obj.matrix_world = transform
    if obj.type == 'CAMERA':
        q = camera_info[obj.name]
        path = '00 · 镜头与日光/' + q['kind'] + '视点'
        # The web camera exports vertical FOV at 16:9. Use a fixed horizontal
        # sensor and preserve that angle when exported by Blender at 16:9.
        d = q['perspective']
        obj.data.sensor_fit = 'HORIZONTAL'
        obj.data.sensor_width = 36
        obj.data.lens = 18 / (math.tan(d['yfov']*.5) * d['aspectRatio'])
        obj.data.clip_start, obj.data.clip_end = d['znear'], d['zfar']
        obj.data.display_size = 1.86 if q['kind'] == '航拍' else .28
        obj['网页分组'] = q['kind']
        obj['视点编号'] = q['index']
        if q['estimated']:
            obj['说明'] = '位置为推估'
        if obj.name.startswith('F000'):
            principal = obj
    elif obj.name in placements:
        path = '90 · 原型库'
        masters[obj.name] = obj
    else:
        path = category_for(label) + '/' + label
    col = folder(path)
    for old in list(obj.users_collection):
        old.objects.unlink(obj)
    col.objects.link(obj)

assert principal and len(masters) == len(placements)
scene.camera = principal
bpy.data.batch_remove(ids=[o for o in originals if o.type == 'EMPTY'])
for c in list(bpy.data.collections):
    if not len(c.objects) and not len(c.children):
        bpy.data.collections.remove(c)


def scatter(template, rows):
    code = template.name.removeprefix('proto_')
    group = '乔木' if code.startswith('tree') else '灌木与花坛' if code.startswith('bush') or code.endswith('Pom') else '山林' if code.startswith('ridge') else '公共设施与景观'
    mesh = bpy.data.meshes.new('点位 · ' + code)
    pos, angles, sizes = array('f'), array('f'), array('f')
    for row in rows:
        x, y, z = row['translation']
        a, b, c = row['scale']
        rot = row['rotation']
        pos.extend((x, -z, y))
        angles.extend((0, 0, 2 * math.atan2(rot[1], rot[3])))
        sizes.extend((a, c, b))
    mesh.vertices.add(len(rows))
    mesh.vertices.foreach_set('co', pos)
    for name, values in [('rotation_xyz', angles), ('scale_xyz', sizes)]:
        attr = mesh.attributes.new(name, 'FLOAT_VECTOR', 'POINT')
        attr.data.foreach_set('vector', values)
    mesh.update()
    obj = bpy.data.objects.new(code + ' · ' + str(len(rows)) + ' 处', mesh)
    folder('80 · 植被及设施实例/' + group).objects.link(obj)
    obj['原型'] = template.name
    obj['数量'] = len(rows)
    mod = obj.modifiers.new('按原始坐标放置', 'NODES')
    tree = bpy.data.node_groups.new('布设 · ' + code, 'GeometryNodeTree')
    tree.interface.new_socket(name='Geometry', in_out='INPUT', socket_type='NodeSocketGeometry')
    tree.interface.new_socket(name='Geometry', in_out='OUTPUT', socket_type='NodeSocketGeometry')
    mod.node_group = tree
    def node(kind, x, y):
        n = tree.nodes.new(kind)
        n.location = (x, y)
        return n
    ip = node('NodeGroupInput', -540, 290)
    out = node('NodeGroupOutput', 324, 250)
    info = node('GeometryNodeObjectInfo', -540, 152)
    info.inputs['Object'].default_value = template
    info.inputs['As Instance'].default_value = True
    inst = node('GeometryNodeInstanceOnPoints', 16, 249)
    tree.links.new(ip.outputs[0], inst.inputs['Points'])
    tree.links.new(info.outputs['Geometry'], inst.inputs['Instance'])
    tree.links.new(inst.outputs['Instances'], out.inputs[0])
    for j, key in enumerate(('Rotation', 'Scale')):
        attr = node('GeometryNodeInputNamedAttribute', -244, 90-j*188)
        attr.data_type = 'FLOAT_VECTOR'
        attr.inputs['Name'].default_value = key.lower() + '_xyz'
        tree.links.new(attr.outputs['Attribute'], inst.inputs[key])


for k, rows in placements.items():
    scatter(masters[k], rows)
folder('90 · 原型库').hide_render = True
folder('90 · 原型库').hide_viewport = True

for mat in bpy.data.materials:
    mat.use_backface_culling = False
    if not mat.node_tree:
        continue
    for n in mat.node_tree.nodes:
        if n.type == 'TEX_IMAGE' and n.image:
            n.interpolation = 'Linear'
for i in bpy.data.images:
    if i.source != 'FILE':
        continue
    if not i.packed_file:
        i.pack()
    assert i.packed_file and i.size[0] and i.size[1], 'Missing texture ' + i.name
    # Keep imported PNG bytes resident. Assigning filepath would reload an external file.
    i.filepath_raw = '//textures/' + i.name + ('' if i.name.lower().endswith('.png') else '.png')

world = bpy.data.worlds.new('晴天 · 天光')
scene.world = world
world.use_nodes = True
bg = world.node_tree.nodes.get('Background')
def install_hemisphere():
    # The source is a 360° × 90° upper hemisphere. Directly projecting it as
    # a whole sphere would put the horizon at the wrong height.
    tree = world.node_tree
    def node(kind, name, x, y):
        v = tree.nodes.new('ShaderNode' + kind)
        v.label, v.location = name, (x, y)
        return v

    def op(name, a, b, x, y, clip=False):
        v = node('Math', '', x, y)
        v.operation, v.use_clamp = name, clip
        tree.links.new(a, v.inputs[0])
        if isinstance(b, (int, float)):
            v.inputs[1].default_value = b
        elif b is not None:
            tree.links.new(b, v.inputs[1])
        return v.outputs[0]

    coord = node('TexCoord', '世界方向', -2070, 360)
    split = node('SeparateXYZ', '东 · 北 · 天顶', -1880, 360)
    tree.links.new(coord.outputs['Generated'], split.inputs[0])
    x, y, z = split.outputs[:3]
    heading = op('ARCTAN2', x, op('MULTIPLY', y, -1., -1680, 536), -1480, 550)
    u = op('ADD', op('DIVIDE', heading, math.tau, -1280, 550),
           .5-math.atan2(.67, .46)/math.tau, -1080, 550)
    height = op('MAXIMUM', z, .002, -1680, 220)
    v = op('MULTIPLY', op('ARCSINE', height, None, -1480, 220), 2/math.pi, -1280, 220)
    uv = node('CombineXYZ', '半球展开', -876, 470)
    tree.links.new(u, uv.inputs[0])
    tree.links.new(v, uv.inputs[1])
    tex = node('TexImage', 'Kloofendal · Poly Haven CC0', -661, 491)
    sky = bpy.data.images.load(str(Path(__file__).parent / 'skylight.jpg'))
    sky.name = 'skylight.jpg'
    sky.pack()
    sky.filepath_raw = '//textures/skylight.jpg'
    tex.image = sky
    tex.extension = 'REPEAT'
    tree.links.new(uv.outputs[0], tex.inputs['Vector'])
    fade = op('MULTIPLY', height, 5.15, -850, 73, True)
    mix = node('MixRGB', '天际线薄雾', -332, 256)
    mix.inputs[1].default_value = (.626, .735, .828, 1)
    tree.links.new(fade, mix.inputs[0])
    tree.links.new(tex.outputs[0], mix.inputs[2])
    tree.links.new(mix.outputs[0], bg.inputs[0])
    bg.location = (-70, 256)
    tree.nodes.get('World Output').location = (215, 260)
    bg.inputs[1].default_value = .96


install_hemisphere()
world.mist_settings.falloff = 'LINEAR'
world.mist_settings.start = 98.
world.mist_settings.depth = 3910.
scene.view_layers[0].use_pass_mist = True
scene.view_layers[0].use_pass_z = True
scene.use_nodes = True
comp = scene.node_tree
comp.nodes.clear()
rl = comp.nodes.new('CompositorNodeRLayers')
rl.location = (-608, 286)
mul = comp.nodes.new('CompositorNodeMath')
mul.operation = 'MULTIPLY'
mul.inputs[1].default_value = .739
mul.label = '距离雾浓度'
mul.location = (-330, 30)
comp.links.new(rl.outputs['Mist'], mul.inputs[0])
# Use camera depth for the sky mask. Distant mountains can exceed mist depth.
mask = comp.nodes.new('CompositorNodeMath')
mask.operation = 'LESS_THAN'
mask.inputs[1].default_value = 9649.0
mask.location = (-330, -144)
comp.links.new(rl.outputs['Depth'], mask.inputs[0])
factor = comp.nodes.new('CompositorNodeMath')
factor.operation = 'MULTIPLY'
factor.location = (-142, 34)
comp.links.new(mask.outputs[0], factor.inputs[0])
comp.links.new(mul.outputs[0], factor.inputs[1])
air = comp.nodes.new('CompositorNodeMixRGB')
air.location = (46, 283)
air.label = '空气透视'
air.inputs[2].default_value = (.585, .716, .823, 1.)
comp.links.new(factor.outputs[0], air.inputs[0])
comp.links.new(rl.outputs['Image'], air.inputs[1])
done = comp.nodes.new('CompositorNodeComposite')
done.location = (280, 265)
comp.links.new(air.outputs[0], done.inputs[0])
sun = bpy.data.lights.new('东南日照', 'SUN')
sun.energy = 2.87
sun.angle = math.radians(1.2)
sun.color = (1, .917, .802)
o = bpy.data.objects.new('东南日照', sun)
folder('00 · 镜头与日光').objects.link(o)
o.location = (300, -240, 540)
o.rotation_euler = Vector((-.67, .46, -1)).to_track_quat('-Z', 'Y').to_euler()
bpy.ops.object.select_all(action='DESELECT')
bpy.context.view_layer.update()
for screen in bpy.data.screens:
    for area in screen.areas:
        for sp in area.spaces:
            if sp.type == 'FILE_BROWSER' and sp.params:
                sp.params.directory = b'/' * 256
                sp.params.directory = b'//'
        if area.type != 'VIEW_3D':
            continue
        v = area.spaces.active
        v.overlay.show_overlays = False
        v.clip_start, v.clip_end = .13, 10000
        v.shading.type = 'MATERIAL'
        v.shading.use_scene_lights = True
        v.shading.use_scene_world = True
        v.shading.studiolight_background_alpha = .5
        v.shading.studiolight_background_blur = .62
        v.lens = 27
        reg = v.region_3d
        reg.view_distance = 197
        reg.view_location = (0, 433, 26)
        reg.view_rotation = principal.matrix_world.to_quaternion()
        reg.view_perspective = 'PERSP'

bpy.data.texts.new('关于青岛校区.txt').write(f"""山东科技大学 · 青岛校区室外模型
长度单位为米。X 轴大致向东，Y 轴从南大门指向北门，Z 轴向上。
在“00 · 镜头与日光”中可选 {len(camera_info)} 个镜头。F 开头为航拍，P 为步行，D 为公寓楼号，L 为图书馆近景。
按小键盘 0 切换到相机视图。选中相机后按 Ctrl + 小键盘 0 切换活动相机。
在“80 · 植被及设施实例”中选中点位物体，进入编辑模式即可移动单个点。隐藏的“90 · 原型库”保存共用几何。
天空贴图 Kloofendal 48d Partly Cloudy (Pure Sky)，Greg Zaal 和 Jarod Guest，Poly Haven CC0
https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky
当前太阳和天空为 Blender 独立预设。离线网页提供实时漫游、动态时钟、季节、天气和独立的反射着色。
校方照片仅用于核对可见形体。部分窗数、背立面、楼号、位置、标高和新建区域存在推估，详见 SURVEY.md。
非官方模型，仅供虚拟漫游。校方总平面图 https://jijian.sdust.edu.cn/info/1169/2279.htm
地图数据 © OpenStreetMap contributors，ODbL 1.0 https://www.openstreetmap.org/copyright
地形参考 Mapzen Terrain Tiles · global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey.
https://registry.opendata.aws/terrain-tiles/
校外轮廓 CMAB（Zhang, Zhao & Long, 2025），已裁剪、重投影、简化。CC BY 4.0
https://doi.org/10.6084/m9.figshare.27992417  https://creativecommons.org/licenses/by/4.0/
""")
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(destination), compress=True)
print('SAVED', destination.name, len(scene.objects), len(category), len(camera_info), flush=True)
