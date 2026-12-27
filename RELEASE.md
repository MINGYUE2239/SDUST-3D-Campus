# 山东科技大学青岛校区 3D 漫游 · v1.4.0

**[进入图书馆二层中庭](https://mingyue2239.github.io/SDUST-3D-Campus/?room=atrium)**　｜　[按楼层浏览](https://mingyue2239.github.io/SDUST-3D-Campus/library.html)　｜　[校园漫游](https://mingyue2239.github.io/SDUST-3D-Campus/)　｜　[砚湖导览](https://mingyue2239.github.io/SDUST-3D-Campus/lake.html)

## 在图书馆走一圈

从二层服务台抬头看悬梯和采光顶，按 `M` 选择楼层。点“步行”可沿通道和楼梯前往，点房间名可直接到达。按 `Esc` 随时接管，按 `F` 切换到校园航拍。手机可点左上角楼层图。

- **新增 7 处停靠点**　从[东厅木阶梯](https://mingyue2239.github.io/SDUST-3D-Campus/?room=eaststair)到三层的[新书区](https://mingyue2239.github.io/SDUST-3D-Campus/?room=room302)、[8 号研讨室](https://mingyue2239.github.io/SDUST-3D-Campus/?room=room8)和三段展陈回廊，再到八层的[外文图书借阅室](https://mingyue2239.github.io/SDUST-3D-Campus/?room=foreign)。1 至 8 层共 63 个参观点。
- **按实景核对**　对照学校云浏览的 44 处室内全景与公开照片，调整一层门厅、二层中庭及活动室、三层研讨区与上层借阅区。按 `H` 查看身边的实景来源与推估部分。详见[逐区记录](https://github.com/MINGYUE2239/SDUST-3D-Campus/blob/v1.4.0/LIBRARY-FIELD.md)。
- **通行检查**　对 250 条路线进行模型碰撞测试，核对各层导览图、楼梯、房门和室内外切换。

## 下载

| 文件 | 内容 |
| --- | --- |
| [SDUST-Offline.zip](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/download/v1.4.0/SDUST-Offline.zip) | 离线漫游和导览。完整解压后打开 `走进图书馆.html` 或 `打开校园漫游.html` |
| SDUST-Campus.html | 约 114 MiB，单文件 3D 漫游，可直接在 Chrome 或 Edge 中打开 |
| SDUST-Library.blend | 图书馆独立工程，Blender 4.4 默认第 13 帧，1 至 63 帧为室内，64 至 73 帧为外景 |
| SDUST-Library.glb | 图书馆和前庭，73 台相机，一层楼面为局部基准 |
| SDUST-Campus.blend | 全校工程，内嵌贴图及 305 台相机 |
| SDUST-Campus.glb | 全校交换模型，单位为米 |
| SHA256SUMS.txt | 以上六个文件的 SHA-256 校验值 |

本项目为非官方校园可视化。室内尺寸、家具及部分房间布局由公开图像推估，未经现场测绘。图书馆第 9 至 13 层仅表现中庭可见部分，地下层与其他楼宇室内未开放。

[首版宣传片](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/tag/v1.0.0)仍可下载，对应 v1.0.0 画面。

地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。地形参考 Mapzen Terrain Tiles / USGS。周边建筑使用了裁切和简化的 [CMAB](https://doi.org/10.6084/m9.figshare.27992417) 数据（Zhang、Zhao、Long，2025，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）。天空来自 [Poly Haven](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky)（CC0）。其他来源及使用范围见 [NOTICE.md](https://github.com/MINGYUE2239/SDUST-3D-Campus/blob/v1.4.0/NOTICE.md)。
