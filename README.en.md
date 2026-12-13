<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/art/cover-small.webp">
    <img src="docs/art/cover.webp" width="76%" alt="React Native Awesome by CrazyCodeBoy">
  </picture>
</p>

<p align="center">
  <a href="#start-here"><img src="docs/art/badges/awesome.svg" alt="awesome" height="19"></a>
  <a href="README.md"><img src="docs/art/badges/chinese.svg" alt="中文" height="19"></a>
  <a href="README.en.md"><img src="docs/art/badges/english.svg" alt="English" height="19"></a>
</p>

<p align="center"><strong>Choose a component, try a working example, or replace a legacy library.</strong></p>

<p align="center">
  <a href="#start-here">Choose a component</a> · <a href="#run-the-example">Run the example</a> · <a href="#upgrade-an-app">Upgrade an app</a>
</p>

[中文首页](README.md) · [Archive of 120 resources in Chinese](docs/collection.md) · [10 exercises in Chinese](docs/field-guide.md)

## Start here

**Bottom tabs** · If your project uses Expo Router, start with [JavaScript tabs](https://docs.expo.dev/router/advanced/tabs/) or check the requirements for [native tabs](https://docs.expo.dev/router/advanced/native-tabs/). If you configure React Navigation directly, choose the [bottom tabs guide](https://reactnavigation.org/docs/bottom-tab-navigator/) that matches the installed version. Scroll to row 20 on one tab, switch tabs and come back. Check the active tab and the first visible row.

**Long lists** · A [ScrollView](https://reactnative.dev/docs/scrollview) renders all of its children. Try [FlatList](https://reactnative.dev/docs/flatlist) for long lists and [SectionList](https://reactnative.dev/docs/sectionlist) for grouped data. In the [example below](#run-the-example), selection follows a place ID even when the rows change order.

**Swipe to delete** · For [Reanimated Swipeable](https://docs.swmansion.com/react-native-gesture-handler/docs/components/reanimated_swipeable/), check the animation dependencies and the gesture root view. Read [Mattermost’s swipe actions](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.tsx), then verify that vertical scrolling never deletes a row and cancelling keeps its data intact.

**Photos and storage** · Use [ImagePicker](https://docs.expo.dev/versions/latest/sdk/imagepicker/) for the system picker or [Camera](https://docs.expo.dev/versions/latest/sdk/camera/) for a preview inside your app. For offline records, compare [AsyncStorage](https://docs.expo.dev/versions/latest/sdk/async-storage/) and [SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/).

- **Routing** · Compare [Expo Router](https://docs.expo.dev/router/introduction/) and [React Navigation](https://reactnavigation.org/docs/getting-started/). Open a detail link before launch and again with the app running.
- **Libraries** · Look up platform support in [React Native Directory](https://reactnative.directory/), then check [native integration](https://reactnative.dev/docs/libraries) in a real build.

## Run the example

Try a four-stop city walk. This example uses the Expo SDK 58 blank template and a single [App.js](examples/first-list/App.js) file. The interface is in Chinese.

<p align="center">
  <img src="examples/first-list/before.png" width="30%" alt="Sunset Pier selected in the first row">
  &nbsp;
  <img src="examples/first-list/after.png" width="30%" alt="Sunset Pier still selected in the last row after sorting">
</p>

Use [Node.js LTS](https://nodejs.org/) and [Expo Go for SDK 58](https://expo.dev/go). [Download the ZIP](https://github.com/crazycodeboy/react-native-awesome/releases/download/v2026.12.1/rn-first-list-sdk58.zip), unzip it, then run `npm ci` and `npm start` next to `package.json`. See the [quick start](examples/first-list/README.md#quick-start) or [release checksum](https://github.com/crazycodeboy/react-native-awesome/releases/tag/v2026.12.1).

To start from a blank template instead, create the app first.

```sh
npx create-expo-app@5.0.0 rn-first-list --template expo-template-blank@58.0.39
cd rn-first-list
```

1. Replace the contents of the project's `App.js` with [this file](examples/first-list/App.js). Run `npx expo start` and [open the app on a device or emulator](https://docs.expo.dev/get-started/start-developing/).
2. Tap **倒序排列** (reverse). The selected stop should move from first to fourth. Choose **转角书店** (bookshop), then tap **恢复顺序** (restore). The bookshop should move from third to second and stay selected.

Checked with React Native 0.88.2 on an Android 15 emulator. On iOS only the JavaScript bundle was verified.

- **First app** · [React Native setup](https://reactnative.dev/docs/environment-setup) → [Create an Expo project](https://docs.expo.dev/get-started/create-a-project/) → [Use a development build](https://docs.expo.dev/develop/development-builds/introduction/).

## Upgrade an app

Replacing `react-native-tab-navigator`, `ListView` or the archived `react-native-swipeout`? [Compare the options above](#start-here) and record the old behavior before changing dependencies.

- **Upgrades** · Check [supported versions](https://reactnative.dev/versions), [Expo SDK upgrades](https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/) and [native project changes](https://reactnative.dev/docs/upgrading).
- **Releases** · Measure [performance](https://reactnative.dev/docs/performance) in a release build, then test an upgrade over an existing installation on [Android](https://reactnative.dev/docs/signed-apk-android) and [iOS](https://reactnative.dev/docs/publishing-to-app-store).

[Preview the report and source (Chinese)](tools/README.md) · [Download the offline checklist (HTML)](https://github.com/crazycodeboy/react-native-awesome/releases/download/v2026.12/rn-check.html) · [Storage walkthrough (Chinese)](docs/github-popular.md)

The checklist has a Chinese interface. Open the HTML file locally, select your app’s `package.json` and export the checks as Markdown. It reads declared dependencies only and does not upload your project.

## Can you spot the missing data?

An old GitHubPopular build stores two repositories under keys `42` and `7`. An upgrade copies both entries but skips `favorite_popular`. What will the favorites screen show?

<details>
<summary>Reveal the answer</summary>

An empty list. [FavoriteDao](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/expand/dao/FavoriteDao.js#L71-L97) looks up the index before fetching the entries. No index means no lookup. Test with a copy of the old data, offline, and check the order again after restarting.

</details>

## Read real apps

- [Bluesky](https://github.com/bluesky-social/social-app/blob/20343d8505c9f5883cff439bd02dc323e1ea8bb6/src/Navigation.tsx#L1231) · Trace a URL to its navigation action.
- [Mattermost](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.test.tsx#L102-L154) · Check how a swipe action leads to a confirmation.
- [GitHubPopular](https://github.com/crazycodeboy/GitHubPopular) · Read the original React Native client and its storage code.

## More from CrazyCodeBoy

Explore [React Native notes](https://github.com/crazycodeboy/RNStudyNotes), [project tutorials](https://www.geekailab.com/tags/#React%20Native) and [mobile development courses](https://www.imooc.com/t/4951150/courses) in Chinese.

[Follow CrazyCodeBoy](https://github.com/crazycodeboy) · [Suggest a resource (Chinese)](CONTRIBUTING.md)
