# 山东科技大学青岛校区 · 建模与验证

## 模型范围

校园坐标以南大门中心为原点，单位为米。网页和 GLB 以 Y 轴向上，X 正向大致朝东，Z 负向沿中轴朝向图书馆。Blender 使用 Z 轴向上，Y 正向朝向图书馆。网页有独立的光照、天气、水面、反射和漫游控制，其他软件中的外观会略有差别。

模型依据不同年份的公开地图、航拍和实景照片制作。[按地点查阅资料](SURVEY.md)可区分照片中可见的细节与推测内容。图书馆可进入 1 至 8 层主要公共区。9 至 13 层只制作中庭能看到的部分。未制作地下层、其他楼宇室内、行人和车流。未进行现场测绘。电子屏内容反映所选照片的拍摄时间。

- [校园总体规划](https://jijian.sdust.edu.cn/info/1169/2279.htm)、[南门与校园中轴](https://news.sdust.edu.cn/info/1132/78446.htm)、[观海新闻航拍](https://www.guanhai.com.cn/p/97057.html)和 [Qsx753698 拍摄的校门](https://commons.wikimedia.org/wiki/File:SDUST_20140830.jpg)作为整体布局参考。
- [图书馆项目资料](https://jijian.sdust.edu.cn/info/1168/1854.htm)、[竣工实景](https://jijian.sdust.edu.cn/info/1151/2529.htm)与[门廊近照](https://library.qust.edu.cn/info/1042/3274.htm)用于确定主楼、裙楼和南入口。设计高度 70 米，主楼地上 13 层，入口台阶和花池按照片估算。
- 对照[后勤航拍](https://houqin.sdust.edu.cn/info/1097/2450.htm)、[南面合影](https://huagong.sdust.edu.cn/info/1066/6641.htm)及[北侧活动照](https://huagong.sdust.edu.cn/info/1037/6840.htm)分别绘制 J1 南向的两排七开间和北向的连续窗带。

## 重建网页和模型

以下命令从仓库根目录开始。测试环境为 Windows、Node.js 24、Chrome 和 Blender 4.4。浏览器脚本也可通过环境变量 `CHROME` 指定 Chromium 可执行文件。依赖安装完成后，仓库自带的数据足以构建离线版。

~~~powershell
Set-Location work
npm.cmd ci
npm.cmd run build
npm.cmd run market:build
npm.cmd run library:glb
npm.cmd run test:glb
npm.cmd run survey
npm.cmd run test:hall
npm.cmd run test:yan
npm.cmd run test:paths
npm.cmd run test:sight
npm.cmd run test:tours
npm.cmd run market:gallery
npm.cmd run test:market
npm.cmd run test:market-gallery
npm.cmd run test:hall-web
npm.cmd run test:facilities
npm.cmd run hall:shots
npm.cmd run hall:facilities
npm.cmd run hall:gallery
npm.cmd run test:facility-page
npm.cmd run test:gallery
npm.cmd run compare
npm.cmd run test:atlas
npm.cmd run test:sites
npm.cmd run catalog
npm.cmd run yan:shots
npm.cmd run yan:gallery
npm.cmd run test:yan-gallery
npm.cmd run pages
~~~

- `build` 在 `outputs` 下生成校园 GLB、视角清单和单文件漫游，同时检查模型和行走路线。`survey` 按导出的网格顶点重新计算照片投影和屋顶匹配，更新 `SURVEY.md`。
- `market:build` 从全校场景导出独立小吃街、门面核对表和北门全景取点。`market:studies` 可独立构建四组补录。`market:gallery` 生成补录、昼夜预览与逐店导览。`test:market`、`test:market-gallery` 和 `test:studies` 核对店面、分层通行、跳转及手机布局。详见[小吃街建模与验证](NORTH-STREET.md)。
- `library:glb` 直接提取校园 GLB 里的图书馆外观、前庭、楼层、家具和 73 台相机。保留原始网格，根节点平移到馆内局部基准。`test:glb` 用 glTF Validator 校验两份 GLB，报告中包含文件的 SHA-256 摘要。
- `test:hall` 检查入口净空、地面、楼梯、路径和馆内遮挡。逐区检查基于实际网格，沿路线核对头顶、脚下与两侧肩宽。东西两处玻璃门按漫游中的开合角度测试。`test:hall-web` 用离线浏览器检查进出馆、导航和手机布局。参见[馆内操作与精度说明](LIBRARY.md)。
- `hall:shots` 使用实际浏览器导出 63 个漫游截图、44 个 4∶3 取景和 5 个构造视角，分别保存在 `outputs/hall-shots` 、`outputs/hall-aligned` 和 `outputs/hall-structure`。`hall:gallery` 将模型截图与核对点编入 `图书馆导览.html`。`test:gallery` 检查链接、各组投影、离线对照与不同宽度的屏幕布局。
- `hall:walls` 生成 31 组室内定点画面、局部切面和 8 层总图。两版应在不同的构建目录中，用同一份 `hall-details.js`、`capture-hall.mjs --walls`、`hall-slices.mjs` 和同一套网页相机逻辑拍摄。参见[前后对照](LIBRARY-WALLS.md)。
- 将 `BEFORE_DIR` 设为上一版的 `outputs/hall-walls` 绝对路径，在当前版依次执行 `npm.cmd run hall:wallbook`、`npm.cmd run test:wallbook`、`npm.cmd run hall:gallery` 和 `npm.cmd run pages`。生成的离线对照页内嵌全部画面，网页 `docs/library-walls.html` 从 `docs/walls` 按需载入配图。网站测试可在 PowerShell 中设置 `$env:BOOK_DIR='../docs'` 后运行 `node check-wallbook.mjs --pages`。只构建当前版时可跳过前后对照。
- `compare` 导出各机位的模型图和对照页。`catalog` 使用 `test:atlas` 和 `test:sites` 的浏览器截图生成图册。全量截图耗时较长，请等待命令运行结束。
- `test:yan` 核对砚湖红亭、汀步和湖岸路线。`yan:shots` 输出 5 组模型取景。`yan:gallery` 生成导览，`test:yan-gallery` 检查链接、屏幕布局并自动走入亭内。见[砚湖说明](YAN-LAKE.md)。
- `pages` 把漫游数据按最多 24 MiB 的有效载荷分片到 `docs/assets`，逐段回读并比对摘要，在 `docs/index.html` 引用这些相对路径。已有图册、对照页、图书馆、砚湖、小吃街导览和近景补录会转换成 `docs/catalog.html`、`docs/compare.html`、`docs/library.html`、`docs/lake.html`、`docs/market.html`、`docs/studies.html`。发布时保留整个 `docs` 目录。若模型有修改，应先重新生成各项截图和网页。
- 发布前还可运行 `npm.cmd run test:browser`、`npm.cmd run test:compare` 和 `npm.cmd run test:catalog`，分别检查漫游、实拍对照和校园图册。可选命令 `node check-compare.mjs --online` 会联网检查实拍链接。

## 图书馆设施

`hall:facilities` 使用实际漫游拍摄近景并生成 `图书馆设施导览.html`。有需要时可在运行前设定 `$env:HALL_WIDTH=1344`，仅对本次导出设置。离线版内嵌图片。站点构建时，`pages` 会把这份导览写为 `docs/library-facilities.html` 并将图片分别保存到 `docs/facilities`。独立模型保留 187 个相机，校园总模型仍保留原来的 360 个相机。更多操作见[室内设施说明](LIBRARY-FACILITIES.md)。

## 浏览器画质

打开漫游时，浏览器先解压模型并编译材质。各档画质共用同一套颜色处理，较低档会跳过屏幕空间接触阴影。室内窗景为简化材质。六处出入口保留通往真实三维外景的开口，摄像机背向门洞时可跳过室外绘制。

可在五层东借阅区调至高画质，回到二层中庭后切换至流畅，旋转镜头朝正门观察。用 `npm.cmd run test:hall-web` 可在当前机器上重复测量。首帧用时和旋转帧率记录在 `outputs/馆内实测.json`，受浏览器、显卡驱动和同时运行的程序影响。

## 行走高度

道路、广场和运动场采用模型铺装顶面。构建时把铺装高度写入 0.4 米间距的分区网格，浏览器按所在区域读取。跨层楼梯、桥面及下沉庭院仍用独立高度函数。脚下的曲面经过平滑，楼梯上的视线按坡度上升，摄像机不会逐级颠簸。

`npm.cmd run test:sight` 对 240 个室外机位检查遮挡、门前视线和视线高度，再沿 56 段道路、台阶和坡道以至多 24 厘米的间距检查向下首先相交的网格。结果保存在 `视线检查.json` 和 `沿途高度检查.json`。这些数值衡量漫游控制与模型之间的一致性，无法代替现场测量。

`npm.cmd run test:tours` 分段检查自动漫游视线是否穿过三维几何。检查轨迹包括转角处的实际曲线，写入 `漫游路线视线检查.json`。

## Blender 工程

在 `work` 目录执行以下命令。导出会重写同名输出，请把手工编辑版另存为其他文件。网页从建模代码生成，手动修改 Blender 工程不会自动同步到网页。

~~~powershell
$blender = 'C:/Program Files/Blender Foundation/Blender 4.4/blender.exe'
& $blender --background --factory-startup --python-exit-code 1 --python blend.py -- --street
& $blender --background --factory-startup '../outputs/北门小吃街.blend' --python-exit-code 1 --python check-blend.py -- --street --still S073
& $blender --background --factory-startup --python-exit-code 1 --python blend.py
& $blender --background --factory-startup '../outputs/青岛校区建模工程.blend' --python-exit-code 1 --python check-blend.py -- --still P185
& $blender --background '../outputs/青岛校区建模工程.blend' --python-exit-code 1 --python library-only.py
& $blender --background '../outputs/图书馆室内外.blend' --python-exit-code 1 --python library-only.py -- --check --still
& $blender --background --factory-startup --python-exit-code 1 --python check-library-glb.py
~~~

校园工程有 54 台航拍、240 台步行与楼号、63 台馆内相机和 3 台图书馆外景相机。图书馆独立工程保留 63 个室内和 10 个外景取景，另有 114 个设施近景，共 187 个机位，启动在时间轴第 13 帧。按小键盘 0 查看当前相机，选中其他相机后按 Ctrl + 小键盘 0 切换。复查脚本核对机位、视野、内嵌图片与重复构件。

## 整理可分发文件

在上述构建与 Blender 检查完成后，执行 `npm.cmd run test:browser`、`npm.cmd run test:catalog`、`npm.cmd run test:compare`，再运行以下命令。两个目标必须为新文件夹。第一份包含模型工程、网页、检查记录和预览图。第二份是可独立压缩分发的网页和署名资料。

~~~powershell
node handoff.mjs '../outputs/青岛校区与北门小吃街' '../outputs/离线漫游'
~~~

## 代码位置

| work 下的文件 | 用途 |
| --- | --- |
| world.mjs、mesh.mjs、glb.mjs | 场景装配、网格、纹理和 GLB 导出 |
| library.js、library-approach.js、forecourt.mjs | 图书信息中心、入口台阶、广场 |
| hall.mjs、hall-shell.mjs、hall-links.mjs、hall-auditorium.mjs | 内部楼板、洞口、楼梯、报告厅 |
| hall-podium.mjs、hall-detail.mjs、hall-focus.mjs、hall-reading.mjs、hall-furniture.mjs | 门厅、展陈、中庭、借阅区与家具 |
| hall-atrium.mjs、hall-west.mjs、hall-study.mjs、hall-cultural.mjs | 中庭悬梯、西厅、研讨室、主题展陈 |
| hall-clearance.mjs、hall-room-walks.mjs | 净空、逐区步行和开门检查 |
| yan-lake.mjs、yan-plan.mjs、yan-pavilion.mjs、yan-lens.js | 砚湖岸线、红亭、汀步和参考取景 |
| hall-walk.js、hall-path.js、hall-render.js、hall-ui.js | 馆内通行、跨层寻路、材质以及楼层图 |
| hall-landmarks.mjs、hall-lens.mjs、library-audit.mjs | 可见特征点、取景相机、逐点偏差输出 |
| b-court.mjs、b-dimensions.js、clinic-wings.mjs、student-center.mjs | 下沉庭院、公寓层高、校医院和大学生活动中心 |
| xueyuan-portal.mjs、scholar.mjs、clock-square.mjs、stadia.mjs | 餐厅门廊、弧面、钟楼广场、运动场 |
| gate.mjs、square-wings.mjs、foreign-languages.mjs | 南门、J1 双塔、广场两侧教学楼、J3 西门 |
| residences.mjs、student-courts.mjs、district.mjs | 学生社区、院落、周边街区 |
| bake-paving.mjs、paving-height.js、check-footing.mjs | 提取铺装顶面，平滑路沿高差并检查脚下网格 |
| terrain.js、foliage.mjs、riverfront.mjs | 地形、树木和河岸 |
| navigation.mjs、collision.js、visits.mjs、airspace.js | 步行路线、碰撞和航拍 |
| viewer.js、map.js、render.js、atmosphere.js | 操控、地图、材质、时间与天气 |
| evidence.js、survey-lens.js、photo-check.mjs | 地点依据、对照相机、特征点核查 |
| check-sites.cjs、check-atlas.cjs、catalog.mjs | 步行、航拍截图及图册生成 |

地理底图与天空素材的来源、处理方式和署名见 [NOTICE.md](NOTICE.md)。
