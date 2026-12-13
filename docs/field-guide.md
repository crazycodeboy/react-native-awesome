# React Native 实战任务库

[返回中文首页](../README.md) · [作者专栏](../README.md#作者专栏) · [源码挑战](../README.md#源码挑战) · [往期资源全集](collection.md)

挑一个今天想做的功能，照着文档动手，再试试每节里的验证步骤。还没有工程？先[跑通地点列表示例](../README.md#新建应用)，再给它加一张个人资料卡。

[第一屏](#第一屏) · [导航与深链](#导航与深链) · [请求与状态](#请求与状态) · [照片日记](#照片日记) · [通知](#通知) · [交互](#交互与无障碍) · [原生能力](#原生能力) · [测试](#发布前回归) · [分发](#构建与分发) · [AI](#用-ai-读项目)

## 第一屏

**做一个大字体下不截断的个人资料页。** 如果使用上面的示例，可以先把 `ListHeaderComponent` 里的标题和提示改成头像与姓名。

1. 从 [Flexbox](https://reactnative.dev/docs/flexbox) 和 [尺寸](https://reactnative.dev/docs/height-and-width) 读起，让头像保持大小，把剩下的宽度给姓名。
2. 给姓名换上真实的长文本。比较 [Text](https://reactnative.dev/docs/text) 的换行设置和 [useWindowDimensions](https://reactnative.dev/docs/usewindowdimensions) 返回的窗口信息。
3. 在窄屏、横屏和大字体下检查头像、姓名和编辑按钮。跨平台差异可查[平台专用代码](https://reactnative.dev/docs/platform-specific-code)。

### 调换两条收藏

在个人资料页下方放一个[项目列表](https://reactnative.dev/docs/flatlist)，显示编号 `42` 和 `7`。选中第一项，再交换两项的位置。高亮应该跟着项目 `42` 移到第二行。

先用这段 JavaScript 验证思路。把选中的 ID 单独保存，排序后再用它找到对应的行。

```js
const rows = [{id: 42, name: 'demo/first'}, {id: 7, name: 'demo/second'}];
const selectedId = rows[0].id;
const reversed = [...rows].reverse();
const activeRow = reversed.findIndex(item => item.id === selectedId);
console.log(activeRow + 1, reversed[activeRow].name); // 2 'demo/first'
```

接入 `FlatList` 时，用 `keyExtractor={item => String(item.id)}` 提供稳定的键。如果高亮取决于列表外的 `selectedId`，通过 `extraData={selectedId}` 把它传给列表。

**再试一步**　只存选中的行号，重复刚才的操作，看看高亮落到了哪个项目上。对照[状态结构](https://zh-hans.react.dev/learn/choosing-the-state-structure)和[数组更新](https://zh-hans.react.dev/learn/updating-arrays-in-state)检查原因。想知道重启后如何找回收藏，可以继续读[存储实现](github-popular.md#先保住一条收藏)。

## 导航与深链

如果只是想切换两个页面，先看[底部导航](../README.md#底部导航)。

**让同一个链接在未启动和已启动时都能打开详情。**

- 使用文件路由时，从 [Expo Router 的基本概念](https://docs.expo.dev/router/basics/core-concepts/) 读到[页面跳转](https://docs.expo.dev/router/basics/navigation/)和[路由参数](https://docs.expo.dev/router/reference/url-parameters/)。
- 手工配置导航时，从 [React Navigation 链接配置](https://reactnavigation.org/docs/configuring-links/) 回到 [React Native Linking](https://reactnative.dev/docs/linking)。
- **验收**　分别试有效 ID、无效 ID 和未登录状态。打开详情后按返回，观察是否回到预期列表，是否重复入栈。

## 请求与状态

**搜索词从 `react` 改成 `react native`，让第一个请求最后返回。**

- 用 [网络请求](https://reactnative.dev/docs/network) 与 [Effect 的清理逻辑](https://zh-hans.react.dev/learn/synchronizing-with-effects) 追踪请求和页面的生命周期。
- 用 Redux 的项目可对照 [Redux Toolkit 快速入门](https://redux.js.org/toolkit/tutorials/quick-start)、[RTK Query](https://redux.js.org/toolkit/rtk-query/overview) 和 [React Redux Hooks](https://redux.js.org/react-redux/api/hooks)。
- **验收**　把两个请求的结束顺序对调，确保旧响应不会覆盖新结果。清空搜索框，再确认旧结果不会突然出现。

## 照片日记

**拍一张照片，离线重启以后还能看到。**

1. [Camera](https://docs.expo.dev/versions/latest/sdk/camera/) 负责拍照。只需要选取现有照片时，先看 [ImagePicker](https://docs.expo.dev/versions/latest/sdk/imagepicker/)。
2. 用 [FileSystem](https://docs.expo.dev/versions/latest/sdk/filesystem/) 规划文件位置，用 [SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/) 记录 ID、路径和描述，再用 [Image](https://docs.expo.dev/versions/latest/sdk/image/) 展示。
3. **验收**　拒绝权限、取消选择、重启应用、删除图片文件，各执行一次。分别判断是文件缺失、记录缺失，还是界面没有刷新。

[对照案例：为什么旧收藏会消失](github-popular.md#先保住一条收藏)

## 通知

**点一条通知，准确打开对应的消息。**

- [通知 API](https://docs.expo.dev/versions/latest/sdk/notifications/) · [配置推送](https://docs.expo.dev/push-notifications/push-notifications-setup/) · [接收通知](https://docs.expo.dev/push-notifications/receiving-notifications/)
- **验收**　按当前 SDK 的设备和客户端要求准备测试环境。分别在前台、后台和未启动时点击同一类型的通知，确认消息 ID、登录跳转和返回路径。

## 交互与无障碍

**给收藏按钮做反馈，既能看懂，也能听懂。**

- [Pressable](https://reactnative.dev/docs/pressable) 处理点按，[动画](https://reactnative.dev/docs/animations) 表达状态变化。用[无障碍属性](https://reactnative.dev/docs/accessibility)说明按钮的名称与当前状态。
- [AccessibilityInfo](https://reactnative.dev/docs/accessibilityinfo) 用于读取系统无障碍偏好。对照[实际滑卡组件](https://github.com/fancydirty/waifu-deck/blob/1544c09cfbe92ed61a2aab475e732c2e5b435ea8/src/components/swipe-card.tsx#L202-L225)观察减少动态效果时的处理。
- **验收**　开启读屏和减少动态效果，依次收藏、取消、离开页面再返回。状态变化需要有独立于颜色的提示。

## 原生能力

**已有一个原生能力，怎样判断从哪种接口接入？**

- 如果要调用平台方法，先读 [Turbo Native Modules](https://reactnative.dev/docs/turbo-native-modules-introduction)，再看 [Android](https://reactnative.dev/docs/turbo-native-modules-android) 与 [iOS](https://reactnative.dev/docs/turbo-native-modules-ios) 的实现。
- 如果是要在布局中嵌入原生视图，看 [Fabric Native Components](https://reactnative.dev/docs/fabric-native-components-introduction)。也可根据项目架构评估 [Expo Modules](https://docs.expo.dev/modules/overview/)。
- **验收**　准备最小用例，记录一次正常调用和一次错误返回。对于原生视图，反复挂载和卸载，验证事件不会重复触发。

## 发布前回归

**把一次「收藏消失」变成下次发版前就能发现的测试。**

- [测试分层](https://reactnative.dev/docs/testing-overview) → [用 Jest 写单元测试](https://docs.expo.dev/develop/unit-testing/) → [用 Maestro 执行端到端流程](https://docs.expo.dev/eas/workflows/examples/e2e-tests/)
- **单元测试**　用[模拟收藏数据](github-popular.md#先保住一条收藏)构造正常索引、空索引、缺一条正文三组输入。
- **端到端测试**　收藏两项，退出、重启、取消其中一项，再启动。最后只应剩下用户保留的那一项。

## 构建与分发

**给同事一份能安装、能报告版本号的测试包。**

- [开发构建](https://docs.expo.dev/develop/development-builds/introduction/) · [EAS Build](https://docs.expo.dev/build/introduction/) · [内部分发](https://docs.expo.dev/build/internal-distribution/) · [提交到商店](https://docs.expo.dev/deploy/submit-to-app-stores/)
- **验收**　记录版本、构建号和提交。分别做一次全新安装和覆盖安装，验证登录状态与离线数据。使用托管构建或商店服务前确认账号条件和费用。

## 用 AI 读项目

**让代码助手用源码解释行为，再决定是否改动。**

- 从 [Expo 的 AI 工具概览](https://docs.expo.dev/agents/) 开始，按需看[文档索引](https://docs.expo.dev/llms/)、[官方 Skills](https://docs.expo.dev/skills/) 与 [MCP](https://docs.expo.dev/mcp/)。只读项目时不必接入服务。
- 给助手一份[代码走读任务](github-popular.md#给代码助手的审查任务)。先让它列出依据，再挑两处最容易被猜错的行为核对源文件。
- **验收**　把「看过源码」「本地跑过」「真机验证」分开。涉及版本的建议要能对应到本项目的锁文件及目标版本文档。

[返回首页](../README.md) · [补充你踩过的坑](../CONTRIBUTING.md)
