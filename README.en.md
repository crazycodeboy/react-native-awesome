<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/art/cover-small.webp">
    <img src="docs/art/cover.webp" width="100%" alt="React Native Awesome by CrazyCodeBoy">
  </picture>
</p>

<p align="center">
  <a href="docs/topic-stars.md#english"><img src="docs/art/badges/topic-stars-2026-12.en.svg" width="320" alt="Top 0.5% by stars in the GitHub React Native topic · 2026.12" title="288th of 70,130 repositories · How we counted"></a><br>
  <a href="#start-here"><img src="docs/art/badges/awesome.svg" alt="awesome" height="19"></a>
  <a href="README.md"><img src="docs/art/badges/chinese.svg" alt="中文" height="19"></a>
  <a href="README.en.md"><img src="docs/art/badges/english.svg" alt="English" height="19"></a>
</p>

<p align="center"><strong>React Native Awesome</strong><br>A curated collection of components, tutorials, tools, open-source apps and news.</p>

<p align="center">
  <a href="https://github.com/crazycodeboy" title="Follow @crazycodeboy on GitHub"><picture>
    <source media="(max-width: 380px)" srcset="https://img.shields.io/github/followers/crazycodeboy?label=Follow&amp;style=flat&amp;logo=github&amp;logoColor=white&amp;labelColor=172849&amp;color=65E6CB">
    <img src="https://img.shields.io/github/followers/crazycodeboy?label=Follow%20%40crazycodeboy&amp;style=flat&amp;logo=github&amp;logoColor=white&amp;labelColor=172849&amp;color=65E6CB" alt="Follow @crazycodeboy" height="20"></picture></a>
  <a href="https://github.com/crazycodeboy/react-native-awesome" title="Star this collection at the top of the repository"><img src="https://img.shields.io/github/stars/crazycodeboy/react-native-awesome?label=%E2%98%85%20Star&amp;style=flat&amp;labelColor=172849&amp;color=FFD258" alt="Star React Native Awesome" height="20"></a><br>
  <a href="#components" title="Component categories"><strong>15</strong> UI topics</a> ·
  <a href="docs/field-guide.md" title="Hands-on exercises in Chinese"><strong>10</strong> exercises</a>
  <a href="#community-milestones" title="Community milestones">🏆Rank</a>
</p>

> 🤖 **Building React Native apps with Claude Code, Cursor, or Codex?** Try **[awesome-mobile-agent-skills](https://github.com/crazycodeboy/awesome-mobile-agent-skills)** — New Architecture readiness checks, native bridge guardrails, asset/bundle diet &amp; store preflight (`npx skills add crazycodeboy/awesome-mobile-agent-skills`).

## Start here

🧩 **[Components](#components)** · [UI](#ui-kits) · [Icons](#icons-and-styling) · [Navigation](#tabs-and-navigation) · [Carousels](#pagers-and-carousels) · [Lists](#lists-and-scrolling) · [Swipe actions](#swipe-actions) · [Forms](#inputs-and-forms) · [Text](#text-and-rich-content) · [Dialogs](#dialogs-and-feedback) · [Animation](#animation-and-gestures) · [Photos](#images-and-cameras) · [Video](#audio-and-video) · [Maps](#maps-and-location) · [Charts](#charts-and-drawing) · [Splash screens](#splash-screens)

🛠️ **Development** · [Frameworks](#frameworks) · [Libraries](#libraries) · [Tools](#tools) · [Desktop and TV](#beyond-android-and-ios) · [Open-source apps](#read-real-apps) · [Docs](#websites-and-documentation)

📚 **Learning** · [Tutorials](#tutorials) · [Videos](#videos) · [News](#news-and-discussions) · [Downloads](#downloads) · [CrazyCodeBoy](#more-from-crazycodeboy)

🚀 **Practice** · [Component previews](#component-previews-and-quick-picks) · [Choosing a component](#choosing-a-component) · [Example app](#run-the-example) · [Upgrades](#upgrade-an-app) · [Practice guide in Chinese](docs/field-guide.md)

[中文首页](README.md) · [Archive of 120 resources in Chinese](docs/collection.md)

## Component previews and quick picks

**13 interaction GIFs** · [Timing, spring and drag](#animation-and-gestures) · [Swipe and undo](#swipe-actions) · [Alert and modal](#dialogs-and-feedback) · [Run 12 RN demos](examples/trail-motion/README.md#english) · [Android cold start](#splash-screens)

**Trail guide** · Explore four interactions in one app. Each link leads to Android screenshots and code. [Run the demo](examples/component-gallery/README.md#english).

| Demo | Which to choose |
| --- | --- |
| [Pager](#pagers-and-carousels) | ScrollView for a few equal-width cards. PagerView for page events and jumping to a page. |
| [Lists](#lists-and-scrolling) | FlatList for one sequence. SectionList for groups by distance or date. |
| [Filter](#inputs-and-forms) | Slider to explore a range. TextInput to enter an exact value. |
| [Chart](#charts-and-drawing) | Bars compare daily totals. A line shows how the week unfolded. |

## Components

Check platform support in [React Native Directory](https://reactnative.directory/) or browse the [core components and APIs](https://reactnative.dev/docs/components-and-apis). Earlier and archived entries are included for reference when reading older apps.

### UI kits

<p align="center">
  <img src="docs/art/motion/chips.gif" width="304" alt="Select Lake and Forest, watch the count reach two, then clear both">
</p>

**Stacking filters** · Paper `Chip` keeps multiple choices visible. For a single sort order, try a [radio group in a modal](#dialogs-and-feedback). [Source](examples/trail-motion/Explore.js)

- **Native controls** · [Expo UI](https://docs.expo.dev/versions/latest/sdk/ui/) · [SwiftUI](https://docs.expo.dev/versions/latest/sdk/ui/swift-ui/) · [Jetpack Compose](https://docs.expo.dev/versions/latest/sdk/ui/jetpack-compose/). Check type, spacing and interaction on each platform.
- **Translucent surfaces** · [BlurView](https://docs.expo.dev/versions/latest/sdk/blur-view/) blurs the backdrop. Use [GlassEffect](https://docs.expo.dev/versions/latest/sdk/glass-effect/) on supported iOS devices and provide a solid fallback.

- [React Native Paper](https://oss.callstack.com/react-native-paper/) · Material Design buttons, cards and dialogs
- [React Native Elements](https://github.com/react-native-elements/react-native-elements) · Avatars, search bars and badges
- [Wix UI Lib](https://github.com/wix/react-native-ui-lib) · Components, colors and typography
- [Tamagui](https://github.com/tamagui/tamagui) · Shared native and web components and themes
- **Earlier Material kits** · [mrn](https://github.com/binggg/mrn) · [react-native-material-design (archived)](https://github.com/invertase/react-native-material-design)

### Icons and styling

<p align="center">
  <img src="docs/art/motion/theme.gif" width="304" alt="Switch between sun and moon icons with matching day and night palettes">
</p>

**Day and night** · Recolor a Feather icon set to match the background. Swap the sun for a moon so the state is recognizable without color. [Source](examples/trail-motion/Explore.js)

- **Icons and masks** · [Expo icons](https://docs.expo.dev/guides/icons/) · [Symbols](https://docs.expo.dev/versions/latest/sdk/symbols/) · [MaskedView](https://docs.expo.dev/versions/latest/sdk/masked-view/) for effects such as text filled with a gradient.
- **Themes** · [Appearance](https://reactnative.dev/docs/appearance) reads the current preference. [PlatformColor](https://reactnative.dev/docs/platformcolor) uses system colors. [DynamicColorIOS](https://reactnative.dev/docs/dynamiccolorios) sets light and dark variants on iOS.

- [react-native-vector-icons](https://github.com/oblador/react-native-vector-icons) · Icon families for navigation and tab bars
- **Initials as avatars** · [react-native-text-avatar](https://github.com/hicay/react-native-text-avatar/blob/08bdea871da75e7eba7f71794fe0c31fc7ad2c10/src/initials.ts) · [Tests for names and emoji](https://github.com/hicay/react-native-text-avatar/blob/08bdea871da75e7eba7f71794fe0c31fc7ad2c10/src/__tests__/initials.test.ts)
- **Styles and themes** · [NativeWind](https://github.com/nativewind/nativewind) · [Restyle](https://github.com/Shopify/restyle) · [useColorScheme](https://reactnative.dev/docs/usecolorscheme)
- **Fonts and gradients** · [Expo Font](https://docs.expo.dev/versions/latest/sdk/font/) · [LinearGradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/)
- **Insets and status bars** · [Safe Area Context](https://github.com/AppAndFlow/react-native-safe-area-context) · [StatusBar](https://reactnative.dev/docs/statusbar)

### Tabs and navigation

<p align="center">
  <img src="docs/art/motion/tabs.gif" width="304" alt="Cycle through Explore, Saved and Journal with matching tab highlights">
</p>

**Content switch or navigation?** Paper’s `BottomNavigation.Bar` and a local index switch this view. Use a navigator when each tab needs its own history. [Source](examples/trail-motion/Explore.js)

- **One screen or separate histories?** Try [Tab View](https://reactnavigation.org/docs/tab-view/) for All / Saved filters on one screen. Choose a navigator when tabs need separate histories. [Custom tabs in Expo Router](https://docs.expo.dev/router/advanced/custom-tabs/) let you design the tab bar.
- **Sign-in and back navigation** · [Protected routes](https://docs.expo.dev/router/advanced/protected/) · [Auth flow](https://reactnavigation.org/docs/auth-flow/) · [Unsaved changes](https://reactnavigation.org/docs/preventing-going-back/) · [Navigation tests](https://reactnavigation.org/docs/testing/)
- **Drawers and overlays** · [Drawer layout](https://docs.expo.dev/router/advanced/drawer/) · [Modal routes](https://docs.expo.dev/router/advanced/modals/) · [Link into a screen](https://docs.expo.dev/linking/into-your-app/)

- **File-based routing** · [Expo Router](https://docs.expo.dev/router/introduction/) · [Stack](https://docs.expo.dev/router/advanced/stack/) · [Tabs](https://docs.expo.dev/router/advanced/tabs/) · [Native tabs](https://docs.expo.dev/router/advanced/native-tabs/)
- **React Navigation** · [Setup](https://reactnavigation.org/docs/getting-started/) · [Native Stack](https://reactnavigation.org/docs/native-stack-navigator/) · [Bottom Tabs](https://reactnavigation.org/docs/bottom-tab-navigator/) · [Material Top Tabs](https://reactnavigation.org/docs/material-top-tab-navigator/) · [Drawer](https://reactnavigation.org/docs/drawer-navigator/)
- **Deep links and parameters** · [Linking](https://reactnative.dev/docs/linking) · [Link configuration](https://reactnavigation.org/docs/configuring-links/) · [URL parameters](https://docs.expo.dev/router/reference/url-parameters/)
- [react-native-screens](https://github.com/software-mansion/react-native-screens) · Native screen containers for navigators
- **Earlier routing and headers** · [react-native-router-flux](https://github.com/aksonov/react-native-router-flux) · [react-native-navbar](https://github.com/Kureev/react-native-navbar)
- **Earlier tabs** · [react-native-tab-navigator](https://github.com/ptomasroos/react-native-tab-navigator) · [react-native-scrollable-tab-view](https://github.com/ptomasroos/react-native-scrollable-tab-view)
- **Earlier drawers** · [react-native-drawer-layout](https://github.com/iodine/react-native-drawer-layout) · [react-native-drawer](https://github.com/root-two/react-native-drawer)

### Pagers and carousels

<p align="center">
  <img src="examples/component-gallery/pine.png" width="304" alt="Page one, Pine Lake, 4 km, first dot active">
  <img src="examples/component-gallery/bay.png" width="304" alt="After swiping left, Glacier Bay, 8 km, second dot active">
</p>

**What changes on a swipe?** PagerView’s `onPageSelected` drives the name, distance and active dot together. Cancel a swipe halfway and check that all three stay in sync. [Expo setup](https://docs.expo.dev/versions/latest/sdk/view-pager/) · [Pager source](examples/component-gallery/Scenes.js) · [Run the demo](examples/component-gallery/README.md#english)

- [react-native-pager-view](https://github.com/callstack/react-native-pager-view) · Native paged views for horizontal swiping
- [react-native-reanimated-carousel](https://github.com/dohooo/react-native-reanimated-carousel) · Carousels with custom transitions
- [ScrollView · pagingEnabled](https://reactnative.dev/docs/scrollview#pagingenabled) · Snap a short set of cards to page boundaries
- **Earlier carousels** · [react-native-swiper](https://github.com/leecade/react-native-swiper) · [react-native-looped-carousel](https://github.com/phil-r/react-native-looped-carousel)

### Lists and scrolling

<p align="center">
  <img src="examples/component-gallery/flat.png" width="304" alt="FlatList with three trails in order">
  <img src="examples/component-gallery/grouped.png" width="304" alt="SectionList with a short group up to 5 km and a long group above 5 km">
</p>

**Same trails, different grouping.** FlatList takes one array. SectionList adds headers for trails up to 5 km and those over 5 km. Both use the trail ID as the row key. [List source](examples/component-gallery/Scenes.js) · [Run the demo](examples/component-gallery/README.md#english)

- **Recycling** · [FlashList v2](https://github.com/Shopify/flash-list) requires the New Architecture. See [Expo setup](https://docs.expo.dev/versions/latest/sdk/flash-list/). [Legend List](https://github.com/LegendApp/legend-list) offers optional recycling via `recycleItems`. Scroll an expanded row off screen and check that another item never inherits its state.
- **Scroll behavior** · [Tune the FlatList window](https://reactnative.dev/docs/optimizing-flatlist-configuration) · [List layout animations](https://docs.swmansion.com/react-native-reanimated/docs/layout-animations/list-layout-animations/) · [Scroll events](https://docs.swmansion.com/react-native-reanimated/docs/scroll/useAnimatedScrollHandler/)

- [FlatList](https://reactnative.dev/docs/flatlist) · Render long feeds of similar rows
- [SectionList](https://reactnative.dev/docs/sectionlist) · Group rows under section headers
- [FlashList](https://shopify.github.io/flash-list/) · Recycled rows for long feeds
- **Scroll and refresh** · [ScrollView](https://reactnative.dev/docs/scrollview) · [RefreshControl](https://reactnative.dev/docs/refreshcontrol) · [VirtualizedList](https://reactnative.dev/docs/virtualizedlist)
- **Drag to reorder** · [DraggableFlatList](https://github.com/computerjazz/react-native-draggable-flatlist)
- **Reverse a list** · [Selection by ID](examples/first-list/App.js) · [Run the example](#run-the-example)
- **Earlier pull to refresh** · [react-native-refreshable-listview](https://github.com/jsdf/react-native-refreshable-listview)
- **Earlier sortable lists** · [react-native-sortable-listview](https://github.com/deanmcpherson/react-native-sortable-listview) · [react-native-draggablelist](https://github.com/hzzcc/react-native-draggablelist) · [react-native-SortableList](https://github.com/hayeah/react-native-SortableList)

### Swipe actions

<p align="center">
  <img src="docs/art/motion/swipe.gif" width="304" alt="Swipe right and tap Save, swipe left and tap Hide, then undo with the saved state intact">
</p>

**Reveal first, then tap** · `ReanimatedSwipeable` exposes Save on the rightward swipe and Hide on the leftward swipe. Undo restores the saved row. For permanent removal, consider [confirmation](#dialogs-and-feedback). [Source](examples/trail-motion/Actions.js)

- **Swipe or scroll?** Configure activation offsets in a [pan gesture](https://docs.swmansion.com/react-native-gesture-handler/docs/gestures/use-pan-gesture/). Try slow diagonal drags and fast vertical scrolling to check that only a sideways swipe reveals actions.
- **Accessible alternatives** · Provide [accessibility actions](https://reactnative.dev/docs/accessibility#accessibility-actions) or a visible menu for people who cannot swipe.

- [Reanimated Swipeable](https://docs.swmansion.com/react-native-gesture-handler/docs/components/reanimated_swipeable/) · Reveal row actions with gestures and animation
- [react-native-swipe-list-view](https://github.com/jemise111/react-native-swipe-list-view) · Front and back views for swipeable rows
- **Mattermost source** · [Swipe menu](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.tsx) · [Delete confirmation test](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.test.tsx#L102-L154)
- [react-native-swipeout](https://github.com/dancormier/react-native-swipeout) · Archived implementation for earlier apps

### Inputs and forms

<p align="center">
  <img src="examples/component-gallery/all.png" width="304" alt="All three routes under a 12 km limit">
  <img src="examples/component-gallery/filtered.png" width="304" alt="At 8 km, only the 4 km and 8 km routes remain">
</p>

**Lower the limit from 12 to 8 km.** The 8 km route stays visible because the filter includes the limit. [Slider](https://docs.expo.dev/versions/latest/sdk/slider/) uses `step={4}`. For values like 7.5 km, choose [TextInput](https://reactnative.dev/docs/textinput) and validate empty and decimal input. [Filter source](examples/component-gallery/Scenes.js) · [Run the demo](examples/component-gallery/README.md#english)

- **Choices** · [Segmented Control](https://docs.expo.dev/versions/latest/sdk/segmented-control/) for a few exclusive options, [Picker](https://docs.expo.dev/versions/latest/sdk/picker/) for longer lists and [Checkbox](https://docs.expo.dev/versions/latest/sdk/checkbox/) for independent choices.
- **Keyboard and editing** · [Text input](https://reactnative.dev/docs/handling-text-input) · [Keyboard layout](https://docs.expo.dev/guides/keyboard-handling/) · [Guard unsaved changes](https://reactnavigation.org/docs/preventing-going-back/)

- **Core controls** · [TextInput](https://reactnative.dev/docs/textinput) · [Switch](https://reactnative.dev/docs/switch) · [Button](https://reactnative.dev/docs/button) · [Pressable](https://reactnative.dev/docs/pressable)
- **Keyboard insets** · [KeyboardAvoidingView](https://reactnative.dev/docs/keyboardavoidingview) · [Keyboard Controller](https://github.com/kirillzyusko/react-native-keyboard-controller)
- [React Hook Form](https://github.com/react-hook-form/react-hook-form) · Field state, validation and submission
- **Options and values** · [Picker](https://github.com/react-native-picker/picker) · [Slider](https://github.com/callstack/react-native-slider)
- **Dates and calendars** · [DateTimePicker](https://github.com/react-native-datetimepicker/datetimepicker) · [react-native-calendars](https://github.com/wix/react-native-calendars)
- [tcomb-form-native](https://github.com/gcanti/tcomb-form-native) · An earlier model-driven form library

### Text and rich content

<p align="center">
  <img src="docs/art/motion/text.gif" width="304" alt="Expand a two-line preview, keep place names highlighted, then collapse it">
</p>

**Preview and full text** · Toggle `numberOfLines` for a two-line summary. Nested `Text` highlights place names without parsing HTML. [Source](examples/trail-motion/Explore.js)

- **Read or edit?** [Enriched Markdown](https://github.com/software-mansion/enriched-markdown) renders structured Markdown. [Enriched HTML](https://github.com/software-mansion/react-native-enriched-html) is a rich text editor with HTML input and output that requires the New Architecture. Test a nested list with a link before choosing.
- **Reading** · [Right-to-left layouts](https://reactnative.dev/docs/i18nmanager) · [Accessibility labels](https://reactnative.dev/docs/accessibility) · [Copy text to the clipboard](https://github.com/react-native-clipboard/clipboard)

- [Text](https://reactnative.dev/docs/text) · Nested styles, line limits and truncation
- [react-native-live-markdown](https://github.com/Expensify/react-native-live-markdown) · Format Markdown as you type
- [React Native WebView](https://github.com/react-native-webview/react-native-webview/blob/master/docs/Guide.md) · Embed pages and handle navigation and messages
- **Earlier HTML rendering** · [react-native-htmlview](https://github.com/jsdf/react-native-htmlview) · [Render HTML (archived)](https://github.com/meliorence/react-native-render-html)

### Dialogs and feedback

<p align="center">
  <img src="docs/art/motion/alert.gif" width="304" alt="Cancel the Android alert, confirm removal on a second try, then undo">
  <img src="docs/art/motion/modal.gif" width="304" alt="Choose Elevation in a custom modal, reopen it and dismiss with Android Back">
</p>

**`Alert` or `Modal`?** Use a system alert to confirm removal. A custom modal can show the current sort order and preserve it when Android Back dismisses the panel. [Source](examples/trail-motion/Actions.js)

- **Pick an action** · [Expo Action Sheet](https://github.com/expo/react-native-action-sheet) works across platforms. [ActionSheetIOS](https://reactnative.dev/docs/actionsheetios) is iOS-specific. For a form, use [Modal](https://reactnative.dev/docs/modal) and check how Android back dismisses it.
- **Progress** · [React Native Progress](https://github.com/oblador/react-native-progress) offers bars and rings. Show a percentage for a measurable upload and a spinner for an unknown duration.

- [Alert](https://reactnative.dev/docs/alert) · System confirmation dialogs
- [Modal](https://reactnative.dev/docs/modal) · Present custom content over the current view
- [react-native-easy-toast](https://github.com/crazycodeboy/react-native-easy-toast) · Brief messages with configurable placement and duration
- [Bottom Sheet](https://github.com/gorhom/react-native-bottom-sheet) · Draggable bottom panels
- **Overlays and progress** · [react-native-modal](https://github.com/react-native-modal/react-native-modal) · [Portal](https://github.com/gorhom/react-native-portal) · [ActivityIndicator](https://reactnative.dev/docs/activityindicator)
- [react-native-popover](https://github.com/jeanregisser/react-native-popover) · An earlier anchored popover

### Animation and gestures

<p align="center">
  <img src="docs/art/motion/timing.gif" width="304" alt="The purple marker moves linearly while the green one overshoots and springs back to the same line">
  <img src="docs/art/motion/drag.gif" width="304" alt="Drag the pin up and right, then down and left. Each release returns it to center">
</p>

**What drives the motion?** `Animated.timing` with `Easing.linear` reaches the line in 1.2 seconds. `Animated.spring` overshoots and settles. For direct manipulation, `PanResponder` tracks the drag and starts the spring on release. [Source](examples/trail-motion/Motion.js)

- **Build an animation** · [First shared value](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/your-first-animation/) · [Animated styles](https://docs.swmansion.com/react-native-reanimated/docs/core/useAnimatedStyle/) · [Enter and exit](https://docs.swmansion.com/react-native-reanimated/docs/layout-animations/entering-exiting-animations/) · [Respect reduced motion](https://docs.swmansion.com/react-native-reanimated/docs/device/useReducedMotion/)
- **Photo gestures** · [Pinch](https://docs.swmansion.com/react-native-gesture-handler/docs/gestures/use-pinch-gesture/) · [Rotate](https://docs.swmansion.com/react-native-gesture-handler/docs/gestures/use-rotation-gesture/) · [Pan](https://docs.swmansion.com/react-native-gesture-handler/docs/gestures/use-pan-gesture/). Lift your fingers, then check that each gesture resumes from the previous transform.
- **Versions** · [Reanimated compatibility](https://docs.swmansion.com/react-native-reanimated/docs/guides/compatibility/) · [Expo animation setup](https://docs.expo.dev/versions/latest/sdk/reanimated/) · [Expo gesture setup](https://docs.expo.dev/versions/latest/sdk/gesture-handler/)

- **Built-in motion** · [Animated](https://reactnative.dev/docs/animated) · [LayoutAnimation](https://reactnative.dev/docs/layoutanimation) · [Animation guide](https://reactnative.dev/docs/animations)
- [Reanimated](https://docs.swmansion.com/react-native-reanimated/) · Drive animations from scrolling and gestures
- **Pan and multi-touch** · [Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/) · [PanResponder](https://reactnative.dev/docs/panresponder)
- [Lottie](https://github.com/lottie-react-native/lottie-react-native) · Play exported motion graphics
- **Haptics and accessibility** · [Haptics](https://docs.expo.dev/versions/latest/sdk/haptics/) · [AccessibilityInfo](https://reactnative.dev/docs/accessibilityinfo) · [Screen reader labels](https://reactnative.dev/docs/accessibility)

### Images and cameras

<p align="center">
  <img src="docs/art/motion/photo.gif" width="304" alt="Switch the same trail card between contain and cover and watch the distance label">
</p>

**Watch the distance label** · `Image` with `contain` keeps the full card visible. `cover` fills the frame but can crop edge text. Use it for thumbnails where trimming is safe. [Source](examples/trail-motion/Explore.js)

- **Crop a photo or export a card?** Use [ImageManipulator](https://docs.expo.dev/versions/latest/sdk/imagemanipulator/) to crop, rotate or resize a file. To include overlays such as a trail name and distance, wait for the photo to load and capture the entire view with [ViewShot](https://docs.expo.dev/versions/latest/sdk/captureRef/).
- **Build a photo editor** · [Pick an image](https://docs.expo.dev/tutorial/image-picker/) → [Add a modal](https://docs.expo.dev/tutorial/create-a-modal/) → [Move a sticker](https://docs.expo.dev/tutorial/gestures/) → [Save the composition](https://docs.expo.dev/tutorial/screenshot/)
- **Photo library** · [CameraRoll](https://github.com/react-native-cameraroll/react-native-cameraroll) · [Permissions](https://docs.expo.dev/guides/permissions/) · [Image sizing and loading](https://reactnative.dev/docs/images)

- **Display and cache** · [Image](https://reactnative.dev/docs/image) · [Expo Image](https://docs.expo.dev/versions/latest/sdk/image/)
- **System image pickers** · [Expo ImagePicker](https://docs.expo.dev/versions/latest/sdk/imagepicker/) · [react-native-image-picker](https://github.com/react-native-image-picker/react-native-image-picker)
- **In-app camera previews** · [Expo Camera](https://docs.expo.dev/versions/latest/sdk/camera/) · [VisionCamera](https://github.com/margelo/react-native-vision-camera)
- [MediaLibrary](https://docs.expo.dev/versions/latest/sdk/media-library/) · Browse albums and media assets

### Audio and video

<p align="center">
  <img src="docs/art/motion/video.gif" width="304" alt="Pause a local video mid-race and resume to see both markers reach the line">
</p>

**Pause and resume** · `expo-video` plays a local clip with a button tied to playback state. For a silent preview that just loops, a GIF like this one may suffice. [Source](examples/trail-motion/Explore.js)

- **Speech and audio processing** · Use [Expo Speech](https://docs.expo.dev/versions/latest/sdk/speech/) to read text aloud or [React Native Audio API](https://github.com/software-mansion/react-native-audio-api) to connect and process audio sources.
- **Playback lifecycle** · [Keep awake](https://docs.expo.dev/versions/latest/sdk/keep-awake/) · [Screen orientation](https://docs.expo.dev/versions/latest/sdk/screen-orientation/) · [AppState](https://reactnative.dev/docs/appstate). Check that orientation and sleep settings are restored when leaving the player.

- [Expo Audio](https://docs.expo.dev/versions/latest/sdk/audio/) · Record and play audio
- **Video playback** · [Expo Video](https://docs.expo.dev/versions/latest/sdk/video/) · [react-native-video](https://github.com/TheWidlarzGroup/react-native-video)
- [React Native Agora](https://github.com/AgoraIO-Extensions/react-native-agora/blob/515832945193aea1b0442ac7988b7c7facd566c3/examples/expo/app/examples/basic/JoinChannelVideo/JoinChannelVideo.tsx) · Video calling example that requires service configuration to run

### Maps and location

<p align="center">
  <img src="docs/art/motion/map.gif" width="304" alt="Tap three stops on an offline diagram to update the highlighted point, name and distance">
</p>

**Diagram or geographic map?** `react-native-svg` draws a fixed route. `Pressable` selects stops with preset distances. For geographic coordinates, zoom or live location, see the map and location libraries below. [Source](examples/trail-motion/Explore.js)

- **Map styling** · Start with [react-native-maps setup](https://docs.expo.dev/versions/latest/sdk/map-view/) for pins and routes. For custom vector map styles, consider [MapLibre React Native](https://github.com/maplibre/maplibre-react-native). Supply a style and a map data source.
- **Location fallback** · [Configure permissions](https://docs.expo.dev/guides/permissions/) and test browsing and manual pin placement with location denied.

- [react-native-maps](https://github.com/react-native-maps/react-native-maps) · Markers, polylines and overlays. Configure the provider for each platform
- [Expo Location](https://docs.expo.dev/versions/latest/sdk/location/) · Read coordinates and subscribe to location changes
- [Expo Maps](https://docs.expo.dev/versions/latest/sdk/maps/) · Native map views and platform build requirements

### Charts and drawing

<p align="center">
  <img src="examples/component-gallery/bars.png" width="304" alt="Bars compare daily distance, peaking at 12 km on Saturday">
  <img src="examples/component-gallery/line.png" width="304" alt="The same seven values as a line, totalling 49 km">
</p>

**Which day was longest? How did the week change?** Bars compare totals and the line shows the trend. Both use the same scale and peak at 12 km on Saturday. This demo draws with [SVG](https://docs.expo.dev/versions/latest/sdk/svg/) and includes daily values and a screen reader label. [Chart source](examples/component-gallery/Scenes.js) · [Run the demo](examples/component-gallery/README.md#english)

- **Ready-made charts** · [Gifted Charts](https://github.com/Abhinandan-Kushwaha/react-native-gifted-charts) includes bars, lines and pies. For custom axes, touch interaction and drawing layers, compare Victory Native below and the [Skia setup](https://docs.expo.dev/versions/latest/sdk/skia/).
- **Inside an animated bar chart** · [Bklit UI bar chart source](https://github.com/bklit/bklit-ui/blob/2f2ea6283e0f41a21901c8f03b019c0803035ee8/packages/native/src/charts/bar-chart.tsx) · [Dependencies](https://github.com/bklit/bklit-ui/blob/2f2ea6283e0f41a21901c8f03b019c0803035ee8/packages/native/package.json). React Native support is in beta. Check the New Architecture and the required versions of Skia, Reanimated and Gesture Handler.

- [react-native-svg](https://github.com/software-mansion/react-native-svg) · Vector paths, shapes and gradients
- [React Native Skia](https://github.com/wcandillon/react-native-skia) · Draw 2D graphics on a canvas
- [Victory Native](https://github.com/FormidableLabs/victory-native-xl) · Interactive line and bar charts

### Splash screens

<p align="center">
  <img src="docs/art/motion/launch.gif" width="304" alt="Android cold start with a mountain icon fading into the Pine Lake screen">
</p>

**From icon to first screen** · This native Android `SplashScreen` recording shows a cold start with a 520 ms fade. For Expo, try `expo-splash-screen` and check the transition in a release build. [Source](examples/android-launch/README.md#english)

- **Native splash screen** · [BootSplash](https://github.com/zoontek/react-native-bootsplash) generates assets and controls dismissal. After [configuring the splash screen and icon](https://docs.expo.dev/tutorial/configuration/), cold-start a release build and check for a blank frame.

- **Splash screen visibility** · [Expo SplashScreen](https://docs.expo.dev/versions/latest/sdk/splash-screen/) · [react-native-splash-screen](https://github.com/crazycodeboy/react-native-splash-screen) · [When to hide it](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/page/WelcomePage.js#L18-L37)
- [react-native-launch-image](https://github.com/reactnativecn/react-native-launch-image) · An earlier iOS launch image implementation

[↑ Back to contents](#start-here)

## Frameworks

- [React Native](https://reactnative.dev/docs/getting-started) · Native apps built with React
- [Expo](https://docs.expo.dev/versions/latest/) · SDK reference and examples
- [Ignite](https://github.com/infinitered/ignite) · Starter project and generators
- [NativeBase](https://github.com/GeekyAnts/NativeBase) · An earlier cross-platform UI framework

## Libraries

### Local storage

- [AsyncStorage](https://docs.expo.dev/versions/latest/sdk/async-storage/) · Unencrypted key-value storage for preferences
- [react-native-mmkv](https://github.com/margelo/react-native-mmkv) · Synchronous local key-value access
- [SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/) · Query structured records offline
- **Credentials and small secrets** · [SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/) · [react-native-keychain](https://github.com/oblador/react-native-keychain)
- **Files and documents** · [FileSystem](https://docs.expo.dev/versions/latest/sdk/filesystem/) · [DocumentPicker](https://docs.expo.dev/versions/latest/sdk/document-picker/) · [React Native Documents](https://github.com/react-native-documents/document-picker)

### Networking and state

- **Requests and connectivity** · [Fetch](https://reactnative.dev/docs/network) · [NetInfo](https://github.com/react-native-netinfo/react-native-netinfo) · [Expo Network](https://docs.expo.dev/versions/latest/sdk/network/)
- [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/react-native) · Server data, caching and refetching
- **Redux ecosystem** · [Redux](https://github.com/reduxjs/redux) · [Redux Toolkit](https://redux.js.org/toolkit/tutorials/quick-start) · [React Redux Hooks](https://redux.js.org/react-redux/api/hooks) · [RTK Query](https://redux.js.org/toolkit/rtk-query/overview)
- **Shared state** · [Zustand](https://github.com/pmndrs/zustand) · [Jotai](https://github.com/pmndrs/jotai)
- **Localization** · [react-i18next](https://github.com/i18next/react-i18next) · [Expo Localization](https://docs.expo.dev/versions/latest/sdk/localization/) · [Earlier redux-react-native-i18n](https://github.com/derzunov/redux-react-native-i18n)

### Notifications and sharing

- **Notifications** · [Expo Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/) · [Push setup](https://docs.expo.dev/push-notifications/push-notifications-setup/) · [Handling notifications](https://docs.expo.dev/push-notifications/receiving-notifications/)
- **Share sheets** · [Share](https://reactnative.dev/docs/share) · [Expo Sharing](https://docs.expo.dev/versions/latest/sdk/sharing/) · [react-native-share](https://github.com/react-native-share/react-native-share)
- **Clipboard and printing** · [Clipboard](https://docs.expo.dev/versions/latest/sdk/clipboard/) · [Print](https://docs.expo.dev/versions/latest/sdk/print/)
- [RNShareSDK](https://github.com/Code4Bull/RNShareSDK) · Earlier sharing and sign-in integration

### Device APIs and permissions

- [react-native-permissions](https://github.com/zoontek/react-native-permissions) · Check and request platform permissions
- **Hardware** · [Device](https://docs.expo.dev/versions/latest/sdk/device/) · [Sensors](https://docs.expo.dev/versions/latest/sdk/sensors/) · [ScreenOrientation](https://docs.expo.dev/versions/latest/sdk/screen-orientation/)
- **Contacts and local authentication** · [Contacts](https://docs.expo.dev/versions/latest/sdk/contacts/) · [LocalAuthentication](https://docs.expo.dev/versions/latest/sdk/local-authentication/)
- [@authing/rn](https://github.com/Authing/authing-rn-sdk/blob/2851fbd6bd84b6fc837b242ef2b51e5dee2b69d6/package.json) · Dependency manifest of an earlier sign-in component. Integration requires a backend

[↑ Back to contents](#start-here)

## Tools

### Development and debugging

- **Investigate regressions** · [Debug native code](https://reactnative.dev/docs/debugging-native-code) · [Inspect bundle size with Expo Atlas](https://docs.expo.dev/guides/analyzing-bundles/) · [Compare component render timings with Reassure](https://github.com/callstack/reassure)
- **Team setup** · [ESLint and Prettier](https://docs.expo.dev/guides/using-eslint/) · [Expo monorepos](https://docs.expo.dev/guides/monorepos/) · [Native module Codegen](https://reactnative.dev/docs/the-new-architecture/what-is-codegen)

- **Editors and native projects** · [VS Code](https://code.visualstudio.com/) · [WebStorm](https://www.jetbrains.com/webstorm/) · [Android Studio](https://developer.android.com/studio) · [Xcode](https://developer.apple.com/xcode/)
- **Tooling and runtime** · [Community CLI](https://github.com/react-native-community/cli) · [Hermes](https://reactnative.dev/docs/hermes) · [Expo Go](https://expo.dev/go)
- [React Native DevTools](https://reactnative.dev/docs/react-native-devtools) · Inspect components, set breakpoints and profile code
- [Reactotron](https://github.com/infinitered/reactotron) · Inspect app state and requests on the desktop
- [DroidXRay](https://github.com/XueHua-s/DroidXRay/blob/b0417c8d49d755652f4ed01abbe0f87a044bf08f/docs/cross-platform.md#react-native-073--expo) · Inspect and edit Android `AsyncStorage` (`RKStorage`) / MMKV and live-mock React Native `fetch`/`axios` calls without rebuilding from a browser workbench or AI MCP ([try live sandbox](https://droidxray.pages.dev/demo/#login-401))
- [Storybook](https://github.com/storybookjs/react-native) · Preview components in isolation
- [Nuclide](https://github.com/facebookarchive/nuclide) · Archived developer tools for Atom

### Testing and delivery

- **Unit and component tests** · [Jest](https://docs.expo.dev/develop/unit-testing/) · [React Native Testing Library](https://github.com/callstack/react-native-testing-library)
- **End-to-end tests** · [Detox](https://github.com/wix/Detox) · [Maestro workflows](https://docs.expo.dev/eas/workflows/examples/e2e-tests/)
- **Builds and distribution** · [EAS Build](https://docs.expo.dev/build/introduction/) · [Internal builds](https://docs.expo.dev/build/internal-distribution/) · [Store submission](https://docs.expo.dev/deploy/submit-to-app-stores/)
- **Template diffs** · [Upgrade Helper](https://github.com/react-native-community/upgrade-helper) · [rn-diff-purge](https://github.com/react-native-community/rn-diff-purge)
- **App updates** · [EAS Update](https://docs.expo.dev/eas-update/introduction/) · [CodePush (archived)](https://github.com/microsoft/react-native-code-push)

## Beyond Android and iOS

- [React Native Web](https://github.com/react/react-native-web) · Render React Native components in the browser
- **Desktop** · [React Native Windows](https://github.com/microsoft/react-native-windows) · [React Native macOS](https://github.com/microsoft/react-native-macos) · [Earlier macOS port](https://github.com/ptmt/react-native-macos)
- [React Native TV](https://github.com/react-native-tvos/react-native-tvos) · React Native for Apple TV and Android TV
- [Other platforms](https://reactnative.dev/docs/out-of-tree-platforms) · Find other platform implementations

[↑ Back to contents](#start-here)

## Read real apps

Some of the earlier apps use older toolchains. Check their dependencies before running them.

### Projects to explore

- **GitHubPopular** · [Repository browser](https://github.com/crazycodeboy/GitHubPopular) · [Screenshots](https://github.com/crazycodeboy/GitHubPopular/tree/6579440ee8748991be9baee3e5491ae5a4a6773b/resource/screenshot) · [How favorites work (Chinese)](docs/github-popular.md)
- **Bluesky** · [Social client](https://github.com/bluesky-social/social-app) · [From a URL to a screen](https://github.com/bluesky-social/social-app/blob/20343d8505c9f5883cff439bd02dc323e1ea8bb6/src/Navigation.tsx#L1231)
- **Mattermost** · [Team chat](https://github.com/mattermost/mattermost-mobile) · [Draft actions](https://github.com/mattermost/mattermost-mobile/blob/f6ff1dae95d4880809b20141346681cfeb39c416/app/screens/global_drafts/components/draft_and_scheduled_post_swipe_actions.tsx)
- [Joplin](https://github.com/laurent22/joplin/tree/dev/packages/app-mobile) · The mobile app for a note-taking project
- [Expensify](https://github.com/Expensify/App) · Shared interfaces for expense tracking
- [Rocket.Chat](https://github.com/RocketChat/Rocket.Chat.ReactNative) · Open-source chat client
- [Waifu Deck](https://github.com/fancydirty/waifu-deck/blob/1544c09cfbe92ed61a2aab475e732c2e5b435ea8/src/components/swipe-card.tsx#L202-L225) · Card gestures and reduced motion

### Example projects

- [RNTester](https://github.com/react/react-native/tree/main/packages/rn-tester) · React Native component demonstrations
- [Expo Examples](https://github.com/expo/examples) · Standalone examples by feature
- [Expo Native Component List](https://github.com/expo/expo/tree/main/apps/native-component-list) · See how Expo modules are used in an app

### Earlier apps

- **News and reading** · [Hacker News](https://github.com/iSimar/HackerNews-React-Native) · [Zhihu Daily](https://github.com/race604/ZhiHuDaily-React-Native) · [iReading](https://github.com/attentiveness/reading) · [Gank](https://github.com/poberwong/react-native-gank)
- **Developer communities** · [GitHub Feed](https://github.com/xiekw2010/react-native-gitfeed) · [Git@OSC](https://github.com/rplees/react-native-gitosc/blob/0caf0daf7f657a56721776026fb93877eb760642/components/PersonalProjectComponent.js) · [CNode (archived)](https://github.com/osdio/noder-react-native)
- **Design and shopping** · [Dribbble](https://github.com/catalinmiron/react-native-dribbble-app) · [Shopping](https://github.com/bigsui/shopping-react-native) · [Leanote](https://github.com/ele828/leanote-ios-rn)
- **Stocks and sports** · [FinanceReactNative](https://github.com/7kfpun/FinanceReactNative) · [NBA](https://github.com/wwayne/react-native-nba-app)
- **Desktop and events** · [Cross-platform calculator](https://github.com/benoitvallon/react-native-nw-react-calculator) · [Facebook F8 2016 (archived)](https://github.com/fbsamples/f8app)

[↑ Back to contents](#start-here)

## Websites and documentation

- **React Native** · [Docs](https://reactnative.dev/docs/getting-started) · [Chinese docs](https://reactnative.cn/) · [Versions](https://reactnative.dev/versions) · [Architecture](https://reactnative.dev/architecture/landing-page) · [Showcase](https://reactnative.dev/showcase)
- **React** · [Chinese docs](https://zh-hans.react.dev/) · [Quick start in Chinese](https://zh-hans.react.dev/learn) · [Hooks](https://zh-hans.react.dev/reference/react/hooks)
- **Expo** · [Tutorial](https://docs.expo.dev/tutorial/introduction/) · [SDK reference](https://docs.expo.dev/versions/latest/) · [Routing](https://docs.expo.dev/router/basics/core-concepts/)
- **Community** · [React community](https://react.dev/community) · [RN community](https://reactnative.dev/community/overview) · [React Native Directory](https://reactnative.directory/)

## Tutorials

- **From one screen to several** · [Create an app](https://docs.expo.dev/tutorial/create-your-first-app/) → [Add navigation](https://docs.expo.dev/tutorial/add-navigation/) → [Handle safe areas](https://docs.expo.dev/develop/user-interface/safe-areas/) → [Handle the keyboard](https://docs.expo.dev/guides/keyboard-handling/)
- **Adapt the UI** · [Localization](https://docs.expo.dev/guides/localization/) · [Right-to-left layouts](https://reactnative.dev/docs/i18nmanager) · [Touch feedback](https://reactnative.dev/docs/handling-touches) · [Improving UX](https://reactnative.dev/docs/improvingux)
- **Integration guides** · [New Architecture and libraries](https://docs.expo.dev/guides/new-architecture/) · [Development builds](https://docs.expo.dev/develop/development-builds/introduction/) · [Local storage options](https://docs.expo.dev/develop/user-interface/store-data/)

- **Getting started** · [Core components](https://reactnative.dev/docs/intro-react-native-components) · [Layout](https://reactnative.dev/docs/flexbox) · [TypeScript](https://reactnative.dev/docs/typescript) · [Networking](https://reactnative.dev/docs/network)
- **Native integration** · [Existing apps](https://reactnative.dev/docs/integration-with-existing-apps) · [Turbo Native Modules](https://reactnative.dev/docs/turbo-native-modules-introduction) · [Fabric components](https://reactnative.dev/docs/fabric-native-components-introduction) · [Expo Modules](https://docs.expo.dev/modules/overview/)
- **Practice in Chinese** · [React and JavaScript](README.md#教程) · [Layouts](README.md#样式与布局) · [Native projects](README.md#项目实践与原生开发) · [Series](README.md#系列教程与早期实录)

## Videos

- [Expo on YouTube](https://www.youtube.com/@ExpoDevelopers) · Project demos, releases and developer tools
- [React Native architecture talk](https://reactnative.dev/blog/2024/10/23/the-new-architecture-is-here) · Renderer, native modules and the event loop
- [React Conf 2024](https://react.dev/blog/2024/05/22/react-conf-2024-recap) · Talks and recordings by topic
- [React.js Conf 2016](https://www.youtube.com/playlist?list=PLb0IAmt7-GS0M8Q95RIc2lOM6nc77q1IY) · Early React conference playlist

## News and discussions

- **News** · [React Native blog](https://reactnative.dev/blog/) · [React blog](https://react.dev/blog) · [Expo blog](https://expo.dev/blog)
- [Discussions and Proposals](https://github.com/react-native-community/discussions-and-proposals) · Community proposals for APIs and tooling
- [React Native New Architecture](https://github.com/reactwg/react-native-new-architecture) · Working group discussions and migration material

## Downloads

- 📦 [Expo list example (ZIP)](https://github.com/crazycodeboy/react-native-awesome/releases/download/v2026.12.1/rn-first-list-sdk58.zip) · [Quick start](examples/first-list/README.md#quick-start)
- ✅ [Preview the upgrade checklist (Chinese)](tools/README.md) · [Download the HTML file](https://github.com/crazycodeboy/react-native-awesome/releases/download/v2026.12/rn-check.html)
- [ES6 in Depth (PDF, Chinese)](resource/download/%28%E6%B7%B1%E5%85%A5%E6%B5%85%E5%87%BAES6%29ES6-in-depth.pdf)
- [JavaScript Promise mini book (PDF, Chinese)](resource/download/%28JavaScript%20Promise%E8%BF%B7%E4%BD%A0%E4%B9%A6%28%E4%B8%AD%E6%96%87%E7%89%88%29%29javascript-promise-book.pdf)
- [UIExplorer for Mac (historical ZIP)](resource/download/UIExplorer.zip)

[↑ Back to contents](#start-here)

## Choosing a component

### Expo Go and the New Architecture

Moving a control from the [trail guide](examples/component-gallery/README.md#english) into an app? These checks use Expo SDK 58. The first four rows cover the Android emulator demo.

- **FlatList / SectionList** · Both ship with React Native. The demo uses the same row renderer with and without section headers.
- **[PagerView](https://docs.expo.dev/versions/latest/sdk/view-pager/)** · Tested in Expo Go with 9.0.7. Check [architecture requirements](https://github.com/callstack/react-native-pager-view) for older projects. ScrollView can page a few equal-width cards.
- **[Slider](https://docs.expo.dev/versions/latest/sdk/slider/)** · Tested in Expo Go with 5.2.1. Use `onValueChange` for previews and `onSlidingComplete` for expensive work after release.
- **[SVG](https://docs.expo.dev/versions/latest/sdk/svg/)** · Tested in Expo Go with 15.16.0. Draw simple bars and lines directly. For axes and tooltips, compare [chart libraries](#charts-and-drawing).
- **[FlashList v2](https://github.com/Shopify/flash-list)** · The docs require the New Architecture. Reproduce the bottleneck in a release build, then compare blank areas and responsiveness with identical data.

### Navigation, lists and interactions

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

Replacing `react-native-tab-navigator`, `ListView` or the archived `react-native-swipeout`? [Compare the options above](#choosing-a-component) and record the old behavior before changing dependencies.

- **Upgrades** · Check [supported versions](https://reactnative.dev/versions), [Expo SDK upgrades](https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/) and [native project changes](https://reactnative.dev/docs/upgrading).
- **Releases** · Measure [performance](https://reactnative.dev/docs/performance) in a release build, then test an upgrade over an existing installation on [Android](https://reactnative.dev/docs/signed-apk-android) and [iOS](https://reactnative.dev/docs/publishing-to-app-store).

[Preview the report and source (Chinese)](tools/README.md) · [Download the offline checklist (HTML)](https://github.com/crazycodeboy/react-native-awesome/releases/download/v2026.12/rn-check.html) · [Storage walkthrough (Chinese)](docs/github-popular.md)

The checklist has a Chinese interface. Open the HTML file locally, select your app’s `package.json` and export the checks as Markdown. It reads declared dependencies only and does not upload your project.

## Can you spot the missing data?

An old GitHubPopular build stores two repositories under keys `42` and `7`. An upgrade copies both entries but skips `favorite_popular`. What will the favorites screen show?

### What the code returns

An empty list. [FavoriteDao](https://github.com/crazycodeboy/GitHubPopular/blob/6579440ee8748991be9baee3e5491ae5a4a6773b/js/expand/dao/FavoriteDao.js#L71-L97) looks up the index before fetching the entries. No index means no lookup. Test with a copy of the old data, offline, and check the order again after restarting.

## More from CrazyCodeBoy

Explore [React Native notes](https://github.com/crazycodeboy/RNStudyNotes), [project tutorials](https://www.geekailab.com/tags/#React%20Native) and [mobile development courses](https://www.imooc.com/t/4951150/courses) in Chinese.

[Follow CrazyCodeBoy](https://github.com/crazycodeboy) for React Native source walkthroughs and hands-on examples.

## Community milestones

<p align="center">
  <a href="https://github.com/crazycodeboy/react-native-awesome/commit/942a0ef7f10e8d771acf87472aa978f20e1d2505"><img src="docs/art/since.svg" width="32%" alt="Since 2016 · First commit"></a>
  <a href="docs/topic-stars.md#english"><img src="docs/art/stars.svg" width="32%" alt="1,813 Stars · How we counted"></a>
  <a href="https://github.com/crazycodeboy/react-native-awesome/forks"><img src="docs/art/forks.svg" width="32%" alt="404 Forks · Repository forks"></a>
</p>

🏆 **Top 0.5% by stars in the GitHub `react-native` topic**

In December 2026, this collection ranked **288th** among 70,130 public, non-fork repositories in the topic. [How we counted](docs/topic-stars.md#english)

- **Community guides** · [Programmer Book](https://github.com/abc-club/programmer-book/blob/e8e5727b60313e8384c36fb6f0df2d205a81e3c0/HYBRID.md?plain=1#L40) and [React Native Rolling Examples](https://github.com/joggerplus/ReactNativeRollingExamples/blob/c512900427b89dfea9d15137d9a84515c6d171a5/react-native_Study_List.md?plain=1#L25) both list this collection as a React Native resource.
- **Research** · A 2023 [study of GitHub workflows and security policies](https://arxiv.org/abs/2305.16120) included this repository in its [React Native sample](https://github.com/jayala-29/svm2023-artifacts/blob/12c6e4e44ee677bcb3fdac43ba2cf6b1162f1fba/top-overall-and-trending-topics/1000-repos/React-Native-repos.txt#L212).

💛 [Thanks to our contributors](https://github.com/crazycodeboy/react-native-awesome/graphs/contributors) · [Suggest a resource (Chinese)](CONTRIBUTING.md) · [↑ Back to contents](#start-here)
