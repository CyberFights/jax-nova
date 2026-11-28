# Jax Nova — iOS app (iPhone / iPad)

The `public/` front end from CyberFights/jax-nova (commit `1128656`, main),
packaged with Capacitor 7 for iOS. Bundle ID `com.cyberfights.jaxnova`,
version 1.0.0 (build 1). Mic permission is declared; the reactor icon is
in the AppIcon set.

## What is in this folder

- `www/` — exact copy of the repo's `public/` at the commit above:
  `index.html`, `css/hud.css`, `js/app.js`, `js/audio.js`, `js/hud.js`,
  `js/reactor.js`, `js/stage3d.js`. No repo code was changed.
- `capacitor.config.ts` — app ID/name, `webDir: 'www'`, `server.url`
  preset to https://jax-nova-production.up.railway.app/ (verified live
  2026-11-28: `/api/health` ok, `locked:true`).
- `ios/` — the generated Xcode project (`ios/App/App.xcworkspace`).
  `Info.plist` carries `NSMicrophoneUsageDescription` and
  `NSSpeechRecognitionUsageDescription`.

## The honest limits — read before installing

1. **No IPA can be compiled on Linux.** Xcode only runs on a Mac, so
   there is no `.ipa` in this delivery. The IPA comes out of the macOS
   GitHub Actions workflow (`build-ios-jaxnova.yml`, delivered next to
   this folder — copy it to `.github/workflows/` in the repo).
2. **The live server is access-locked.** The chat, brain, skills,
   weather/news and ElevenLabs voice all live on the Node server
   (`server/server.js`, `/api/*`). The deployed server at
   https://jax-nova-production.up.railway.app/ answered `/api/health`
   with `locked:true` and `/api/capabilities` with `requiresCode:true`
   on 2026-11-28, so the app opens on the access-lock screen: enter
   an operator name and the access code set on Railway (`JAX_ACCESS_CODE`)
   to unlock it. No code is stored in this project.
3. **"Hey Jax" wake word will not work on iPhone.** iOS WKWebView /
   Safari do not expose `SpeechRecognition` / `webkitSpeechRecognition`,
   which the wake word and browser voice input depend on. The app
   already detects this and says "wake word needs Chrome or Edge —
   typing still works." Mic permission + typed commands + spoken
   replies (`speechSynthesis`) are what work on iOS. A native speech
   recogniser (e.g. Apple's Speech framework via a Capacitor plugin)
   would be a separate build, not this wrapper.

## Getting the IPA (free, no Apple Developer account)

1. Copy this whole `ios-app/` folder into the repo root
   (CyberFights/jax-nova).
2. Add `build-ios-jaxnova.yml` as
   `.github/workflows/build-ios-jaxnova.yml` in the repo.
3. Commit + push both, then run the workflow manually from the
   Actions tab — it builds the IPA and the simulator zip and publishes
   them to a GitHub Release under the tag you type (default
   `ios-v1.0.0`). Pushing a tag like `ios-v1.0.0` does the same thing
   automatically. The repo's existing `ci.yml` does not trigger on
   tags, so this will not fire the Docker CI job.
4. Download `JaxNova-ios.ipa` from that release (also in the run's
   artifacts).

The IPA is unsigned. Install it on a real iPhone with AltStore (or
Sideloadly) using a free Apple ID — it re-signs with your Apple ID.
Free Apple IDs get a 7-day certificate, so refresh weekly in AltStore.
The simulator zip in the same run is for the iOS Simulator on a Mac.

### Pointing the IPA at a different server

The server URL is already preset to
https://jax-nova-production.up.railway.app/ — the workflow's
**Server URL** input defaults to the same URL and overrides it when
filled in. Locally, the same override works:

```sh
JAX_SERVER_URL=https://jax-nova-xxxx.up.railway.app npx cap sync ios
```

## Local development (needs a Mac)

```sh
npm install
npx cap sync ios
npx cap open ios   # opens ios/App/App.xcworkspace in Xcode
```

After changing `www/`, re-run `npx cap sync ios` (it copies `www/` into
`ios/App/App/public/` — verified: bundled `index.html`/`app.js` md5s
match `www/`). Re-apply nothing: the icon and `Info.plist` permissions
live in `ios/` and survive a sync.

## TestFlight / App Store (paid route)

That needs the Apple Developer Program ($99/year), the App ID
`com.cyberfights.jaxnova` registered, a distribution certificate and
provisioning profile stored as GitHub secrets, and the archive step
run with signing enabled instead of `CODE_SIGNING_ALLOWED=NO`.
