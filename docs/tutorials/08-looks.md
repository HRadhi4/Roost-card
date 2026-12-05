# 8 · Looks, light and dark, tablets

▶ **Watch:** [Build a wall tablet dashboard](https://youtu.be/ApTW3wpdmUo) · [Light, dark and scenes (short)](https://youtube.com/shorts/zHsXRJw6Z3k)

## Light and dark

Every card follows Home Assistant's light or dark mode by itself. To switch the mode on this screen with one tap, open **Roost Chips** and turn on **A light and dark mode chip**: a sun in light, a moon in dark, and it turns as it changes. It can show its word, and offer *Automatic* (follow the phone). To keep a card always dark or always light, set **Theme** in its editor.

![The light and dark chip](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/theme.gif)

## Frosted glass

Every card can be **solid**, **frosted glass** or **fully clear**. Open **See-through (frosted glass)** in a card's editor and move the two sliders: how much shows through, and how strong the blur is. It looks best over a picture or a colourful background.

![Frosted glass on a tile](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/tile.gif)

Frosted glass also comes in ready **glass styles** (smoked, milky, liquid, crystal, tinted), with grain, a lit edge and shine to fine-tune. [See them all](19-glass-backgrounds-movement.md).

![The glass styles](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/glass-styles.gif)

The bottom bar (**Roost Nav**) is frosted glass already; the same sliders tune it. Set them on the bar of your first page: the bars on every other page follow it.

## Your own background picture

In a **Roost Page**, put your picture in Home Assistant's `www` folder and set **Your own background picture** to `/local/roost/wall.jpg`. Darken or soften it with the sliders; frosted-glass cards blur it.

![A page with its own picture](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/page.gif)

## Buttons that light up

**Roost Nav** and **Roost Buttons** share the same choices for a button that is on: **filled** (with a glow), **soft**, **pill**, **a line under it**, **a dot under it**, or **only the icon** coloured. Their bar can be **frosted glass**, **solid** or **none**.

![The six looks of a button that is on](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/buttons.gif)

## Colours

Every colour setting offers ready-made colours (purple, blue, coral, green, amber, teal, pink, slate), **Selected purple**, or **My own colours** (pick a start and an end colour).

## Tablets

- **Roost Nav** turns into a rail at the side on screens 768 px and wider.
- Use more **Tiles per row** in Roost Rooms, and put Roost Clock, Weather and Agenda side by side for a wall tablet.

## Moving things

Cards arrive one after another, buttons dip under your finger, switches stretch and pop-ups spring into place. **Roost Page** has one setting for all of it: **Lively**, **Calm** or **Off**. **All movement stops** if *Reduce motion* is turned on in your phone's accessibility settings. [More about movement](19-glass-backgrounds-movement.md#movement).

[← Back to the README](../../README.md)
