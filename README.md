<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/art/cover-small.webp">
    <img src="docs/art/cover.webp" width="100%" alt="React Native Awesome · CrazyCodeBoy 的中文开发指南">
  </picture>
</p>

<p align="center">
  <a href="#资源目录"><img src="docs/art/badges/awesome.svg" alt="awesome" height="20"></a>
  <a href="README.md"><img src="docs/art/badges/chinese.svg" alt="中文" height="20"></a>
  <a href="README.en.md"><img src="docs/art/badges/english.svg" alt="English" height="20"></a>
</p>

<p align="center"><strong>选组件、读源码、升级旧项目</strong></p>

<p align="center">
  <a href="#作者专栏"><picture><source media="(max-width: 600px)" srcset="docs/art/notes-small.svg"><img src="docs/art/notes.svg" width="30%" alt="读作者专栏"></picture></a>
  <a href="#源码挑战"><picture><source media="(max-width: 600px)" srcset="docs/art/challenge-small.svg"><img src="docs/art/challenge.svg" width="30%" alt="做源码挑战"></picture></a>
  <a href="https://github.com/crazycodeboy/react-native-awesome/releases/download/v2026.12/rn-check.html"><picture><source media="(max-width: 600px)" srcset="docs/art/check-small.svg"><img src="docs/art/check.svg" width="30%" alt="下载离线升级核对表"></picture></a>
</p>

<p align="center">
  <a href="docs/collection.md"><strong>120 条资源</strong></a> ·
  <a href="docs/field-guide.md"><strong>10 个练习</strong></a> ·
  <a href="#资源目录"><strong>分类导航</strong></a>
</p>

## 源码挑战

**两条收藏都复制了，重启后能看到几条？**

在 [GitHubPopular](https://github.com/crazycodeboy/GitHubPopular) 里，收藏夹用一份索引记录项目顺序。假设升级时只复制了 `42` 和 `7` 这两条项目数据，漏掉了索引。先猜一下结果。

<picture>
  <source media="(max-width: 600px)" srcset="docs/art/puzzle-small.svg">
  <img src="docs/art/puzzle.svg" width="100%" alt="升级前有收藏索引 [42, 7] 和两条项目数据。升级后两条数据仍在，索引缺失。">
</picture>

<details>
<summary><strong>揭晓答案，跟着源码验证</strong></summary>

**0 条。** [FavoriteDao](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/expand/dao/FavoriteDao.js#L71-L97) 先查 `favorite_popular`，再按索引中的 ID 批量取项目。找不到索引，就会返回空列表。

用[三行模拟数据](docs/github-popular.md#先保住一条收藏)做个对照实验。在测试副本里移除索引，检查空列表。再把索引恢复为 `[42, 7]`，断网重启，确认两条收藏按原顺序出现。

[追踪一次收藏操作](docs/github-popular.md) · [试试列表重新排序](docs/field-guide.md#调换两条收藏)

</details>

**给自己的项目做一次检查**　用浏览器打开[离线升级核对表](https://github.com/crazycodeboy/react-native-awesome/releases/download/v2026.12/rn-check.html)，选取 `package.json`，导出 Markdown 清单。文件在本机解析。[查看示例](tools/README.md)

## 资源目录

[新建应用](#新建应用) · [组件选型](#组件选型) · [开源 App](#开源-app) · [升级旧项目](#升级旧项目) · [调试与发布](#调试与发布) · [AI 辅助开发](#ai-辅助开发)

[作者专栏](#作者专栏) · [实战任务库](docs/field-guide.md) · [往期资源全集](docs/collection.md) · [电子书与下载](#电子书与下载) · [投稿](CONTRIBUTING.md)

## 作者专栏

[CrazyCodeBoy 的开发笔记](https://github.com/crazycodeboy/RNStudyNotes) · [每日一学](https://github.com/crazycodeboy/RNStudyNotes/tree/master/React%20Native%20%E6%AF%8F%E6%97%A5%E4%B8%80%E5%AD%A6) · [博客文章](https://www.geekailab.com/tags/#React%20Native) · [更多移动开发课程](https://www.imooc.com/t/4951150/courses)

- **第一屏**　[React 基础](https://www.geekailab.com/2019/03/03/react-basis-for-react-native/) → [布局详解](https://www.geekailab.com/2020/08/09/React-Native-Layout/) → [FlatList 实战](https://www.geekailab.com/2019/05/19/flatlist/)
- **状态管理**　[Redux 原理](https://www.imooc.com/article/281446) → [RN 接入 Redux](https://www.imooc.com/article/283047) → [接入导航](https://www.imooc.com/article/283337)
- **React Navigation 3.x**　[入门](https://www.imooc.com/article/267857) · [页面栈](https://www.imooc.com/article/268381) · [底部标签](https://www.imooc.com/article/269529) · [顶部分栏](https://www.imooc.com/article/271652) · [侧边抽屉](https://www.imooc.com/article/273065) · [登录切换](https://www.geekailab.com/2019/01/21/createSwitchNavigator/)
- **原生混合开发**　[Android 集成](https://www.geekailab.com/2018/08/26/React-Native-Hybrid-Android/) · [iOS 集成](https://www.geekailab.com/2018/08/26/React-Native-Hybrid-iOS/) · [原生组件](https://github.com/crazycodeboy/RNStudyNotes/tree/master/React%20Native原生组件开发)
- **从开发到发布**　[解决端口占用](https://www.geekailab.com/2017/08/18/Modify-the-React-Native-listening-port/) · [Android 签名打包](https://www.geekailab.com/2019/11/08/react-native-Release-APP-Signature-Package-APK/) · [iOS 打包](https://www.geekailab.com/2020/03/15/React-Native-releases-packaged-iOS-apps-for-apps/)

这些是作者当时的实践记录。用新版本开发时，请对照下方的官方文档。

## 新建应用

**新手先跑通一条路径**　[React 中文快速入门](https://zh-hans.react.dev/learn) → [RN 核心组件](https://reactnative.dev/docs/intro-react-native-components) → [官方起步路线](https://reactnative.dev/docs/environment-setup) → [创建 Expo 应用](https://docs.expo.dev/get-started/create-a-project/)

- **要用 Expo Go 未内置的库**　看[开发构建](https://docs.expo.dev/develop/development-builds/introduction/)和[第三方库接入](https://docs.expo.dev/workflow/using-libraries/)，在自己的客户端中实际调用一次原生能力。
- **自己维护原生工程**　按[无框架起步](https://reactnative.dev/docs/getting-started-without-a-framework)跑通空应用，再接入业务依赖。
- **已有原生 App**　对照[集成指南](https://reactnative.dev/docs/integration-with-existing-apps)从原生页进入 RN 页，返回后再打开一次。

[中文文档](https://reactnative.cn/) · [官方 RNTester](https://github.com/react/react-native/tree/main/packages/rn-tester) · [更多网站与文档](docs/collection.md#网站与文档)

## 组件选型

先在 [React Native Directory](https://reactnative.directory/) 查平台支持，再按[原生集成方式](https://reactnative.dev/docs/libraries)验证。这里给出具体的阅读起点，未逐一做双端构建。

**列表与滚动**　短表单用 [ScrollView](https://reactnative.dev/docs/scrollview)，长列表从 [FlatList](https://reactnative.dev/docs/flatlist) 开始，按日期分组时看 [SectionList](https://reactnative.dev/docs/sectionlist)。滚动回来后选中状态丢了？检查 [VirtualizedList 的渲染窗口](https://reactnative.dev/docs/virtualizedlist)和[选中项存放的位置](https://zh-hans.react.dev/learn/choosing-the-state-structure)。

**排序与高亮**　先看[怎样更新数组](https://zh-hans.react.dev/learn/updating-arrays-in-state)，再[调换两条收藏](docs/field-guide.md#调换两条收藏)。如果顺序变了，高亮还停在第一行，检查你保存的是项目 ID 还是行号。

**弹层与消息**　需要确认时看 [Modal](https://reactnative.dev/docs/modal)。短暂提示可读作者的 [react-native-easy-toast](https://github.com/crazycodeboy/react-native-easy-toast)。提示盖住按钮时，检查 [pointerEvents](https://reactnative.dev/docs/view#pointerevents)，测试显示和淡出时能否点到底层。

**启动屏**　对照 [Expo SplashScreen](https://docs.expo.dev/versions/latest/sdk/splash-screen/)、[react-native-splash-screen](https://github.com/crazycodeboy/react-native-splash-screen) 和[旧项目的隐藏时机](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/page/WelcomePage.js#L18-L37)。用发布构建验证冷启动。

**头像和图标**　从 [Text Avatar 姓名测试](https://github.com/hicay/react-native-text-avatar/blob/08bdea871da75e7eba7f71794fe0c31fc7ad2c10/src/__tests__/initials.test.ts)读到[取字实现](https://github.com/hicay/react-native-text-avatar/blob/08bdea871da75e7eba7f71794fe0c31fc7ad2c10/src/initials.ts)，分别试试中文、emoji 和空字符串。图标可查 [Vector Icons](https://github.com/oblador/react-native-vector-icons)。

**音视频**　从 [Agora Expo 示例](https://github.com/AgoraIO-Extensions/react-native-agora/blob/515832945193aea1b0442ac7988b7c7facd566c3/examples/expo/app/examples/basic/JoinChannelVideo/JoinChannelVideo.tsx) 追踪预览、加入和离开频道。读代码无需开通服务，实际接入需核对服务条件。

[导航、轮播、列表与弹框](docs/collection.md#组件) · [框架与库](docs/collection.md#框架与库) · [图片、相机与存储](docs/field-guide.md#照片日记)

## 开源 App

先带着问题打开对应的源码，再对照测试。下列源码片段固定到本次阅读的提交。

- **[GitHubPopular](https://github.com/crazycodeboy/GitHubPopular)**　为什么依赖表里没有存储库，应用仍能离线收藏？[追踪一次点击](docs/github-popular.md)
- **Bluesky**　外部链接怎样变成导航动作？[从 Navigation.tsx 读起](https://github.com/bluesky-social/social-app/blob/20343d8505c9f5883cff439bd02dc323e1ea8bb6/src/Navigation.tsx#L1231)
- **Mattermost**　向左滑动下一行时，上一行会发生什么？[侧滑组件](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.tsx) · [删除确认测试](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.test.tsx#L102-L154)
- **Waifu Deck**　开启减少动态效果后，怎样处理回弹？[看手势组件](https://github.com/fancydirty/waifu-deck/blob/1544c09cfbe92ed61a2aab475e732c2e5b435ea8/src/components/swipe-card.tsx#L202-L225)

<details>
<summary>继续读经典客户端 · 新闻、社区、购物、行情与跨端</summary>

- [Hacker News](https://github.com/iSimar/HackerNews-React-Native) · [知乎日报](https://github.com/race604/ZhiHuDaily-React-Native) · [iReading](https://github.com/attentiveness/reading) · [Gank](https://github.com/poberwong/react-native-gank)
- [Dribbble](https://github.com/catalinmiron/react-native-dribbble-app) · [购物界面](https://github.com/bigsui/shopping-react-native) · [行情](https://github.com/7kfpun/FinanceReactNative) · [NBA](https://github.com/wwayne/react-native-nba-app)
- [跨端计算器](https://github.com/benoitvallon/react-native-nw-react-calculator) · [Leanote](https://github.com/ele828/leanote-ios-rn) · [F8 大会应用](https://github.com/fbsamples/f8app) · [全部往期示例](docs/collection.md#开源-app)

这些示例适合研究当时的实现，部分已归档，运行前请核对工程版本。

</details>

## 升级旧项目

如果你正跟着教程新建 App，可以直接看[新建应用](#新建应用)。接手已有项目时，先从锁文件和构建配置确认实际版本，跑通旧版，再对照[版本支持表](https://reactnative.dev/versions)选择升级目标。

- **Expo SDK 管理版本**　按 [SDK 升级指南](https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/) 逐个大版本推进。每步核对依赖并重建需要原生改动的客户端。
- **手动维护原生工程**　按 [RN 升级指南](https://reactnative.dev/docs/upgrading) 比较起点和终点的模板差异，分开记录模板改动与业务定制。
- **准备跨过 RN 0.82**　[从 0.82 起仅支持新架构](https://reactnative.dev/blog/2025/10/08/react-native-0.82)。先对照[新架构说明与大会演讲](https://reactnative.dev/blog/2024/10/23/the-new-architecture-is-here)梳理原生模块，再验证兼容性。
- **AI 辅助改造**　让代码助手先提交[带文件和行号的审查清单](docs/github-popular.md#给代码助手的审查任务)，选一条业务路径验证。保留原始测试数据，便于对比。

<a name="旧教程里的关键词"></a>

### 旧代码怎么改，改完怎么测？

**例子 · 给收藏列表换个组件**

1. **看旧代码**　旧版 GitHubPopular 用 `ListView.DataSource` 管理列表，调用 [`cloneWithRows`](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/page/PopularPage.js#L280-L282) 更新内容。
2. **选新组件**　普通列表可以用 [FlatList](https://reactnative.dev/docs/using-a-listview)，把数组传给 `data`，用 `renderItem` 显示每一行。要按日期分组，可以用 [SectionList](https://reactnative.dev/docs/sectionlist)。
3. **试着换个顺序**　选中第一行的项目 A，再[调换两行的位置](docs/field-guide.md#调换两条收藏)。高亮应该跟着 A 移到第二行。如果高亮留在第一行，检查代码保存的是行号还是项目 ID。再试一次[下拉刷新](https://reactnative.dev/docs/refreshcontrol)。

**其他常见问题（点击展开）**

<details>
<summary>从详情页返回，能回到原来的列表吗？</summary>

旧项目用 `Navigator` 或 `react-native-router-flux` 时，先记下用户从哪里进入详情页。可以用 [React Navigation](https://reactnavigation.org/docs/getting-started/) 配置页面，也可以在 Expo 项目里用 [Expo Router](https://docs.expo.dev/router/introduction/) 按文件组织页面。

从列表点进详情，再按返回，应该回到刚才的列表。再从[外部链接打开同一页](docs/field-guide.md#导航与深链)，检查返回路径是否符合应用的设计。

</details>

<details>
<summary>切换标签再回来，列表会跳回顶部吗？</summary>

- 旧版 `react-native-tab-navigator` 负责底部切换，参考[底部标签栏](https://reactnavigation.org/docs/bottom-tab-navigator/)。
- 旧版 `react-native-scrollable-tab-view` 支持左右滑动切页，参考[顶部标签栏](https://reactnavigation.org/docs/material-top-tab-navigator/)。

在第二个标签滚到第 20 行，切到其他标签再回来。对比新旧版本选中的标签和屏幕上第一条可见的内容。

</details>

<details>
<summary>滚动列表时，怎样避免误触侧滑删除？</summary>

[`react-native-swipeout`](https://github.com/dancormier/react-native-swipeout) 已归档。需要左滑显示操作按钮时，可以参考 [Reanimated Swipeable](https://docs.swmansion.com/react-native-gesture-handler/docs/components/reanimated_swipeable/)，先按文档配置手势和动画依赖。

让左滑只显示按钮，等用户确认后再删除。先上下滚动，确认不会误删。再左滑一行，点删除后取消，确认记录还在。可以对照 [Mattermost 的删除确认测试](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.test.tsx#L102-L154)。

</details>

<details>
<summary>网页里按返回键，怎样先回到上一页？</summary>

如果旧代码从 `react-native` 导入 `WebView`，迁移时可以参考 [WebView 指南](https://github.com/react-native-webview/react-native-webview/blob/master/docs/Guide.md)。先检查 `canGoBack`。网页还有上一页时调用 `goBack()`，否则交给应用处理返回。

例如从应用列表打开网页 A，再点进网页 B。若设计要求先在网页内返回，第一次按返回应看到 A，第二次才回到列表。分别试试页面返回按钮和 Android 系统返回键。

</details>

<details>
<summary>升级后，老用户的收藏怎么不见了？</summary>

如果旧代码从 `react-native` 导入 `AsyncStorage`，先查旧版用哪些键保存数据。以 [GitHubPopular 的存储方式](docs/github-popular.md#先保住一条收藏)为例，迁移时要同时保留收藏索引和每条记录。

在测试设备上用旧版收藏两个项目，直接安装新版，保留原数据。断网重启，核对收藏数量、顺序和内容。

</details>

<details>
<summary>从 CodePush 迁到 Expo，需要重新发版吗？</summary>

需要。[微软的 CodePush 客户端](https://github.com/microsoft/react-native-code-push) 已归档。如果选择[迁到 Expo Update](https://docs.expo.dev/eas-update/codepush/)，要重新构建并发布 App，用户安装这个版本后才能通过新渠道接收更新。

先确认现有版本连接的更新服务。测试时保留一台旧版设备，另一台安装新版，按[运行时版本](https://docs.expo.dev/eas-update/runtime-versions/)检查哪些设备能收到更新，再演练回退。

</details>

<details>
<summary>Teaset 或 Authing 报依赖冲突，先查什么？</summary>

先从锁文件确认实际安装的版本。下面两条只对应链接中的版本。

- [Teaset 0.7.5](https://github.com/rilyu/teaset/blob/da1a85fdb23d89d2eb17897e150d98756b5c8ce8/package.json) 依赖 `react-native-legacy-components`。如果报错提示缺少这个包，先检查依赖是否安装完整。
- [`@authing/rn` 2.0.5](https://github.com/Authing/authing-rn-sdk/blob/2851fbd6bd84b6fc837b242ef2b51e5dee2b69d6/package.json) 声明的 React 版本范围是 `^16.8.1`。例如，React 18 超出了这个范围。

</details>

## 调试与发布

- **调试交互**　用 [React Native DevTools](https://reactnative.dev/docs/react-native-devtools) 检查组件与 JS 调用。定位原生崩溃时，保留对应平台的原生日志。
- **长列表卡顿**　先用[发布构建测性能](https://reactnative.dev/docs/performance)，再按 [FlatList 配置指南](https://reactnative.dev/docs/optimizing-flatlist-configuration)一次改一个参数，记录空白区域、触摸响应和内存变化。
- **发版前**　参考[测试概览](https://reactnative.dev/docs/testing-overview)，至少回归一次旧版覆盖安装和一次全新安装。分别查看 [Android](https://reactnative.dev/docs/signed-apk-android) 与 [iOS](https://reactnative.dev/docs/publishing-to-app-store) 发布步骤。

[单元测试与自动化回归](docs/field-guide.md#发布前回归) · [早期调试与部署文章](docs/collection.md#开发调试与发布) · [跨端开发](docs/collection.md#跨端开发)

## AI 辅助开发

给助手一份可验证的任务。用 [Expo 官方 AI 文档](https://docs.expo.dev/agents/) 和 [Expo Skills](https://docs.expo.dev/skills/) 对齐项目背景，再粘贴这段提示词。

```text
从用户点下收藏按钮开始，找出写入、索引更新、读取和页面刷新对应的文件及行号。
列出断网重启、重复收藏、取消收藏三个用例的预期结果。
区分已经从源码确认的结论和仍需真机验证的部分。先不要改代码。
```

[查看完整审查提示词](docs/github-popular.md#给代码助手的审查任务) · [对照官方文档检查 AI 输出](docs/field-guide.md#用-ai-读项目)

## 电子书与下载

- [深入浅出 ES6](resource/download/%28%E6%B7%B1%E5%85%A5%E6%B5%85%E5%87%BAES6%29ES6-in-depth.pdf) · PDF
- [JavaScript Promise 迷你书（中文版）](resource/download/%28JavaScript%20Promise%E8%BF%B7%E4%BD%A0%E4%B9%A6%28%E4%B8%AD%E6%96%87%E7%89%88%29%29javascript-promise-book.pdf) · PDF
- [React Native API 电子书 · UIExplorer](resource/download/UIExplorer.zip) · 旧版 Mac 资料，仅供历史研究

[ES6 与 ES7 文章](docs/collection.md#es6-与-es7) · [系列教程](docs/collection.md#系列教程) · [视频与讨论](docs/collection.md#视频与讨论)

## 参与维护

下次要选组件或升级旧应用时，**Star** 这份清单就能回来查。想跟进源码走读，欢迎[关注 CrazyCodeBoy](https://github.com/crazycodeboy)。

[推荐资源或纠错](CONTRIBUTING.md) · [查看更新](https://github.com/crazycodeboy/react-native-awesome/releases) · [回到目录](#资源目录)

感谢社区投稿 #10、#12、#13、#19、#20。旧教程和开源项目可直接查阅[往期资源全集](docs/collection.md)。
