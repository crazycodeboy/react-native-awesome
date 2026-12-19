# Trail lab · 12 个 React Native 交互示例

[English](#english) · [返回组件目录](../../README.md#组件) · [Android 冷启动示例](../android-launch/README.md)

在仓库根目录运行以下命令，用支持 Expo SDK 58 的 Expo Go 打开项目。竖屏体验，点 Next 或 Back 切换示例。切换时会重置当前场景，方便重复试验。

```sh
cd examples/trail-motion
npm install
npx expo start
```

| # | 动手试试 | Try it | Code |
| --- | --- | --- | --- |
| 1 | 同时出发，观察谁先越线。把阻尼从 9 调到 18 再试 | Start both markers. Increase damping from 9 to 18 and compare overshoot. | [Race](Motion.js) |
| 2 | 拖动图钉，松手看它回到圆心 | Drag the pin and release to recenter it. | [Drag](Motion.js) |
| 3 | 右滑收藏、左滑隐藏，撤销后检查收藏状态 | Swipe, tap Save, then hide and undo. Is the row still saved? | [Swipe](Actions.js) |
| 4 | 先取消移除，再确认移除并撤销 | Cancel removal, then confirm and undo. | [Confirm](Actions.js) |
| 5 | 选海拔排序，再次打开后按 Android 返回键 | Select Elevation, reopen the modal and press Android Back. | [Sort](Actions.js) |
| 6 | 同时选湖泊和森林，再清空 | Select Lake and Forest, then clear both chips. | [Chips](Explore.js) |
| 7 | 换主题，比较图标形状和颜色 | Switch themes and compare icon shapes and colors. | [Theme](Explore.js) |
| 8 | 切换三个底部标签，看高亮和内容是否同步 | Switch tabs and compare the highlighted item with the active view. | [Navigation](Explore.js) |
| 9 | 展开两行摘要，再收起 | Expand the two-line summary, then collapse it. | [Article](Explore.js) |
| 10 | 比较填满与完整显示时的图片边缘 | Toggle cover and contain. Check the edges of the card. | [Photo](Explore.js) |
| 11 | 暂停本地视频，再从原处继续 | Pause and resume the bundled video. | [Video](Explore.js) |
| 12 | 点三个站点，看里程变化 | Tap each stop to reveal its distance. | [TrailMap](Explore.js) |

[入口](App.js)管理示例顺序。[图片](media/route.png)来自[周末徒步](../component-gallery/README.md)，[视频](media/race.mp4)录自第 1 个示例。第 8 个示例只切换本地视图，第 12 个使用 SVG 示意图和预设里程，无需地图服务或定位权限。

首页 GIF 截取自 Android 15 模拟器的应用画面。iOS 已验证打包，未验证设备显示。GIF 用于观察交互顺序，比较流畅度请在目标设备上运行示例。

## English

From the repository root, run the commands above and open the app in Expo Go for SDK 58. Use portrait orientation. **Next** and **Back** cycle through the scenes in the table and reset local state.

[App.js](App.js) sets the order. The image comes from the [trail guide](../component-gallery/README.md#english) and the video is a recording of scene 1. Scene 8 switches local views. Scene 12 uses a static SVG with preset distances and needs no location access.

The GIFs are crops of Android 15 emulator recordings. The iOS bundle was exported but has not been tested on a device. Use the app on your target device to judge smoothness.

[Components](../../README.en.md#components) · [Android cold start](../android-launch/README.md#english)
