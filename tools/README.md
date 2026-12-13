# 用 package.json 生成 React Native 升级核对表

[下载 rn-check.html](https://github.com/crazycodeboy/react-native-awesome/releases/download/v2026.12/rn-check.html) · [查看单文件源码](rn-check.html) · [阅读案例](../docs/github-popular.md) · [返回精选清单](../README.md)

把文件保存到电脑，用浏览器打开。无须安装 Node.js，也不需要登录。已经克隆仓库的读者直接打开 `tools/rn-check.html` 即可。

1. 默认展示 GitHubPopular 的依赖节选。点 **Expo** 可以切换到一份模拟数据。
2. 选择应用目录下的 `package.json` 文件，或粘贴 JSON 后点 **生成核对表**。多包仓库要选具体的移动应用。
3. 逐项读依据，在自己的代码或设备上验证后打勾。点 **复制 Markdown** 或 **下载 .md** 保存结果，可以放进升级 PR。输入变化、切换示例或关闭页面前先导出。

![桌面浏览器中的依赖输入和核对结果](preview.png)

## 如何理解结果

以 `react-native-sortable-listview` 为例，工具会提醒你验证拖拽和顺序持久化。即使新列表能显示，如果保存后重启又恢复了原来的顺序，这一项也不能勾选。

- 工具只读取 `dependencies`、`optionalDependencies`、`devDependencies` 和 `peerDependencies`。同名声明按这个顺序取第一项。仅根据清单里的包名及版本给出人工复核建议。
- 只有形如 `0.81.0` 的明确 RN 版本会触发对应版本分界的规则。范围、别名、工作区和非标准版本需要查锁文件。实际架构、原生改动、间接依赖、编译结果和旧数据可见性都需要另行确认。
- 文件大小上限为 512 KiB。输入仅在内存中解析，不执行其中的脚本，不联网查询或保存输入。点击参考链接会在浏览器中打开外部页面。导出内容包括声明版本、固定检查项、进度和依据链接，分享之前请自行审阅。
- 发现漏项时，请提供脱敏后的最小依赖片段和期望的检查步骤。不要上传真实私有项目的完整配置。

[规则测试](../tests/rn-check.test.mjs) · [补充检查规则](../CONTRIBUTING.md)
