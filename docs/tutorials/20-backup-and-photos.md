# 20. Roost Backup and Roost Photos

Two cards you add like any other: **Edit dashboard → Add card → search "Roost"**.

## Roost Backup: is the home backed up?

<img src="https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/ha-backup.gif" width="360" alt="Roost Backup">

1. Add **Roost Backup**. It finds Home Assistant's own backup sensors by itself, so there is usually nothing to fill in.
2. The ring and the words tell you when the last backup was and when the next one is due. If the last one is more than a week old, the ring turns amber.
3. Press **Back up now** to start one. While it runs you see it climbing; when it is done the ring closes into a tick.

If the card says "No backup yet", open **Settings → System → Backups** in Home Assistant and set up automatic backups first.

This card is about Home Assistant's backups. For the battery that keeps the home running in a power cut, use **Roost Power backup**.

## Roost Photos: a picture frame

<img src="https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/photos.webp" width="320" alt="Roost Photos: photos melt into each other, a tap goes on, a swipe goes back, a hold pauses">

1. Add **Roost Photos**. It starts with sample pictures so you can see it working.
2. In **Where the photos come from**, choose one:
   - **A folder in My media**: press **Pick media**, open **My media**, go into your folder and pick any photo in it. Every photo in that folder is shown. Turn on **Also the photos in the folders inside it** to include those too. No folder yet? Press **Manage** in that window to make one and upload your photos from your phone or computer.
   - **Picture and camera devices**: choose image or camera devices (for example a doorbell camera, or pictures added with Home Assistant's **Image upload**).
   - **Web addresses I type**: one address per line. To add a caption, put `|` and the words after it.
3. Choose **Order** (in order or shuffled), and whether **Each photo** fills the frame or is shown whole (good for photos taken upright).
4. Choose how many seconds each photo stays.

<img src="https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/images/photos-editor.jpg" width="640" alt="The Roost Photos settings with a folder chosen">

<img src="https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/images/photos-pick.jpg" width="420" alt="Picking a photo in My media: every photo in its folder is shown">

### Using it

- **Tap the right side** (or swipe left) for the next photo, **tap the left side** (or swipe right) to go back. In Arabic it is the other way round.
- **Hold** to pause; let go and it carries on where it stopped.
- On a computer, the arrows show when you point at it, and the arrow keys and the space bar work too.

The caption is the photo's file name ("Beach day.jpg" shows *Beach day*). Camera names like *IMG_2034* show no caption.

### Its size

In a **Sections** view, drag its size in the card's **Layout** tab: the photos fill whatever size you give it. In other views, use **Height**.

With movement set to **Calm** the photos only fade; with **Off** they simply change.

[← Back to the README](../../README.md)
