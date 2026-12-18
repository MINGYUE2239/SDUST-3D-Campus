# 项目范围与署名

山东科技大学青岛校区 3D 漫游为个人制作的非官方校园可视化项目。校名与楼宇标识用于识别场景，不代表学校认可或授权。模型仅供浏览、学习和创作参考。

## 程序

- 本仓库作者编写的网页、建模及构建代码使用 [MIT 许可证](LICENSE)。发布单文件网页时，构建脚本在 HTML 内保留许可文本。
- [Three.js](https://threejs.org/) 使用 MIT 许可证，详见 [Three-LICENSE.txt](work/Three-LICENSE.txt)。其他构建及测试依赖的版本和许可证信息见 [package-lock.json](work/package-lock.json)。

## 地图及其他素材

- 地图数据 © [OpenStreetMap 贡献者](https://www.openstreetmap.org/copyright/zh-CN)。[地图摘录](work/geo/osm.json)和[转换后的校园数据](work/geo/campus.json)依照 [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。发布副本已去除编辑者元数据和联系方式。[转换脚本](work/geo/convert.cjs)保留坐标转换和要素筛选方法。地图署名应随数据及相应可视化保留。
- 山体相对高度参考 [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)，SRTM/GMTED2010 courtesy of the U.S. Geological Survey。
- 天空取自 Greg Zaal 和 Jarod Guest 的 [Kloofendal 48d Partly Cloudy (Pure Sky)](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky)，按 [CC0](https://polyhaven.com/license) 使用。仓库内为压缩后的天空贴图。
- 校园实景仅用于观察和估算。外观参考资料及未核实部分见[建模说明](MODELING.md)。仓库中的预览图由三维场景渲染生成。
- 宣传片《漫步山科大》配乐采用原创编曲和 [Meta Open Sound](https://github.com/facebookincubator/Meta-open-sound) 的 CC0 钢琴与尼龙吉他单音采样。环境音通过脚本合成。

## 使用边界

MIT 许可适用于原创程序代码。地图数据、第三方素材、学校名称及标识分别适用其自身的许可或权利条件。模型成品、截图、宣传片和音轨未在此另行授予 MIT 许可。
