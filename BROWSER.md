# Hackmera browser tools

These instructions cover the desktop browser tools and camera software in this repository. For the phone app and its camera extension, follow the [Hackmera for Android guide](https://github.com/ctrlaltjakub/hackmera-android). The two projects have different hardware support and installation procedures. Avoid mixing their installers, settings and updates.

## Run locally

Use Node.js 22.12 or newer. From the root of this repository, run the following commands.

```sh
npm ci
npm run dev
```

Open the local address printed in the terminal in desktop Chrome or Chromium. Keep the terminal open while using the tools. Press Ctrl+C to stop the server. Your photos, videos and local firmware files stay on your computer. Each browser profile and local address has its own saved simulations and drive permissions. Export a simulation as a PNG to move it to another library.

- **Film simulations** lets you try the sample photo without connecting a camera. You can also develop compatible RAW photos, draw icons and export individual simulations.
- **Gallery** opens photos and videos from a card or backup. You can browse a timeline, inspect recorded settings and download originals.
- **Settings** lets you choose which original filters appear beside your film simulations. Link a compatible camera to review and sync your changes.
- **Overview** reports the linked camera’s startup status, offers backups and lets you start a card update. Updates require your approval.

See the [desktop test checklist](TESTING.md). Use the corresponding tab in your local session for each step.

**SP140A defaults.** Extra Detail is on for Normal and film simulations. The camera saves JPEGs only until you choose **Photo Format → RAW + JPG**. Existing saved choices take priority.

**Experimental hardware support.** We tested installation on three SP140A cameras. On one of them we verified USB-C installation of the v008 loader, recovery to the public v008 firmware, switching simulations, five RAW + JPEG pairs and five JPEG-only captures. Two consecutive high-detail shots used a 960 × 720 source, saved 1440 × 1080 JPEGs with their simulation records and left the RAW folder unchanged. The card capacity matched the host’s measurement. The later camera family still needs hardware testing.

## Compatibility

| Factory reference | Sensor family | Status |
| --- | --- | --- |
| [v008_test](https://github.com/the-dumping-grounds/charmera-firmware-v008_test) | SP140A | Extension and experimental RAW + JPEG |
| [v012](https://github.com/the-dumping-grounds/charmera-firmware-v012) | OV9732 | Simulation only. Standard JPEG, film simulations and controls. RAW and extra detail unavailable |
| [v006](https://github.com/the-dumping-grounds/charmera-firmware-v006) | SP140A | Recognised as a file. No exact patch for this build |

Use an original, unedited JPEG for a sensor family hint. A positive match cannot distinguish the two early builds. Missing metadata, a logo, a USB name or the printed firmware version cannot establish that the camera uses the later sensor. Stop if uncertain. A reference file check confirms only which file you selected. It cannot identify the software inside the camera.

## Installation and recovery

> [!WARNING]
> **Installing Hackmera can brick your Charmera.** We’ve tested installation on three cameras, all with the same hardware version (SP140A with v008). Even on this hardware, your camera could stop working permanently. We’ve only tested OV9732 (v012) in simulation. Restore requires a working camera updater.

The **Install** tab shows all six steps on one timeline. You can read ahead before connecting anything.

1. **Connect your Charmera.** Insert a microSD card and plug in USB-C. Choose **Connect camera** and select the top folder of the drive, one level above `DCIM`. This lets the app read the folder again after startup. All checks run locally.
2. **Identify your camera.** If the card has no installation record, the app looks for an original JPEG. Confirm that you took it on this camera running Kodak software. You can also choose an unedited JPEG from a backup. Only select a sensor manually if you have identified it independently. The wrong sensor driver can freeze Photo or Video.
3. **Download the Kodak firmware to hack it.** Get the matching software from GitHub or open a saved .bin file. Hackmera checks the downloaded file against a known fingerprint and checks the program separately. You don’t need a personal firmware backup. Never copy a raw firmware download to the card. A 2 MiB image can overwrite the start of the chip.
4. **Back up and fully charge.** Choose **Back up photos and videos** to save only JPEGs, RAW photos and videos to a local ZIP. Check the download. Back up any photos still inside the camera separately. Installation keeps the camera’s date and time, resets other settings and may change special-edition artwork. Losing power during installation can leave the camera unable to start.
5. **Transfer Hackmera.** Choose one method.
   - **Direct transfer** is selected when Chrome can use the camera drive you chose in step 1. Keep USB-C connected, click **Copy Hackmera to camera** and allow changes if Chrome asks. Hackmera checks the drive, copies and verifies each file, then writes and checks the single `JH_…bin` update last. After a previous restore, it saves the settings and startup log it replaces in a separate folder on the card. No previous Hackmera install or link is needed.
   - **Manual ZIP** is available by choice and appears automatically for read-only access. Choose **Download installer ZIP** and extract it on your computer. Move any old Hackmera files and updates off the card first. Leave your photo folders alone. Copy the extracted files beside `DCIM` with their names unchanged. Expect `HACK.BIN`, `HACKMERA.DAT` and one `JH_…bin` update. Only direct transfer can check the files on the card.
6. **Start the update.** Wait for the direct copy to pass verification or for your manual copy to finish without errors. Once your computer finishes writing the files, unplug USB-C. Leave the card inside and power on. Keep the camera untouched until Upgrade reaches 100%. Hold Power for about two seconds to turn off, then restart.

To confirm on the camera, open **Date & Time** and scroll past **Set Date**. Seeing **Startup Mode** (called **Start In** on older versions) means Hackmera is running. Plug USB-C back in. With folder access, the app opens **Overview** automatically once the camera confirms it loaded the new version and settings. The check runs while the tab is visible and can resume after a reload for up to 24 hours. Choose **Stop checking** to cancel it. If Chrome needs permission again, choose **Allow folder access**.

**Camera clock.** Direct transfer and newly generated installer ZIPs leave the camera’s clock running, even if you prepare the files long before installing. Regular card updates also keep the clock. If the time is already wrong, correct it in **Date & Time**. The app never copies your computer’s time or time zone. Clock retention has been tested in simulation on both supported builds.

Detection is read-only. In **Overview**, choose **Link camera → Link this camera** and allow edits to start syncing. Hackmera removes the completed `JH_` installer after verifying it. If an update stays on the card, check what it is before syncing.

### Restore Kodak software

The **Restore** tab works while the camera can still run its updater. A power failure during the update can require [hardware recovery](https://github.com/daemond-dev/charmera-toolkit/blob/main/docs/02-RECOVERY.md). Starting without a card skips the extension for one session. The small loader stays in internal memory. Use only a trusted card, since the loader executes HACK.BIN.

Both methods download the matching public Kodak software from GitHub and verify it locally. You only need the camera drive for direct transfer. Restoring resets settings, including the date and time, and may change special-edition artwork. It leaves the photos and videos on the card in place.

1. **Identify your camera.** Link the drive or read the card and confirm its last Hackmera startup belongs to this camera. You can also choose an original JPEG taken before installation. Stop if the results disagree.
2. **Fully charge your camera.** Confirm the battery is full and you understand that restoring resets camera settings.
3. **Copy Kodak software.** Use one of the following options.
   - **Direct transfer.** On a linked drive, choose **Copy Kodak software to camera**. Hackmera prepares and verifies the Kodak file and the small program that starts the restore, then releases the saved link. Wait for confirmation that both files passed the check.
   - **Manual ZIP.** Choose **Download Kodak restore ZIP** and extract it on your computer. Move any old `JH_` or `HMXFER.DAT` files off the card first. Copy `HACK.BIN` and the single `JH_…bin` file beside `DCIM`, replacing the old `HACK.BIN`. Keep both names as supplied. Wait for copying to finish. You can optionally choose **Check files on card**. To keep the original file separately, choose **Save original Kodak .bin** after downloading the ZIP.
4. **Start the restore.** Once your computer finishes writing both files, unplug USB-C and leave the card inside. Chrome can read back a file while your computer still has changes waiting to reach the card. Turn on the camera and wait for Upgrade to reach 100% without pressing anything. Hold Power for about two seconds to turn off and restart.
5. **Check the Kodak menu.** Look for only date, time and format in Settings. Check Photo and Video. Confirm in the app that Kodak software is back.
6. **Remove the restore files.** Plug USB-C back in. After a direct transfer, choose **Remove both files**. Hackmera checks the card ID and both files before removing them. For the manual ZIP, remove the exact `JH_…bin` file shown in step 6 first, then `HACK.BIN`. Leave every folder and other file alone. The pending restore can block a new Hackmera installation. If you already closed the tab, open Restore and choose the camera drive to check for leftover restore files.

**If the Upgrade screen never appears**, keep the files on the card. A normal-looking menu alone cannot establish that the camera was restored. Open Restore and choose **Check camera card** under **No Upgrade screen?**. An interrupted write can leave a zero-byte file with the correct name. The app can remove that empty file after you choose the same drive and grant write access. Back up your files, check the card for filesystem errors, then retry. Stop if the software and sensor disagree.

## Controls

- Open **Date & Time** and use the arrows to go past **Set Date**. Press the shutter to change and save each camera setting. Format remains last. The shortcut is **hold Up in Photo**. In the shortcut, tap Play for the next row, use the arrows to change values and press the shutter to save.
- **Startup Mode** chooses Menu, Photo or Video. **Remember last filter or film simulation** restores the last selection when the camera starts.
- **Startup Sound** and **Shutdown Sound** control audio. If Startup Sound shows **Locked On**, the sound plays before the camera reads its settings. You can enable **Play startup sound after card loads** during installation to control that sound later. Replacing audio clips also requires installation.
- In Photo, cycle through enabled original filters and up to 16 film simulations with the arrows. Their 16 × 16 icons share the factory filter position. Tap Play to open the gallery. The stock video mode is retained. Continuous video lighting is disabled pending thermal and power testing.
- **Photo flash.** Hold Play to cycle through Auto, On and Off. A bolt with A means Auto, a plain bolt means On and a crossed bolt means Off. With the date stamp on, the bolt moves below the calendar in Normal and may disappear with a filter or film simulation. Each change briefly displays **FLASH AUTO**, **FLASH ON** or **FLASH OFF** at the top of the screen.

### Delete a photo or video

1. In Photo, tap **Play** to open playback. Use the arrows to find the photo or video. Stop video playback first.
2. Look for the trash icon with **HOLD ▶ 2S** at the lower left. Hold **Play** for about two seconds.
3. Choose the **current file** and confirm. Check the choice before confirming. **Delete All** is a separate Kodak command that affects the gallery.

For one photo, Hackmera first lets Kodak delete the selected JPEG. If that succeeds, it checks the saved capture record against the JPEG size and the matching DNG’s header and settings. It removes the verified DNG and the matching capture record. If the DNG is already gone, the JPEG still deletes. If the pair cannot be verified, the DNG stays on the card. Deleting a video leaves photos with the same number alone. This pairing applies only to **Delete Current**. Deleting a JPEG on a computer or using **Delete All** does not run this check.

The [Kodak manual](https://petapixel.com/assets/uploads/manuals/kodak/kodak-charmera-manual.pdf#page=5) describes the original Play gesture. Paired deletion requires the 0.2.6 or newer card module. The on-screen hint requires 0.2.7 or newer. Tests on both builds follow the camera’s playback display path and use disposable files to check paired deletion.

## Connecting after installation

1. Start the camera with the card inside, wait for the menu and plug in USB-C. In desktop Chrome, open **Install → Already installed? Link camera → Choose camera drive**. Select the folder containing `HACK.BIN` and `DCIM` and allow edits. If Chrome offers to remember access, you can grant it for future visits.
2. **Overview** shows the last startup version, the software on the card and any pending update. Linking writes a random identifier in `HMLINK.ID` and remembers the folder in this Chrome profile. The app recognises the card, even if another drive later gets the same name. Use **Overview → Disconnect** to pause the connection and keep your saved link. Wait for transfers to finish before unplugging USB-C. You can choose **Reconnect** or plug it back in after a restart. To remove the saved link from this browser, choose **Card → Disconnect and forget card**. The identifier stays on the card.
3. If a new version is available, click **Update Hackmera** to review the update. You can choose **Update later** before installing. On an up-to-date camera, use **Back up photos and videos** whenever you want a media ZIP.
4. To change settings, open **Settings** or **Film simulations**. Under **Sync to card**, review the old and new values and which film simulations to keep. Choose **Write and verify**. Hackmera checks the settings file and whether the drive still accepts writes. Wait for your computer to finish writing, then unplug USB-C and restart. Reconnect to confirm the camera actually loaded the settings and simulations.
5. On a linked camera that reports its settings at startup, **Waiting for camera confirmation** means the app has checked the copy and is waiting for the camera to report what it loaded. If **Check sync** appears, the card returned with a different settings file. Back up your files and check the drive for errors before retrying. The app keeps the browser library and never retries a write automatically.

### Follow an update in Overview

1. **Back up photos and videos.** Download a ZIP of the JPEGs, RAW photos and videos on your card. Open the ZIP to check the contents. Chrome may ask where to save a large ZIP. If the card has no media, the guide skips this step.
2. **Install update.** Click **Install update** when you’re ready. Keep USB-C connected while Hackmera checks the card, writes the new software and verifies it. If files changed after the backup, refresh the card and start again.
3. **Disconnect USB-C.** Once your computer finishes writing the update, unplug USB-C. Leave the card inside. The guide advances when the camera disconnects.
4. **Restart and reconnect.** Turn on the camera with the card inside. Wait for the usual menu or photo screen, then plug in USB-C. The guide shows **Update complete** once the linked card's startup record and software confirm the new version. Select **Done**.

### Copy original photos back to the camera

In Overview, open **Full backup and photo recovery**. Choose **Create full backup** for a separate, verified folder containing your media, shot records, preferences, simulations and card software. It includes a `backup.json` record for copying originals back. This optional tool works independently of software updates.

Select **Copy photos back** and open a dated full backup made with this card. Choose the missing items you want. The app checks their contents against the backup record, includes matching RAW and filter records, and verifies the copies on the camera. It skips numbers already used on the card. Only camera-named media from verified backups is offered. Older backups without file checks remain available for manual recovery.

### What gets updated

While the app is visible it checks the saved folder for the card and checks for releases on connection. It checks again every 15 minutes while idle. These checks only announce available releases. You start each update yourself. [Chrome may request folder access again](https://developer.chrome.com/docs/capabilities/web-apis/file-system-access). The app only updates known older versions of the card software for the matching hardware. It leaves internal firmware, restores, unfamiliar software and unrecognised update files alone.

Only **Install update** replaces `HACK.BIN`. The app checks the new file and leaves your settings, film simulations and media in place. On the next connection, the startup log confirms which version and settings loaded.

### If Chrome cannot open the drive

[Chromium blocks direct folder access under `/run`](https://chromium.googlesource.com/chromium/src/+/main/chrome/browser/file_system_access/chrome_file_system_access_permission_context.cc), including common Linux USB locations. The “system files” warning can refer to the location. Use your system's Disks utility to give the camera drive a dedicated empty folder inside Pictures, separate from your photo backups. Choose that folder when linking.

If Chrome blocks the drive, use **Open folder once** on Linux or **Open read-only instead** in the link dialog. Chrome may call this “Upload”. Your files stay on your computer. This gives the app a one-time view of the files. After installation, choose **Check installed camera** and select the drive again to open Overview. For manual settings sync, choose **Card → Review sync → Download card files**, extract the ZIP, copy its contents next to DCIM and wait for copying to finish. Unplug USB-C, reconnect and choose **Verify copied files**.

## Gallery and settings

The app checks the latest successful startup in HACKLOG.TXT, the card module and the checked configuration. The build label identifies the intended sensor family. A card moved to another camera can still contain the previous camera’s records. If there are no installation markers, the app checks the first 1,424 bytes of one JPEG and asks whether it was taken on factory firmware.

**JPEG and RAW.** In **Gallery**, choose **Timeline** to group photos by the date recorded by the camera. Pick a day, reverse the order or search by filename. RAW files use the paired JPEG’s date. Missing or invalid dates appear under **Date unknown**. An incorrect camera clock can put photos on the wrong day.

Use the arrows to move between files. Zoom and drag, switch between paired shots, download the original or open a RAW file in the editor. If a JPEG has a saved simulation but no RAW, you can try the settings on the sample. The app reads simulation data from a DNG or a small capture record in `HMETA`. It checks the record and JPEG length before showing the filter. Some camera metadata can contain placeholder values.

In **Gallery** and **Film simulations**, the rotate button beside zoom turns the photo 90° clockwise. The angle follows the shot when you switch between its JPEG and RAW or open it in the editor. Opening another photo resets the view. Original files and JPEG downloads keep their original orientation.

**Videos.** Choose **Videos** to play the Charmera’s AVI recordings locally, with pause, seeking, mute and fullscreen. The player follows the timing in the camera’s video index, including repeated frames. Tested with a 1440 × 1080 Charmera recording with mono audio. The camera can store a fixed date inside the clip, so the timeline labels videos by **File modified**. Copying or editing a video can change that time. Other MP4 and MOV files depend on Chrome’s built-in playback support. You can still download the original if a preview fails.

**Original filters.** Connect a camera running Hackmera and open **Settings → Original filters** or **Film simulations → Original filters**. Hide or show any original filter except Normal, which stays available as the fallback. Review your changes with **Sync to card**, then restart the camera.

**Settings** loads preferences from the newest intact HMST0.DAT or HMST1.DAT that matches HACKMERA.DAT. Reconnecting keeps local edits and reads the remaining values from the camera. Choose **Reload settings** to discard those edits. A changed configuration carries forward the selected simulation and starts a new preference history.

The app labels the most recent recorded battery sample with its photo. It estimates free space using visible files and the capacity recorded at startup or entered through **Card**. Remaining shots are always estimates based on recent JPEG sizes and the RAW setting.

## Film simulations

**On camera → Manage** exports any single stored simulation as a PNG or removes a selection. You can undo removal marks before applying them. This path changes only HACKMERA.DAT, preserving other simulations and the most recent saved camera preferences. Removing the active simulation selects Normal. With read-only access, download the revised file, replace the copy on the drive and verify it by reselecting the card. The browser library is retained. A verified removal disables automatic inclusion of matching local copies. **Sync to card** separately lets you review additions, replacements and removals together with the other settings.

Try-X 400 is the single example. Use the eye button for inclusion in sync and the pixel editor for artwork. **Export this simulation** saves only the current simulation, including its icon and adjustments, in one PNG. Drop the PNG back into the editor to reload it. The original filter switches appear once the app reads a verified Hackmera card. Hold Space to compare.

To save the edited photo, choose **Download JPEG** above the preview. It saves the entire 960 × 720 or 800 × 600 image with the current adjustments, even when zoomed in or comparing with the original. The filename includes the photo and simulation names. The source file stays untouched.

Use the curved arrow beside a value to reset that setting alone, or double-click its label. Each of the 55 sliders returns to zero and grain size returns to Fine. **Reset all** sets every adjustment to neutral. **Undo** and **Redo** work for either kind of reset. In the icon editor, the preview shows the name as it fits on the camera. You can undo a brush stroke, icon import or clear, and use the arrow keys with Space and Delete to draw.

**Sync to card** shows what will be added, kept, updated or removed. Review this list before saving. To preserve the camera’s other simulations and settings, connect its card first. **Prepare card files manually** replaces those settings and simulations without reading the card. Only use this option when you already know which Hackmera version is installed.

Basic and Advanced offer 56 adjustments including tone curves, channel balance, split toning, colour mixing in eight ranges, texture, edge softness, sharpening and noise reduction. Exposure changes the development in thirds of a stop. A negative sharpening value softens edges. Noise reduction smooths fine texture and mild colour speckle before grain is added.

The grain process uses a fine noise component and spatially correlated clusters with a stable pattern per source image. Coarseness changes how neighbouring samples relate. Intensity tapers near black and white. The filter keeps just one row of running values, or 1,920 bytes at the maximum development width. Normal uses no added grain.

## RAW and preview

On v008, **Extra Detail** selects the source resolution and **Photo Format** controls whether the camera writes a DNG. The output stays 4:3 at 1440 × 1080. The gallery shows the actual JPEG source size when a capture record is available.

The high-detail JPEG needs the same raw sensor frame as the DNG, even with DNG saving disabled. The SP140A capture code and memory locations have been tested on v008. The OV9732 sensor in v012 uses a different capture process. Adapting and verifying that process is still open.

| Extra Detail | Photo Format | Normal and film simulations |
| --- | --- | --- |
| On | JPG (default) | Develop the centre 960 × 720 crop in memory, save the JPEG and release the sensor frame. |
| On | RAW + JPG | Develop the same crop and keep the full sensor frame as a DNG. |
| Off | JPG | Use the factory 800 × 600 image for faster JPEG-only shooting. |
| Off | RAW + JPG | Develop at 800 × 600 and keep the full sensor frame as a DNG. |

Original filters and frames use an 800 × 600 source. Some original effects are approximated when RAW saving is on. The 960 route needs an extra block of contiguous memory. If it is unavailable the camera falls back to 800. The v012 module uses the factory JPEG path.

Each DNG keeps the full 1280 × 720 plane of 10-bit sensor values and suggests a 960 × 720 centre crop. When both files are saved, the DNG and JPEG come from the same exposure. The factory capture task still runs for filenames and gallery bookkeeping. Its later image is replaced before JPEG compression. A failed operation may leave an incomplete pair. Check DCIM and RAW before deleting either file.

**To shoot RAW on an SP140A camera running Hackmera**, insert the card before turning on the camera. Open **Date & Time** and scroll past **Set Date** to **Photo Format** (8/17). If it shows **JPG**, press the shutter once to select **RAW + JPG**. Return to Photo, take a picture and wait for it to save. Then connect the camera. The `.DNG` file is in the `RAW` folder.

A Hackmera DNG can carry its development width, simulation name and all 56 adjustments in the TIFF ImageDescription field. Choose **Use recipe** to recover the settings even when a simulation was later changed or deleted. The gallery retains the original grain process for earlier 16-control DNGs. Importing those settings into the editor uses the new grain process. Names on the camera are abbreviated. Export a PNG to retain the full name and icon.

In **Film simulations**, choose a Charmera RAW file, drop it on the canvas or select **Latest RAW from card**. Use **Preview source** above the image to switch files. **Try sample JPEG** lets you explore the controls without a camera. The sample is already processed and can only give an approximate preview.

The editor reads compatible single-strip Charmera DNGs, R10 and RF16 files. RAW processing uses the same C code in the browser and camera for custom film simulations. Final JPEG compression, display scaling and device colour can differ. The small LCD uses a faster approximation. The preview automatically uses the size recorded in the RAW file and labels it “as shot”. If the file has no recorded size, the preview uses the current **Extra detail** setting.

### Measured capture times

Two JPEG-only shots per setting on one v008 camera with After Dark and automatic flash. The times end at JPEG completion, before writing the separate settings record and flushing the card.

| Module | JPEG source | First shot | Second shot |
| --- | --- | --- | --- |
| 0.2.1 | 800 × 600 | 0.98 s | 1.00 s |
| 0.2.2 | 960 × 720 | 1.80 s | 1.79 s |

High detail added about 0.81 s on average in this small test. Lighting, subject, card speed and software version can affect timing. Turn off Extra Detail and select JPG when quick successive shots matter more.

In a separate RAW + JPEG test with the same simulation, RAW development took 1.07 s at 800 and 0.48 s at 960. Elapsed time from shutter through DNG save was 2.97 s and 3.84 s respectively. These are individual shots. The 960 route skips a resizing step during development and processes 44% more pixels when applying a simulation.

`RAWPAIR.TXT` separates preparation, development, simulation, JPEG plus capture record, and DNG verification and save. Its total excludes writing the log and the final storage flush. JPEG-only shots leave this log and existing DNGs untouched. The JPEG viewer’s **Shutter to JPEG** measures through the camera’s JPEG completion callback, before the separate settings record and DNG write. Older records omit this time.

## Development

The local browser build includes compiled extension modules and a WebAssembly build of the shared image code. It contains no vendor firmware.

```sh
npm ci
npm test
npm run build
npx playwright install chromium firefox
npm run test:browser
npm run test:editor
npm run test:timeline
npm run test:card
node tests/browser-support.mjs
node tests/direct-browser.mjs
node tests/video-browser.mjs
```

To rebuild the camera files, use Python 3 and the Arm GNU embedded toolchain (tested with GCC 12.2 and binutils 2.40). For the browser engine, use Zig with its C frontend or Clang with a wasm32 linker.

```sh
npm run firmware
bash tools/wasm.sh
```

Optional instruction-level tests require Python Unicorn 2.1.4 and local checkouts of the two supported reference repositories under .research/repos using their names from the table. The flash model additionally uses the [EX RAW+ updater emulator](https://github.com/Jcscape/charmera-ex-raw-plus/tree/74d0c3e6d0557e41f9b9530e6130e9a59f4300b6) under .research/repos/charmera-ex-raw-plus. Review external code before running it.

```sh
npm run firmware
python3 tests/card_flush.py
python3 tests/camera.py --flash-model
python3 tests/clock.py
python3 tests/parity.py
python3 tests/jpeg_only.py
python3 tests/detail.py
python3 tests/configuration.py
python3 tests/settings_lcd.py
python3 tests/playback.py
node tests/pack-local.mjs
node tests/install-direct.mjs
node tests/staged-install.mjs
node tests/first-boot.mjs
node tests/linux-install.mjs
node tests/install-browser.mjs
node tests/restore-browser.mjs
node tests/restore-direct.mjs
node tests/backup-browser.mjs
node tests/link-browser.mjs
node tests/update-notice.mjs
node tests/sync-browser.mjs
python3 tests/detail.py --direct
```

Direct installation tests use disposable Chromium storage on Linux. They simulate Windows and macOS permission flows. Testing with real drives on both systems is still needed. The link and direct restore tests use isolated browser storage and historical modules from Git commits `db1ab7d` (0.2.4) and `ad4ea7a` (0.2.3). Before releasing a new version, record the previous published card module hashes for each hardware target in `firmware/releases.json`. Build both targets together. Test that the new release recognises earlier versions and refuses mismatched hardware.

These tests exercise the real compiled ARM extension, firmware routines and browser engine. A simulator supplies storage, sensor data, display buffers and timing. It checks fallback, keys, settings, flash decisions, a complete DNG strip, cable detection, install and recovery. Synthetic test pixels have no optical or colour calibration significance.

The last test builds a temporary simulator-only variant. On v008, the task at 0x6df60 normally sets a second capture request through 0x6c204 after the native JPEG setup. For an eligible RAW frame the experiment enters frame completion directly. It counts calls to the request routine, compares the entire scaler input against the browser and checks that JPEG-only mode still requests its sensor frame. The distributed card modules exclude this experiment. Real sensor timing, interrupts and gallery completion still require physical validation.

## Credits and licensing

Original work on these browser tools and their camera extension uses the [0BSD licence](LICENSE). The loader, SDK, parts of the build tools, RAW request sequence and supporting code derive from [Charmera EX RAW+](https://github.com/Jcscape/charmera-ex-raw-plus/tree/74d0c3e6d0557e41f9b9530e6130e9a59f4300b6), [Charmera EX](https://github.com/99z/charmera-ex) and [Charmera Film Mods](https://github.com/Hyperlite-Media/charmera-film-mods). Their MIT and 0BSD terms are preserved in [firmware/NOTICE](firmware/NOTICE). Thanks to [Charmera RAW](https://github.com/filmicgaze/charmera-raw) for format research and [Charmera Print](https://github.com/yeahdef/charmera-print) for documenting USB mode transitions.

The sample [photograph by Adrian Kusznirewicz](https://unsplash.com/photos/orange-vintage-car-parked-under-palm-trees-DBBNCKcfwsw) is used under the [Unsplash licence](https://unsplash.com/license). The [third-party notices](web/public/NOTICE.txt) cover distributed software and fonts. Vendor firmware, images, sounds and trademarks belong to their respective owners. Hackmera is independent of Kodak and GeneralPlus.
