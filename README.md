# Hackmera for Android

**[Download Android APK](https://github.com/ctrlaltjakub/hackmera-android/releases/download/0.1.0-alpha12/Hackmera-0.1.0-alpha12.apk)** · [Android app and user guide](https://github.com/ctrlaltjakub/hackmera-android) · [Verify the download](https://github.com/ctrlaltjakub/hackmera-android/blob/main/docs/RELEASE.md#verify-the-apk)

Hackmera is an Android app for the Kodak Charmera. Install the APK on a phone running Android 8 or later. To connect the camera, leave the microSD card inside, use a USB data cable and choose the camera drive when Android asks. The phone must support USB host mode.

## What you can do

**With the original Kodak software**, you can browse photos and videos, back up your card and design film simulations without changing the camera.

- **Gallery** shows one timeline for the camera and phone. Matching files appear once. Import originals, mark favourites, rotate photos and choose which copies to keep.
- **Phone gallery sync** shares JPEGs and videos with your phone’s gallery while keeping RAW files in Hackmera. If a copy fails, review the affected file and the suggested fix in Settings.
- **Films** lets you adjust colour, tone and grain, draw a pixel icon and share a film simulation as a PNG. Develop compatible RAW files into JPEGs without changing the originals.

**With the optional camera extension**, you can shoot RAW and JPEG from one exposure, use up to 16 film simulations alongside the original filters, sync camera settings and control the camera from a live preview on your phone.

> [!WARNING]
> **Changing the camera’s internal software can permanently disable it.** The Android installer targets only the SP140A sensor with display ID `0x9109`. On a camera running Kodak software, the app cannot confirm both parts before rewriting the internal software. First installation on an untouched factory camera remains untested. A card backup protects your files, but it cannot revive a camera that no longer starts. Read the [installation risks and recovery limits](https://github.com/ctrlaltjakub/hackmera-android/blob/main/docs/ORIGINAL.md#experimental-first-installation) before proceeding.

## About this repository

This repository hosts the download page for [hackmera.jakub.computer](https://hackmera.jakub.computer/) and [charmera.jakub.computer](https://charmera.jakub.computer/). The [Android app](https://github.com/ctrlaltjakub/hackmera-android) and [camera extension](https://github.com/ctrlaltjakub/hackmera-firmware) have their own source repositories.

To preview the download page locally, use Node.js 22.12 or newer and run `npm ci`, then `npm run dev:site`. Run `npm run build:site` for the production page and `npm run test:site` to check the layout and links. After publishing, `npm run test:site -- --live` downloads the APK from both domains and checks it against the release checksum.

The [desktop browser tools](BROWSER.md) remain available locally with `npm run dev`. Their [installation and recovery guide](BROWSER.md#installation-and-recovery) applies only to the browser tools. The [repair form](repair/README.md) runs separately.

## Credits and licensing

The [pixel camera logo](landing/public/hackmera.svg) comes from [Hackmera for Android](https://github.com/ctrlaltjakub/hackmera-android/blob/main/art/hackmera.svg) and retains its [PolyForm Noncommercial 1.0.0 licence](landing/public/artwork-license.txt). Original work in this website and the desktop browser tools uses [0BSD](LICENSE). See the [browser and firmware credits](BROWSER.md#credits-and-licensing), [firmware notices](firmware/NOTICE) and [third-party notices](web/public/NOTICE.txt) for other components.

Hackmera is independent of Kodak, RETO and Generalplus. [Support the project on Ko-fi](https://ko-fi.com/G2G4104TZU).
