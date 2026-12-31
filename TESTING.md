# Hackmera 0.2.7 test checklist

Run `npm run dev` for the local browser tools. Start with the gallery. You can finish sections 1 and 2 in desktop Chrome or Chromium without changing your camera. For a camera already running Hackmera, go straight to section 3 to test linking, media backups and user-initiated updates.

## 1. Gallery and timeline

- [ ] Open [Gallery](http://127.0.0.1:5173/#gallery). Choose **Connect camera** and select a backup folder that contains `DCIM` and preferably `RAW`. Chrome may call this “Upload”. The app reads the files locally. Keep backups separate from the card you use for installation.
- [ ] **Grid** should show the usual filename order. Choose **Timeline**. Compare the day headings and times beside the filenames with the camera clock shown when you open a photo. Times should stay the same even on a computer in a different time zone.
- [ ] Switch **Newest first** to **Oldest first**. Both the order of the days and the order within each day should reverse. Files without a usable date should remain together at the end under **Date unknown**.
- [ ] Select one date, type part of a filename or photo number and clear the search. Check that the selected day stays active. Return to **All dates**.
- [ ] Open a JPEG. Use the arrow keys to step across a day boundary. Zoom to 100%, drag around, fit the photo again and press Escape. The gallery should return to the photo you just viewed.
- [ ] On a paired shot, use **View RAW** and **View JPEG**. Check the same photo number, day and time. The RAW view should show **Time source** as **Paired JPEG**. A JPEG without a matching RAW should have no pairing button.
- [ ] Rotate a shot 90° clockwise beside the zoom controls. Try fullscreen and zoom. Switch to its paired file and open it in the editor. The angle should follow the shot. Opening a different photo should reset the view.
- [ ] Try the **RAW** tab and the day selector. Check the filter or simulation name against a known shot. Older Kodak photos can have a date without a filter record.
- [ ] If you have more than 80 files, choose **Show more**. The second batch should continue in order without duplicate day headings. Try switching to Grid while dates are loading.
- [ ] Open **Videos**. Check the thumbnail and duration of an AVI clip. Play it, pause, seek to the middle, mute, unmute and go fullscreen. Switch clips or close the viewer and confirm the audio stops. Test **Download original**.
- [ ] With Videos selected, try Timeline. Expect **File modified** instead of the photo capture clock. A copied file can show a different time.
- [ ] Use **Card → Disconnect**. The gallery should clear. Original filters and on-camera simulations should disappear from Film simulations.

The photo timeline uses the clock recorded at capture. An incorrect clock can put photos on the wrong day. Correcting the clock affects future photos. A file's copy time is never used as a substitute.

## 2. Film simulation editor

- [ ] Open [Film simulations](http://127.0.0.1:5173/#films) with the camera disconnected. You should be able to edit locally. Original filters should be hidden in both Film simulations and Settings.
- [ ] **Preview source** should appear in the photo area, with no popup or automatic sample. Check the instructions for **Date & Time → Photo Format → RAW + JPG**. Choose a Charmera DNG or drop one on the canvas. Dropping a JPEG should leave the RAW preview unchanged and explain which file to use.
- [ ] Click **Preview source** above the image. Cancel the popup and check that the photo stays open. Reopen it and try **Latest RAW from card** or **Try sample JPEG**. The sample should be clearly labeled. No USB shooting instructions, webcam option or camera permission prompt should appear.
- [ ] Adjust two sliders. Reset one with its curved arrow. Only that value should change. Use Undo and Redo. Repeat on an Advanced colour channel. Resetting grain size should select Fine.
- [ ] Choose **Try-X 400**, rotate the preview, show the original and zoom in. Click **Download JPEG** above the photo. The saved JPEG should show the entire edited photo at the recorded size in its original orientation. The preview should keep your rotation, comparison and zoom.
- [ ] Try **Reset all**, then Undo. Slider defaults are zero. Reset all produces a neutral image, so Undo is how you return to your previous look.
- [ ] Toggle the original preview, then edit a value. The edited preview should return. Resize the window and open Advanced. **Export this simulation** and **Sync to card** should remain reachable without scrolling the whole page.
- [ ] Create a test simulation. Try a long name, draw an icon, clear it and undo. Check the camera name preview. Export the simulation and import its PNG. Only the chosen simulation should be in that PNG, with its adjustments and icon intact. Remove any test copies you do not want before syncing.

## 3. Get the new menu on the camera

For the next planned installation or update, note the date and time on the camera before connecting. On the first restart, check **Date & Time**. The clock should have advanced by the elapsed time, even if it differs from your computer’s clock. A restore to Kodak software resets the clock.

**If Hackmera is already running**, skip the installation. Start with the camera menu visible, then connect it via USB-C.

- [ ] In Chrome choose **Already installed? Link camera → Choose camera drive**. Select the folder containing `HACK.BIN` and allow editing. In Overview, check the last startup version and hardware. A recognised, completed Hackmera installer should disappear. Keep the camera plugged in during transfers.
- [ ] Scroll below the Overview links to **Using your Charmera**. Check the last simulation on the card against the **Down** shortcut from Normal. With no simulations on the card, the guide should explain how to add one. Check the settings, flash symbols and playback instructions.
- [ ] Compare both examples in **Change the flash**. In Photo, hold Play and release for each mode. With the photo date stamp off, check the three bolts. With it on, look below the calendar in Normal, then try a film simulation. The bolt may disappear, but **FLASH AUTO**, **FLASH ON** or **FLASH OFF** should briefly appear at the top after each change. Return to your preferred flash and date stamp settings.
- [ ] With an update available, click **Update Hackmera** in Overview. Check that the four steps are visible. **Update later** should take you back without copying anything.
- [ ] Reconnect or reload with an update available. Even if an earlier release had permission to update automatically, the old version should stay on the card. Open **Update Hackmera** and click **Back up photos and videos**. Open the ZIP and check that it contains only JPEGs, RAW files and videos. Chrome can ask where to save a large ZIP. No folder grant is needed. The update should still be waiting.
- [ ] **Install update** should only appear once the ZIP is ready or when the card has no media. Click it to start copying the software.
- [ ] After the card update is verified, expect **Disconnect USB-C**. Refresh the tab before unplugging. It should stay on that step without making another backup.
- [ ] When your computer finishes writing the update, unplug USB-C with the card inside. Expect **Restart and reconnect**. Power on the camera and reconnect after the menu appears. For a card software update there is no internal Upgrade screen.
- [ ] Check for **Update complete** and the new startup version. Your pictures, settings and simulations should be unchanged. Click **Done**.
- [ ] In Overview, click **Disconnect** next to the camera name. The app should stay disconnected while the cable is still plugged in. Click **Reconnect** and check the version.
- [ ] For an optional recovery check, open **Full backup and photo recovery**, then **Create full backup**. Choose a folder on your computer. Check the dated folder for your photos, previous settings and `backup.json`. Choose **Copy photos back** and open that dated folder. If the camera still has all the originals, expect no missing photos. No need to remove any photos.
- [ ] Reload the page. The app should recognise the same card or ask to renew folder access. **Back up photos and videos** should still download a ZIP when the camera is up to date.
- [ ] Check the camera name and photos in Gallery. After a sync, look for **Settings saved**. Restart with the card inside, reconnect and check that Overview confirms the settings loaded.


**If the camera runs Kodak software**, the following installation is optional. It replaces camera software and can reset settings. Only proceed on a fully charged camera with a media backup and a confirmed sensor. You can download the public Kodak software separately in Restore. Opening the gallery or backing up photos leaves the camera unchanged.

- [ ] Open [Install](http://127.0.0.1:5173/#install) and choose the camera drive containing `DCIM`. Check the photo and sensor identification. With a matching JPEG, expect an unchecked box with a red frame and a disabled download in step 3. Use the reminder in step 3 to focus the checkbox. Confirm only a photo you know came from this camera with Kodak software. If the result is uncertain, stop before choosing a build.
- [ ] Check that all six steps appear in one vertical timeline on wide and narrow screens. Reading ahead should leave your progress unchanged. Visit Film simulations and click the Hackmera logo. Expect the home address with your install progress preserved. Get the Kodak firmware and check that the correct sensor and version appear. No restore download is required.
- [ ] Choose **Back up photos and videos**. With the card connected you should only need one click for a small backup. For a large one, Chrome may ask where to save the ZIP. Choose your computer. Open the photo ZIP, check JPEG, RAW and video counts and try opening a few photos. Keep any photos stored inside the camera separately. Only photos and videos should be in the ZIP. Check that it excludes separate filter records, settings and software files.
- [ ] With the drive open, check that **Direct transfer** is selected in step 5. **Copy Hackmera to camera** should remain disabled until you confirm the backup, battery and sensor. Switch to **Manual ZIP** and back. The previous steps should stay complete and Chrome should not ask for write access yet.
- [ ] Choose **one** transfer method. For **Direct transfer**, keep USB-C attached and choose **Copy Hackmera to camera**. Allow editing if asked. Wait for verification of all files. Expect step 6 with the startup illustrations and no extraction or copying instructions. If Chrome refuses permission, expect **Manual ZIP** with the same sensor, firmware and confirmations.
- [ ] For **Manual ZIP**, choose **Download installer ZIP**. Extract this ZIP on your computer. Compare **Before copying** and **After copying** with the card. `SPIDCIM` may be missing. Copy the files themselves beside `DCIM`. There should be exactly one `JH_` file. Neither method should require a manual rename or reconnect before startup.
- [ ] Wait for copying to finish without errors, then unplug USB-C. Leave the card inside and turn on the camera. Leave it untouched until Upgrade reaches 100%. If it stalls, keep it powered and report the percentage.
- [ ] At 100%, hold Power for about two seconds to turn off. Restart and confirm that **Startup Mode** appears below **Set Date** in **Date & Time**. This completes the installation.
- [ ] With **Connect camera**, leave the installer tab open and plug the camera back in. **Overview** should open automatically and show **Hackmera detected** and the startup version. If Chrome needs permission again, choose **Allow folder access**. If you used **Open folder once**, choose **Check installed camera** and select the drive again.
- [ ] Check that the installer is still present before linking. Choose **Link camera → Link this camera**. Chrome may ask for editing permission if you used the manual ZIP. Only the completed installer should be removed. Keep `HACK.BIN` and `HACKMERA.DAT` on the camera.

## 4. Date & Time on the physical LCD

- [ ] Open **Date & Time**. A white position marker should already be visible near the top of the right edge, with a yellow arrow pointing down. Check that the date, labels and selection are unobstructed.
- [ ] Step through the clock entries. Check the clock controls still work. At **Set Date**, check that the down arrow still suggests more settings. Move down one more time. Expect **Startup Mode** and **7/17**.
- [ ] Follow the rows below. The marker should move with every step and the counter should match the row. Move up again and check that the same rows are reachable in reverse.

| Position | Setting |
| --- | --- |
| 1–6 | Original clock controls through Set Date |
| 7 | Startup Mode |
| 8 | Photo Format |
| 9 | Extra Detail |
| 10 | Photo Flash |
| 11 | Remember last filter or film simulation (two lines) |
| 12–16 | Startup Sound, Shutdown Sound, Shutter Sound, Button Clicks, System Beep |
| 17 | Format |

- [ ] At **Format**, the marker should be at the bottom and only the up arrow should remain. **Do not press the shutter on Format.** Use the arrows to check wraparound in both directions.
- [ ] On **System Beep**, press the shutter once to change it. Exit, restart and verify that the choice persists. Change it back. Check for flicker, clipped text, leftover pixels or slow responses, especially at the transitions between clock, camera controls and Format.

## 5. Capture and sync

- [ ] Set the correct camera clock. In Normal, take one JPEG of a non-private subject with detail and colour. On a fresh SP140A setup, RAW should be off and Extra Detail should be on. The finished JPEG should retain its 4:3 framing.
- [ ] If your sensor supports it, set **Photo Format** to **RAW + JPG** and take a second shot with a film simulation. Wait for saving to finish. Reconnect and check for one JPEG-only shot and one JPEG/RAW pair. Confirm the new timestamps, simulation name and source size. Restore your preferred RAW setting.
- [ ] Compare the app's camera settings with the LCD. Change one reversible option in the app. In the sync review, check the old and new values and which simulations are marked Keep, Add, Update or Remove. Exclude a simulation and include it again before writing.
- [ ] With direct access, choose **Write and verify**. With read-only access, choose **Download card files**, extract the ZIP, copy its contents beside `DCIM`, wait for copying to finish, unplug USB-C, reconnect and choose **Verify copied files**. Restart and check the new setting on the camera.
- [ ] On a linked camera, expect **Waiting for camera confirmation** after the copy. Once you restart and reconnect, look for **Sync confirmed** in Overview. If **Check sync** appears, back up your files and check the card for errors before retrying.
- [ ] Check that your test simulation appears alongside the original filters with the right icon. Try exporting it individually under **On camera**. In **Manage**, mark only the test simulation for removal, undo the mark and optionally apply removal. Check that the other simulations and photos remain.

### Original filters and playback

- [ ] Open **Settings → Original filters** with Hackmera connected. Turn off Warm. In **Film simulations → Original filters** check Warm is off. Change it in either tab and check the other. Normal must stay on. Sync and restart to check the list on the camera.
- [ ] Tap Play in Photo. Check for a yellow trash icon and **HOLD ▶ 2S** at the lower left of a saved photo and a stopped video. Check the first preview and subsequent files. The hint should disappear during video playback and in the delete menu. Open the menu by holding Play for two seconds. Cancel without deleting anything.
- [ ] For deletion tests use only disposable captures on a backed-up card. Choose the current file each time. **Never select Delete All.** Delete a JPEG-only photo, a RAW + JPEG pair and a short video. Reconnect and verify that the selected files and the paired DNG are gone and that other files are intact.
- [ ] For a second disposable RAW + JPEG pair, remove just its DNG on the computer. Delete the JPEG on the camera, then reconnect and check that the JPEG is gone.

## 6. Restore tab without changing your camera

- [ ] Open [Restore](http://127.0.0.1:5173/#restore) with a linked camera. Check the detected version and confirm the card came from the camera you want to restore. All six steps should be visible. Check that step 3 shows **Direct transfer** and the matching GitHub version without asking you to select a backup folder or software file. **Stop before choosing Copy Kodak software to camera.** This button puts a live restore on the card.
- [ ] Switch to **Manual ZIP**. Confirm that the charge confirmation stays the same and the ZIP download button replaces the direct copy button. Both routes should show the same illustrations for 70% and 100%.
- [ ] With read-only access, try an original Kodak JPEG from before installation and then an unrelated image. An inconclusive result should clear the old choice and disable the download.
- [ ] If the camera is fully charged, choose **Download Kodak restore ZIP**. Extract it on your computer. It should contain exactly `HACK.BIN` and one `JH_…bin` file. Leave both on your computer. The separate original .bin is for archiving only.
- [ ] Choose **Download ZIP again**. Check that you receive the same two files without selecting a local software file. No camera write, power cycle or firmware change is needed for this test.
- [ ] Check that step 4 shows the restart illustrations with no extra drive confirmation. The unplug instruction and restart checkbox should wait for a successful transfer or manual copy confirmation.
- [ ] Check that step 6 explains why the files need to be removed. The removal controls stay hidden until you confirm Upgrade reached 100% and the Kodak menu returned. Automated tests cover mismatched cards, damaged files, reloads, manual removal instructions and verified cleanup on a disposable drive.

If something looks wrong, record the step, browser, camera build shown in the status bar, what you expected and what you saw. A close-up of the menu is especially useful for scrollbar issues. You do not need to share private photos.
