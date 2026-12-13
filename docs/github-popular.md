# 只看 package.json，会漏掉哪些 React Native 升级工作？

[返回资源清单](../README.md) · [离线检查工具](../tools/README.md) · [GitHubPopular 源码快照](https://github.com/crazycodeboy/GitHubPopular/tree/6579440ee8748991be9baee3e5491ae5a4a6773b/js)

打开 [GitHubPopular 的依赖表](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/package.json)，能看到 React 15.3.0、React Native 0.32.0 和几个标签页组件。假设升级后能打开首页，老用户的收藏夹却空了，你会先查哪个包？

**先查旧数据的读取方式。** 这个版本直接从 `react-native` 引入 `AsyncStorage`。依赖表里搜不到独立的存储包。它还用两种键分别保存收藏顺序和仓库内容，迁移时需要一起验证。

以下是对提交 `6579440` 的静态代码走读，附带可复用的验收用例。没有安装旧依赖、构建应用或执行数据迁移。链接固定到原始版本，便于复查。

## 先保住一条收藏

1. [热门页保存收藏](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/page/PopularPage.js#L296-L305)时，把仓库 ID 转为字符串，用它做键，值是序列化后的仓库对象。
2. [FavoriteDao](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/expand/dao/FavoriteDao.js#L8-L45) 在写入成功后更新索引。前缀 `favorite_` 拼接[页面标识](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/expand/dao/DataRepository.js)得到 `favorite_popular` 和 `favorite_trending`。
3. [读取收藏](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/expand/dao/FavoriteDao.js#L71-L97)时，先取索引，再用 `multiGet` 取条目。只搬仓库对象会丢失入口，只搬索引会找不到内容。

下面用虚构数据模拟存储层。外层对象是键值表，内层值都是字符串。

```json
{
  "favorite_popular": "[\"42\",\"7\"]",
  "42": "{\"id\":42,\"full_name\":\"demo/first\"}",
  "7": "{\"id\":7,\"full_name\":\"demo/second\"}"
}
```

| 在测试副本中操作 | 预期结果 |
| --- | --- |
| 离线启动，打开热门收藏 | 按 `42 → 7` 显示两项。不能靠网络重新拉取掩盖缺失。 |
| 退出再打开，再执行一次迁移 | 顺序不变，没有重复项。 |
| 取消收藏 `42`，重启后再查看 | 只剩 `7`，索引和页面一致。 |
| 单独构造索引包含 `42`、正文缺失的副本 | 能识别不完整记录，剩余有效条目仍可读。 |

这是建议的验收标准。先保留只读副本，再确认目标存储库的版本、数据库位置与导入路径。换掉 import 无法证明旧数据可见。可对照 [Async Storage](https://github.com/react-native-async-storage/async-storage) 的版本说明。

## 再沿着一次点击读代码

从首页进入热门列表，点开仓库详情，点网页中的链接，然后连按两次返回。把这条路径拆开，就能看清四处容易漏掉的行为。

| 用户动作 | 在旧代码中找什么 | 改造后怎样验收 |
| --- | --- | --- |
| 冷启动 | [欢迎页](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/page/WelcomePage.js#L18-L37) 用定时器隐藏启动屏，再调用 `resetTo`。 | 慢设备、首次安装和离线启动都能进入首页。返回时不再出现欢迎页。 |
| 切换标签 | [根导航](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/page/setup.js) 决定页面栈，[首页](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/page/HomePage.js#L88-L116) 管底部标签，热门页内还有一层分栏。 | 先写出页面层级。切换底栏再回来，验证选中分栏和滚动位置。参考 [React Navigation](https://reactnavigation.org/docs/getting-started/)。 |
| 收藏一行 | [热门页](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/page/PopularPage.js#L278-L330) 使用 `cloneWithRows`。[列表项](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/common/RepositoryCell.js#L29-L47) 还会修改传入对象。 | 换成 [FlatList](https://reactnative.dev/docs/flatlist) 时用稳定 ID，更新数据引用。滚出屏幕后再滚回，检查收藏图标和收藏页是否一致。 |
| 从详情页返回 | [详情页](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/page/RepositoryDetail.js#L75-L89) 先看 `canGoBack`，再决定网页回退或退出页面。 | 在 [WebView](https://github.com/react-native-webview/react-native-webview/blob/master/docs/Guide.md) 中从 A 打开 B。第一次返回 A，第二次回列表。分别验证页面返回键与 Android 系统返回键。 |

## 在自己的项目里复用

在应用目录运行下面的只读搜索。需要 [ripgrep](https://github.com/BurntSushi/ripgrep)，也可以在编辑器里用同一正则搜索。

```sh
rg -n -g '*.{js,jsx,ts,tsx}' -g '!node_modules' -g '!vendor' '\b(Navigator|ListView|AsyncStorage|WebView|cloneWithRows|resetTo)\b' .
```

查看命中处的 import 来源和实际调用。独立模块的 `WebView` 与从 `react-native` 导入的旧组件会同时命中。别名、动态加载和原生工程还需另外检查。

### 给代码助手的审查任务

```text
先只读检查这个应用。确认 React Native、React 和 Expo 的声明版本及锁文件解析版本。
从一个用户操作出发，查入口、数据写入、读取、页面更新和返回路径。
每条结论附文件、行号、调用关系。把源码事实、推测和需要真机确认的行为分开。
找出依赖表里看不到的核心 API，以及需要保留的数据键、顺序和失败恢复行为。
给出最小改动顺序、每步可复现的验收用例和回退办法。暂不安装依赖或修改文件。
```

[查看其他项目的源码入口](../README.md#开源-app) · [反馈遗漏的迁移场景](https://github.com/crazycodeboy/react-native-awesome/issues/new)
