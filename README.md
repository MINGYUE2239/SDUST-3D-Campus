# 山东科技大学青岛校区 · 3D 校园漫游

**[进入校园](https://mingyue2239.github.io/SDUST-3D-Campus/)**　｜　[校园图册](https://mingyue2239.github.io/SDUST-3D-Campus/catalog.html)　｜　[实拍对照](https://mingyue2239.github.io/SDUST-3D-Campus/compare.html)　｜　[下载离线版、GLB 和 Blender 工程](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/latest)

从南大门沿中轴向北，经过泰山广场与墨水河，穿过 J1 教学楼的连廊，就能看到图书信息中心。也可以沿砚湖散步，登上笔架山，或从空中俯瞰校园。

[![校园中轴航拍，点击进入在线漫游](media/axis.jpg)](https://mingyue2239.github.io/SDUST-3D-Campus/)

## 选择入口

- **先看图册**　[219 个视角](https://mingyue2239.github.io/SDUST-3D-Campus/catalog.html)可按名称和类别筛选。点缩略图进入对应的步行或航拍位置。手机和慢速网络推荐先看这里。
- **自由漫游**　用支持 WebGL 2 的新版 Chrome 或 Edge 打开[在线漫游](https://mingyue2239.github.io/SDUST-3D-Campus/)。网页约 90 MiB，首次载入需要一些时间。也可以下载 [SDUST-Campus.html](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/download/v1.1.0/SDUST-Campus.html) 在本地双击运行。
- **实拍对照**　[21 组对照视角](https://mingyue2239.github.io/SDUST-3D-Campus/compare.html)标出了 420 个特征点。点击载入实拍后，拖动分界线查看差异。照片来自外部网站，需联网，也可选择本地图片。
- **完整离线版**　下载 [SDUST-Offline.zip](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/download/v1.1.0/SDUST-Offline.zip)，解压后打开 `catalog.html` 或 `index.html`。保留同目录的三个网页，图册和对照页就能跳转到漫游对应位置。

## 推荐路线

| [看 J1 南面和墨水河](https://mingyue2239.github.io/SDUST-3D-Campus/?place=2) | [走近图书信息中心](https://mingyue2239.github.io/SDUST-3D-Campus/?place=3) |
|:--:|:--:|
| ![墨水河畔看 J1](media/j1.jpg) | ![图书信息中心](media/library.jpg) |
| **秋日航拍** | **冬雪** |
| ![秋季树冠](media/autumn.jpg) | ![图书馆雪景](media/snow.jpg) |
| **夜间照明** | **时间与天气面板** |
| ![夜景](media/night.jpg) | ![漫游界面](media/controls.jpg) |

第一次进入会站在图书信息中心南广场。按 `M` 打开地图，可选 182 个步行位置（含 45 个宿舍楼号）和 37 个航拍视角。选一处目的地步行前往，或从 19 条路线中选一条自动漫游。按 `Esc` 随时接管。

## 漫游操作

| 操作 | 键盘与鼠标 |
| --- | --- |
| 移动、加速、跳跃 | `W A S D`、`Shift`、空格 |
| 环顾、调整视野 | 鼠标拖动、滚轮 |
| 步行与鸟瞰 | `F` 切换，飞行时 `Q` 降低、`E` 升高 |
| 预设机位 | `1` 楼前、`2` 台阶、`3` 门廊、`4` 航拍、`5` 全校 |
| 地图与环境 | `M` 打开地图，`T` 切换时间、季节、天气与画质 |
| 拍照与资料 | `U` 隐藏界面，`L` 切换地标，`H` 查看帮助和地点资料，`Home` 回到楼前 |

手机可用摇杆移动、拖动转向、双指缩放。画面卡顿时，按 `T` 将画质调到「标准」或「流畅」。

## 本地构建

从仓库根目录运行以下命令。开发环境为 Node.js 24、Three.js、Windows，首次安装依赖需要联网。仅体验校园时可直接打开仓库中的 [docs/index.html](docs/index.html)。

~~~powershell
Set-Location work
npm.cmd ci
npm.cmd run build
npm.cmd run pages
~~~

`build` 生成 GLB、视角清单与离线漫游，`pages` 将已有成品复制到 `docs`。重新生成图册、实拍对照、Blender 工程及运行测试的步骤见[建模说明](MODELING.md)。

## 资料与范围

本项目是个人制作的非官方室外模型。根据公开地图、校方资料和照片近似重建，未制作室内。部分背面、窗数、楼号与地形仍为估算。详见[逐处核对记录](SURVEY.md)。[首版宣传片](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/tag/v1.0.0)保留在历史版本。

原创代码采用 [MIT 许可证](LICENSE)。地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。CMAB、地形、天空和其他素材的来源及许可见 [NOTICE.md](NOTICE.md)。
