<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/art/cover-small.svg">
    <img src="docs/art/cover.svg" width="100%" alt="React Native Awesome by CrazyCodeBoy">
  </picture>
</p>

<p align="center">
  <a href="#start-here"><img src="docs/art/badges/awesome.svg" alt="awesome" height="20"></a>
  <a href="README.md"><img src="docs/art/badges/chinese.svg" alt="中文" height="20"></a>
  <a href="README.en.md"><img src="docs/art/badges/english.svg" alt="English" height="20"></a>
</p>

# React Native Awesome

A hands-on reading list by [CrazyCodeBoy](https://github.com/crazycodeboy). Start with a problem, read the relevant source, and try a small test in your own app. This is a short English guide to the [full Chinese collection](README.md).

## Start here

- **First app** · [React Native setup](https://reactnative.dev/docs/environment-setup) → [Create an Expo project](https://docs.expo.dev/get-started/create-a-project/) → [Use a development build](https://docs.expo.dev/develop/development-builds/introduction/).
- **Routing** · Compare [Expo Router](https://docs.expo.dev/router/introduction/) and [React Navigation](https://reactnavigation.org/docs/getting-started/). Open a detail link before launch and again with the app running.
- **Libraries** · Look up platform support in [React Native Directory](https://reactnative.directory/), then check [native integration](https://reactnative.dev/docs/libraries) in a real build.
- **Upgrades** · Check [supported versions](https://reactnative.dev/versions), [Expo SDK upgrades](https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/) and [native project changes](https://reactnative.dev/docs/upgrading).
- **Releases** · Measure [performance](https://reactnative.dev/docs/performance) in a release build, then test an upgrade over an existing installation on [Android](https://reactnative.dev/docs/signed-apk-android) and [iOS](https://reactnative.dev/docs/publishing-to-app-store).

## Can you spot the missing data?

An old GitHubPopular build stores two repositories under keys `42` and `7`. An upgrade copies both entries but skips `favorite_popular`. What will the favorites screen show?

<details>
<summary>Reveal the answer</summary>

An empty list. [FavoriteDao](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/expand/dao/FavoriteDao.js#L71-L97) looks up the index before fetching the entries. No index means no lookup. Test with a copy of the old data, offline, and check the order again after restarting.

</details>

[Download the offline checklist](https://github.com/crazycodeboy/react-native-awesome/releases/download/v2026.12/rn-check.html) · [Preview and source](tools/README.md) · [Walkthrough](docs/github-popular.md)

The checklist has a Chinese interface. Open the HTML file locally, select your app’s `package.json` and export the checks as Markdown. It reads declared dependencies only and does not upload your project.

## Read real apps

- [Bluesky](https://github.com/bluesky-social/social-app/blob/20343d8505c9f5883cff439bd02dc323e1ea8bb6/src/Navigation.tsx#L1231) · Trace a URL to its navigation action.
- [Mattermost](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.test.tsx#L102-L154) · Check how a swipe action leads to a confirmation.
- [GitHubPopular](https://github.com/crazycodeboy/GitHubPopular) · Read the original React Native client and its storage code.

## Chinese courses and resources

[CrazyCodeBoy](https://www.imooc.com/t/4951150) teaches both courses. The [introductory course](https://www.imooc.com/learn/808) is listed as discontinued and [the React Native + Redux project course](https://coding.imooc.com/class/304.html) shows full enrollment. You can still browse the [chapter list](https://coding.imooc.com/class/chapter/304.html) and [free study notes](https://github.com/crazycodeboy/RNStudyNotes).

[More courses by CrazyCodeBoy](https://www.imooc.com/t/4951150/courses) · [Hands-on exercises](docs/field-guide.md) · [Earlier resources](docs/collection.md) · [Contribute](CONTRIBUTING.md)
