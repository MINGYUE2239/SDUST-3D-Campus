# 砚湖与红亭

[砚湖导览](https://mingyue2239.github.io/SDUST-3D-Campus/lake.html)　｜　[自动步行入亭](https://mingyue2239.github.io/SDUST-3D-Campus/?walk=19)　｜　[红亭近景](https://mingyue2239.github.io/SDUST-3D-Campus/?flight=45)　｜　[北汊上空](https://mingyue2239.github.io/SDUST-3D-Campus/?flight=46)

## 在模型里走一圈

从[东岸](https://mingyue2239.github.io/SDUST-3D-Campus/?place=185)沿三列汀步走向红亭。登上石阶后，绕过石桌，从[亭内](https://mingyue2239.github.io/SDUST-3D-Campus/?place=186)回望水面。按 `Esc` 可停止自动步行，按 `M` 选地点，按 `F` 切换到航拍。也可以从[南岸木道](https://mingyue2239.github.io/SDUST-3D-Campus/?place=190)向北看三座石塔，或去[紫藤廊](https://mingyue2239.github.io/SDUST-3D-Campus/?place=189)和[西北弧堰](https://mingyue2239.github.io/SDUST-3D-Campus/?place=191)。

## 校方实景与取景依据

[校方报道](https://news.sdust.edu.cn/info/1009/84541.htm)和湖面照片用于确认红亭所在岸段。导览中的预览图来自模型。打开“实景核对”可逐组查看参考来源及画面标记。访问校方原图需联网。

| 机位 | 参考 | 重点 | 画面标记 |
| --- | --- | --- | ---: |
| F044 | [南岸上空](https://houqin.sdust.edu.cn/info/1097/2445.htm) | 红亭、石塔与岸线的相对位置 | 8 |
| F046 | [北汊上空](https://houqin.sdust.edu.cn/info/1097/2450.htm) | 支汊、桥与石堰 | 5 |
| P004 | [南岸水面](https://houqin.sdust.edu.cn/info/1097/2445.htm) | 三塔的间距、露出水面的高度 | 8 |
| P185 | [汀步入亭](https://houqin.sdust.edu.cn/info/1097/2448.htm) | 亭柱、檐口、栏杆和可见石块 | 30 |
| P190 | [隔湖望亭](https://houqin.sdust.edu.cn/info/1097/2451.htm) | 冬季亭顶轮廓与湖岸 | 15 |

五组取景合计 66 个标记。照片同时用于安排模型和调整机位，投影偏差只能说明该视角下的画面对齐程度。六柱亭的梁架、背面与桌凳细部有推估。照片未覆盖全部汀步，模型按三列、十八排排布，共 54 块。未实测水深、岸线高差和构件尺寸。

## 复查

按[建模说明](MODELING.md)构建后，在 `work` 下运行 `npm.cmd run test:yan`。程序检查红亭立柱、屋顶、石桌周围通行空间和 12 段路线，在路径上采样 13,249 次，结果写入 `outputs/砚湖核查.json`。导览页测试覆盖 12 个地点、5 组取景和 10 种窗口宽度，并实际运行“踏石入红亭”。这些检查仅适用于模型内的漫游。
