# 25 · Car-style kiosk: one screen inspired by car dashboards, made of Roost cards

A ready-made **Car-style kiosk** for a tablet or wall panel, inspired by car dashboards. It is one screen with no pages: a map with everyone in your home fills it, a side bar sits on the left, and one card at a time shows on the right. Every part is an ordinary Roost card, so everything can be changed in the visual editor. No code.

The side bar's buttons are not apps and open no pages. Each one is a shortcut that changes the card on the right in place: **Music** (with messages dropping in above it), **Your car** and **Your home**. At the bottom of the bar, the side panel button opens your cards beside the bar, and the full screen button hides and brings back Home Assistant's top bar and side bar.

![The side bar's shortcuts changing the card on the right](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/car-home.gif)

The pictures in this tutorial are recordings of the real cards in Home Assistant, with made-up names. The streets are real (map data © OpenStreetMap contributors).

## The quick way: Roost Builder

1. Open **Roost Builder** and press **New dashboard**.
2. Give it a name, and under **Screen** pick **Car-style kiosk** (1280 × 720) or **Wide car-style kiosk** (1920 × 720).
3. Under **Start from**, pick **Car-style kiosk**.
4. Press **Create and open the builder**. The builder fills in your own devices: everyone in your home, your music player, your car's battery or fuel, range and lock, and the home air conditioner.

Change anything by tapping it: each card opens its own settings on the right. Tap the cards on the right to change each of the Switcher's cards (the tabs 1, 2 and 3).

## What it is made of

| Part | Card | Setting |
|---|---|---|
| The map that fills the screen, with everyone on it | **Roost Map** | Who it shows, who stays in the middle, how close |
| Zoom and come-back buttons | Roost Map | **Buttons on** the start side, with room kept for the side bar |
| The side bar: Music, Your car, Your home, then the cards panel and full screen | Roost Nav | A side rail, full height, an **App colour** per button, each button **Shows a card in a Roost Switcher**; **How the chosen button looks**: a line at the edge |
| The right side, showing one card at a time | **Roost Switcher** | Its name **side**; its cards: the music with messages, your car, your home |
| The music, with messages dropping in above it (the Switcher's first card) | **Roost Float** | **How cards show**: all at once, one under another, every card the same size; the messages leave when there are none and the music rises |
| Your car: battery, range, lock, cooling | Roost Car | Look **Photo**, views off |
| Your home: what needs you right now, and the home AC with **+** and **−** | Roost Now and Roost Thermostat in a grid | Roost Now look **List**, Thermostat look **Simple** |

## Messages over the music

![A message drops in above the music, then leaves](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/car-map.gif)

When a message comes, it appears on top and the music moves just below it. Clear it and the music rises back to the top. Press the lit button again to put the card away and see the whole map.

## Roost Map

![Everyone moving on a floor plan made in Roost Atelier](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/map-plan.gif)


Roost Map shows where everyone is, on one of four backgrounds (the full guide is [31 · Roost Map](31-map.md)):

- **A real map**: Home Assistant's own map, so Roost loads nothing from outside. It can keep one person or the car in the middle; the round button brings it back after you move the map.
- **A simple drawing around home**: home in the middle, places as circles and people as faces, with no map service.
- **A floor plan of the home**: a picture of your plan (for example one made in Roost Atelier). Add the rooms under **Places**, and for each person a sensor that says which room they are in (for example from Bermuda or ESPresense). Everyone slides from room to room. A place can also use a motion sensor.
- **A picture of your own**: a photo of the house, the street or the town, with places such as Home, Work or School, which follow Home Assistant's zones.

While you edit, tap the picture to see where a spot is, to type it into a place. Anyone not at a place shows in a small **Away** group in the corner.

An optional **Trip box** shows the time to get somewhere from a travel time sensor (for example Waze), the distance, when you would arrive and the car's battery.

## Shortcuts to cards: Roost Switcher

![The side bar's buttons change the card on the right](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards-dark/switcher.gif)

The side bar's buttons don't open apps or pages. Each one is a shortcut to a card: press it and the card on the right changes in place. **Music** shows the music (with messages above it when there are any), **Your car** shows the car, and **Your home** shows what needs you and the home AC. The button of the card on show is marked by a short line at the edge of the bar, which glides to the next button you press. Press the lit button again and the card goes away, leaving the whole map.

A **Roost Switcher** holds the cards (any cards: one card, a grid of cards, or a Roost Float with several floating cards). To set it up:

1. Add a **Roost Switcher**, give it a name (for example `side`) and add its cards in order. In Roost Builder it floats at a spot like Roost Float, with **How big it is**.
2. Edit the bar and give a button **Or does: Shows a card in a Roost Switcher**. Under **Shows a card** type the Switcher's name and which card (1 is its first card).
3. To mark the chosen button like the side bar here, set **How the chosen button looks** to **A line at the edge of the bar beside it**.

## The cards panel

Beside it, the full screen button hides and brings back Home Assistant's top bar and side bar.

The side panel button at the bottom of the side bar (its picture opens and closes with the panel) opens the **cards panel**: a panel beside the bar with any cards you like (the air conditioner, a few switches, the weather). The button at its top makes it fill the screen, and the same button makes it small again. Tap outside it or the ✕ to close it.

To set it up, edit the side bar: give a button **Or does: Cards panel**, then add cards under **Cards in the panel**. Under **Cards panel** you give it any title you like and choose whether it opens beside the bar or filling the screen.

## Making your own

Any Roost card can float. Put cards in a **Roost Float**, choose **All at once** (one under another, or side by side) and a spot, and add a line under **When each card shows** for cards that should only come when they are needed. Turn **Buttons under the cards** off for a clean look.
