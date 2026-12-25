<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/art/cover-small.webp">
    <img src="docs/art/cover.webp" width="100%" alt="React Native Awesome · 学习资源精选仓库">
  </picture>
</p>

<p align="center">
  <a href="docs/topic-stars.md"><img src="docs/art/badges/topic-stars-2026-12.svg" width="320" alt="GitHub React Native 话题 · Star 数前 0.5% · 2026.12" title="在 70,130 个仓库中排名第 288 · 查看统计方法"></a><br>
  <a href="#资源目录"><img src="docs/art/badges/awesome.svg" alt="awesome" height="19"></a>
  <a href="README.md"><img src="docs/art/badges/chinese.svg" alt="中文" height="19"></a>
  <a href="README.en.md"><img src="docs/art/badges/english.svg" alt="English" height="19"></a>
</p>

<p align="center"><strong>React Native 学习资源精选仓库</strong><br>汇聚知识，分享精华</p>

<p align="center">
  <a href="https://github.com/crazycodeboy" title="在 GitHub 主页关注 CrazyCodeBoy"><picture>
    <source media="(max-width: 380px)" srcset="https://img.shields.io/github/followers/crazycodeboy?label=Follow&amp;style=flat&amp;logo=github&amp;logoColor=white&amp;labelColor=172849&amp;color=65E6CB">
    <img src="https://img.shields.io/github/followers/crazycodeboy?label=Follow%20%40crazycodeboy&amp;style=flat&amp;logo=github&amp;logoColor=white&amp;labelColor=172849&amp;color=65E6CB" alt="Follow @crazycodeboy" height="20"></picture></a>
  <a href="https://github.com/crazycodeboy/react-native-awesome" title="在仓库顶部点 Star 收藏这份清单"><img src="https://img.shields.io/github/stars/crazycodeboy/react-native-awesome?label=%E2%98%85%20Star&amp;style=flat&amp;labelColor=172849&amp;color=FFD258" alt="Star 收藏 React Native Awesome" height="20"></a><br>
  <a href="#组件"><strong>15</strong> 类组件</a> ·
  <a href="#实战练习"><strong>10</strong> 个实战练习</a>
  <a href="#社区足迹" title="查看社区足迹">🏆排名</a>
</p>

> 🤖 **用 Claude Code / Cursor / Codex 写 React Native？** 欢迎试用作者新开源的 **[awesome-mobile-agent-skills](https://github.com/crazycodeboy/awesome-mobile-agent-skills)**（含 RN 新架构体检、原生桥接护卫、静态资源瘦身与双商店提审预检：`npx skills add crazycodeboy/awesome-mobile-agent-skills`）。

<a name="目录"></a><a name="资源目录"></a>

🧩 **[组件](#组件)**　[导航](#底部导航) · [列表](#长列表) · [轮播](#翻页与轮播) · [侧滑](#侧滑删除) · [UI](#ui) · [表单](#输入与表单) · [弹框](#弹框与提示) · [富文本](#文字与富文本) · [音视频](#音视频) · [图片](#照片与相机) · [图标](#图标与样式) · [启动屏](#启动屏) · [动画](#动画与手势) · [地图](#地图与定位) · [图表](#图表与绘图)

🛠️ **开发**　[框架](#框架) · [工具](#工具) · [跨端](#跨端开发) · [网络](#网络与状态管理) · [库](#库) · [存储](#本地存储) · [通知](#通知与分享) · [设备](#设备与权限) · [开源 App](#开源-app)

📚 **学习**　[网站](#资源网站) · [教程](#教程) · [视频](#视频) · [新闻](#新闻与讨论) · [作者专栏](#作者专栏) · [下载](#资源下载) · [历年资料 120 条](docs/collection.md)

🚀 **[实践](#实战练习)**　[组件效果图](#组件效果与选型) · [练习集](docs/field-guide.md) · [示例](#新建应用) · [源码挑战](#源码挑战) · [AI 辅助](#ai-辅助开发) · [选型](#组件选型) · [升级](#升级旧项目) · [调试发布](#调试与发布)

## 组件效果与选型

**13 张交互动图** · [匀速、回弹与拖拽](#动画与手势) · [左右滑与撤销](#侧滑删除) · [系统弹框与自定义面板](#弹框与提示) · [运行 12 个 RN 示例](examples/trail-motion/README.md) · [Android 冷启动](#启动屏)

**周末徒步** · 用一个小应用看四种交互。点击场景看 Android 实测效果和实现，或直接[运行示例](examples/component-gallery/README.md)。

| 示例 | 怎么选 |
| --- | --- |
| [翻页](#翻页与轮播)<br>Pager | 几张等宽卡片用 ScrollView。需要跳到指定页、跟踪当前页用 PagerView。 |
| [列表](#长列表)<br>Lists | 同类条目用 FlatList。按距离或日期分组用 SectionList。 |
| [筛选](#输入与表单)<br>Filter | 拖动试范围用 Slider。要输入精确数值用 TextInput。 |
| [图表](#图表与绘图)<br>Chart | 比每天走了多远看柱高。看一周走势用折线。 |

## 组件

查内置能力看[核心组件与 API](https://reactnative.dev/docs/components-and-apis)。选第三方库时，可用 [React Native Directory](https://reactnative.directory/) 查平台支持，再看[接入步骤](https://reactnative.dev/docs/libraries)。标有「早期」或「已归档」的条目供阅读旧项目时参考。

<a name="ui"></a><a name="material-design"></a>

### UI 组件库

<p align="center">
  <img src="docs/art/motion/chips.gif" width="304" alt="依次选中湖泊和森林，已选数量从 0 变到 2，再清空筛选">
</p>

**多选筛选条件** · Paper `Chip` 让人一眼看到选中了哪几项。只能选一种排序时，改用[单选面板](#弹框与提示)。 [源码](examples/trail-motion/Explore.js)

- **平台原生控件**　[Expo UI](https://docs.expo.dev/versions/latest/sdk/ui/) · [SwiftUI](https://docs.expo.dev/versions/latest/sdk/ui/swift-ui/) · [Jetpack Compose](https://docs.expo.dev/versions/latest/sdk/ui/jetpack-compose/)。同一份设计在两个系统上分别核对尺寸、字体与交互。
- **磨砂与透明背景**　[BlurView](https://docs.expo.dev/versions/latest/sdk/blur-view/) 模糊背景 · [GlassEffect](https://docs.expo.dev/versions/latest/sdk/glass-effect/) 用于支持液态玻璃的 iOS 设备，其他环境预留纯色背景。

- [React Native Paper](https://oss.callstack.com/react-native-paper/) · Material Design 按钮、卡片和对话框
- [React Native Elements](https://github.com/react-native-elements/react-native-elements) · 头像、搜索框、徽标等通用控件
- [Wix UI Lib](https://github.com/wix/react-native-ui-lib) · 用统一的颜色和排版搭建界面
- [Tamagui](https://github.com/tamagui/tamagui) · 在移动端和 Web 共享组件与主题
- **早期 Material 组件**　[mrn](https://github.com/binggg/mrn) · [react-native-material-design（已归档）](https://github.com/invertase/react-native-material-design)

### 图标与样式

<p align="center">
  <img src="docs/art/motion/theme.gif" width="304" alt="切换日夜主题，太阳换成月亮，图标和底色一起变化">
</p>

**日间和夜间主题** · 同一套 Feather 图标可以直接换色。表示状态时同时换图形，比如太阳和月亮，避免只靠颜色区分。 [源码](examples/trail-motion/Explore.js)

- **图标与遮罩**　[Expo 图标用法](https://docs.expo.dev/guides/icons/) · [Symbols](https://docs.expo.dev/versions/latest/sdk/symbols/) · [MaskedView](https://docs.expo.dev/versions/latest/sdk/masked-view/)，可用文字轮廓裁出渐变背景。
- **深浅主题**　[Appearance](https://reactnative.dev/docs/appearance) 读取外观设置 · [PlatformColor](https://reactnative.dev/docs/platformcolor) 使用系统色 · [DynamicColorIOS](https://reactnative.dev/docs/dynamiccolorios) 指定 iOS 深浅配色。

- [react-native-vector-icons](https://github.com/oblador/react-native-vector-icons) · 按图标集查找导航栏和标签栏图标
- **文字头像**　[react-native-text-avatar](https://github.com/hicay/react-native-text-avatar/blob/08bdea871da75e7eba7f71794fe0c31fc7ad2c10/src/initials.ts) · [姓名与 emoji 测试](https://github.com/hicay/react-native-text-avatar/blob/08bdea871da75e7eba7f71794fe0c31fc7ad2c10/src/__tests__/initials.test.ts)
- **样式与主题**　[NativeWind](https://github.com/nativewind/nativewind) · [Restyle](https://github.com/Shopify/restyle) · [useColorScheme](https://reactnative.dev/docs/usecolorscheme)
- **字体与渐变**　[Expo Font](https://docs.expo.dev/versions/latest/sdk/font/) · [LinearGradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/)
- **安全区域与状态栏**　[Safe Area Context](https://github.com/AppAndFlow/react-native-safe-area-context) · [StatusBar](https://reactnative.dev/docs/statusbar)

<a name="navigation"></a><a name="tablayout"></a>

### 底部导航

<p align="center">
  <img src="docs/art/motion/tabs.gif" width="304" alt="依次切换探索、收藏和日记，底栏高亮与内容同步变化">
</p>

**切内容还是切页面？** 同屏切换用 Paper `BottomNavigation.Bar` 和一个选中下标就够了。每个标签都要记住自己的详情页和返回路径时，再接入路由。 [源码](examples/trail-motion/Explore.js)

- **页内切换还是页面路由？** 同一页切换「全部 / 收藏」可用 [Tab View](https://reactnavigation.org/docs/tab-view/)。每个标签要保留独立页面历史时，选择导航器。需要自定义标签外观可看 [Expo Router 自定义标签](https://docs.expo.dev/router/advanced/custom-tabs/)。
- **登录与返回**　[受保护路由](https://docs.expo.dev/router/advanced/protected/) · [登录流程](https://reactnavigation.org/docs/auth-flow/) · [离开前确认未保存的编辑](https://reactnavigation.org/docs/preventing-going-back/) · [导航测试](https://reactnavigation.org/docs/testing/)
- **抽屉与弹层**　[Drawer 布局](https://docs.expo.dev/router/advanced/drawer/) · [模态路由](https://docs.expo.dev/router/advanced/modals/) · [打开指定页面](https://docs.expo.dev/linking/into-your-app/)

- **Expo 文件路由**　[Expo Router](https://docs.expo.dev/router/introduction/) · [Stack](https://docs.expo.dev/router/advanced/stack/) · [Tabs](https://docs.expo.dev/router/advanced/tabs/) · [Native tabs](https://docs.expo.dev/router/advanced/native-tabs/)
- **React Navigation**　[入门](https://reactnavigation.org/docs/getting-started/) · [Native Stack](https://reactnavigation.org/docs/native-stack-navigator/) · [Bottom Tabs](https://reactnavigation.org/docs/bottom-tab-navigator/) · [Material Top Tabs](https://reactnavigation.org/docs/material-top-tab-navigator/) · [Drawer](https://reactnavigation.org/docs/drawer-navigator/)
- **深链与参数**　[Linking](https://reactnative.dev/docs/linking) · [链接配置](https://reactnavigation.org/docs/configuring-links/) · [路由参数](https://docs.expo.dev/router/reference/url-parameters/)
- [react-native-screens](https://github.com/software-mansion/react-native-screens) · 导航中的原生屏幕容器
- **早期路由与导航栏**　[react-native-router-flux](https://github.com/aksonov/react-native-router-flux) · [react-native-navbar](https://github.com/Kureev/react-native-navbar)
- **早期标签栏**　[react-native-tab-navigator](https://github.com/ptomasroos/react-native-tab-navigator) · [react-native-scrollable-tab-view](https://github.com/ptomasroos/react-native-scrollable-tab-view)
- **早期侧边栏**　[react-native-drawer-layout](https://github.com/iodine/react-native-drawer-layout) · [react-native-drawer](https://github.com/root-two/react-native-drawer)

<a name="viewpager"></a>

### 翻页与轮播

<p align="center">
  <img src="examples/component-gallery/pine.png" width="304" alt="第 1 页，松林湖路线 4 公里，第一个指示点高亮">
  <img src="examples/component-gallery/bay.png" width="304" alt="向左滑到第 2 页，冰川湾路线 8 公里，第二个指示点高亮">
</p>

**滑一页，哪些内容要一起变？** 图中的路线名、公里数和指示点都读取 PagerView 的 `onPageSelected`。滑到一半又松手时，检查三处是否仍指向同一页。[Expo 接入](https://docs.expo.dev/versions/latest/sdk/view-pager/) · [翻页源码](examples/component-gallery/Scenes.js) · [运行示例](examples/component-gallery/README.md)

- [react-native-pager-view](https://github.com/callstack/react-native-pager-view) · 原生分页容器，适合左右滑动的内容页
- [react-native-reanimated-carousel](https://github.com/dohooo/react-native-reanimated-carousel) · 可自定义切换动画的轮播图
- [ScrollView · pagingEnabled](https://reactnative.dev/docs/scrollview#pagingenabled) · 让少量卡片按屏停靠
- **早期轮播**　[react-native-swiper](https://github.com/leecade/react-native-swiper) · [react-native-looped-carousel](https://github.com/phil-r/react-native-looped-carousel)

<a name="listviewscrollview"></a>

### 长列表

<p align="center">
  <img src="examples/component-gallery/flat.png" width="304" alt="FlatList 连续显示三条路线">
  <img src="examples/component-gallery/grouped.png" width="304" alt="SectionList 按 5 公里分为短途和长途两组">
</p>

**同一批路线，两种排法。** FlatList 直接接收数组。SectionList 把 5 公里以内的路线放进短途组，用组标题隔开长途路线。两种写法都用路线 ID 识别行。[两种列表源码](examples/component-gallery/Scenes.js) · [运行示例](examples/component-gallery/README.md)

- **列表复用**　[FlashList v2](https://github.com/Shopify/flash-list) 需要新架构，另见 [Expo 安装说明](https://docs.expo.dev/versions/latest/sdk/flash-list/)。[Legend List](https://github.com/LegendApp/legend-list) 可用 `recycleItems` 开启复用。滚动后检查已展开的行会不会串到别的条目。
- **定位卡顿**　[调整 FlatList 渲染窗口](https://reactnative.dev/docs/optimizing-flatlist-configuration) · [列表布局动画](https://docs.swmansion.com/react-native-reanimated/docs/layout-animations/list-layout-animations/) · [监听滚动位置](https://docs.swmansion.com/react-native-reanimated/docs/scroll/useAnimatedScrollHandler/)

- [FlatList](https://reactnative.dev/docs/flatlist) · 按需渲染商品、消息等重复行
- [SectionList](https://reactnative.dev/docs/sectionlist) · 按日期、字母或业务分类分组
- [FlashList](https://shopify.github.io/flash-list/) · 复用列表项，用于长信息流和商品列表
- **滚动与刷新**　[ScrollView](https://reactnative.dev/docs/scrollview) · [RefreshControl](https://reactnative.dev/docs/refreshcontrol) · [VirtualizedList](https://reactnative.dev/docs/virtualizedlist)
- **拖动排序**　[DraggableFlatList](https://github.com/computerjazz/react-native-draggable-flatlist)
- **列表倒序**　[按 ID 保持选中](examples/first-list/App.js) · [运行示例](#新建应用)
- **早期下拉刷新**　[react-native-refreshable-listview](https://github.com/jsdf/react-native-refreshable-listview)
- **早期拖动排序**　[react-native-sortable-listview](https://github.com/deanmcpherson/react-native-sortable-listview) · [react-native-draggablelist](https://github.com/hzzcc/react-native-draggablelist) · [react-native-SortableList](https://github.com/hayeah/react-native-SortableList)

### 侧滑删除

<p align="center">
  <img src="docs/art/motion/swipe.gif" width="304" alt="右滑点 Save 收藏，左滑点 Hide 隐藏，点 Undo 恢复并保留收藏">
</p>

**滑动露出按钮，点击才执行** · `ReanimatedSwipeable` 右滑可收藏，左滑可隐藏。点 Undo 后收藏状态还在。永久删除前可以加[二次确认](#弹框与提示)。 [源码](examples/trail-motion/Actions.js)

- **区分横滑和滚动**　[Pan 手势](https://docs.swmansion.com/react-native-gesture-handler/docs/gestures/use-pan-gesture/) 可设置开始识别的偏移量。拿一条长列表试慢速斜滑和快速上下滚动，确认操作按钮只在横滑时露出。
- **无障碍操作**　为同一行提供[读屏操作](https://reactnative.dev/docs/accessibility#accessibility-actions)或可点击的菜单，让无法滑动的用户也能完成操作。

- [Reanimated Swipeable](https://docs.swmansion.com/react-native-gesture-handler/docs/components/reanimated_swipeable/) · 左右滑动露出操作按钮，配合手势与动画库使用
- [react-native-swipe-list-view](https://github.com/jemise111/react-native-swipe-list-view) · 为列表项配置前后两层视图
- **Mattermost 源码**　[侧滑菜单](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.tsx) · [取消与确认删除](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.test.tsx#L102-L154)
- [react-native-swipeout](https://github.com/dancormier/react-native-swipeout) · 已归档，适合对照旧版交互

### 输入与表单

<p align="center">
  <img src="examples/component-gallery/all.png" width="304" alt="距离上限 12 公里，显示三条路线">
  <img src="examples/component-gallery/filtered.png" width="304" alt="拖到 8 公里后，保留 4 和 8 公里的两条路线">
</p>

**上限从 12 调到 8，刚好 8 公里的路线还在。** [Slider](https://docs.expo.dev/versions/latest/sdk/slider/) 用 `step={4}` 设置步长，筛选条件包含上限。若允许输入 7.5 公里，用 [TextInput](https://reactnative.dev/docs/textinput)，并处理空值和小数。[筛选源码](examples/component-gallery/Scenes.js) · [运行示例](examples/component-gallery/README.md)

- **单选与多选**　少量互斥选项用 [Segmented Control](https://docs.expo.dev/versions/latest/sdk/segmented-control/)，较长清单看 [Picker](https://docs.expo.dev/versions/latest/sdk/picker/)，可同时选中多项用 [Checkbox](https://docs.expo.dev/versions/latest/sdk/checkbox/)。
- **表单被键盘挡住**　[处理输入](https://reactnative.dev/docs/handling-text-input) · [键盘与滚动布局](https://docs.expo.dev/guides/keyboard-handling/) · [未保存时拦截返回](https://reactnavigation.org/docs/preventing-going-back/)

- **基础控件**　[TextInput](https://reactnative.dev/docs/textinput) · [Switch](https://reactnative.dev/docs/switch) · [Button](https://reactnative.dev/docs/button) · [Pressable](https://reactnative.dev/docs/pressable)
- **键盘避让**　[KeyboardAvoidingView](https://reactnative.dev/docs/keyboardavoidingview) · [Keyboard Controller](https://github.com/kirillzyusko/react-native-keyboard-controller)
- [React Hook Form](https://github.com/react-hook-form/react-hook-form) · 管理表单字段、校验与提交
- **选项与数值**　[Picker](https://github.com/react-native-picker/picker) · [Slider](https://github.com/callstack/react-native-slider)
- **日期与日历**　[DateTimePicker](https://github.com/react-native-datetimepicker/datetimepicker) · [react-native-calendars](https://github.com/wix/react-native-calendars)
- [tcomb-form-native](https://github.com/gcanti/tcomb-form-native) · 早期按数据模型生成表单的方案

<a name="text-rich-content"></a>

### 文字与富文本

<p align="center">
  <img src="docs/art/motion/text.gif" width="304" alt="两行路线摘要展开成全文，地名保留强调样式，再收起">
</p>

**摘要与全文** · `Text` 用 `numberOfLines` 限制行数，展开时移除限制。地名用嵌套 `Text` 着色，简单强调无需解析 HTML。 [源码](examples/trail-motion/Explore.js)

- **读文章还是写文章？** 展示带标题、列表和代码块的 Markdown 可看 [Enriched Markdown](https://github.com/software-mansion/enriched-markdown)。需要编辑富文本并交换 HTML 时，看 [Enriched HTML](https://github.com/software-mansion/react-native-enriched-html) 的新架构要求。先用一段带链接的嵌套列表试读写。
- **阅读体验**　[从右向左排版](https://reactnative.dev/docs/i18nmanager) · [系统字号与读屏标签](https://reactnative.dev/docs/accessibility) · [复制选中文字](https://github.com/react-native-clipboard/clipboard)

- [Text](https://reactnative.dev/docs/text) · 嵌套文字样式、限制行数和处理截断
- [react-native-live-markdown](https://github.com/Expensify/react-native-live-markdown) · 在输入时显示 Markdown 样式
- [React Native WebView](https://github.com/react-native-webview/react-native-webview/blob/master/docs/Guide.md) · 嵌入网页、处理消息与页面导航
- **早期 HTML 渲染**　[react-native-htmlview](https://github.com/jsdf/react-native-htmlview) · [Render HTML（已归档）](https://github.com/meliorence/react-native-render-html)

<a name="弹框"></a>

### 弹框与提示

<p align="center">
  <img src="docs/art/motion/alert.gif" width="304" alt="系统确认框先取消，再确认移除，最后撤销">
  <img src="docs/art/motion/modal.gif" width="304" alt="自定义面板选中按海拔排序，再次打开后按 Android 返回键关闭">
</p>

**确认操作用 `Alert`，自定义选项用 `Modal`** · 前者让用户决定是否移除收藏。后者能显示当前排序，按 Android 返回键关闭后仍保留选项。 [源码](examples/trail-motion/Actions.js)

- **从几项操作中选一个**　跨端用 [Expo Action Sheet](https://github.com/expo/react-native-action-sheet)，只做 iOS 可看 [ActionSheetIOS](https://reactnative.dev/docs/actionsheetios)。如果还要填表单，用 [Modal](https://reactnative.dev/docs/modal)，并在 Android 上验证返回键能关闭它。
- **任务进度**　[React Native Progress](https://github.com/oblador/react-native-progress) 提供条形和环形进度。能计算上传比例时展示进度，耗时未知时用加载指示器。

- [Alert](https://reactnative.dev/docs/alert) · 调用系统确认框
- [Modal](https://reactnative.dev/docs/modal) · 在当前页面上方展示自定义内容
- [react-native-easy-toast](https://github.com/crazycodeboy/react-native-easy-toast) · 短消息提示，支持设置位置和显示时长
- [Bottom Sheet](https://github.com/gorhom/react-native-bottom-sheet) · 可拖动的底部面板
- **弹层与加载**　[react-native-modal](https://github.com/react-native-modal/react-native-modal) · [Portal](https://github.com/gorhom/react-native-portal) · [ActivityIndicator](https://reactnative.dev/docs/activityindicator)
- [react-native-popover](https://github.com/jeanregisser/react-native-popover) · 早期锚点气泡组件

### 动画与手势

<p align="center">
  <img src="docs/art/motion/timing.gif" width="304" alt="紫色标记匀速到线，绿色标记先越线再回弹，最后停在同一点">
  <img src="docs/art/motion/drag.gif" width="304" alt="把图钉拖向右上和左下，松手后弹回虚线圆心">
</p>

**看谁控制位置** · 固定 1.2 秒匀速到线，用 `Animated.timing` 配 `Easing.linear`。想要越过目标再回弹，用 `Animated.spring`。要跟着手指走，用 `PanResponder` 读位移，松手后再启动回弹。 [源码](examples/trail-motion/Motion.js)

- **动手写动画**　[第一个共享值动画](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/your-first-animation/) · [动态样式](https://docs.swmansion.com/react-native-reanimated/docs/core/useAnimatedStyle/) · [进出场动画](https://docs.swmansion.com/react-native-reanimated/docs/layout-animations/entering-exiting-animations/) · [跟随系统减少动态效果](https://docs.swmansion.com/react-native-reanimated/docs/device/useReducedMotion/)
- **双指看图**　[缩放](https://docs.swmansion.com/react-native-gesture-handler/docs/gestures/use-pinch-gesture/) · [旋转](https://docs.swmansion.com/react-native-gesture-handler/docs/gestures/use-rotation-gesture/) · [拖动](https://docs.swmansion.com/react-native-gesture-handler/docs/gestures/use-pan-gesture/)。松手再操作一次，检查比例、角度和位置能否接着上一次变化。
- **版本匹配**　[Reanimated 与 RN 兼容表](https://docs.swmansion.com/react-native-reanimated/docs/guides/compatibility/) · [Expo 安装动画库](https://docs.expo.dev/versions/latest/sdk/reanimated/) · [Expo 安装手势库](https://docs.expo.dev/versions/latest/sdk/gesture-handler/)

- **内置动画**　[Animated](https://reactnative.dev/docs/animated) · [LayoutAnimation](https://reactnative.dev/docs/layoutanimation) · [动画指南](https://reactnative.dev/docs/animations)
- [Reanimated](https://docs.swmansion.com/react-native-reanimated/) · 把动画与滚动、手势进度关联
- **拖动与多点触控**　[Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/) · [PanResponder](https://reactnative.dev/docs/panresponder)
- [Lottie](https://github.com/lottie-react-native/lottie-react-native) · 播放设计工具导出的动画
- **触觉与无障碍**　[Haptics](https://docs.expo.dev/versions/latest/sdk/haptics/) · [AccessibilityInfo](https://reactnative.dev/docs/accessibilityinfo) · [读屏属性](https://reactnative.dev/docs/accessibility)

### 照片与相机

<p align="center">
  <img src="docs/art/motion/photo.gif" width="304" alt="同一张路线卡片在完整显示和铺满裁切之间切换，观察底部距离信息">
</p>

**看图下方的里程** · `Image` 用 `contain` 能保留整张卡片，用 `cover` 会填满容器，但可能裁掉边缘文字。封面可以裁，票据或带字的图片优先保全。 [源码](examples/trail-motion/Explore.js)

- **裁照片还是生成分享卡？** 已经有图片文件，用 [ImageManipulator](https://docs.expo.dev/versions/latest/sdk/imagemanipulator/) 裁剪、旋转或缩小。照片上叠了昵称、路线和距离，要一起导出，用 [ViewShot](https://docs.expo.dev/versions/latest/sdk/captureRef/) 截取整个视图。先等图片加载完成。
- **做一个图片编辑器**　[选图](https://docs.expo.dev/tutorial/image-picker/) → [添加操作面板](https://docs.expo.dev/tutorial/create-a-modal/) → [拖动贴纸](https://docs.expo.dev/tutorial/gestures/) → [保存合成图](https://docs.expo.dev/tutorial/screenshot/)
- **管理相册**　[CameraRoll](https://github.com/react-native-cameraroll/react-native-cameraroll) · [权限配置](https://docs.expo.dev/guides/permissions/) · [图片尺寸与加载](https://reactnative.dev/docs/images)

- **图片显示与缓存**　[Image](https://reactnative.dev/docs/image) · [Expo Image](https://docs.expo.dev/versions/latest/sdk/image/)
- **调用系统选图**　[Expo ImagePicker](https://docs.expo.dev/versions/latest/sdk/imagepicker/) · [react-native-image-picker](https://github.com/react-native-image-picker/react-native-image-picker)
- **应用内取景与拍摄**　[Expo Camera](https://docs.expo.dev/versions/latest/sdk/camera/) · [VisionCamera](https://github.com/margelo/react-native-vision-camera)
- [MediaLibrary](https://docs.expo.dev/versions/latest/sdk/media-library/) · 访问相册、读取媒体资源

### 音视频

<p align="center">
  <img src="docs/art/motion/video.gif" width="304" alt="本地动画视频在中途暂停，按钮变为播放，继续后两个标记到达终点">
</p>

**暂停后接着播** · `expo-video` 在卡片中播放本地短片，按钮跟随实际播放状态切换。只需要一张静音循环预览时，也可以像本页一样用 GIF。 [源码](examples/trail-motion/Explore.js)

- **语音与音效**　[Expo Speech](https://docs.expo.dev/versions/latest/sdk/speech/) 把文字读出来。要连接多个音源、处理音频信号，可看 [React Native Audio API](https://github.com/software-mansion/react-native-audio-api) 的音频节点。
- **播放时的屏幕行为**　[保持唤醒](https://docs.expo.dev/versions/latest/sdk/keep-awake/) · [横竖屏切换](https://docs.expo.dev/versions/latest/sdk/screen-orientation/) · [AppState](https://reactnative.dev/docs/appstate)。退出播放器后，检查方向锁定和常亮是否已恢复。

- [Expo Audio](https://docs.expo.dev/versions/latest/sdk/audio/) · 录音与音频播放
- **视频播放**　[Expo Video](https://docs.expo.dev/versions/latest/sdk/video/) · [react-native-video](https://github.com/TheWidlarzGroup/react-native-video)
- [React Native Agora](https://github.com/AgoraIO-Extensions/react-native-agora/blob/515832945193aea1b0442ac7988b7c7facd566c3/examples/expo/app/examples/basic/JoinChannelVideo/JoinChannelVideo.tsx) · 视频通话示例，运行时需要配置服务

### 地图与定位

<p align="center">
  <img src="docs/art/motion/map.gif" width="304" alt="点击离线示意图的三个站点，名称、高亮和里程随之切换">
</p>

**路线示意图还是实景地图？** 固定站点用 `react-native-svg` 绘制线路，`Pressable` 切换站点。本例里程预先写好。需要真实地理坐标、地图缩放或实时定位时，再选下方地图与定位库。 [源码](examples/trail-motion/Explore.js)

- **地图样式**　地图标记和路线可从 [react-native-maps 接入指南](https://docs.expo.dev/versions/latest/sdk/map-view/) 开始。需要用自有样式配置矢量地图时，看 [MapLibre React Native](https://github.com/maplibre/maplibre-react-native)，另行准备样式与地图数据源。
- **单独测试定位**　[配置权限](https://docs.expo.dev/guides/permissions/)，拒绝定位后仍应能浏览地图和手动选点。

- [react-native-maps](https://github.com/react-native-maps/react-native-maps) · 地图标记、路线与覆盖物，按平台配置地图服务
- [Expo Location](https://docs.expo.dev/versions/latest/sdk/location/) · 获取坐标和订阅位置变化
- [Expo Maps](https://docs.expo.dev/versions/latest/sdk/maps/) · 查看原生地图视图和平台构建要求

### 图表与绘图

<p align="center">
  <img src="examples/component-gallery/bars.png" width="304" alt="柱状图比较七天里程，周六最高为 12 公里">
  <img src="examples/component-gallery/line.png" width="304" alt="同一组数据绘制折线，一周合计 49 公里">
</p>

**哪天走得最远？这一周是怎么变化的？** 柱高方便对比每天的里程，折线能看出走势。两图共用同一组数据和纵轴范围，周六都是 12 公里。示例用 [SVG](https://docs.expo.dev/versions/latest/sdk/svg/) 绘制，同时保留每天的数字和读屏说明。[绘图源码](examples/component-gallery/Scenes.js) · [运行示例](examples/component-gallery/README.md)

- **现成图表**　[Gifted Charts](https://github.com/Abhinandan-Kushwaha/react-native-gifted-charts) 可从柱状图、折线图和饼图起步。要自定义坐标、触摸反馈与绘制图层，对比下方 Victory Native 和 [Skia 接入条件](https://docs.expo.dev/versions/latest/sdk/skia/)。
- **读一个动画柱状图的实现**　[Bklit UI 柱状图源码](https://github.com/bklit/bklit-ui/blob/2f2ea6283e0f41a21901c8f03b019c0803035ee8/packages/native/src/charts/bar-chart.tsx) · [依赖清单](https://github.com/bklit/bklit-ui/blob/2f2ea6283e0f41a21901c8f03b019c0803035ee8/packages/native/package.json)。React Native 支持仍为 beta，使用 Skia、Reanimated 和 Gesture Handler，接入前先核对新架构与依赖版本。

- [react-native-svg](https://github.com/software-mansion/react-native-svg) · 矢量图形、路径和渐变
- [React Native Skia](https://github.com/wcandillon/react-native-skia) · 在画布上绘制二维图形
- [Victory Native](https://github.com/FormidableLabs/victory-native-xl) · 折线、柱状等交互式图表

### 启动屏

<p align="center">
  <img src="docs/art/motion/launch.gif" width="304" alt="Android 冷启动显示山峰图标，启动屏淡出后出现 Pine Lake 首页">
</p>

**从图标过渡到首屏** · 这是 Android 原生 `SplashScreen` 冷启动实录，淡出持续 520 毫秒。Expo 项目可用下方的 `expo-splash-screen`，在发布构建中检查衔接。 [源码](examples/android-launch/README.md)

- **原生启动屏**　[BootSplash](https://github.com/zoontek/react-native-bootsplash) 可生成启动资源并控制隐藏时机。[配置启动图和应用图标](https://docs.expo.dev/tutorial/configuration/)后，用发布构建冷启动，检查第一帧切换时有无白屏。

- **启动界面**　[Expo SplashScreen](https://docs.expo.dev/versions/latest/sdk/splash-screen/) · [react-native-splash-screen](https://github.com/crazycodeboy/react-native-splash-screen) · [隐藏时机示例](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/page/WelcomePage.js#L18-L37)
- [react-native-launch-image](https://github.com/reactnativecn/react-native-launch-image) · 早期 iOS 启动图控制

[↑ 返回目录](#资源目录)

## 框架

- [React Native](https://reactnative.dev/docs/getting-started) · 原生应用开发框架，先了解组件、平台和开发环境。
- [Expo](https://docs.expo.dev/versions/latest/) · 按功能查阅 SDK，查看各模块的平台支持和使用示例。
- [Ignite](https://github.com/infinitered/ignite) · React Native 项目模板与代码生成工具。
- [NativeBase](https://github.com/GeekyAnts/NativeBase) · 早期跨平台 UI 框架。

## 库

### 本地存储

- [AsyncStorage](https://docs.expo.dev/versions/latest/sdk/async-storage/) · 保存排序偏好等普通键值，数据不加密
- [react-native-mmkv](https://github.com/margelo/react-native-mmkv) · 同步读写本地键值
- [SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/) · 离线保存数据，按条件查询记录
- **凭据存储**　[SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/) · [react-native-keychain](https://github.com/oblador/react-native-keychain)
- **文件读写与选择**　[FileSystem](https://docs.expo.dev/versions/latest/sdk/filesystem/) · [DocumentPicker](https://docs.expo.dev/versions/latest/sdk/document-picker/) · [React Native Documents](https://github.com/react-native-documents/document-picker)

### 网络与状态管理

- **请求与网络状态**　[Fetch](https://reactnative.dev/docs/network) · [NetInfo](https://github.com/react-native-netinfo/react-native-netinfo) · [Expo Network](https://docs.expo.dev/versions/latest/sdk/network/)
- [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/react-native) · 数据请求、缓存与重新获取
- **Redux 生态**　[Redux](https://github.com/reduxjs/redux) · [Redux Toolkit](https://redux.js.org/toolkit/tutorials/quick-start) · [React Redux Hooks](https://redux.js.org/react-redux/api/hooks) · [RTK Query](https://redux.js.org/toolkit/rtk-query/overview)
- **共享状态**　[Zustand](https://github.com/pmndrs/zustand) · [Jotai](https://github.com/pmndrs/jotai)
- **多语言**　[react-i18next](https://github.com/i18next/react-i18next) · [Expo Localization](https://docs.expo.dev/versions/latest/sdk/localization/) · [早期 redux-react-native-i18n](https://github.com/derzunov/redux-react-native-i18n)

### 通知与分享

- **消息通知**　[Expo Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/) · [配置推送](https://docs.expo.dev/push-notifications/push-notifications-setup/) · [接收与点击](https://docs.expo.dev/push-notifications/receiving-notifications/)
- **系统分享**　[Share](https://reactnative.dev/docs/share) · [Expo Sharing](https://docs.expo.dev/versions/latest/sdk/sharing/) · [react-native-share](https://github.com/react-native-share/react-native-share)
- **剪贴板与打印**　[Clipboard](https://docs.expo.dev/versions/latest/sdk/clipboard/) · [Print](https://docs.expo.dev/versions/latest/sdk/print/)
- [RNShareSDK](https://github.com/Code4Bull/RNShareSDK) · 早期分享与授权集成

### 设备与权限

- [react-native-permissions](https://github.com/zoontek/react-native-permissions) · 按平台检查和请求权限
- **设备能力**　[Device](https://docs.expo.dev/versions/latest/sdk/device/) · [Sensors](https://docs.expo.dev/versions/latest/sdk/sensors/) · [ScreenOrientation](https://docs.expo.dev/versions/latest/sdk/screen-orientation/)
- **通讯录与本机认证**　[Contacts](https://docs.expo.dev/versions/latest/sdk/contacts/) · [LocalAuthentication](https://docs.expo.dev/versions/latest/sdk/local-authentication/)
- [@authing/rn](https://github.com/Authing/authing-rn-sdk/blob/2851fbd6bd84b6fc837b242ef2b51e5dee2b69d6/package.json) · 旧版登录组件的依赖声明，运行时需要配套服务

[↑ 返回目录](#资源目录)

## 工具

<a name="ide"></a>

### 开发与调试

- **定位问题**　[调试原生代码](https://reactnative.dev/docs/debugging-native-code) · [用 Expo Atlas 看哪些包占空间](https://docs.expo.dev/guides/analyzing-bundles/) · [Reassure 对比组件渲染耗时](https://github.com/callstack/reassure)
- **项目协作**　[ESLint 与 Prettier](https://docs.expo.dev/guides/using-eslint/) · [Expo monorepo 配置](https://docs.expo.dev/guides/monorepos/) · [原生模块 Codegen](https://reactnative.dev/docs/the-new-architecture/what-is-codegen)

- **编辑器与原生工程**　[VS Code](https://code.visualstudio.com/) · [WebStorm](https://www.jetbrains.com/webstorm/) · [Android Studio](https://developer.android.com/studio) · [Xcode](https://developer.apple.com/xcode/)
- **项目与运行时**　[Community CLI](https://github.com/react-native-community/cli) · [Hermes](https://reactnative.dev/docs/hermes) · [Expo Go](https://expo.dev/go)
- [React Native DevTools](https://reactnative.dev/docs/react-native-devtools) · 检查组件、设置断点和分析性能
- [Reactotron](https://github.com/infinitered/reactotron) · 在桌面查看应用状态和请求
- [DroidXRay](https://github.com/XueHua-s/DroidXRay/blob/b0417c8d49d755652f4ed01abbe0f87a044bf08f/docs/cross-platform.zh-CN.md#react-native-073--expo) · 在电脑浏览器和 AI MCP 中查改 Android `AsyncStorage`（`RKStorage`）/ MMKV，并免重编在线 Mock React Native `fetch`/`axios` 请求（[免连真机在线试玩](https://droidxray.pages.dev/demo/?lang=zh-CN#login-401)）
- [Storybook](https://github.com/storybookjs/react-native) · 单独预览各个组件的不同状态
- [Nuclide](https://github.com/facebookarchive/nuclide) · 已归档，早期基于 Atom 的开发工具

### 测试与发布

- **单元与组件测试**　[Jest](https://docs.expo.dev/develop/unit-testing/) · [React Native Testing Library](https://github.com/callstack/react-native-testing-library)
- **端到端测试**　[Detox](https://github.com/wix/Detox) · [Maestro 工作流](https://docs.expo.dev/eas/workflows/examples/e2e-tests/)
- **构建与分发**　[EAS Build](https://docs.expo.dev/build/introduction/) · [内部分发](https://docs.expo.dev/build/internal-distribution/) · [提交商店](https://docs.expo.dev/deploy/submit-to-app-stores/)
- **模板差异**　[Upgrade Helper](https://github.com/react-native-community/upgrade-helper) · [rn-diff-purge](https://github.com/react-native-community/rn-diff-purge)
- **应用更新**　[EAS Update](https://docs.expo.dev/eas-update/introduction/) · [CodePush（已归档）](https://github.com/microsoft/react-native-code-push)

<a name="一次学习随处可写"></a>

## 跨端开发

- [React Native Web](https://github.com/react/react-native-web) · 在浏览器里使用 React Native 组件
- **桌面端**　[React Native Windows](https://github.com/microsoft/react-native-windows) · [React Native macOS](https://github.com/microsoft/react-native-macos) · [早期 macOS 实现](https://github.com/ptmt/react-native-macos)
- [React Native TV](https://github.com/react-native-tvos/react-native-tvos) · 面向 Apple TV 与 Android TV 的分支
- [更多平台](https://reactnative.dev/docs/out-of-tree-platforms) · 查找其他平台的维护项目

[↑ 返回目录](#资源目录)

<a name="开源app"></a>

## 开源 App

早期项目适合阅读界面和交互实现，运行前先核对当时的依赖版本。

### 实用项目

- **GitHubPopular**　[仓库与收藏夹](https://github.com/crazycodeboy/GitHubPopular) · [应用截图](https://github.com/crazycodeboy/GitHubPopular/tree/6579440ee8748991be9baee3e5491ae5a4a6773b/resource/screenshot) · [收藏读写源码](docs/github-popular.md)
- **Bluesky**　[社交客户端](https://github.com/bluesky-social/social-app) · [外部链接如何打开详情](https://github.com/bluesky-social/social-app/blob/20343d8505c9f5883cff439bd02dc323e1ea8bb6/src/Navigation.tsx#L1231)
- **Mattermost**　[团队聊天](https://github.com/mattermost/mattermost-mobile) · [草稿列表的侧滑菜单](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.tsx)
- [Joplin](https://github.com/laurent22/joplin/tree/dev/packages/app-mobile) · 笔记应用的移动端工程
- [Expensify](https://github.com/Expensify/App) · 费用与报销应用，查看多端共享的界面代码
- [Rocket.Chat](https://github.com/RocketChat/Rocket.Chat.ReactNative) · 开源聊天客户端
- [Waifu Deck](https://github.com/fancydirty/waifu-deck/blob/1544c09cfbe92ed61a2aab475e732c2e5b435ea8/src/components/swipe-card.tsx#L202-L225) · 滑卡组件，观察开启减少动态效果时的回弹处理

### 官方示例

- [RNTester](https://github.com/react/react-native/tree/main/packages/rn-tester) · React Native 自带的组件示例集
- [Expo Examples](https://github.com/expo/examples) · 按功能挑选独立的示例项目
- [Expo Native Component List](https://github.com/expo/expo/tree/main/apps/native-component-list) · 对照 Expo 各模块的调用示例

### 经典客户端

- **新闻与阅读**　[Hacker News](https://github.com/iSimar/HackerNews-React-Native) · [知乎日报](https://github.com/race604/ZhiHuDaily-React-Native) · [iReading](https://github.com/attentiveness/reading) · [Gank](https://github.com/poberwong/react-native-gank)
- **开发社区**　[GitHub Feed](https://github.com/xiekw2010/react-native-gitfeed) · [Git@OSC](https://github.com/rplees/react-native-gitosc/blob/0caf0daf7f657a56721776026fb93877eb760642/components/PersonalProjectComponent.js) · [CNode（已归档）](https://github.com/osdio/noder-react-native)
- **图文与购物**　[Dribbble](https://github.com/catalinmiron/react-native-dribbble-app) · [购物界面](https://github.com/bigsui/shopping-react-native) · [Leanote](https://github.com/ele828/leanote-ios-rn)
- **行情与体育**　[FinanceReactNative](https://github.com/7kfpun/FinanceReactNative) · [NBA](https://github.com/wwayne/react-native-nba-app)
- **跨端与会议**　[跨端计算器](https://github.com/benoitvallon/react-native-nw-react-calculator) · [Facebook F8 2016（已归档）](https://github.com/fbsamples/f8app)

[↑ 返回目录](#资源目录)

<a name="reactjs"></a><a name="react-native"></a><a name="文档手册"></a>

## 资源网站

- **React Native**　[官方文档](https://reactnative.dev/docs/getting-started) · [中文网](https://reactnative.cn/) · [版本支持](https://reactnative.dev/versions) · [架构](https://reactnative.dev/architecture/landing-page) · [应用展示](https://reactnative.dev/showcase)
- **React**　[中文文档](https://zh-hans.react.dev/) · [快速入门](https://zh-hans.react.dev/learn) · [Hooks](https://zh-hans.react.dev/reference/react/hooks)
- **Expo**　[入门教程](https://docs.expo.dev/tutorial/introduction/) · [SDK 手册](https://docs.expo.dev/versions/latest/) · [路由](https://docs.expo.dev/router/basics/core-concepts/)
- **社区**　[React 社区](https://react.dev/community) · [React Native 社区](https://reactnative.dev/community/overview) · [React Native Directory](https://reactnative.directory/)

<a name="reactjs-1"></a><a name="react-native-1"></a>

## 教程

- **从一屏到多屏**　[创建应用](https://docs.expo.dev/tutorial/create-your-first-app/) → [添加导航](https://docs.expo.dev/tutorial/add-navigation/) → [处理安全区](https://docs.expo.dev/develop/user-interface/safe-areas/) → [适配键盘](https://docs.expo.dev/guides/keyboard-handling/)
- **适配不同用户**　[本地化](https://docs.expo.dev/guides/localization/) · [双向布局](https://reactnative.dev/docs/i18nmanager) · [触摸反馈](https://reactnative.dev/docs/handling-touches) · [改善交互体验](https://reactnative.dev/docs/improvingux)
- **查接入条件**　[新架构与库兼容性](https://docs.expo.dev/guides/new-architecture/) · [开发构建](https://docs.expo.dev/develop/development-builds/introduction/) · [选择本地存储](https://docs.expo.dev/develop/user-interface/store-data/)

### React 与 JavaScript

- **React 入门**　[描述界面](https://zh-hans.react.dev/learn/describing-the-ui) · [添加交互](https://zh-hans.react.dev/learn/adding-interactivity) · [管理状态](https://zh-hans.react.dev/learn/managing-state) · [React 设计思路](https://zh-hans.react.dev/learn/thinking-in-react)
- **组件与列表**　[传递 Props](https://zh-hans.react.dev/learn/passing-props-to-a-component) · [渲染列表](https://zh-hans.react.dev/learn/rendering-lists) · [选择合适的状态结构](https://zh-hans.react.dev/learn/choosing-the-state-structure) · [更新数组](https://zh-hans.react.dev/learn/updating-arrays-in-state)
- **副作用与请求**　[同步与清理 Effect](https://zh-hans.react.dev/learn/synchronizing-with-effects) · [网络请求](https://reactnative.dev/docs/network) · [请求乱序练习](docs/field-guide.md#请求与状态)
- **类型检查**　[React Native 与 TypeScript](https://reactnative.dev/docs/typescript) · [TSX 手册](https://www.typescriptlang.org/docs/handbook/react.html)
- **早期 React 速学教程**　[上篇](https://www.geekailab.com/2016/08/09/React-Native%E4%B9%8BReact%E9%80%9F%E5%AD%A6%E6%95%99%E7%A8%8B-%28%E4%B8%8A%29/) · [中篇](https://www.geekailab.com/2016/08/10/React-Native%E4%B9%8BReact%E9%80%9F%E5%AD%A6%E6%95%99%E7%A8%8B-%28%E4%B8%AD%29/) · [下篇](https://www.geekailab.com/2016/08/11/React-Native%E4%B9%8BReact%E9%80%9F%E5%AD%A6%E6%95%99%E7%A8%8B-%28%E4%B8%8B%29/) · [类组件参考](https://react.dev/reference/react/Component)

<a name="es6es7"></a>

### ES6 与 ES7

- **语言特性**　[ES6、ES7、ES8 对照](https://www.geekailab.com/2018/09/09/ES6-ES7-ES8-Feature/) · [ES6 学习笔记](https://segmentfault.com/a/1190000002904199) · [模块导入与导出](https://www.cnblogs.com/diligenceday/p/5503777.html)
- **语法与异步**　[类的用法](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Using_classes) · [类语法参考](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes) · [Promise 指南](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Using_promises) · [深入浅出 ES6（PDF）](#资源下载)

<a name="布局相关"></a>

### 样式与布局

- **页面布局**　[样式](https://reactnative.dev/docs/style) · [宽高](https://reactnative.dev/docs/height-and-width) · [Flexbox](https://reactnative.dev/docs/flexbox) · [Flex 布局语法](https://www.ruanyifeng.com/blog/2015/07/flex-grammar.html)
- **屏幕适配**　[窗口尺寸](https://reactnative.dev/docs/usewindowdimensions) · [像素密度](https://reactnative.dev/docs/pixelratio) · [平台差异](https://reactnative.dev/docs/platform-specific-code)
- **中文图解**　[布局详解](https://www.geekailab.com/2020/08/09/React-Native-Layout/) · [React Native 布局篇](https://segmentfault.com/a/1190000002658374) · [双平台适配心得](https://www.geekailab.com/2017/10/06/How-to-develop-a-React-Native-application-for-Android-and-iOS-dual-platforms/)

<a name="项目实践教程"></a>

### 项目实践与原生开发

- **建项目**　[环境配置](https://reactnative.dev/docs/environment-setup) · [创建 Expo 应用](https://docs.expo.dev/get-started/create-a-project/) · [开发构建](https://docs.expo.dev/develop/development-builds/introduction/) · [使用第三方库](https://docs.expo.dev/workflow/using-libraries/)
- **页面跳转**　[路由基础](https://docs.expo.dev/router/basics/core-concepts/) · [页面切换](https://docs.expo.dev/router/basics/navigation/) · [外部链接](https://reactnavigation.org/docs/deep-linking/)
- **混合开发**　[集成到现有 App](https://reactnative.dev/docs/integration-with-existing-apps) · [Android 原生模块](https://reactnative.dev/docs/turbo-native-modules-android) · [iOS 原生模块](https://reactnative.dev/docs/turbo-native-modules-ios)
- **扩展原生能力**　[Turbo Native Modules](https://reactnative.dev/docs/turbo-native-modules-introduction) · [Fabric Native Components](https://reactnative.dev/docs/fabric-native-components-introduction) · [Expo Modules](https://docs.expo.dev/modules/overview/)
- **开发工具**　[DevTools](https://reactnative.dev/docs/react-native-devtools) · [调试基础](https://reactnative.dev/docs/debugging) · [发布版性能分析](https://reactnative.dev/docs/profiling) · [性能概览](https://reactnative.dev/docs/performance)

<a name="系列教程"></a>

### 系列教程与早期实录

以下文章保留了写作时的 API 和工程结构。搭建新项目可先查[当前环境配置](https://reactnative.dev/docs/environment-setup)。

- **专题与笔记**　[React Native 高手进阶](https://www.jianshu.com/c/b6da4107b30d) · [RN 学习笔记](https://github.com/crazycodeboy/RNStudyNotes) · [每日一学](https://github.com/crazycodeboy/RNStudyNotes/tree/master/React%20Native%20%E6%AF%8F%E6%97%A5%E4%B8%80%E5%AD%A6) · [React 基础](https://www.imooc.com/article/279228)
- **开发环境**　[Mac](https://www.geekailab.com/2016/05/20/React-Native-development-environment-build-mac-platform/) · [Windows](https://www.geekailab.com/2016/05/20/React-Native-development-environment-build-Windows-platform/) · [快速创建应用](https://www.geekailab.com/2017/07/12/quickly-create-react-native-app/) · [构建官方 Examples](https://www.geekailab.com/2017/06/01/Construction-of-React-Native-Official/)
- **版本与架构**　[0.50 开发指导](https://www.geekailab.com/2017/12/12/React-Native0.50-Development-Guide-Chinese-update-instructions/) · [2017–2018 年度报告](https://www.geekailab.com/2018/02/26/React-Native-Annual-Report-2017-2018/) · [携程 Moles 打包工具](https://github.com/ctripcorp/moles-packer/blob/3e6123f36e0dd29e5029ba2eeb1a62affffc373b/index.js)
- **分享与统计**　[iOS 登录与分享](https://www.geekailab.com/2017/09/30/React-Native-integration-share-third-party-login-function-ios/) · [Android 登录与分享](https://www.geekailab.com/2017/09/10/React-Native-integration-share-third-party-login-function/) · [统计模块集成](https://www.geekailab.com/2017/09/03/React-Native-Integrated-analysis-function/)
- **调试与发布**　[调试心得](https://www.geekailab.com/2016/08/03/React-Native%E8%B0%83%E8%AF%95%E6%8A%80%E5%B7%A7%E4%B8%8E%E5%BF%83%E5%BE%97/) · [端口占用](https://www.geekailab.com/2017/08/18/Modify-the-React-Native-listening-port/) · [APK 签名](https://www.geekailab.com/2019/11/08/react-native-Release-APP-Signature-Package-APK/) · [CodePush 集成旧文](https://www.geekailab.com/2016/07/23/React-Native%E5%BA%94%E7%94%A8%E9%83%A8%E7%BD%B2-%E7%83%AD%E6%9B%B4%E6%96%B0-CodePush%E6%9C%80%E6%96%B0%E9%9B%86%E6%88%90%E6%80%BB%E7%BB%93/)

[↑ 返回目录](#资源目录)

## 作者专栏

[CrazyCodeBoy 的开发笔记](https://github.com/crazycodeboy/RNStudyNotes) · [每日一学](https://github.com/crazycodeboy/RNStudyNotes/tree/master/React%20Native%20%E6%AF%8F%E6%97%A5%E4%B8%80%E5%AD%A6) · [博客文章](https://www.geekailab.com/tags/#React%20Native) · [更多移动开发课程](https://www.imooc.com/t/4951150/courses)

**CrazyCodeBoy 的项目笔记**　[旧版项目怎样保存收藏](docs/github-popular.md) · [启动屏何时隐藏](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/page/WelcomePage.js#L18-L37) · [列表选择与排序示例](examples/first-list/App.js)

下面的文章按主题列出。搭建新项目时，请对照[当前导航用法](#底部导航)和[开发环境](#新建应用)。

- **第一屏**　[React 基础](https://www.geekailab.com/2019/03/03/react-basis-for-react-native/) → [布局详解](https://www.geekailab.com/2020/08/09/React-Native-Layout/) → [FlatList 实战](https://www.geekailab.com/2019/05/19/flatlist/)
- **状态管理**　[Redux 原理](https://www.imooc.com/article/281446) → [RN 接入 Redux](https://www.imooc.com/article/283047) → [接入导航](https://www.imooc.com/article/283337)
- **React Navigation 3.x**　[入门](https://www.imooc.com/article/267857) · [页面栈](https://www.imooc.com/article/268381) · [底部标签](https://www.imooc.com/article/269529) · [顶部分栏](https://www.imooc.com/article/271652) · [侧边抽屉](https://www.imooc.com/article/273065) · [登录切换](https://www.geekailab.com/2019/01/21/createSwitchNavigator/)
- **原生混合开发**　[Android 集成](https://www.geekailab.com/2018/08/26/React-Native-Hybrid-Android/) · [iOS 集成](https://www.geekailab.com/2018/08/26/React-Native-Hybrid-iOS/) · [原生组件](https://github.com/crazycodeboy/RNStudyNotes/tree/master/React%20Native原生组件开发)
- **从开发到发布**　[解决端口占用](https://www.geekailab.com/2017/08/18/Modify-the-React-Native-listening-port/) · [Android 签名打包](https://www.geekailab.com/2019/11/08/react-native-Release-APP-Signature-Package-APK/) · [iOS 打包](https://www.geekailab.com/2020/03/15/React-Native-releases-packaged-iOS-apps-for-apps/)

想继续看 React Native 源码解析和实战笔记，欢迎[关注 CrazyCodeBoy](https://github.com/crazycodeboy)。

[↑ 返回目录](#资源目录)

## 视频

- [Expo 官方频道](https://www.youtube.com/@ExpoDevelopers) · 项目演示、版本介绍与开发工具
- [React Native 新架构演讲](https://reactnative.dev/blog/2024/10/23/the-new-architecture-is-here) · 从渲染器到事件循环
- [React Conf 2024](https://react.dev/blog/2024/05/22/react-conf-2024-recap) · 按议题查找大会演讲和回放
- [React.js Conf 2016](https://www.youtube.com/playlist?list=PLb0IAmt7-GS0M8Q95RIc2lOM6nc77q1IY) · 早期 React 技术大会播放列表

<a name="新闻讨论"></a>

## 新闻与讨论

- **发布动态**　[React Native 博客](https://reactnative.dev/blog/) · [React 博客](https://react.dev/blog) · [Expo 博客](https://expo.dev/blog)
- [Discussions and Proposals](https://github.com/react-native-community/discussions-and-proposals) · 查看社区对新特性、API 和工具的提案
- [React Native New Architecture](https://github.com/reactwg/react-native-new-architecture) · 新架构工作组的迁移讨论与资料

<a name="电子书与下载"></a>

## 资源下载

- 📦 [周末去哪儿？ · Expo 列表示例 ZIP](https://github.com/crazycodeboy/react-native-awesome/releases/download/v2026.12.1/rn-first-list-sdk58.zip) · [源码](examples/first-list/App.js) · [运行说明](examples/first-list/README.md)
- ✅ [React Native 升级核对表](tools/README.md) · [下载离线 HTML](https://github.com/crazycodeboy/react-native-awesome/releases/download/v2026.12/rn-check.html)
- [深入浅出 ES6](resource/download/%28%E6%B7%B1%E5%85%A5%E6%B5%85%E5%87%BAES6%29ES6-in-depth.pdf) · PDF
- [JavaScript Promise 迷你书（中文版）](resource/download/%28JavaScript%20Promise%E8%BF%B7%E4%BD%A0%E4%B9%A6%28%E4%B8%AD%E6%96%87%E7%89%88%29%29javascript-promise-book.pdf) · PDF
- [React Native API 电子书 · UIExplorer](resource/download/UIExplorer.zip) · 旧版 Mac 资料，仅供历史研究

[↑ 返回目录](#资源目录)

## 实战练习

在[练习集](docs/field-guide.md)里，每项练习都有验证步骤。也可以直接从下面挑一项。

1. [第一屏](docs/field-guide.md#第一屏) · 做一张适配大字体的个人资料卡。
2. [导航与深链](docs/field-guide.md#导航与深链) · 让外部链接直达详情页。
3. [请求与状态](docs/field-guide.md#请求与状态) · 搜索词改变后，忽略迟到的结果。
4. [照片日记](docs/field-guide.md#照片日记) · 拍照后离线重启，检查照片是否还在。
5. [通知](docs/field-guide.md#通知) · 点击推送，打开对应消息。
6. [交互与无障碍](docs/field-guide.md#交互与无障碍) · 用读屏软件操作收藏按钮。
7. [原生能力](docs/field-guide.md#原生能力) · 写一个原生方法或视图。
8. [发布前回归](docs/field-guide.md#发布前回归) · 测试空收藏和缺失的数据。
9. [构建与分发](docs/field-guide.md#构建与分发) · 安装新版本，确认旧数据可用。
10. [用 AI 读项目](docs/field-guide.md#用-ai-读项目) · 对照代码检查 AI 提出的改动。

## 新建应用

### 跑出第一个 App · 周末去哪儿？

选中「落日码头」，按「倒序排列」。它会从第 1 站移动到第 4 站，深绿色的选中条也要跟过去。

<p align="center">
  <img src="examples/first-list/before.png" width="30%" alt="倒序前，落日码头排在第 1 站并显示已选">
  &nbsp;
  <img src="examples/first-list/after.png" width="30%" alt="倒序后，落日码头移到第 4 站，仍显示已选">
</p>

**直接试用**　[下载 ZIP](https://github.com/crazycodeboy/react-native-awesome/releases/download/v2026.12.1/rn-first-list-sdk58.zip) · [运行说明](examples/first-list/README.md)

解压后进入含 `package.json` 的目录，运行 `npm ci` 和 `npm start`。[查看环境与校验值](https://github.com/crazycodeboy/react-native-awesome/releases/tag/v2026.12.1)

**从头创建**　准备 [Node.js LTS](https://nodejs.org/) 和[与 SDK 58 匹配的 Expo Go](https://expo.dev/go)，在空目录中创建一个[空白项目](https://docs.expo.dev/more/create-expo/#--template)。

```sh
npx create-expo-app@5.0.0 rn-first-list --template expo-template-blank@58.0.39
cd rn-first-list
```

1. 打开[示例 App.js](examples/first-list/App.js)，复制整份代码，替换新项目根目录的 `App.js`，保存。
2. 在 `rn-first-list` 里运行 `npx expo start`。在已启动 Android 模拟器的电脑上按 `a`，也可以用兼容的手机端扫码。[连不上设备时看这里](https://docs.expo.dev/get-started/start-developing/)。
3. 看到「周末去哪儿？」后，点「倒序排列」，再选「转角书店」并恢复顺序。书店应从第 3 站回到第 2 站。想改第一屏？把标题换成自己所在的城市，再加一个地点，给它一个新的 `id`。

**运行记录**　Expo SDK 58、React Native 0.88.2、Android 15 模拟器。截图来自这次运行。iOS 只验证了 JS 打包。[读懂选中状态](#长列表) · [下一步，适配大字体](docs/field-guide.md#第一屏)

### 其他起点

- **刚接触 React**　[React 中文快速入门](https://zh-hans.react.dev/learn) · [RN 核心组件](https://reactnative.dev/docs/intro-react-native-components) · [布局练习](docs/field-guide.md#第一屏)
- **创建正式项目**　[官方起步路线](https://reactnative.dev/docs/environment-setup) · [创建 Expo 应用](https://docs.expo.dev/get-started/create-a-project/)。默认模板的入口可能与上面的空白模板不同。
- **要用 Expo Go 未内置的库**　看[开发构建](https://docs.expo.dev/develop/development-builds/introduction/)和[第三方库接入](https://docs.expo.dev/workflow/using-libraries/)，在自己的客户端中实际调用一次原生能力。
- **自己维护原生工程**　按[无框架起步](https://reactnative.dev/docs/getting-started-without-a-framework)跑通空应用，再接入业务依赖。
- **已有原生 App**　对照[集成指南](https://reactnative.dev/docs/integration-with-existing-apps)从原生页进入 RN 页，返回后再打开一次。

[↑ 返回目录](#资源目录)

## 组件选型

### Expo Go 与新架构

准备把[徒步示例](examples/component-gallery/README.md)里的控件搬进项目？下面区分 Android 模拟器实测和文档核对。版本以 Expo SDK 58 为例。

- **FlatList / SectionList**　RN 内置。先按是否分组选择。实测同一组路线可以共用行组件。
- **[PagerView](https://docs.expo.dev/versions/latest/sdk/view-pager/)**　Expo Go 实测 9.0.7。旧项目先核对[新架构要求](https://github.com/callstack/react-native-pager-view)，少量等宽页也能用 ScrollView。
- **[Slider](https://docs.expo.dev/versions/latest/sdk/slider/)**　Expo Go 实测 5.2.1。拖动时用 `onValueChange` 预览，松手后用 `onSlidingComplete` 提交耗时操作。
- **[SVG](https://docs.expo.dev/versions/latest/sdk/svg/)**　Expo Go 实测 15.16.0。少量柱子和折线直接绘制即可。要坐标轴和提示框，先比较[现成图表](#图表与绘图)。
- **[FlashList v2](https://github.com/Shopify/flash-list)**　文档核对，要求新架构。先在发布构建复现列表瓶颈，再用相同数据比较空白区域和响应时间。

### 导航与标签

想在「首页」与「收藏」之间切换？先看应用里谁在管理页面。

- **项目用 Expo Router**　用文件组织页面时，从 [Tabs 布局](https://docs.expo.dev/router/advanced/tabs/)开始。它基于 React Navigation 的底部标签。需要平台原生样式，再看 [Native tabs](https://docs.expo.dev/router/advanced/native-tabs/) 的版本和平台要求。
- **React Navigation**　先核对项目中的主版本，照对应版本的 [Bottom Tabs Navigator](https://reactnavigation.org/docs/bottom-tab-navigator/) 配置页面。要在顶部滑动切换分类，看 [Material Top Tabs](https://reactnavigation.org/docs/material-top-tab-navigator/)。
- **试一试**　「收藏」滚到第 20 行，切去「首页」再回来，看看选中的标签和第一条可见内容是否符合预期。再从[外部链接打开详情页](docs/field-guide.md#导航与深链)，检查返回时落在哪一页。

### 列表如何选

**短表单**可以用 [ScrollView](https://reactnative.dev/docs/scrollview) 一次渲染全部内容。**长列表**从 [FlatList](https://reactnative.dev/docs/flatlist) 开始。要按日期分组、每组都有标题，用 [SectionList](https://reactnative.dev/docs/sectionlist)。

排序后高亮跑到了别的行？把选中的项目 ID 存在列表外，按 ID 设置 `keyExtractor`，用 `extraData` 传入影响行显示的额外状态。[运行地点列表示例](#新建应用) · [查看 App.js](examples/first-list/App.js)

滚远再回来，勾选消失了？检查 [VirtualizedList 的渲染窗口](https://reactnative.dev/docs/virtualizedlist)和[选中项存放的位置](https://zh-hans.react.dev/learn/choosing-the-state-structure)。想练习排序，可以先看[怎样更新数组](https://zh-hans.react.dev/learn/updating-arrays-in-state)，再[调换两条收藏](docs/field-guide.md#调换两条收藏)。

### 防止误删

左滑一行显示「删除」，点按钮后再确认。用 [Reanimated Swipeable](https://docs.swmansion.com/react-native-gesture-handler/docs/components/reanimated_swipeable/) 前，核对 Reanimated 的安装和 `GestureHandlerRootView` 的包裹范围。

- **看实现**　[读 Mattermost 的侧滑操作](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.tsx)，对照[按下删除时的确认测试](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.test.tsx#L102-L154)。
- **上设备试**　上下滚动不应误删。左滑后点删除，再取消，确认内容、顺序和总数都没变。再提供一个无需滑动也能操作的入口。

### 选照片还是内嵌相机

换头像时，调起系统选图或拍照界面可以用 [ImagePicker](https://docs.expo.dev/versions/latest/sdk/imagepicker/)。想在自己的页面上显示取景框，读 [Camera](https://docs.expo.dev/versions/latest/sdk/camera/)。加载和缓存缩略图看 [Expo Image](https://docs.expo.dev/versions/latest/sdk/image/)。试试[拒绝权限、取消和重拍](docs/field-guide.md#照片日记)。

### 怎样保存收藏与偏好

记住排序偏好，用 [AsyncStorage](https://docs.expo.dev/versions/latest/sdk/async-storage/) 存普通键值，它不会加密数据。要按日期检索大量记录，考虑 [SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)。存少量需要加密的值时，先了解 [SecureStore 的限制](https://docs.expo.dev/versions/latest/sdk/securestore/)。

**CrazyCodeBoy 读源码**　[升级后收藏夹全空了，为什么只复制数据还不够？](docs/github-popular.md) 从写入一路追到离线重启。

### 选择提示方式

只要用户确认一个动作，先看 [Alert](https://reactnative.dev/docs/alert)。要放表单或自定义内容，看 [Modal](https://reactnative.dev/docs/modal)。短暂提示可读作者的 [react-native-easy-toast](https://github.com/crazycodeboy/react-native-easy-toast)。提示盖住按钮时，检查 [pointerEvents](https://reactnative.dev/docs/view#pointerevents)，测试显示和淡出时能否点到底层。

### 更多常用功能

- **横向翻页**　连续滑动的卡片用 [ScrollView 的分页属性](https://reactnative.dev/docs/scrollview#pagingenabled)，需要按页切换的原生容器可看 [PagerView](https://github.com/callstack/react-native-pager-view)。核对所选版本的架构要求。
- **文字与布局**　用 [Text](https://reactnative.dev/docs/text) 嵌套不同样式的文字，跟着[个人资料页练习](docs/field-guide.md#第一屏)测试大字体。Material Design 组件可以从 [React Native Paper](https://oss.callstack.com/react-native-paper/) 开始。
- **通知与动画**　[接收推送](docs/field-guide.md#通知)时检查前后台点击行为。[按钮反馈](docs/field-guide.md#交互与无障碍)要兼顾读屏和减少动态效果设置。
- **启动屏**　对照 [Expo SplashScreen](https://docs.expo.dev/versions/latest/sdk/splash-screen/)、[react-native-splash-screen](https://github.com/crazycodeboy/react-native-splash-screen) 和[旧项目的隐藏时机](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/page/WelcomePage.js#L18-L37)。用发布构建验证冷启动。
- **头像和图标**　从 [Text Avatar 姓名测试](https://github.com/hicay/react-native-text-avatar/blob/08bdea871da75e7eba7f71794fe0c31fc7ad2c10/src/__tests__/initials.test.ts)读到[取字实现](https://github.com/hicay/react-native-text-avatar/blob/08bdea871da75e7eba7f71794fe0c31fc7ad2c10/src/initials.ts)，分别试试中文、emoji 和空字符串。图标可查 [Vector Icons](https://github.com/oblador/react-native-vector-icons)。
- **音视频**　从 [Agora Expo 示例](https://github.com/AgoraIO-Extensions/react-native-agora/blob/515832945193aea1b0442ac7988b7c7facd566c3/examples/expo/app/examples/basic/JoinChannelVideo/JoinChannelVideo.tsx) 追踪预览、加入和离开频道。读代码无需开通服务，实际接入需核对服务条件。

[↑ 返回目录](#资源目录)

## 升级旧项目

**接手旧代码，先找要替换的功能。** 下面列出查阅起点，迁移时还需要对照原项目验证交互和数据。

- 旧标签栏 `react-native-tab-navigator` → [底部导航与顶部分类](#底部导航)
- `ListView.DataSource`、`cloneWithRows` → [列表迁移示例](#旧代码怎么改改完怎么测)
- 已归档的 `react-native-swipeout` → [侧滑操作与取消删除](#侧滑删除)
- 从 RN 核心导入的 `AsyncStorage` → [本地存储怎么选](#本地存储) · [保住旧数据](docs/github-popular.md#先保住一条收藏)

### 升级核对表

先[看一份报告示例](tools/README.md)，或[下载离线工具（HTML）](https://github.com/crazycodeboy/react-native-awesome/releases/download/v2026.12/rn-check.html)。用浏览器打开，试用内置示例，再选择应用的 `package.json`，导出 Markdown 清单。文件在本机解析。

例如，清单可以提示你检查旧标签栏的状态，但只读依赖声明看不到代码里如何保存收藏。还要检查源码、锁文件和设备上的实际行为。

先从锁文件和构建配置确认实际版本，跑通旧版，再对照[版本支持表](https://reactnative.dev/versions)选择升级目标。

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

#### 从详情页返回，能回到原来的列表吗？

旧项目用 `Navigator` 或 `react-native-router-flux` 时，先记下用户从哪里进入详情页。可以用 [React Navigation](https://reactnavigation.org/docs/getting-started/) 配置页面，也可以在 Expo 项目里用 [Expo Router](https://docs.expo.dev/router/introduction/) 按文件组织页面。

从列表点进详情，再按返回，应该回到刚才的列表。再从[外部链接打开同一页](docs/field-guide.md#导航与深链)，检查返回路径是否符合应用的设计。

#### 切换标签再回来，列表会跳回顶部吗？

- 旧版 `react-native-tab-navigator` 负责底部切换，参考[底部标签栏](https://reactnavigation.org/docs/bottom-tab-navigator/)。
- 旧版 `react-native-scrollable-tab-view` 支持左右滑动切页，参考[顶部标签栏](https://reactnavigation.org/docs/material-top-tab-navigator/)。

在第二个标签滚到第 20 行，切到其他标签再回来。对比新旧版本选中的标签和屏幕上第一条可见的内容。

#### 滚动列表时，怎样避免误触侧滑删除？

[`react-native-swipeout`](https://github.com/dancormier/react-native-swipeout) 已归档。需要左滑显示操作按钮时，可以参考 [Reanimated Swipeable](https://docs.swmansion.com/react-native-gesture-handler/docs/components/reanimated_swipeable/)，先按文档配置手势和动画依赖。

让左滑只显示按钮，等用户确认后再删除。先上下滚动，确认不会误删。再左滑一行，点删除后取消，确认记录还在。可以对照 [Mattermost 的删除确认测试](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.test.tsx#L102-L154)。

#### 网页里按返回键，怎样先回到上一页？

如果旧代码从 `react-native` 导入 `WebView`，迁移时可以参考 [WebView 指南](https://github.com/react-native-webview/react-native-webview/blob/master/docs/Guide.md)。先检查 `canGoBack`。网页还有上一页时调用 `goBack()`，否则交给应用处理返回。

例如从应用列表打开网页 A，再点进网页 B。若设计要求先在网页内返回，第一次按返回应看到 A，第二次才回到列表。分别试试页面返回按钮和 Android 系统返回键。

#### 升级后，老用户的收藏怎么不见了？

如果旧代码从 `react-native` 导入 `AsyncStorage`，先查旧版用哪些键保存数据。以 [GitHubPopular 的存储方式](docs/github-popular.md#先保住一条收藏)为例，迁移时要同时保留收藏索引和每条记录。

在测试设备上用旧版收藏两个项目，直接安装新版，保留原数据。断网重启，核对收藏数量、顺序和内容。

#### 从 CodePush 迁到 Expo，需要重新发版吗？

需要。[微软的 CodePush 客户端](https://github.com/microsoft/react-native-code-push) 已归档。如果选择[迁到 Expo Update](https://docs.expo.dev/eas-update/codepush/)，要重新构建并发布 App，用户安装这个版本后才能通过新渠道接收更新。

先确认现有版本连接的更新服务。测试时保留一台旧版设备，另一台安装新版，按[运行时版本](https://docs.expo.dev/eas-update/runtime-versions/)检查哪些设备能收到更新，再演练回退。

#### Teaset 或 Authing 报依赖冲突，先查什么？

先从锁文件确认实际安装的版本。下面两条只对应链接中的版本。

- [Teaset 0.7.5](https://github.com/rilyu/teaset/blob/da1a85fdb23d89d2eb17897e150d98756b5c8ce8/package.json) 依赖 `react-native-legacy-components`。如果报错提示缺少这个包，先检查依赖是否安装完整。
- [`@authing/rn` 2.0.5](https://github.com/Authing/authing-rn-sdk/blob/2851fbd6bd84b6fc837b242ef2b51e5dee2b69d6/package.json) 声明的 React 版本范围是 `^16.8.1`。例如，React 18 超出了这个范围。

[↑ 返回目录](#资源目录)

## 源码挑战

**两条收藏都复制了，重启后能看到几条？**

在 [GitHubPopular](https://github.com/crazycodeboy/GitHubPopular) 里，收藏夹用一份索引记录项目顺序。假设升级时只复制了 `42` 和 `7` 这两条项目数据，漏掉了索引。先猜一下结果。

<picture>
  <source media="(max-width: 600px)" srcset="docs/art/puzzle-small.svg">
  <img src="docs/art/puzzle.svg" width="100%" alt="升级前有收藏索引 [42, 7] 和两条项目数据。升级后两条数据仍在，索引缺失。">
</picture>

### 跟着源码看答案

**0 条。** [FavoriteDao](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/expand/dao/FavoriteDao.js#L71-L97) 先查 `favorite_popular`，再按索引中的 ID 批量取项目。找不到索引，就会返回空列表。

用[三行模拟数据](docs/github-popular.md#先保住一条收藏)做个对照实验。在测试副本里移除索引，检查空列表。再把索引恢复为 `[42, 7]`，断网重启，确认两条收藏按原顺序出现。

[追踪一次收藏操作](docs/github-popular.md) · [试试列表重新排序](docs/field-guide.md#调换两条收藏)

<a name="开发调试"></a><a name="发布部署"></a>

## 调试与发布

- **调试交互**　用 [React Native DevTools](https://reactnative.dev/docs/react-native-devtools) 检查组件与 JS 调用。定位原生崩溃时，保留对应平台的原生日志。
- **长列表卡顿**　先用[发布构建测性能](https://reactnative.dev/docs/performance)，再按 [FlatList 配置指南](https://reactnative.dev/docs/optimizing-flatlist-configuration)一次改一个参数，记录空白区域、触摸响应和内存变化。
- **发版前**　参考[测试概览](https://reactnative.dev/docs/testing-overview)，至少回归一次旧版覆盖安装和一次全新安装。分别查看 [Android](https://reactnative.dev/docs/signed-apk-android) 与 [iOS](https://reactnative.dev/docs/publishing-to-app-store) 发布步骤。

[单元测试与自动化回归](docs/field-guide.md#发布前回归) · [工具](#工具) · [跨端开发](#跨端开发)

## AI 辅助开发

给助手一份可验证的任务。用 [Expo 官方 AI 文档](https://docs.expo.dev/agents/) 和 [Expo Skills](https://docs.expo.dev/skills/) 对齐项目背景，再粘贴这段提示词。

```text
这个项目要加底部导航。先从依赖、路由配置和现有页面中判断当前用了哪种方案，列出文件和行号。
给出适用于已安装版本的官方文档。说明如何验证外部链接、返回路径和切换标签时的列表位置。
区分源码可确认的行为和仍需在设备上验证的行为。先不要改代码。
```

[另一道题：追踪收藏读写](docs/github-popular.md#给代码助手的审查任务) · [对照官方文档检查 AI 输出](docs/field-guide.md#用-ai-读项目)

[文档索引](https://docs.expo.dev/llms/) · [Expo MCP](https://docs.expo.dev/mcp/)

## 社区足迹

<p align="center">
  <a href="https://github.com/crazycodeboy/react-native-awesome/commit/942a0ef7f10e8d771acf87472aa978f20e1d2505"><img src="docs/art/since.svg" width="32%" alt="始于 2016 年 · 查看首次提交"></a>
  <a href="docs/topic-stars.md"><img src="docs/art/stars.svg" width="32%" alt="1,813 Stars · 查看统计方法"></a>
  <a href="https://github.com/crazycodeboy/react-native-awesome/forks"><img src="docs/art/forks.svg" width="32%" alt="404 Forks · 查看派生仓库"></a>
</p>

🏆 **GitHub `react-native` 话题 · Star 数前 0.5%**

2026 年 12 月，按 Star 数统计，这份清单在该话题的 70,130 个公开非 Fork 仓库中排名 **第 288**。[统计方法](docs/topic-stars.md)

- **社区收录**　[《混合应用技术汇总》](https://github.com/abc-club/programmer-book/blob/e8e5727b60313e8384c36fb6f0df2d205a81e3c0/HYBRID.md?plain=1#L40) 和 [《React Native 学习列表》](https://github.com/joggerplus/ReactNativeRollingExamples/blob/c512900427b89dfea9d15137d9a84515c6d171a5/react-native_Study_List.md?plain=1#L25) 都收录了这份清单。
- **研究样本**　2023 年，一项关于 [GitHub 工作流与安全策略的研究](https://arxiv.org/abs/2305.16120) 将本项目纳入了 [React Native 样本](https://github.com/jayala-29/svm2023-artifacts/blob/12c6e4e44ee677bcb3fdac43ba2cf6b1162f1fba/top-overall-and-trending-topics/1000-repos/React-Native-repos.txt#L212)。

## 参与维护

[推荐资源或纠错](CONTRIBUTING.md) · [历年资料索引](docs/collection.md) · [下载与更新](https://github.com/crazycodeboy/react-native-awesome/releases) · [↑ 返回目录](#资源目录)

💛 [感谢社区投稿](https://github.com/crazycodeboy/react-native-awesome/graphs/contributors) #10、#12、#13、#19、#20。点一下 **Star** 收藏这份清单，下次选组件或查资料时就能快速找到它。
