import bpy, os, math, mathutils
from mathutils import Vector
base=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','outputs'))
src=os.path.join(base,'山东科技大学青岛校区.glb')
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=src)
scene=bpy.context.scene
scene.name='山东科技大学 · 图书信息中心样板区'
scene.unit_settings.system='METRIC'
scene.unit_settings.scale_length=1
scene.render.engine='BLENDER_EEVEE_NEXT'
scene.view_settings.view_transform='Standard'
scene.view_settings.look='None'
scene.render.resolution_x=1920
scene.render.resolution_y=1080
scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG'
scene.render.image_settings.color_mode='RGB'
scene.render.film_transparent=False
scene.render.filepath='//图书信息中心.png'
category={}
def folder(name):
 if name not in category:
  c=bpy.data.collections.new(name)
  scene.collection.children.link(c)
  category[name]=c
 return category[name]
allobjs=list(scene.objects)
print('CHECK',len(allobjs),len(bpy.data.images),sum(len(m.vertices) for m in bpy.data.meshes))
assert all(i.size[0]>0 and i.size[1]>0 for i in bpy.data.images)
assert all(math.isfinite(v) for m in bpy.data.meshes for p in m.vertices for v in p.co)
for obj in allobjs:
 if obj.type!='MESH':continue
 if obj.parent is not None:
  parent=obj.parent.name
  if parent.startswith('绿化与设施'):
   code=obj.data.name
   parent='行道树与林木' if 'tree' in code else '花灌木' if 'bush' in code else '路灯与长椅'
  omat=obj.matrix_world.copy()
  obj.parent=None
  obj.matrix_world=omat
 else:
  parent='校园建筑'
 dest=folder(parent)
 for coll in list(obj.users_collection):coll.objects.unlink(obj)
 dest.objects.link(obj)
for o in allobjs:
 if o.type=='EMPTY' and not o.children:bpy.data.objects.remove(o,do_unlink=True)
for c in list(bpy.data.collections):
 if len(c.objects)==0 and len(c.children)==0:bpy.data.collections.remove(c)
for o in list(scene.objects):
 if o.type=='MESH' and o.data.name.startswith('proto_'):
  o.name='校园 · '+o.data.name.replace('proto_tree','乔木 ').replace('proto_bush','绿篱 ').replace('proto_lamp','路灯').replace('proto_bench','长椅')
for m in bpy.data.materials:
 m.use_backface_culling=False
 if not m.node_tree: continue
 for n in m.node_tree.nodes:
  if n.type=='TEX_IMAGE' and n.image:n.interpolation='Linear'
for i in bpy.data.images:
 if i.source=='FILE' and not i.packed_file:
  try:i.pack()
  except: pass
world=bpy.data.worlds.new('晴天 · 天光')
scene.world=world;world.use_nodes=True
bg=world.node_tree.nodes.get('Background')
bg.inputs[0].default_value=(.67,.825,.94,1)
bg.inputs[1].default_value=.66
camset=folder('00 · 摄像机和日光')
def cam(name,pos,target,lens):
 data=bpy.data.cameras.new(name)
 obj=bpy.data.objects.new(name,data);camset.objects.link(obj)
 obj.location=pos;obj.rotation_euler=(Vector(target)-Vector(pos)).to_track_quat('-Z','Y').to_euler()
 data.lens=lens;data.clip_start=.16;data.clip_end=8000;data.display_size=4
 return obj
principal=cam('01 · 中轴鸟瞰',(110,-16,115),(0,319,0),23.6)
cam('02 · 南大门',(0,-52,1.78),(0,20,9.8),18)
cam('03 · 泰山广场',(0,141,1.78),(0,322,17.5),19)
cam('04 · 图书信息中心',(0,330,1.77),(0,426,38.5),16)
cam('05 · 全校总览',(-260, -1030,1700),(-260,310,0),23)
cam('06 · J1 连廊',(-5,206,1.77),(0,287,13.4),21)
cam('07 · 行政楼',(-92,-20,1.77),(-137,52,26.6),19.5)
cam('08 · 学者餐厅',(-462,534,1.77),(-462,563,7.3),19)
cam('09 · 学海餐厅',(509,532,1.77),(509,563,8.4),19)
cam('10 · 学生公寓',(-84,547,1.77),(-113,582,9.3),20)
cam('11 · 南入口台阶',(0,370,1.77),(0,400,10.0),19)
cam('12 · 图书馆门廊',(-2.45,387,3.17),(0,400,10.75),13.4)
principal=cam('13 · 图书信息中心航拍',(102,268,70),(0,433,26),23)
scene.camera=principal
sun=bpy.data.lights.new('东南日照','SUN')
sun.energy=2.8;sun.angle=math.radians(1.7)
sun.color=(1,.921,.801)
o=bpy.data.objects.new('东南日照',sun);camset.objects.link(o)
o.location=(300,-240,540);o.rotation_euler=Vector((-.67,.46,-1)).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.select_all(action='DESELECT')
for screen in bpy.data.screens:
 for a in screen.areas:
  # Do not embed the creator's home directory from Blender's file browser.
  for sp in a.spaces:
   if sp.type=='FILE_BROWSER' and sp.params:
    sp.params.directory=b'/'*256
    sp.params.directory=b'//'
  if a.type=='VIEW_3D':
   v=a.spaces.active
   v.overlay.show_overlays=False;v.clip_start=.18;v.clip_end=8400
   v.shading.type='MATERIAL'
   v.shading.use_scene_lights=True;v.shading.use_scene_world=False
   v.shading.studiolight_background_alpha=.5
   v.shading.studiolight_background_blur=.62
   v.lens=30
   reg=v.region_3d;reg.view_distance=197
   reg.view_location=(0,433,26);reg.view_rotation=principal.rotation_euler.to_quaternion()
   reg.view_perspective='PERSP'
bpy.data.texts.new('关于青岛校区.txt').write("""山东科技大学 · 青岛校区
单位为米，X 轴大致向东，Y 轴从南大门指向北门，Z 轴向上。
工程按建筑、景观和公共设施分组。行道树等重复物体共用网格。
按小键盘 0 切换到相机视图。场景内设十三个相机，选中后可用 Ctrl + 小键盘 0 切换。
如需在地面自由行走，请打开随附的“打开校园漫游.html”。
此为室外示意模型，没有楼宇室内。部分建筑、山体、树木和设施按公开资料近似重建。
道路和建筑轮廓 © OpenStreetMap contributors，ODbL 1.0。
https://www.openstreetmap.org/copyright
https://www.openstreetmap.org/way/510567748
校方规划图 https://jijian.sdust.edu.cn/info/1169/2279.htm
图书信息中心 https://www.sdust.edu.cn/info/1034/6759.htm
南门与中轴 https://news.sdust.edu.cn/info/1132/78446.htm
校园航拍 https://www.guanhai.com.cn/p/97057.html
图书馆正立面 https://library.qust.edu.cn/info/1042/3274.htm
图书信息中心实景 https://jijian.sdust.edu.cn/info/1151/2529.htm
餐厅 https://news.sdust.edu.cn/info/1137/57676.htm
学生公寓 https://jijian.sdust.edu.cn/info/1167/2362.htm
地形参考 Mapzen Terrain Tiles，SRTM/GMTED2010 courtesy of the U.S. Geological Survey
https://registry.opendata.aws/terrain-tiles/
""")
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(base,'青岛校区建模工程.blend'),compress=True)
print('SAVED', len(scene.objects), len(category))
