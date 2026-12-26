# 山东科技大学青岛校区 · 3D 校园漫游

**[进入校园](https://mingyue2239.github.io/SDUST-3D-Campus/)**　｜　**[图书馆导览](https://mingyue2239.github.io/SDUST-3D-Campus/library.html)**　｜　[校园图册](https://mingyue2239.github.io/SDUST-3D-Campus/catalog.html)　｜　[实拍对照](https://mingyue2239.github.io/SDUST-3D-Campus/compare.html)　｜　[下载离线版与模型](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/latest)

走进山东科技大学青岛校区，在浏览器里沿中轴步行、从空中俯瞰校园，或沿楼梯进入图书馆的阅览区。无需安装插件。手机或慢速网络可以先打开图书馆导览或校园图册，选好地点后再加载 3D 漫游。

## v1.2.0 · 图书馆室内与校园精修

[![图书信息中心二层中庭，点击进入三维漫游](media/library-atrium.jpg)](https://mingyue2239.github.io/SDUST-3D-Campus/?room=atrium)

**[从二层中庭开始](https://mingyue2239.github.io/SDUST-3D-Campus/?room=atrium)**　按 `M` 或点左上角的楼层图，选择房间。点“步行”会沿通道和楼梯前往，点房间名称可直接到达。按 `F` 切换到空中看全校。

| 一层 | 二层 | 四层 | 八层 |
| --- | --- | --- | --- |
| [千人报告厅](https://mingyue2239.github.io/SDUST-3D-Campus/?room=auditorium) | [中庭悬梯](https://mingyue2239.github.io/SDUST-3D-Campus/?room=stairs) | [山科书院](https://mingyue2239.github.io/SDUST-3D-Campus/?room=academy) | [冥想空间](https://mingyue2239.github.io/SDUST-3D-Campus/?room=quiet) |

- [馆内导览](https://mingyue2239.github.io/SDUST-3D-Campus/library.html)提供 1 至 8 层的位置图和 50 个室内视角。44 处参照[美丽科大云浏览](https://yyl.sdust.edu.cn/)同名实景制作，可查看照片标记和模型投影，或叠加自己的照片。参见[楼层说明和精度范围](LIBRARY.md)。
- [校园图册](https://mingyue2239.github.io/SDUST-3D-Campus/catalog.html)可筛选 185 个步行视角和 44 个航拍视角。本次细化了 B1 和 B5、学苑餐厅、学者餐厅、钟楼广场、高地操场、校医院、大学生活动中心与广场。
- [室外实拍对照](https://mingyue2239.github.io/SDUST-3D-Campus/compare.html)包含 21 组取景和 420 个标记。点击载入实拍后可拖动分界线查看差异。外部照片需联网，也可使用本机图片。

## 下载与分享

在线漫游约 98 MiB，首次加载需解压模型并编译材质。推荐使用支持 WebGL 2 的新版 Chrome 或 Edge。

- [离线漫游包](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/download/v1.2.0/SDUST-Offline.zip)包含四个互相链接的网页和资料说明。完整解压后打开 `图书馆导览.html` 或 `打开校园漫游.html`。
- [单文件漫游](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/download/v1.2.0/SDUST-Campus.html)可下载后双击打开。
- [全校和独立图书馆的 Blender、GLB 工程](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/tag/v1.2.0)附文件校验值。独立图书馆工程在第 12 帧打开，前 50 帧为室内机位，后 10 帧为室外机位。

## 推荐路线

[![校园中轴航拍，点击进入在线漫游](media/axis.jpg)](https://mingyue2239.github.io/SDUST-3D-Campus/)

| [看 J1 南面和墨水河](https://mingyue2239.github.io/SDUST-3D-Campus/?place=2) | [走近图书信息中心](https://mingyue2239.github.io/SDUST-3D-Campus/?place=3) |
|:--:|:--:|
| ![墨水河畔看 J1](media/j1.jpg) | ![图书信息中心](media/library.jpg) |
| **秋日航拍** | **冬雪** |
| ![秋季树冠](media/autumn.jpg) | ![图书馆雪景](media/snow.jpg) |
| **夜间照明** | **时间与天气面板** |
| ![夜景](media/night.jpg) | ![漫游界面](media/controls.jpg) |

进入校园会站在图书信息中心南广场。按 `M` 打开地图。选一处目的地步行前往，或从 19 条路线中选一条自动漫游。按 `Esc` 随时接管。

## 漫游操作

| 操作 | 键盘与鼠标 |
| --- | --- |
| 移动、加速、跳跃 | `W A S D`、`Shift`、空格 |
| 环顾、调整视野 | 鼠标拖动、滚轮 |
| 步行与鸟瞰 | `F` 切换，飞行时 `Q` 降低、`E` 升高 |
| 预设机位 | `1` 楼前、`2` 台阶、`3` 门廊、`4` 航拍、`5` 全校 |
| 馆内漫游 | `6` 入馆，`M` 或 `E` 选择楼层和目的地，`Home` 回到楼前 |
| 地图与环境 | `M` 打开地图，`T` 切换时间、季节、天气与画质 |
| 拍照与资料 | `U` 隐藏界面，`L` 切换地标，`H` 查看帮助和地点资料，`Home` 回到楼前 |

手机可用摇杆移动、拖动转向、双指缩放。画面卡顿时，按 `T` 将画质调到「标准」或「流畅」。

## 本地构建

从仓库根目录运行以下命令。开发环境为 Node.js 24、Three.js、Windows，首次安装依赖需要联网。本地已有仓库副本时，双击 `docs/index.html` 可直接体验。

~~~powershell
Set-Location work
npm.cmd ci
npm.cmd run build
npm.cmd run pages
~~~

`build` 生成 GLB、视角清单与离线漫游，`pages` 将已有成品复制到 `docs`。重新生成图册、实拍对照、Blender 工程及运行测试的步骤见[建模说明](MODELING.md)。

## 资料与范围

本项目是个人制作的非官方校园模型，按公开地图、校方资料和照片近似重建。室内只开放图书馆 1 至 8 层主要公共空间。墙线、桌椅位置、部分建筑背面、窗数、楼号与地形仍为估算，未达到全校实测精度。详见[逐处核对记录](SURVEY.md)。[首版宣传片](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/tag/v1.0.0)保留在历史版本。

原创代码采用 [MIT 许可证](LICENSE)。地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。CMAB、地形、天空和其他素材的来源及许可见 [NOTICE.md](NOTICE.md)。
