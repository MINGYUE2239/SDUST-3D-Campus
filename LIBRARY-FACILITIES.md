# 图书馆室内家具与设施

**[查看 114 处设施近景](https://mingyue2239.github.io/SDUST-3D-Campus/library-facilities.html)**　｜　[试坐蓝沙发](https://mingyue2239.github.io/SDUST-3D-Campus/?facility=crescent)　｜　[体验阅读灯](https://mingyue2239.github.io/SDUST-3D-Campus/?facility=desk-24)　｜　[乘坐电梯](https://mingyue2239.github.io/SDUST-3D-Campus/?facility=cab-6)　｜　[参观无障碍卫生间](https://mingyue2239.github.io/SDUST-3D-Campus/?facility=wash-sw-4-a)

| [七层 · 阅览座椅](https://mingyue2239.github.io/SDUST-3D-Campus/?facility=desk-7) | [四层 · 无障碍卫生间](https://mingyue2239.github.io/SDUST-3D-Campus/?facility=wash-sw-4-a) |
| --- | --- |
| [![七层阅览区](media/library-desk.jpg)](https://mingyue2239.github.io/SDUST-3D-Campus/?facility=desk-7) | [![四层西南侧无障碍间](media/library-accessible.jpg)](https://mingyue2239.github.io/SDUST-3D-Campus/?facility=wash-sw-4-a) |

使用[离线包](https://github.com/MINGYUE2239/SDUST-3D-Campus/releases/download/v1.10.0/SDUST-Offline.zip)时，在解压后的文件夹中打开 **图书馆设施导览.html**。按楼层选位置，点图片放大，点“进入”在 3D 校园里查看。只想走一圈时，可以直接打开 **走进图书馆.html**。电脑建议用 Chrome 或 Edge。

## 从书屋到冥想区

1. 从一楼 24 小时书屋的自助机旁出发。回收箱的脚轮、读卡器、显示屏、键盘和隔壁的红椅都可以近看。
2. 到一楼自习室，靠近并面向椅子，按 `R` 坐下。用 `G` 或屏幕上的阅读灯按钮切换自动、明亮、柔和、关闭。自动档随漫游里的昼夜亮度变化，本次浏览期间会记住档位，离座后熄灯。桌面电源、USB 插口和小屏为外观模型。
3. 从六楼电梯厅走进任一开放的轿厢，按 `1` 至 `8`，或点轿厢里的实体数字键、屏幕楼层按钮。选中楼层后关门，指示器随行程变化，目的层开门。可以自己走出去，也可点“走出电梯”。模型内的换层在闭门期间完成。
4. 在四楼选择“西南 · 无障碍卫生间”。可入内看扶手、坐便器、墙旁呼叫绳、镜子、台盆下方空间和门口净空。相邻的普通卫生间还有隔板、感应器、纸巾盒和干手机。普通隔间中有些门保持关闭。
5. 在八楼体验弧形蓝沙发、独立脚凳和隔音学习座。坐下后拖动环顾，出现箭头时可按 `[` 或 `]` 同排换座。再次按 `R` 起身，会回到最初站立的位置。移动也会结束坐姿。

在馆内按 `M`，点“家具与设施”，可直接定位或让角色沿通道和楼梯步行。手机点楼层小地图、操作按钮和虚拟摇杆。按 `F` 出馆航拍。原有楼层图里“电梯到本层”保留为快速定位按钮。自助终端和呼叫装置不连接学校系统。

## 快速定位

把表中参数接在 `打开校园漫游.html` 后即可直接打开对应位置。独立 Blender 工程中，用左右方向键切换机位，或直接输入时间轴帧号。第 1–63 帧为原室内视角，64–73 帧为外景，74–187 帧为家具与设施，帧号等于 A 编号的数字加 73。

|位置|网页参数|机位|Blender 帧|
|---|---|---|---:|
|一楼自习室阅览桌| `?facility=desk-24` |A001|74|
|千人报告厅座席| `?facility=aud-seat` |A003|76|
|书屋回收箱与终端| `?facility=kiosk-101` |A005|78|
|二楼西厅沙发| `?facility=bench-west` |A015|88|
|放映室双人沙发| `?facility=cinema-seat` |A018|91|
|207 会议室转椅| `?facility=swivel` |A019|92|
|四楼西南无障碍间| `?facility=wash-sw-4-a` |A053|126|
|五楼东北洗手间| `?facility=wash-ne-5-w` |A069|142|
|六楼东北电梯厅| `?facility=lift-ne-6` |A076|149|
|六楼轿厢| `?facility=cab-6` |A077|150|
|七楼绿壳椅| `?facility=desk-7` |A085|158|
|八楼弧形蓝沙发| `?facility=crescent` |A097|170|

## 实景依据与估算边界

- [美丽科大云浏览](https://yyl.sdust.edu.cn/) 的图书馆室内场景、导览分区和公开照片用于识别家具颜色、椅背形状、厅门位置、书屋设备次序及八层冥想区的组合。长排布置、软包曲率、尺寸与每排席数由照片和既有建筑空间推估。导览配图是模型截图。
- [校方图书信息中心介绍](https://www.sdust.edu.cn/info/1415/24659.htm)记载了智能阅览桌的独立照明、弹出电源、USB 口和水墨屏。模型里使用独立灯光和示意屏。色温、调光档位、界面与编号为本项目设计。馆内其他空间可参阅[学习交流记录](https://library.qust.edu.cn/info/1042/3274.htm)。
- 平面资料能分辨四、五、八层东北和西南两组中部的无障碍间。六、七层对应位置为水暖间，保留封闭门。八层西南一处分区在底图上标为“其他”，功能有估算。三层西南可见卫生间标识。一二层及三层东北的卫生间位置待核实。为延续现有外墙，部分上层房间进深按模型内侧可用空间调整。
- 现有资料不能确认每台客梯内部、每个隔间、洁具种类和管线细节。轿厢内饰、停靠组合、门的感应方式、洗手台与洁具排布供漫游体验。未进入非开放用房或地下部分。请勿据此进行现场导航、无障碍验收、疏散或施工。
- 没有加入人物或模拟校园活动。Blender、GLB 保留静态开放状态及相机，互动、自动开门、阅读灯调节和换层在浏览器内实现。

## 本版模型统计

下表按模型中的点位计数。座位含报告厅、沙发各坐席和两个脚凳。校方公布的可预约座位与此表统计范围不同。

|楼层|座位与脚凳|其中沙发坐席|独立阅读灯|客梯入口|卫生间入口|其中无障碍间|设施机位|
|---|---:|---:|---:|---:|---:|---:|---:|
|1F|1316|6|296|4|4|0|14|
|2F|190|85|12|6|4|0|15|
|3F|594|0|288|8|4|0|14|
|4F|499|0|464|8|6|2|15|
|5F|728|0|728|8|6|2|14|
|6F|568|0|568|8|4|0|12|
|7F|568|0|568|8|4|0|12|
|8F|790|24|746|8|6|2|18|
|合计|5253|115|3670|58|38|6|114|

八部客梯分布在四个方位。独立卫生间入口的统计包括 32 个普通入口和 6 个无障碍入口，共分布在 16 处。模型含 50 个洗手盆、68 个普通隔间（53 个开放）、27 个小便器和 6 个无障碍坐便器。镜面在支持反射的画质下按近处视线更新。

## 建模与检查

在 `work` 目录按照 [构建说明](MODELING.md) 安装依赖。以下命令会写入上级 `outputs` 文件夹。生成图书馆导览时，先执行 `hall:shots`，再执行 `hall:facilities` 与 `hall:gallery`。相机清单为 `视角.json` 和 `设施视角.json`。

~~~powershell
npm.cmd run build
npm.cmd run library:glb
npm.cmd run test:glb
npm.cmd run test:hall
npm.cmd run test:facilities
npm.cmd run hall:shots
npm.cmd run hall:facilities
npm.cmd run hall:gallery
npm.cmd run test:facility-page
npm.cmd run test:hall-web
~~~

- `hall-facility-check.mjs` 从电梯厅寻路到可坐下的位置，结合相邻换座关系检查覆盖，并核对座椅与灯条的局部坐标。对 8 部客梯的 368 种起讫层组合分别检查轿厢落点。
- `hall-seat-sight.mjs` 从各坐姿的眼高发射射线，检查视线、靠背、头部净空和换座路径。还会检查两侧换座是否对称。
- `hall-room-walks.mjs` 用实际网格及活动门扇检查步行过程中的头部、脚下和前方。新增 450 条双向测试，同原有的 424 条路线一起执行。
- `check-facilities.mjs` 在浏览器中检查坐下、起身、调光和乘梯，桌面端还会点选真实的三维楼层按钮。使用浏览器的触屏仿真核对手机布局。调光检查比较相同视角下的桌面像素。
- `library-only.py` 支持在重新打开工程后加 `-- --check --still --facility crescent` 单独渲染指定近景。脚本会核对机位坐标、朝向、镜头与贴图。模型验证结果仅描述本次数字模型。
