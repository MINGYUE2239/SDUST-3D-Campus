# 项目范围与署名

山东科技大学青岛校区 3D 漫游为个人制作的非官方校园可视化项目。校名与楼宇标识用于识别场景，不代表学校认可或授权。模型仅供浏览、学习和创作参考。

## 程序

- 本仓库作者编写的网页、建模及构建代码使用 [MIT 许可证](LICENSE)。发布单文件网页时，构建脚本在 HTML 内保留许可文本。
- [Three.js](https://threejs.org/) 使用 MIT 许可证，详见 [Three-LICENSE.txt](work/Three-LICENSE.txt)。其他构建及测试依赖的版本和许可证信息见 [package-lock.json](work/package-lock.json)。

## 地图及其他素材

- 地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright/zh-CN)。[地图摘录](work/geo/osm.json)、[转换后的校园数据](work/geo/campus.json)和[周边道路与建筑](work/geo/district.json)依照 [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。发布副本已去除编辑者元数据和联系方式。[转换脚本](work/geo/convert.cjs)保留坐标转换和要素筛选方法。地图署名应随数据及相应可视化保留。
- [地形网格](work/geo/relief.json)从 [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) 采样并转换为相对高度。[数据署名](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)为 global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey。处理见 [terrain.cjs](work/geo/terrain.cjs)。
- [周边建筑轮廓及屋顶对照数据](work/geo/cmab.json)来自 Zhang、Zhao 与 Long（2025）发布的 [CMAB](https://doi.org/10.6084/m9.figshare.27992417)，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。使用[山东分幅镜像](https://huggingface.co/datasets/DannHiroaki/China-Building-Footprints-CMAB-Mirror/blob/main/README.md)中的 `processed_2781_20240920_all`，对局部轮廓进行裁切、投影转换和简化，部分高度为估计。[预处理代码](work/geo/neighborhood.py)分别输出 CMAB 与 OpenStreetMap 数据。
- [宿舍楼号记录](work/geo/residences.json)参考 Qsx753698 拍摄的[校园平面图](https://commons.wikimedia.org/wiki/File:SDUST_campus_plan.jpg)和[校园导览图](https://commons.wikimedia.org/wiki/File:SDUST_campus.jpg)（2016 年 3 月 14 日，[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)）。项目据此辨认楼号和相对位置，未打包原始照片。具体推算范围见[核对记录](SURVEY.md)。
- 天空取自 Greg Zaal 和 Jarod Guest 的 [Kloofendal 48d Partly Cloudy (Pure Sky)](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky)，按 [CC0](https://polyhaven.com/license) 使用。仓库内为压缩后的天空贴图。
- 图书馆平层和细部的参考为[美丽科大云浏览](https://yyl.sdust.edu.cn/)“图书馆室内”、[校方照片](https://jijian.sdust.edu.cn/info/1151/2529.htm)及[项目层高资料](https://www.governbond.org.cn/uploadFiles/37/attachFiles/202503/46bc9354-2985-4aab-816f-ddde340eb178.pdf#page=7)。图书馆导览包含模型截图、手工标记与参考链接，不附原始全景或活动照片。叠加的用户照片只在当前页面处理。图书封面、提示牌、展板和显示屏图案为简化重绘。详见[馆内说明](LIBRARY.md)。
- 砚湖及红亭的参考照片和校方报道列于[砚湖说明](YAN-LAKE.md)。砚湖导览保留原站链接与模型取景。馆内展板使用的校园小图由模型截图排版生成，见[生成脚本](work/make-exhibits.mjs)。
- 北门、渭河路、地道、小吃街和四组近景补录参考了学校云浏览、工程公示、校方照片、商铺组照、可临宁酒店外观相册、抖音公开画面、哔哩哔哩实走及探店视频、公开地图轮廓。来源、日期和估算范围见[北门小吃街说明](NORTH-STREET.md)。街区页面、模型与核对表使用重绘的招牌和模型截图。地道灯箱贴图 `work/geo/underpass-views.jpg` 使用本项目的校园模型取景，未附原站照片、视频、音频、人物或私人联系方式。店名与品牌标识仅用于识别场景，相关权利归原权利人，未表示商户认可或合作关系。
- 校园实景仅用于观察和估算。外观参考资料及未核实部分见[建模说明](MODELING.md)。仓库中的预览图由三维场景渲染生成。
- 首版宣传片《漫步山科大》配乐采用原创编曲和 [Meta Open Sound](https://github.com/facebookincubator/Meta-open-sound) 的 CC0 钢琴与尼龙吉他单音采样。环境音通过脚本合成。

## 使用边界

MIT 许可适用于原创程序代码。地图数据、第三方素材、学校名称及标识分别适用其自身的许可或权利条件。模型成品、截图、宣传片和音轨未在此另行授予 MIT 许可。
