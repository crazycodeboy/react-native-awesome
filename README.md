# React Native Awesome · 中文精选

**新项目怎么起步，老项目先改哪里？** 从具体问题出发，找到官方文档、可以直接读的源码和改完后要做的测试。

[新建应用](#新建应用) · [升级旧项目](#升级旧项目) · [组件选型](#组件选型) · [开源 App](#开源-app) · [调试与发布](#调试与发布) · [投稿](CONTRIBUTING.md)

## 本期实战

**升级后首页能打开，收藏夹却空了。依赖表里为什么找不到存储库？**

在 GitHubPopular 的 RN 0.32.0 版本里，收藏顺序和仓库内容分开保存，读写都走当时的内置 API。从依赖清单开始，再回到源码查证。

1. [下载离线核对表](https://github.com/crazycodeboy/react-native-awesome/releases/download/v2026.12/rn-check.html) · 用浏览器打开 HTML，先试内置示例，再选自己的 `package.json`。无需安装，支持导出 Markdown。[使用说明与源码](tools/README.md)
2. [跟读 GitHubPopular 的收藏流程](docs/github-popular.md) · 从一次点击追到两种存储键，用三行模拟数据设计回归测试。文末有可复制的代码审查提示词。

如果这份清单帮你少踩了一个坑，欢迎 **Star** 留作下次升级的入口。想跟进后续源码走读，可以[关注 @crazycodeboy](https://github.com/crazycodeboy)。

## 新建应用

| 你的起点 | 先看哪里 | 第一个可验证的结果 |
| --- | --- | --- |
| 第一次接触 React | [React 中文快速入门](https://zh-hans.react.dev/learn) → [React Native 核心组件](https://reactnative.dev/docs/intro-react-native-components) | 用状态更新一行文字，试着把它抽成组件。 |
| 从零做一款应用 | [React Native 官方路线](https://reactnative.dev/docs/environment-setup) → [创建 Expo 项目](https://docs.expo.dev/get-started/create-a-project/) | 真机打开首页，修改标题后看到更新。 |
| 需要 Expo Go 未内置的原生模块 | [开发构建](https://docs.expo.dev/develop/development-builds/introduction/) → [使用第三方库](https://docs.expo.dev/workflow/using-libraries/) | 构建包含该模块的客户端，实际调用一次原生能力。 |
| 自己维护 Android 和 iOS 工程 | [无框架起步](https://reactnative.dev/docs/getting-started-without-a-framework) | 先跑通空应用，再接业务依赖。 |
| 已有原生 App | [集成到已有应用](https://reactnative.dev/docs/integration-with-existing-apps) | 从原生页进入 RN 页，返回并再次打开。 |

## 升级旧项目

先看锁文件和构建配置，记录能复现的起点。[版本支持表](https://reactnative.dev/versions) 用来选目标版本。不要把依赖声明当成实际装好的版本。

- **Expo SDK 管理版本**　按 [SDK 升级指南](https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/) 逐个大版本推进。每步核对依赖并重建需要原生改动的客户端。
- **手动维护原生工程**　按 [RN 升级指南](https://reactnative.dev/docs/upgrading) 比较起点和终点的模板差异，分开记录模板改动与业务定制。
- **准备跨过 RN 0.82**　[从 0.82 起仅支持新架构](https://reactnative.dev/blog/2025/10/08/react-native-0.82)。先验证用到的原生模块，再切换目标版本。
- **AI 辅助改造**　让代码助手先提交[带文件和行号的审查清单](docs/github-popular.md#给代码助手的审查任务)，选一条业务路径验证。保留原始测试数据，便于对比。

### 旧教程里的关键词

| 搜到这些名字 | 今天可以从哪里查 | 最容易漏掉的事 |
| --- | --- | --- |
| `Navigator`、`react-native-router-flux` | [React Navigation](https://reactnavigation.org/docs/getting-started/) 或 [Expo Router](https://docs.expo.dev/router/introduction/) | 先还原路由层级、深链和返回栈。 |
| `react-native-tab-navigator`、`react-native-scrollable-tab-view` | [底部标签](https://reactnavigation.org/docs/bottom-tab-navigator/) · [顶部分栏](https://reactnavigation.org/docs/material-top-tab-navigator/) | 切走再回来，选中项和滚动位置是否保留？ |
| `ListView.DataSource`、`cloneWithRows` | [FlatList 与 SectionList](https://reactnative.dev/docs/using-a-listview) · [下拉刷新](https://reactnative.dev/docs/refreshcontrol) | 稳定 ID、不可变更新、拖拽顺序要分别处理。 |
| `react-native-swipeout` | [旧库已归档](https://github.com/dancormier/react-native-swipeout) · [Reanimated Swipeable](https://docs.swmansion.com/react-native-gesture-handler/docs/components/reanimated_swipeable/) | 评估手势和动画依赖，验证侧滑与滚动、取消删除。 |
| 从 RN 导入 `WebView` 或 `AsyncStorage` | [WebView 指南](https://github.com/react-native-webview/react-native-webview/blob/master/docs/Guide.md) · [存储迁移案例](docs/github-popular.md#先保住一条收藏) | 一个要保留浏览记录，一个要保留历史数据。 |
| `CodePush` | [微软客户端已归档](https://github.com/microsoft/react-native-code-push) · [Expo 更新的运行时版本](https://docs.expo.dev/eas-update/runtime-versions/) | 先核实服务端和用户已安装的客户端。评估新方案时要验证回退。 |
| `teaset`、`@authing/rn` | [Teaset 0.7.5 依赖](https://github.com/rilyu/teaset/blob/da1a85fdb23d89d2eb17897e150d98756b5c8ce8/package.json) · [Authing 2.0.5 约束](https://github.com/Authing/authing-rn-sdk/blob/2851fbd6bd84b6fc837b242ef2b51e5dee2b69d6/package.json) | 前者依赖旧组件包，后者声明 React `^16.8.1`。对照你锁定的版本检查。 |

## 组件选型

先在 [React Native Directory](https://reactnative.directory/) 查平台和维护信息，再按[项目的原生集成方式](https://reactnative.dev/docs/libraries)验证。以下是源码阅读入口，未逐一做双端构建测试。

| 想实现什么 | 推荐阅读顺序 |
| --- | --- |
| 消息提示与弹层 | 先区分需要用户确认的 [Modal](https://reactnative.dev/docs/modal) 和短暂提示。提示覆盖按钮时，检查 [View 的 pointerEvents](https://reactnative.dev/docs/view#pointerevents)，测试显示和淡出时能否点到底层。 |
| 首字母头像 | 看 [Text Avatar 的姓名测试](https://github.com/hicay/react-native-text-avatar/blob/08bdea871da75e7eba7f71794fe0c31fc7ad2c10/src/__tests__/initials.test.ts)，再看[取字实现](https://github.com/hicay/react-native-text-avatar/blob/08bdea871da75e7eba7f71794fe0c31fc7ad2c10/src/initials.ts)。用中文、emoji、空字符串各试一次。 |
| 启动屏 | 对照 [Expo SplashScreen](https://docs.expo.dev/versions/latest/sdk/splash-screen/) 和[旧应用的隐藏时机](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/page/WelcomePage.js#L18-L37)。用发布构建验证冷启动。 |
| 音视频通话 | 从 [Agora Expo 示例](https://github.com/AgoraIO-Extensions/react-native-agora/blob/515832945193aea1b0442ac7988b7c7facd566c3/examples/expo/app/examples/basic/JoinChannelVideo/JoinChannelVideo.tsx) 追踪预览、加入和离开频道。读代码无需开通服务，实际接入需另行核对服务条件。 |

## 开源 App

从一段代码开始。以下链接固定到本期阅读的提交，便于对照。

| 问题 | 打开文件 | 试着回答 |
| --- | --- | --- |
| Bluesky 如何处理外部链接？ | [Navigation.tsx](https://github.com/bluesky-social/social-app/blob/20343d8505c9f5883cff439bd02dc323e1ea8bb6/src/Navigation.tsx#L1231) | 路径怎样变成导航动作？ |
| Mattermost 如何避免侧滑误删？ | [侧滑组件](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.tsx) · [对应测试](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.test.tsx#L102-L154) | 另一行展开时做什么？点删除后先调用什么？ |
| Waifu Deck 的滑卡如何回弹？ | [滑卡组件](https://github.com/fancydirty/waifu-deck/blob/1544c09cfbe92ed61a2aab475e732c2e5b435ea8/src/components/swipe-card.tsx#L202-L225) | 开启减少动态效果后，如何处理回弹？ |
| GitHubPopular 怎么保存收藏？ | [源码走读与回归用例](docs/github-popular.md) | 升级后如何证明离线收藏仍可读？ |

## 调试与发布

- **调试交互**　用 [React Native DevTools](https://reactnative.dev/docs/react-native-devtools) 检查组件与 JS 调用。定位原生崩溃时，保留对应平台的原生日志。
- **长列表卡顿**　先用[发布构建测性能](https://reactnative.dev/docs/performance)，再按 [FlatList 配置指南](https://reactnative.dev/docs/optimizing-flatlist-configuration)一次改一个参数，记录空白区域、触摸响应和内存变化。
- **发版前**　参考[测试概览](https://reactnative.dev/docs/testing-overview)，至少回归一次旧版覆盖安装和一次全新安装。分别查看 [Android](https://reactnative.dev/docs/signed-apk-android) 与 [iOS](https://reactnative.dev/docs/publishing-to-app-store) 发布步骤。

## 参与维护

[推荐资源或修正错误](CONTRIBUTING.md) · [查看版本记录](https://github.com/crazycodeboy/react-native-awesome/releases)

2026-12-13 核对。本期参考了社区投稿 #10、#12、#13、#19、#20。早期教程和下载说明保存在历史版本，克隆仓库后可用 `git show 12190d4:README.md` 查阅。历史内容只适合对照当年的版本。
