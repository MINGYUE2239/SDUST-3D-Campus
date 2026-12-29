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
import sys
from tempfile import TemporaryDirectory

import bpy
from mathutils import Vector

base = Path(__file__).resolve().parent.parent / 'outputs'
street = '--street' in sys.argv
source = base / ('北门小吃街.glb' if street else '山东科技大学青岛校区.glb')
destination = base / ('北门小吃街.blend' if street else '青岛校区建模工程.blend')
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
scene.name = '山东科技大学 · 北门小吃街' if street else '山东科技大学 · 青岛校区'
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = 1
scene.render.engine = 'BLENDER_EEVEE_NEXT'
scene.eevee.shadow_pool_size = '1024'
scene.eevee.shadow_resolution_scale = .82
scene.eevee.gtao_distance = 1.18
scene.eevee.gtao_quality = .68
scene.view_settings.view_transform = 'Standard'
scene.view_settings.look = 'None'
scene.render.resolution_x = 1920
scene.render.resolution_y = 1080
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGB'
scene.render.film_transparent = False
scene.render.filepath = '//小吃街渲染.png' if street else '//校园鸟瞰.png'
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


interior = '11 · 图书馆室内'


def library_floor(n):
    return interior + f'/{int(n):02d}F · ' + ('公共空间' if int(n) <= 8 else '上部可见构造')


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


poses = base / ('北门小吃街视角.json' if street else '视角.json')
camera_info = {v['name']: v for v in json.loads(poses.read_text(encoding='utf-8'))}
originals = list(scene.objects)
bpy.context.view_layer.update()
transforms = {o.name: o.matrix_world.copy() for o in originals}
masters = {}
principal = None
street_parts = sorted({m.get('kind', '').split('／')[1] for m in originals if m.get('kind', '').startswith('北门小吃街／')})
# Cross-reference model slots with the public source register. Split shopfronts
# such as 05A/05B keep their structural bay labels in the Blender outliner.
by_piece, by_shop = {}, {}
if street:
    units = json.loads((base/'北门小吃街门面核对表.json').read_text(encoding='utf-8'))
    aliases = {'公寓底商与街角': '天和公寓沿街', '八号楼沿街立面': '八号楼南面'}
    by_shop = {u['id']: u for u in units if u['id'] is not None}
    groups = {}
    for item in originals:
        bits = item.get('kind', '').split('／')
        if len(bits) >= 3 and bits[0] == '北门小吃街' and bits[2] != '镀膜玻璃':
            groups.setdefault(bits[1], set()).add(bits[2])
    # Some numbered fronts are now a real corridor. Keep stable observation
    # codes on empties without creating artificial walls or mirrored shops.
    by_code = {u['cam']: u for u in units}
    gaps = [u for u in units if u['kind'] == '通道与接缝']
    side_returns = {('公寓 A 北面', '便利店折角'): 'S014'}
    for part, names in groups.items():
        if part == '流动摊':
            carts = {u['name']: u for u in units if u['kind'] == '流动摊'}
            assert set(carts) == names
            for key in names:
                by_piece[part, key] = carts[key]
            continue
        names = [k for k in names if (part,k) not in side_returns]
        row = aliases.get(part, part)
        line = [u for u in units if u['row'] == row and u['kind'] != '通道与接缝']
        assert len(line) == len(names), (part, len(line), len(names))
        for key, fallback in zip(sorted(names), line):
            prefix = key.split(' ')[0]
            u = by_code.get(prefix, fallback)
            assert u['row'] == row and u not in gaps, (part, key, u['cam'])
            assert not u['name'] or key.endswith(' ' + u['name']) or (
                u['previous'] and key.endswith(' ' + u['previous'])) or (
                key.endswith(' 外观') and u['cam'] in {'K047','K048','K090'}), (part, key, u['name'])
            by_piece[part, key] = u
    assert len(by_piece) + len(gaps) == len(units)
    assert len(set(u['cam'] for u in by_piece.values())) == len(by_piece)


def street_info(obj, unit):
    obj['格位类型'] = unit['kind']
    obj['核对表街段'] = unit['row']
    obj['核对表格位'] = unit['slot']
    obj['网页逐格'] = '?bay=' + str(unit['bay'])
    obj['模型面宽米'] = unit['width']
    obj['沿排顺序'] = unit['angle']
    obj['相邻格位'] = unit['from'] + ' ← 本格 → ' + unit['to']
    obj['核对状态'] = unit['tag']
    obj['实景线索'] = unit['detail']
    obj['不确定项'] = unit['gap']
    obj['来源日期'] = unit['date']
    obj['参考链接'] = unit['refs'][0][1]
    for k, (caption,url,when) in enumerate(unit['refs'][1:], 2):
        obj[f'参考链接 {k}'] = url
    obj['原88处复核'] = unit['revisit']
    obj['可见字样'] = unit['sign'] or ''
    obj['模型位置'] = unit['name'] or unit['blade'] or unit['cam']
    if unit['cam']:
        obj['镜头前缀'] = unit['cam']
        obj['网页店招'] = unit['href']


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
        if q['kind'] == '店招':
            path += '/' + q['section']
            obj['网页店招'] = '?shop=' + str(q['shop'])
            obj['依据视点'] = q['sourcePlace']
            street_info(obj, by_shop[q['shop']])
        if q['kind'] == '格位':
            path += '/' + q['section']
            obj['依据视点'] = q['sourcePlace']
            street_info(obj, units[q['bay']])
        if q['kind'] == '馆内':
            obj['楼层'] = q['floor']
            obj['室内点位'] = q['room']
            obj['参考场景'] = q['reference'] or '补充视角'
            path += f"/{q['floor']:02d}F · 馆内镜头"
        if obj.name.startswith('F048' if street else 'F000'):
            principal = obj
    elif obj.name in placements:
        path = '90 · 原型库'
        masters[obj.name] = obj
    elif label == '图书馆室内':
        _, number, layer, *_ = obj.get('kind', obj.name).split('／')
        obj['楼层'] = int(number)
        path = library_floor(number) + f'/{number}F · {layer}'
    elif label == '北门小吃街':
        pieces = obj.get('kind', obj.name).split('／')[1:]
        if pieces[-1] == '镀膜玻璃':
            pieces.pop()
        part = pieces[0]
        path = '41 · 北门小吃街/' + part
        obj['街区'] = label
        obj['分区'] = part
        if len(pieces) > 1:
            # Collection names are global and capped at 63 UTF-8 bytes.
            tag = f'{street_parts.index(part)+1:02d}'
            key = part, pieces[1]
            if street and key in side_returns:
                owner = by_code[side_returns[key]]
                path += '/便利店北面'
                obj['附属立面'] = owner['cam']
                street_info(obj, owner)
            else:
                label = pieces[1]
                if street:
                    unit = by_piece[key]
                    label = unit['cam'] + ' ' + (unit['name'] or unit['blade'] or unit['tag'])
                    obj['原结构编号'] = pieces[1].split(' ')[0]
                    street_info(obj, unit)
                obj['门面'] = label
                path += '/' + tag + ' · ' + label
    elif label == '砚湖':
        part = obj.get('kind', obj.name).split('／')[-1]
        sub = '红亭' if part.startswith('红亭 · ') else part
        path = '60 · 广场与景观/砚湖/' + sub
        obj['地标'] = '砚湖'
        obj['分区'] = sub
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


def scatter(template, rows, floor=None):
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
    if floor:
        obj['楼层'] = floor
        obj.name = f'{floor:02d}F · ' + obj.name
        folder(library_floor(floor) + f'/{floor:02d}F · 家具与构件').objects.link(obj)
    elif code.startswith('yan'):
        part = '红亭' if code in ('yanPosts', 'yanHips') else '岸边芦苇'
        obj['地标'] = '砚湖'
        obj['分区'] = part
        folder('60 · 广场与景观/砚湖/' + part).objects.link(obj)
    else:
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
    if k.startswith('proto_lib'):
        floors = defaultdict(list)
        for row in rows:
            floors[row['extras']['floor']].append(row)
        for number, placements_on_floor in floors.items():
            scatter(masters[k], placements_on_floor, number)
    else:
        scatter(masters[k], rows)
folder('90 · 原型库').hide_render = True
folder('90 · 原型库').hide_viewport = True

for mat in bpy.data.materials:
    mat.use_backface_culling = False
    if not mat.node_tree:
        continue
    # Approximate diffuse bounce from the ceiling lights only on interior finishes.
    # Use the imported albedo so vertex tint and artwork are retained in Eevee.
    if mat.name.startswith('室内 · ') and not mat.name.startswith(('室内 · 清玻璃', '室内 · 窗景', '室内 · 照明')):
        node = next((n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        if node:
            base_color = node.inputs['Base Color']
            if base_color.is_linked:
                mat.node_tree.links.new(base_color.links[0].from_socket, node.inputs['Emission Color'])
            else:
                node.inputs['Emission Color'].default_value = base_color.default_value
            node.inputs['Emission Strength'].default_value = .046
            if base_color.is_linked:
                tree = mat.node_tree
                color = base_color.links[0].from_socket
                ao = tree.nodes.new('ShaderNodeAmbientOcclusion')
                ao.location = (node.location.x-630, node.location.y-686)
                ao.inputs['Distance'].default_value = 1.24
                ao.samples = 6
                mix = tree.nodes.new('ShaderNodeMixRGB')
                mix.location = (node.location.x-247, node.location.y-270)
                mix.blend_type = 'MULTIPLY'
                mix.inputs[0].default_value = .68
                tree.links.new(color, mix.inputs[1])
                tree.links.new(ao.outputs[0], mix.inputs[2])
                tree.links.new(mix.outputs[0], base_color)
                if mat.name.startswith(('室内 · 木皮', '室内 · 木地板', '室内 · 抛光砖', '室内 · 织物', '室内 · 米黄石材', '室内 · 红木漆', '室内 · 栗木端板')):
                    wood = '木' in mat.name
                    empty = tree.nodes.new('ShaderNodeTexCoord')
                    empty.location = (node.location.x-1380, node.location.y-1110)
                    vec = tree.nodes.new('ShaderNodeVectorMath')
                    vec.operation = 'MULTIPLY'
                    vec.inputs[1].default_value = (1., 1., 17.) if wood else (1., 1., 1.)
                    vec.location = (node.location.x-1170, node.location.y-1110)
                    grain = tree.nodes.new('ShaderNodeTexNoise')
                    grain.location = (node.location.x-955, node.location.y-1110)
                    grain.inputs['Scale'].default_value = 3 if wood else 197 if '织物' in mat.name else 4.58
                    grain.inputs['Detail'].default_value = 3.95
                    grain.inputs['Roughness'].default_value = .63
                    grain.inputs['Distortion'].default_value = .14
                    surface = tree.nodes.new('ShaderNodeMixRGB')
                    surface.location = (node.location.x-575, node.location.y-1110)
                    surface.blend_type = 'MULTIPLY'
                    surface.inputs[0].default_value = .31 if wood else .21
                    tree.links.new(empty.outputs['Object'], vec.inputs[0])
                    tree.links.new(vec.outputs[0], grain.inputs['Vector'])
                    tree.links.new(grain.outputs[0], surface.inputs[2])
                    tree.links.new(color, surface.inputs[1])
                    tree.links.new(surface.outputs[0], mix.inputs[1])
                    if '抛光砖' in mat.name:
                        # Anchor tile joints to Blender metres, across all
                        # disconnected pieces of the same polished floor.
                        xyz = tree.nodes.new('ShaderNodeNewGeometry')
                        xyz.location = (node.location.x-1165, node.location.y-1640)
                        tiles = tree.nodes.new('ShaderNodeTexBrick')
                        tiles.label = '大厅抛光砖 · 900 mm（推估）'
                        tiles.location = (node.location.x-931, node.location.y-1570)
                        tiles.offset = 0.0
                        tiles.inputs['Scale'].default_value = 1.0
                        tiles.inputs['Brick Width'].default_value = .90
                        tiles.inputs['Row Height'].default_value = .90
                        tiles.inputs['Mortar Size'].default_value = .00275
                        tiles.inputs['Mortar Smooth'].default_value = .028
                        tiles.inputs['Color1'].default_value = (1., .99, .97, 1.)
                        tiles.inputs['Color2'].default_value = (.941, .937, .926, 1.)
                        tiles.inputs['Mortar'].default_value = (.407, .412, .435, 1.)
                        tree.links.new(xyz.outputs['Position'], tiles.inputs['Vector'])
                        glaze = tree.nodes.new('ShaderNodeMixRGB')
                        glaze.label = '地面接缝'
                        glaze.blend_type = 'MULTIPLY'
                        glaze.inputs[0].default_value = .82
                        glaze.location = (node.location.x-343, node.location.y-1014)
                        tree.links.new(surface.outputs[0], glaze.inputs[1])
                        tree.links.new(tiles.outputs[0], glaze.inputs[2])
                        tree.links.new(glaze.outputs[0], mix.inputs[1])
                        node.inputs['Roughness'].default_value = .246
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
    # Pack the JPEG from memory. Setting just Image.filepath_raw after
    # loading from disk would retain an absolute path in ImagePackedFile.
    jpeg = (Path(__file__).parent / 'skylight.jpg').read_bytes()
    sky = bpy.data.images.new('skylight.jpg', width=1, height=1, alpha=False)
    sky.source = 'FILE'
    sky.filepath_raw = '//textures/skylight.jpg'
    sky.pack(data=jpeg, data_len=len(jpeg))
    assert sky.packed_file.data == jpeg and sky.size[0] == 4 * sky.size[1]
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
if not street:
    # One luminaire per large zone, with a short falloff to avoid lighting other floors.
    for storey, (alt, h) in enumerate(zip((.6, 6, 12, 17, 22, 27, 32, 37), (4.24, 4.97, 4.13, 4.13, 4.13, 4.13, 4.13, 4.13)), 1):
        centres = [(x, z) for x in (-21, 0, 21) for z in (-21.8, .1, 19.5) if x or z or storey in (1, 2, 8)]
        if storey <= 3:
            centres.extend((x, z) for x in (-51, 51) for z in (-13., 7.))
        for i, (x, z) in enumerate(centres):
            a = bpy.data.lights.new(f'{storey:02d}F · 漫射灯组 {i+1:02d}', 'AREA')
            a.energy = 232 if storey != 2 else 216
            a.shape = 'RECTANGLE'
            a.size, a.size_y = 16, 14
            a.color = (1, .964, .894)
            a.use_custom_distance, a.cutoff_distance = True, 14.5
            a.use_shadow = False
            a.specular_factor = .14
            light = bpy.data.objects.new(a.name, a)
            light.location = (x, 433-z, alt+h)
            folder(library_floor(storey) + f'/{storey:02d}F · 室内布光').objects.link(light)
    # The rising seating bowl reaches the height of the floor above. The three
    # fittings are assigned to the same editable collection as its stage.
    for j, (z, w, d, e) in enumerate([(9.4, 13, 6.3, 540), (17.8, 23, 10, 520), (29.5, 22.6, 11, 479)]):
        name = ('台口', '前排', '后排')[j]
        a = bpy.data.lights.new('1F · 报告厅' + name, 'AREA')
        a.energy = e
        a.shape = 'RECTANGLE'
        a.size, a.size_y = w, d
        a.color = (1, .847, .679) if j == 0 else (1, .927, .852)
        a.use_custom_distance, a.cutoff_distance = True, 14
        a.use_shadow = False
        a.specular_factor = .14
        light = bpy.data.objects.new(a.name, a)
        light.location = (54.93, 433-z, 10.35)
        folder(library_floor(1) + '/01F · 室内布光').objects.link(light)
if street_parts:
    # Local falloff keeps the underground lighting inside the tunnel.
    raw = (base.parent / 'work' / 'modeldata.json').read_text(encoding='utf-8')
    corridor = json.loads(raw)['street']
    del raw
    for i, (x, y, z) in enumerate(corridor['passageLights']):
        light_data = bpy.data.lights.new(f'地道漫射 {i+1:02d}', 'AREA')
        light_data.shape = 'RECTANGLE'
        light_data.size, light_data.size_y = 4.2, 3.8
        light_data.energy, light_data.color = 133, (1, .944, .844)
        light_data.use_custom_distance = True
        light_data.cutoff_distance = 6.35
        light_data.use_shadow = False
        light_data.specular_factor = .17
        obj = bpy.data.objects.new(light_data.name, light_data)
        obj.location = (x, -z, y)
        folder('41 · 北门小吃街/地道布光').objects.link(obj)
    if street:
        scene['场景说明'] = '独立街区，世界坐标与校园一致。米制。门宽及摊位位置为照片推估。'
        scene['可编辑门面数'] = len({(o.get('分区'), o.get('门面')) for o in scene.objects if o.get('门面')})
        for unit in gaps:
            mark = bpy.data.objects.new(unit['cam'] + ' · ' + unit['name'], None)
            mark.location = (unit['x'], unit['y'], .19)
            mark.empty_display_type = 'CIRCLE'
            mark.empty_display_size = min(.32, max(.08, .35*unit['width']))
            mark.hide_render = True
            mark['通道标记'] = unit['cam']
            street_info(mark, unit)
            folder('41 · 北门小吃街/通道与接缝定位').objects.link(mark)
        scene['逐格镜头数'] = len(units)
        scene['通道与接缝数'] = len(gaps)
        for i in range(192, 240):
            cam = next(o for o in scene.objects if o.type == 'CAMERA' and o.name.startswith('P%03d' % i))
            cam['快捷检索'] = '北门小吃街'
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
        reg.view_distance = 85 if street else 197
        reg.view_location = (90., 979., 4.4) if street else (0, 433, 26)
        reg.view_rotation = principal.matrix_world.to_quaternion()
        reg.view_perspective = 'PERSP'

if not street:
    bpy.data.texts.new('关于青岛校区.txt').write(f"""山东科技大学 · 青岛校区与图书馆室内
长度单位为米。X 轴大致向东，Y 轴从南大门指向北门，Z 轴向上。
在“00 · 镜头与日光”中可选 {len(camera_info)} 个镜头。F 开头为航拍，P 为步行，D 为公寓楼号，L 为图书馆近景，I 为馆内镜头。
“11 · 图书馆室内”按楼层分组。1 至 8 层为公共空间，9 层以上只延续中庭可见的上部结构。
对照学校“美丽科大云浏览”的图书馆室内公开场景和校方照片建模。实景参考 https://yyl.sdust.edu.cn/ 。
“60 · 广场与景观 → 砚湖”下可分别编辑红亭、汀步、岸线及南岸平台。P185 位于东岸，P186 在亭内，F045 是俯视红亭的机位。
层高依据公开项目资料。墙位、功能分区、报告厅座席、通道和家具按照片估计。仅供虚拟漫游，请勿据此定位或施工。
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
if street_parts:
    bpy.data.texts.new('关于北门小吃街.txt').write("""山东科技大学青岛校区 · 北门小吃街
场景按米制建模。世界坐标与校区一致。X 向东，Y 沿校区中轴向北，Z 向上。
在“41 · 北门小吃街”中可切换各排门面、摊位、地道和街巷设施。
在独立街区工程内，展开各排集合即可分别选择每家店面和摊位。公用招牌图集已打包。
F047 从校门向街区。F048 俯视双巷。F049 八号楼南面。F050 至 F052 从同一位置看校门、路口和地道。F053 为公寓北街。P192 至 P239 为步行镜头。
独立街区工程内另有 S001 至 S084，编号与网页的 shop 参数相差 1。S029 是八号楼西山墙的旭日小香锅。
在独立街区选中门面或相机，自定义属性里可查格位、相邻关系、参考链接和网页逐格参数。
K001 至 K090 对应前一版 88 处复核点和 2 个转角侧面。
按该轮公开影像，48 处招牌可辨，8 处局部可辨，6 处仅见外形，4 处校正空间，22 处待核。
K043 至 K046、S015、S016、S036 为通道和接缝。七处空物体用于定位，渲染时隐藏。
K004 是友客南侧，K038 是空铺东侧。
例如公寓原有 05 号结构跨的 05A 和 05B 是两个门面，对应核对表第 5、6 格。
选中镜头后按 Ctrl 与小键盘 0 切换活动相机。小键盘 0 可在相机和透视视图之间切换。
地道的楼梯、店面进深、部分门宽、招牌字形、移动摊位和数量按多时点实景估计。
正新鸡排招牌间宽度约 3.05 米，挂牌为 4 米。九号楼按 3 月发布的连续走拍与 7 月转角影像排布，各门宽为推估。
北口 5 个流动摊的招牌、位置与朝向只代表照片中的时刻。钢拱与路障参考连棚入口的同一段实拍。
仅供虚拟参观，不能当作实测图纸或当前商户名录。
公开参考
学校云浏览  https://yyl.sdust.edu.cn/
2026 年发布的实走  https://www.bilibili.com/video/BV13VAZz6ERB/
公寓、横街  https://www.bilibili.com/video/BV1uEAZzTEyf/
八、九号楼  https://www.bilibili.com/video/BV1QjAZzBEVY/
美食城门楣  https://www.douyin.com/video/7682049267045636840
过街通道实走  https://www.bilibili.com/video/BV1QM4y117X8/
八号楼组照  https://qd.58.com/shangpu/89407795245532x.shtml
公寓与摊位  https://qd.58.com/shangpu/86699993793500x.shtml
条纹棚图集  https://www.douyin.com/video/7473361539278359865
三路实走  https://www.bilibili.com/video/BV1SNHseAEtM/ （2024 年发布，店铺可能已更换）
北门地道  https://news.sdust.edu.cn/info/1158/81934.htm
九号楼街口  https://www.bilibili.com/video/BV1JgTa63EzW/?t=1
地道规划  https://epaper.qingdaonews.com/qdrb/html/2022-05/14/content_18544_6128743.htm
地图数据 © OpenStreetMap contributors，ODbL 1.0  https://www.openstreetmap.org/copyright
天空贴图 Kloofendal 48d Partly Cloudy，Greg Zaal 和 Jarod Guest，Poly Haven CC0
https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky
""")
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(destination), compress=True)
print('SAVED', destination.name, len(scene.objects), len(category), len(camera_info), flush=True)
