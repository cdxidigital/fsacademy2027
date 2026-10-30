# Android development and design

Use this for a Play app, a Kotlin client, or an Android-specific design review. A responsive site is not an Android app.

## Product shape

- Language: Kotlin. UI: Jetpack Compose with Material 3. One theme, dynamic color only if the brand still reads in both light and dark.
- Edge to edge. Respect status bar, navigation bar, and display cutout. Do not draw primary actions under the system gesture area.
- Touch targets at least 48dp. Type scales with font size. Test the largest font without clipped labels.
- Back: predictive back and a stack that matches what the person expects. A root screen exits. A modal dismisses.
- Offline and process death: assume the process will be killed. Persist drafts. Restore the screen without duplicating a purchase or a submit.
- Permissions at the moment of need, with a rationale. Camera, location, and notifications are separate asks.

## Structure

- UI state in one direction: events in, state out. No business rules buried in composables that also format strings.
- Modules only when a boundary is real (billing, camera, data). Do not split a small app into six Gradle modules on day one.
- Ship an **Android App Bundle** for Play. An APK is for a sideload or a debug install, and it must be labeled as such.
- `minSdk` is a product decision (which phones you will actually test). `targetSdk` and `compileSdk` meet the current Play requirement for the year of release. Look up the live requirement. Do not guess a number from memory.
- Release builds use Play App Signing or a release key held outside the repo. Never commit a keystore or a password.

## Design

- Material is a system, not a skin. Use its spacing and motion, then apply brand color and type.
- One primary action per screen. Navigation: a bar for three to five top-level places, not both a drawer and a bar for the same items.
- Lists load in pages. Images have size bounds. The first screen paints without a spinner that covers the whole app unless the data truly is not there.
- TalkBack: every icon button has a description. Order matches the visual order. Decorative art is ignored.

## Done when

A release candidate installs on a small phone and a large phone, survives rotation and a kill, handles denied permissions, and the Play listing states the real data the app collects. If this environment cannot run the Android SDK, say that and deliver the source, not a fake package.
