# uabc-ios

iOS student app for **[UABC.app](https://uabc.app)**. Not an official UABC product.

App iOS estudiantil de **UABC.app**. No es un producto oficial de la UABC.

This is a Capacitor 9 shell. It opens the live campus web app at `https://uabc.app` in a native WebView, with the student-app splash, icon, and an offline page if the site cannot load. Sessions stay on uabc.app (same login as the website). It does not impersonate the university: the bundle id is `app.uabc.ios`.

## Requirements

- Node.js 20+
- macOS with Xcode 16+ (iOS Simulator or a signed device)
- CocoaPods is not required (Capacitor 9 uses Swift Package Manager)

You cannot archive for TestFlight or the App Store until Diane has an Apple Developer Program account (`$99/year`) and an App Store Connect app record for `app.uabc.ios`.

## Run

On a Mac:

```bash
npm install
npx cap sync ios
npx cap open ios
```

In Xcode, select an iPhone simulator (or a device) and press Run. First SPM resolve can take a minute.

This Windows checkout already contains the Xcode project. `npx cap copy ios` refreshes `www` into the native app. Full `npx cap sync ios` needs macOS because Capacitor 9 creates Swift Package Manager directory symlinks, which Windows blocks.

The `ios/` folder is the native shell. After a Mac refresh, commit `ios/` so others can open it in Xcode. Do not commit `ios/App/CapApp-SPM/symlinks`.

## Branding

- App name: `UABC.app`
- Bundle id: `app.uabc.ios`
- Accent / splash: `#00723f` (same green as the website)
- Offline copy states this is a student app, not an official UABC product

Replace `resources/icon.png` (1024×1024) and `resources/splash.png` if the mark changes, then re-copy into `ios/App/App/Assets.xcassets` or run Capacitor assets on a Mac.

## What this does not do

- It does not rewrite UABC.app into React Native
- It does not talk to Cloudflare or change [uabc-web](https://github.com/UABCapp/uabc-web)
- Store listing, signing, and upload wait on Diane’s Apple Developer account
