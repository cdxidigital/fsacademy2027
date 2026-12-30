# Companion apps

These are native shells for the Academy website. Lessons, accounts and payments stay on the site. Each app asks for an 18+ confirmation, then opens Learn, Questions, Prices or Account in the system browser (Chrome Custom Tabs on Android, Safari on iOS). Quick exit clears that confirmation.

The campus address is `https://fleshsesh.academy` in both projects. Change it to the published origin before a store build.

## Android

`apps/android` is Kotlin and Jetpack Compose. `minSdk` 26. `targetSdk` and `compileSdk` are 36, which is the Play requirement for a new phone app as of August 2026.

Open the folder in Android Studio and build an Android App Bundle. Do not commit a keystore. This environment has no Android SDK, so no APK or AAB was produced.

## iOS

`apps/ios/FleshseshAcademy` is SwiftUI. Bundle id: `academy.fleshsesh.companion`. The app does not offer Google or X sign-in itself, so Sign in with Apple is not added here. Account deletion stays on the website, under Account.

A Linux session cannot sign or archive an IPA. On a Mac, create an Xcode app project (iOS 17+), add these Swift files and the asset catalog, set the bundle id, and archive with your Apple Developer account. Replace `AppIcon.png` with a 1024×1024 icon before submission. The file in the catalog is the 512px brand mark.
