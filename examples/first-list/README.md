# 周末去哪儿？ · First List

用四个地点观察 React Native 列表的选中状态。选中「落日码头」，按「倒序排列」，深色背景和「已选」应一起移动到第 4 站。

<p align="center">
  <img src="before.png" width="32%" alt="落日码头在第一行被选中">
  &nbsp;
  <img src="after.png" width="32%" alt="倒序后第四行仍然选中落日码头">
</p>

## 运行示例

准备 [Node.js LTS](https://nodejs.org/) 和[适配 SDK 58 的 Expo Go](https://expo.dev/go)。打开包含本页和 [App.js](App.js) 的目录。如果克隆了整个仓库，在根目录下进入 `examples/first-list`。

```sh
npm install
npm start
```

Android 模拟器已启动时按 `a`。用手机时按[设备指南](https://docs.expo.dev/get-started/start-developing/)连接。模拟器验证环境为 Android 15，Expo Go 58.0.7，React Native 0.88.2。iOS 仅验证了 JavaScript 打包。

## 试着改一处

1. 先选「转角书店」。倒序时应排第 3，恢复顺序后应排第 2。
2. 打开 [App.js](App.js)，给 `places` 加一个地点，沿用其他地点的字段并分配新 ID。保存后再点一次倒序。
3. 看 `selectedId` 和 `keyExtractor`。前者记录选中了谁，后者让列表识别每一行。位置变了，两个地方仍然用同一个稳定的 ID。
4. 把系统字体调大，检查标题、地点和按钮。列表应该仍能滚动到最下方。

这个例子只在当前运行期间保存选中项。重新打开应用后会回到初始状态。[FlatList 文档](https://reactnative.dev/docs/flatlist) · [如何组织状态](https://zh-hans.react.dev/learn/choosing-the-state-structure)

## Quick start

The UI is in Chinese. From the directory containing `App.js`, run `npm install` and `npm start`. Open with Expo Go for SDK 58. Select the bookshop (转角书店), reverse the list (倒序排列) and restore it (恢复顺序). The highlight should follow the same ID from the second row to the third and back. Reloading resets the selection.
