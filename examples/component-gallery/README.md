# 周末徒步 · Trail guide

[中文首页](../../README.md#组件效果图与选型速查) · [English](#english) · [界面代码](Scenes.js) · [路线插画](Landscape.js)

滑动看路线、按长度分组、拖动筛选，再用两种图表读一周的里程。示例内置数据和矢量插画，无需地图密钥、定位权限或远程图片。

## 运行

在仓库根目录执行以下命令。用支持 Expo SDK 58 的 Expo Go 扫码，或启动已安装 Expo Go 的 Android 模拟器后按 `a`。

```sh
cd examples/component-gallery
npm install
npx expo start
```

开发环境为 Node.js 24、Expo SDK 58、React Native 0.88.2。下图来自 Android 15 模拟器，展示每个场景的内容区。切换顶部标签会重置刚才的场景。

## 滑动翻页

<img src="pine.png" width="304" alt="松林湖，4 公里"> <img src="bay.png" width="304" alt="冰川湾，8 公里">

在 **Pager** 向左滑一次。路线从 Pine Lake 切换到 Glacier Bay，距离变为 8 公里。读 [Pager](Scenes.js) 时，注意页码来自 `onPageSelected`。试试把滑动取消，观察指示点是否和页面一致。

## 分组显示

<img src="flat.png" width="304" alt="按顺序显示全部路线"> <img src="grouped.png" width="304" alt="显示带分组标题的路线">

在 **Lists** 点 SectionList。4 公里的路线在 SHORT 组，其余在 LONG 组。两种列表共用行组件 `TrailRow`。试着把短途上限改为 8，同时调整两组的条件，确保每条路线只出现一次。

## 按距离筛选

<img src="all.png" width="304" alt="最多 12 公里，三条路线"> <img src="filtered.png" width="304" alt="最多 8 公里，两条路线">

在 **Filter** 把滑块从 12 拖到 8，再拖到 4。列表从三条变成两条，再变成一条。对比 `<=` 和 `<`，检查刚好等于上限的路线去了哪里。

## 画柱状图和折线图

<img src="bars.png" width="304" alt="每天的里程画成柱状图"> <img src="line.png" width="304" alt="每天的里程连成折线图">

在 **Chart** 切换 Bars 和 Line。周六最高，周总里程为 49 公里。两个图共用 `points`，柱子用矩形，折线连接同一组坐标。试着把周二的 7 改成 14，检查两个视图的峰值和总和。

## English

[English home](../../README.en.md#component-previews-and-quick-picks) · [Entry point](App.js) · [Components](Scenes.js) · [Illustrations](Landscape.js)

From the repository root, run `cd examples/component-gallery`, `npm install` and `npx expo start`. Open the project in an Expo Go client compatible with SDK 58. The example uses local data and vector artwork. Screenshots above show the content area on an Android 15 emulator. Changing tabs resets the previous scene.

- **Pager** · Swipe from Pine Lake to Glacier Bay. The second dot lights up and the distance changes to 8 km. Cancel a swipe to test the page indicator.
- **Lists** · Switch between FlatList and SectionList. Both reuse the same row renderer. The grouped view separates routes up to 5 km from longer ones.
- **Filter** · Drag from 12 to 8 to 4 km. Three, two and one routes should remain, respectively. The upper bound is inclusive.
- **Chart** · Switch between bars and a line. Both show 49 km in total and a Saturday peak of 12 km. Change Tuesday to 14 and compare both charts again.
