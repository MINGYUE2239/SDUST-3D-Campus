# 山东科技大学青岛校区 3D 漫游 · v1.3.0

**[踏石入红亭](https://mingyue2239.github.io/SDUST-3D-Campus/?walk=19)**　｜　[砚湖导览](https://mingyue2239.github.io/SDUST-3D-Campus/lake.html)　｜　[图书馆导览](https://mingyue2239.github.io/SDUST-3D-Campus/library.html)　｜　[校园漫游](https://mingyue2239.github.io/SDUST-3D-Campus/)　｜　[校园图册](https://mingyue2239.github.io/SDUST-3D-Campus/catalog.html)　｜　[实拍对照](https://mingyue2239.github.io/SDUST-3D-Campus/compare.html)

## 图书馆与砚湖

从砚湖东岸的汀步走进红亭，绕过石桌看湖中三塔。按 `Esc` 随时接管，按 `F` 切换到航拍。也可以从[二层中庭](https://mingyue2239.github.io/SDUST-3D-Campus/?room=atrium)进入图书馆，按 `M` 选择楼层和房间。

- **砚湖**　新增红亭、汀步、北汊小桥、西北弧堰、紫藤廊与南岸木道等细节。导览提供 9 个地面视角、3 个航拍视角和 5 组[实景核对](https://github.com/MINGYUE2239/SDUST-3D-Campus/blob/v1.3.0/YAN-LAKE.md)。
- **图书馆**　调整一层西厅、报告厅、二层闸机和中庭悬梯，补充二层 6 处室内视角，修订三至八层的展陈、阅览区和导视。1 至 8 层共 56 个参观点，其中 44 处可对应学校云浏览。见[逐区核对记录](https://github.com/MINGYUE2239/SDUST-3D-Campus/blob/v1.3.0/LIBRARY-FIELD.md)。
- **校园漫游**　共 192 个室外步行位置、47 个航拍视角和 20 条自动漫游路线。在线版分片加载，离线版保留单文件。首次打开建议使用稳定网络和支持 WebGL 2 的浏览器。

## 下载

| 文件 | 内容 |
| --- | --- |
| [SDUST-Offline.zip](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/download/v1.3.0/SDUST-Offline.zip) | 推荐下载。完整解压后打开 `砚湖导览.html`、`图书馆导览.html` 或 `打开校园漫游.html`。五个网页需保存在同一目录 |
| SDUST-Campus.html | 约 111 MiB，可单独下载并打开 3D 漫游 |
| SDUST-Library.blend | 图书馆独立工程。Blender 4.4 打开后默认在第 12 帧，第 1 至 56 帧为室内机位，第 57 至 66 帧为外景 |
| SDUST-Library.glb | 图书馆、前庭及 66 台相机。以一层楼面为局部基准 |
| SDUST-Campus.blend | 含图书馆的全校工程，内嵌贴图和 298 台相机 |
| SDUST-Campus.glb | 校园场景交换模型，单位为米 |
| SHA256SUMS.txt | 上述六个文件的 SHA-256 校验值 |

这是非官方的校园可视化项目。亭内构件、汀步总数、岸线高差和部分房间布局依照片估算。图书馆第 9 至 13 层只呈现从中庭可见的部分。未制作地下层和其他楼宇内部，也未进行全校实地测绘。

[首版宣传片](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/tag/v1.0.0)仍可下载，对应 v1.0.0 画面。

地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright)，按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。地形参考 Mapzen Terrain Tiles / USGS。周边建筑使用了裁切和简化的 [CMAB](https://doi.org/10.6084/m9.figshare.27992417) 数据（Zhang、Zhao、Long，2025，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）。天空来自 [Poly Haven](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky)（CC0）。其他来源及使用范围见 [NOTICE.md](https://github.com/MINGYUE2239/SDUST-3D-Campus/blob/v1.3.0/NOTICE.md)。
