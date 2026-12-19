# Android 冷启动 · SplashScreen

[English](#english) · [返回启动屏](../../README.md#启动屏) · [React Native 交互示例](../trail-motion/README.md)

<img src="../../docs/art/motion/launch.gif" alt="紫色启动屏淡出，显示深色路线主页" width="304">

这段 GIF 来自独立的 Android 15 模拟器冷启动录屏。示例只包含原生 Android 代码，方便单独观察系统启动屏如何交给应用首帧。

1. 在 Android Studio 新建无 Activity 的 Android 应用。命名空间和应用 ID 均设为 `dev.rnawesome.traillaunch`，设置 `minSdk = 31`、`targetSdk = 35`、`compileSdk = 36`。
2. 在 `app/src/main` 下放入 [AndroidManifest.xml](AndroidManifest.xml)、[res/values/styles.xml](res/values/styles.xml)、[res/drawable/summit.xml](res/drawable/summit.xml)。用 Gradle 构建时从清单移除根元素的 `package` 属性和 `uses-sdk` 节点，使用上一步的模块配置。
3. 把 [TrailActivity.java](TrailActivity.java) 放到 `app/src/main/java/dev/rnawesome/traillaunch/`。安装后强行停止应用，再点桌面图标。观察山峰图标淡出时，首页是否已经出现。

[系统退出动画回调](https://developer.android.com/reference/android/window/SplashScreen)触发后，示例用 520 毫秒把启动层透明度降到零，最后移除它。这个时长只控制淡出。Expo 项目请参考 [expo-splash-screen](https://docs.expo.dev/versions/latest/sdk/splash-screen/)，在发布构建里验证。

## English

The GIF shows a cold start on an Android 15 emulator. This standalone native Android example isolates the transition from the system splash to the first app frame.

1. Create a **No Activity** project in Android Studio with namespace and application ID `dev.rnawesome.traillaunch`. Use min SDK 31, target 35 and compile SDK 36.
2. Copy the manifest and both resource files above to `app/src/main` keeping their relative paths. For Gradle builds, remove the manifest's `package` attribute and `uses-sdk` element so the module settings apply.
3. Copy [TrailActivity.java](TrailActivity.java) to `app/src/main/java/dev/rnawesome/traillaunch/`. Install the app, force-stop it, then tap the launcher icon. The exit listener fades the splash for 520 ms and removes it when the animation ends.

For Expo apps, check the transition in a release build. [Back to splash screens](../../README.en.md#splash-screens)
