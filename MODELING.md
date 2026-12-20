# 山东科技大学青岛校区 · 建模与验证

## 模型范围

校园坐标以南大门中心为原点，单位为米。网页和 GLB 以 Y 轴向上，X 正向大致朝东，Z 负向沿中轴朝向图书馆。Blender 使用 Z 轴向上，Y 正向朝向图书馆。网页有独立的光照、天气、水面、反射和漫游控制，其他软件中的外观会略有差别。

模型依据不同年份的公开地图、航拍和实景照片制作。[按地点查阅资料](SURVEY.md)可区分照片中可见的细节与推测内容。未进行现场测绘，未制作室内、行人和车流。电子屏内容反映所选照片的拍摄时间。

- [校园总体规划](https://jijian.sdust.edu.cn/info/1169/2279.htm)、[南门与校园中轴](https://news.sdust.edu.cn/info/1132/78446.htm)、[观海新闻航拍](https://www.guanhai.com.cn/p/97057.html)和 [Qsx753698 拍摄的校门](https://commons.wikimedia.org/wiki/File:SDUST_20140830.jpg)作为整体布局参考。
- [图书馆项目资料](https://jijian.sdust.edu.cn/info/1168/1854.htm)、[竣工实景](https://jijian.sdust.edu.cn/info/1151/2529.htm)与[门廊近照](https://library.qust.edu.cn/info/1042/3274.htm)用于确定主楼、裙楼和南入口。设计高度 70 米，主楼地上 13 层，入口台阶和花池按照片估算。
- 对照[后勤航拍](https://houqin.sdust.edu.cn/info/1097/2450.htm)、[南面合影](https://huagong.sdust.edu.cn/info/1066/6641.htm)及[北侧活动照](https://huagong.sdust.edu.cn/info/1037/6840.htm)分别绘制 J1 南向的两排七开间和北向的连续窗带。

## 重建网页和模型

以下命令从仓库根目录开始。测试环境为 Windows、Node.js 24、Chrome 和 Blender 4.4。浏览器脚本也可通过环境变量 `CHROME` 指定 Chromium 可执行文件。依赖安装完成后，仓库自带的数据足以构建离线版。

~~~powershell
Set-Location work
npm.cmd ci
npm.cmd run build
npm.cmd run survey
npm.cmd run compare
npm.cmd run test:atlas
npm.cmd run test:sites
npm.cmd run catalog
npm.cmd run pages
~~~

- `build` 在 `outputs` 下生成校园 GLB、视角清单和单文件漫游，同时检查模型和行走路线。`survey` 按导出的网格顶点重新计算照片投影和屋顶匹配，更新 `SURVEY.md`。
- `compare` 导出各机位的模型图和对照页。`catalog` 使用 `test:atlas` 和 `test:sites` 的浏览器截图生成图册。全量截图耗时较长，请等待命令运行结束。
- `pages` 更新 `docs/index.html`，并将已有的图册和对照页复制到 `docs/catalog.html`、`docs/compare.html`，同时调整相对链接。若模型有修改，应先重新生成各项截图和网页。
- 其他测试包括 `npm.cmd run test:browser`、`npm.cmd run test:paths`、`npm.cmd run test:sight`、`npm.cmd run test:compare` 和 `npm.cmd run test:catalog`。可选命令 `node check-compare.mjs --online` 会联网检查实拍链接。

## Blender 工程

在 `work` 目录执行以下命令。导出会重写同名输出，请把手工编辑版另存为其他文件。网页从建模代码生成，手动修改 Blender 工程不会自动同步到网页。

~~~powershell
$blender = 'C:/Program Files/Blender Foundation/Blender 4.4/blender.exe'
& $blender --background --factory-startup --python-exit-code 1 --python blend.py
& $blender --background --factory-startup '../outputs/青岛校区建模工程.blend' --python-exit-code 1 --python check-blend.py -- --still
~~~

工程包含 37 台航拍、182 台步行与楼号相机，另有 3 台图书馆近景相机。按小键盘 0 查看当前相机，选中其他相机后按 Ctrl + 小键盘 0 切换。复查脚本核对机位、视野、内嵌图片与重复构件。

## 代码位置

| work 下的文件 | 用途 |
| --- | --- |
| world.mjs、mesh.mjs、glb.mjs | 场景装配、网格、纹理和 GLB 导出 |
| library.js、library-approach.js、forecourt.mjs | 图书信息中心、入口台阶、广场 |
| gate.mjs、square-wings.mjs、foreign-languages.mjs | 南门、J1 双塔、广场两侧教学楼、J3 西门 |
| residences.mjs、student-courts.mjs、district.mjs | 学生社区、院落、周边街区 |
| terrain.js、foliage.mjs、riverfront.mjs | 地形、树木和河岸 |
| navigation.mjs、collision.js、visits.mjs、airspace.js | 步行路线、碰撞和航拍 |
| viewer.js、map.js、render.js、atmosphere.js | 操控、地图、材质、时间与天气 |
| evidence.js、survey-lens.js、photo-check.mjs | 地点依据、对照相机、特征点核查 |
| check-sites.cjs、check-atlas.cjs、catalog.mjs | 步行、航拍截图及图册生成 |

地理底图与天空素材的来源、处理方式和署名见 [NOTICE.md](NOTICE.md)。
