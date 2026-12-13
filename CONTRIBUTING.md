# 参与 React Native Awesome

欢迎补充实用的 React Native 资料、分享项目里的解决方案，或者帮忙修正一条失效链接。

## 修正链接或内容

在 [Issue](https://github.com/crazycodeboy/react-native-awesome/issues/new) 里贴出所在章节、原链接和遇到的问题。如果找到了新地址，欢迎直接提交 PR。修正错别字或链接时，一句话说清改动就够了。

## 推荐资源

从一个具体问题写起，让读者知道打开链接后该看哪里。

> 草稿和定时消息共用一个侧滑删除按钮，怎么确认它们会弹出各自的提示？可以先看 Mattermost 的[删除确认测试](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.test.tsx#L102-L154)，再对照[组件实现](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.tsx)。

- **阅读起点**　直接链接到文档章节、示例或测试文件。打开 GitHub 源码后按 `y`，再复制地址栏中的固定版本链接。
- **适用条件**　说明适用的平台、版本和必要依赖。运行示例需要账号、付费服务或原生构建时，请一并说明。
- **验证方法**　分享源码走读时，指出关键函数或测试。实际运行过的示例，可以附上复现步骤和预期结果。

欢迎分享自己的作品。若你参与了项目开发或与项目有商业合作，请在介绍中注明。

## 修改离线核对表

用 Node.js 22 或更高版本在仓库根目录运行 `node --test`。用浏览器打开[离线工具](tools/rn-check.html)，断网后试一次导入、勾选和导出。新增检查项时，请附上触发条件、验证步骤和参考文档。

[返回资源清单](README.md)
