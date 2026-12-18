# 山东科技大学青岛校区 · 图书信息中心样板区

## 体验漫游

使用支持 WebGL 2 的新版 Chrome 或 Edge 打开仓库中的 `docs/index.html` 或发行附件 `SDUST-Campus.html`。页面包含地图、模型、贴图和渲染代码，单文件即可离线运行。帮助页中另有需要联网查看的参考资料。

- 页面默认从图书信息中心南广场开始。按 M 打开地图，搜索楼名或类别，从 20 个位置中选择目的地，也可在地图上点选校内位置。
- 按 F 切换步行和鸟瞰。W、A、S、D 移动，Shift 加速，鼠标拖动转向。步行时滚轮改变视野，可放大窗框和入口。鸟瞰时滚轮前后飞行，Q 下降，E 上升。
- 按 1 到 5 依次切换楼前、台阶、门廊、航拍和全校。按空格跳跃。点击右下角的“自动漫游”可从南门沿中轴穿过 J1 连廊。
- 按 U 隐藏或恢复界面，L 控制地标名称，Home 回到图书馆楼前。手机可使用左下摇杆、拖动与双指缩放。

- 按 T 或点击右上角的时间，可调 24 小时时刻、自动昼夜、四季、晴阴雨雾雪和四档画质。高画质和极致开启接触阴影，流畅档关闭门廊实景反射。硬件较弱时先选标准或流畅。
- 夜间可看灯光，雨天留意广场路面，秋季建议按 4 查看树冠。按 H 打开指南，Esc 关闭面板或停止自动漫游。

## 样板区依据和边界

- [山东科技大学基建处项目资料](https://jijian.sdust.edu.cn/info/1168/1854.htm)给出设计高度 70 米，主楼地上 13 层、裙房 3 层。模型以此作为尺度基准。
- [校方竣工后实景](https://jijian.sdust.edu.cn/info/1151/2529.htm)用于核对侧面竖向遮阳片、深色窗带、砖红格栅、裙楼浅色屋顶和斜玻璃采光顶。南入口根据[交流活动实拍](https://library.qust.edu.cn/info/1042/3274.htm)校对石材错缝、玻璃分格、门楣字样与电子屏。电子屏的文字只代表拍照时的内容。
- 立面分格按能看到的照片计数或推算。背面窗数、屋面设备、庭院灯坐标、台阶与绿植尺寸、道路标高仍需立面图、测绘或多角度照片复核。校内其余建筑沿用精细版，本轮没有逐栋验收。行人、车流、室内均未制作。
- 环境采用四季代表日的近似太阳轨迹，树叶与地表色调随季节变化。雨、雪、雾和夜景为视觉模拟，不接入实况。玻璃使用场景反射缓存和环境贴图。浏览器材质、操作、日照与天气由网页运行，GLB 和 Blender 用于静态模型编辑。
- 天空纹理来自 [Kloofendal 48d Partly Cloudy (Pure Sky)](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky)，Greg Zaal 和 Jarod Guest，按 [CC0](https://polyhaven.com/license) 使用。离线包内已含压缩版，重建时无需下载天空。

## 构建成品

在新的空文件夹中解压源码包，在解压后的 work 目录执行以下命令。首次安装依赖需要联网。脚本将生成同级 outputs 目录，重复构建会覆盖该目录下的同名成品。

```powershell
npm.cmd ci
node --max-old-space-size=4096 world.mjs
node pack.mjs
node verify.mjs
node pages.mjs
```

以 Windows、Node.js 24 和 Blender 4.4 为构建环境。中文标识使用华文行楷、华文楷体和微软雅黑，其他系统可能替换字体。可选的 Blender 工程通过以下命令生成，请按安装位置修改路径。

```powershell
& 'C:\Program Files\Blender Foundation\Blender 4.4\blender.exe' --background --factory-startup -t 4 --python-exit-code 1 --python blend.py
```

| 文件 | 用途 |
| --- | --- |
| geo/osm.json、geo/convert.cjs、geo/campus.json | 清除编辑者元数据和联系字段的地图摘录、坐标转换脚本及本地校园数据 |
| world.mjs | 校区范围、道路、地形、植栽、跳转位置与导览曲线 |
| gate.mjs、library.js、admin.mjs | 南大门与 J1、图书信息中心、行政楼的几何模型 |
| facades.mjs | 学海和学者餐厅、教学楼、公寓、其他办公楼及各类窗格和砖材 |
| landmarks.mjs、details.mjs、sports.js | 广场、钟楼、湖岸、导向牌和运动场 |
| foliage.mjs、surfaces.mjs、paint.mjs | 行道树与垂柳、铺装和表面材质 |
| mesh.mjs、glb.mjs | 网格生成、纹理绘制、GLB 封装 |
| viewer.js、map.js、render.js、page.html | 视角和碰撞、地图、光照与网页控件 |
| library-materials.mjs、forecourt.mjs | 石材、铭牌、天窗、广场、灯具、绿化和附属设施 |
| atmosphere.js、reflect.js、contact.js | 光照与天气、玻璃倒影和路灯光斑、屏幕空间接触阴影 |
| check-web.cjs | 可选离线浏览器测试。安装 Chrome 后执行 node check-web.cjs，会在 outputs 生成测试截图和记录 |
| pack.mjs、verify.mjs、pages.mjs | 单文件网页打包、GLB 数据及落点与路径检查、更新 docs/index.html |
| blend.py | 导入 GLB、整理 Blender 集合并配置照明和十三台相机 |

模型以南大门中心为原点，单位为米。网页中 X 正向大致朝东，Z 负向沿中轴指向图书馆，Y 轴向上。Blender 中 Z 轴向上，Y 正向指向图书馆。小键盘 0 可查看当前相机。选中另一台相机后按 Ctrl + 小键盘 0 切换。

修改网页界面、光照或操控后运行 pack.mjs。修改建筑、植被或地图后，依次执行 world.mjs、pack.mjs 和 verify.mjs，再按需重建 Blender 工程。手工修改 Blender 工程不会自动同步到网页。网页有额外的玻璃反射、水面、地面阴影和傍晚光照效果，其他查看器中的材质显示可能有差异。

## 建模依据与范围

模型用于校园室外浏览与编辑。公开地图提供平面轮廓。根据实拍估算建筑正面比例、层高与材料，根据主要立面推测部分侧墙和背面。地图未覆盖的住宅、校外建筑、山体、景观、小品和部分入口为示意。没有测绘精度，未制作室内空间。校园实拍仅用于观察，未作为模型贴图分发。

- [校园总体规划](https://jijian.sdust.edu.cn/info/1169/2279.htm)、[南门与校园中轴](https://news.sdust.edu.cn/info/1132/78446.htm)、[观海新闻航拍](https://www.guanhai.com.cn/p/97057.html)及 [Qsx753698 拍摄的校门](https://commons.wikimedia.org/wiki/File:SDUST_20140830.jpg)。
- [图书信息中心资料](https://www.sdust.edu.cn/info/1034/6759.htm)与[图书馆南入口实拍](https://library.qust.edu.cn/info/1042/3274.htm)。
- [校园餐厅](https://news.sdust.edu.cn/info/1137/57676.htm)和[学生公寓](https://jijian.sdust.edu.cn/info/1167/2362.htm)。
- 地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)。本包所含地图数据及地理数据的转换和补充依照 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。[校园范围](https://www.openstreetmap.org/way/510567748)。
- 山体相对高度参考 [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)，SRTM/GMTED2010 courtesy of the U.S. Geological Survey。
- 网页使用 [Three.js](https://threejs.org/)，MIT 许可文本在 Three-LICENSE.txt 与成品网页末尾。
