# DoneAt 4.0 captures

Homepage and download-page media for DoneAt 4.0, one folder per hall locale
(`zh-HK` uses the `zh-Hant` capture).

- Source: the iOS 4.0 App Store screenshot captures (`raw4/{iphone,ipad,watch}/{store-locale}/*.png`),
  taken from the app with the store-screenshot fixture: sample shifts, sample
  pay and sample records only. No real salary amounts or real records.
- Build: `V4_MEDIA_SOURCE=/path/to/raw4 node scripts/v4-media.mjs`
  (WebP, iPhone 720 px wide, iPad 1100 px, Watch native 416 px). Widgets are
  cut from the iPhone widget-gallery capture with their corner radius on a
  transparent ground; nothing is redrawn.
- Apple Watch captures are provisional: the corner clock is being reshot
  (store-media work, 2026-12-05). Rerun the script when the final captures land.
- Frames are Apple's (`assets/device/frames/`, `assets/product/watch-frame.png`)
  under the Apple Design Resources license.
