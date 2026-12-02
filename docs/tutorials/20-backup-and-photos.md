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

<img src="https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/photos.gif" width="360" alt="Roost Photos">

1. Put your pictures in Home Assistant's `www` folder (for example `www/photos/beach.jpg`). They are then reached as `/local/photos/beach.jpg`.
2. Add **Roost Photos** and switch **Show sample pictures** off.
3. In **Your photos**, write one picture per line. To add a caption, put `|` and the words after the address:

```
/local/photos/beach.jpg | Summer at the beach
/local/photos/garden.jpg
```

4. Choose how many seconds each photo stays, and the height.

Each photo drifts slowly, melts into the next one, and the thin bars on top show when it will change. Tap the card to go to the next photo. With movement set to **Calm** the photos only fade; with **Off** they simply change.
