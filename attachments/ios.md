# iOS development and design

Use this for an iPhone or iPad app, SwiftUI, or an App Store review. A home-screen web app is not an iOS binary.

## Product shape

- Language: Swift. UI: SwiftUI unless a specific UIKit control is required. One design, not a second app for iPad unless the layout truly changes.
- Safe areas, home indicator, and Dynamic Island. Nothing essential sits in the inset.
- Dynamic Type through the largest size. Dark Mode is a real theme, not an inverted screenshot.
- Haptics are confirmation, not decoration. Reduce Motion removes non-essential animation.
- Navigation: a stack with a visible title and a way back. Tabs only for peer sections, five or fewer.
- Privacy: camera, photos, tracking, and local network each have a purpose string a person can understand. Do not ask to track for an astrology or content app that does not need it.

## Structure

- Features stay small. Views draw state. A separate type owns calculation, purchases, and persistence.
- StoreKit 2 for digital goods. Transactions finish. Restores work. A receipt is verified on a server you control when the entitlement matters. The app does not unlock itself because a button was tapped.
- Background modes only for a job the person can name. Do not add location or audio to stay alive.
- Bundle ID is permanent. Pick it once, reverse-DNS, and do not change it between TestFlight and the store.
- Signing needs an Apple developer account, a provisioning profile, and Xcode on macOS. A Linux or browser session cannot produce a shippable IPA. Say so instead of exporting a zip and calling it an iOS app.

## Design

- Follow the Human Interface Guidelines for navigation, alerts, and sheets. Brand lives in color, type, and content, not in a custom control that hides the system back gesture.
- Alerts are for decisions. A toast is not an error the person must act on.
- The first launch explains the value in one screen, then the product. Do not gate the entire app behind an account unless the product is the account.
- iPad: use the width. Do not stretch a phone column to the edges with huge empty margins, and do not leave a phone layout floating in the corner without intent.

## Review

Before calling a build store-ready, check the current App Store Review Guidelines for payments, user-generated content, and privacy. Account deletion, if accounts exist, is in the app. Sign in with Apple if you offer other third-party sign-in and the guideline still requires it. Verify rather than recite an old clause.

## Done when

The primary flow works on a small phone and an iPad width, Dynamic Type does not clip, a denied permission has a useful state, and any binary claim is backed by an archive built with Apple's tools. Otherwise deliver the Swift source and the limit in one sentence.
