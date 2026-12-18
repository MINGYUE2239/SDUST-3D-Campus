# 山东科技大学青岛校区 · 3D 校园漫游

**[进入校园 · 在线漫游](https://mingyue2239.github.io/SDUST-3D-Campus/)**　｜　[下载模型与宣传片](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/latest)　｜　[漫游操作](#漫游操作)　·　[本地构建](#本地构建)　·　[建模说明](MODELING.md)　·　[素材与许可](NOTICE.md)

从南大门出发，经过泰山广场，穿过 J1 教学楼的连廊，抬头就能看到图书信息中心。你也可以沿砚湖散步，飞到笔架山上空，或把同一个场景切换到秋日傍晚和冬季雪天。

[![从空中俯瞰图书信息中心与校园中轴，点击进入在线漫游](media/library.jpg)](https://mingyue2239.github.io/SDUST-3D-Campus/)

## 打开校园

- **在线体验**　用支持 WebGL 2 的新版 Chrome 或 Edge 打开[校园漫游](https://mingyue2239.github.io/SDUST-3D-Campus/)。首次载入约 23 MiB，请稍等片刻。
- **离线体验**　下载 [SDUST-Campus.html](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/download/v1.0.0/SDUST-Campus.html)，双击即可打开。地图、模型和贴图均已内嵌。
- **获取源码**　在仓库首页选择 **Code → Download ZIP**，解压后也可直接打开 [docs/index.html](docs/index.html)。

第一次进入会站在图书信息中心南广场。点击右下角的 **自动漫游**，镜头会回到南大门，沿约 421 米的校园中轴前进。按 `Esc` 随时接管。想直接去别处，按 `M` 搜索 20 个目的地，或在地图上点选落点。

| 秋日航拍 | 冬雪 |
|:--:|:--:|
| ![秋季树冠](media/autumn.jpg) | ![图书馆雪景](media/snow.jpg) |
| **夜间照明** | **时间与天气面板** |
| ![夜景](media/night.jpg) | ![漫游界面](media/controls.jpg) |

## 漫游操作

| 操作 | 键盘与鼠标 |
| --- | --- |
| 移动、加速、跳跃 | `W A S D`、`Shift`、空格 |
| 环顾、调整视野 | 鼠标拖动、滚轮 |
| 步行与鸟瞰 | `F` 切换，飞行时 `Q` 降低、`E` 升高 |
| 预设机位 | `1` 楼前、`2` 台阶、`3` 门廊、`4` 航拍、`5` 全校 |
| 地图与环境 | `M` 搜索地点，`T` 切换时间、季节、天气与画质 |
| 拍照与帮助 | `U` 隐藏界面，`L` 隐藏地标，`H` 查看帮助，`Home` 回到楼前 |

手机可用摇杆移动、拖动转向、双指缩放。画面卡顿时，打开时间面板将画质调到「标准」或「流畅」。

## 本地构建

只体验校园可跳过此节。开发版本使用 **Node.js 24、Three.js 和 WebGL 2**，已在 Windows 上验证。首次安装依赖需要联网。从仓库根目录运行以下命令。

~~~powershell
cd work
npm.cmd ci
npm.cmd run build
npm.cmd run pages
~~~

- `build` 生成 `outputs/山东科技大学青岛校区.glb` 和 `outputs/打开校园漫游.html`，并校验网格、贴图、20 个落点及沿漫游路径采样的 4,000 个位置。
- `pages` 更新 `docs/index.html`。该目录可以直接用于静态托管。发布到 GitHub Pages 时可将来源设为 `main` 分支的 `/docs`。
- 安装 Chrome 或 Edge 后，可在 `work` 中执行 `npm.cmd run test:browser` 测试交互。其他系统可设置 `CHROME` 指向本机 Chromium 可执行文件，并把命令里的 `npm.cmd` 换成 `npm`。
- [建模说明](MODELING.md)列出了建筑、道路、植被与光照的对应代码，以及 Blender 工程导出步骤。手动修改 Blender 工程不会自动更新网页。

## 建模范围与许可

这是个人制作的非官方校园室外模型，重点细化了图书信息中心。建筑外观参考公开资料，部分立面、地形和景观为估算。未制作楼内空间，模型不具备测绘精度。

原创程序代码采用 [MIT 许可证](LICENSE)。地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。第三方素材、模型和影片的适用范围见 [NOTICE.md](NOTICE.md)。
