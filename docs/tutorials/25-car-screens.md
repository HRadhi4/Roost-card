# 25 · Car screens: home, map and music, made of Roost cards

A ready-made **Car screen** for a screen in the car (or any wide screen), with three pages: a **home page** with the time, the weather, your car, the garage, what needs you and the home AC over an evening sky, a **map page** with everyone on it and cards floating over it, and a **music page**. Every part is an ordinary Roost card, so everything can be changed in the visual editor. No code.

Every button on it does something real: the round buttons open the three pages, the side panel button opens your cards beside the bar, and the full screen button hides and brings back Home Assistant's top bar and side bar.

![The map page of the car screen](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/car-map.gif)

The pictures in this tutorial are recordings of the real cards in Home Assistant, with made-up names. The streets are real (map data © OpenStreetMap contributors).

## The quick way: Roost Builder

1. Open **Roost Builder** and press **New dashboard**.
2. Give it a name, and under **Screen** pick **Car screen** (1280 × 720) or **Wide car screen** (1920 × 720).
3. Under **Start from**, pick **Car screen**.
4. Press **Create and open the builder**. The builder fills in your own devices: your car's battery or fuel, range and lock, the garage door, the home air conditioner, your music player and speakers, your weather and everyone in your home. With no car in Home Assistant you get Roost People in its place; with no garage door, Roost Lock.

Change anything by tapping it: each card opens its own settings on the right. The three pages are the tabs at the top of the builder.

## What the home page is made of

![The car home screen](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/car-home.gif)


| Part | Card | Setting that gives this look |
|---|---|---|
| Time and date over the picture | Roost Clock | Face **Digital**, **Card background** off, **Line up** left |
| Weather and everyone in your home, top right | Roost Chips | **Line up** at the end, size **Large** |
| Your car: battery, range, lock, cooling | Roost Car | Look **Photo**, views off |
| The garage door (tap twice to open or close) | Roost Garage | Door **Photo** |
| What needs you right now (lights left on with nobody home, a door left open, the next prayer) | Roost Now | Look **List** |
| The home air conditioner with **+** and **−** | Roost Thermostat | Look **Simple** |
| The dock: Home, Map and Music, the cards panel and full screen | Roost Nav | The task bar look; each page button opens its page (`#page-1`, `#page-2`, `#page-3`) and has an **App colour** |
| The pink evening sky | Roost Builder | Background **Evening drive** |

## What the map page is made of

| Part | Card | Setting |
|---|---|---|
| The map that fills the screen, with everyone on it | **Roost Map** (new) | Who it shows, who stays in the middle, how close |
| Zoom and come-back buttons | Roost Map | **Buttons on** the start side, with room kept for the side bar |
| The side bar: Home, three shortcuts to cards, full screen and the cards panel | Roost Nav | Always a side rail, full height, an **App colour** per button, **How the chosen button looks**: a line at the edge |
| The right side, showing one card at a time | **Roost Switcher** (new) | Its name **side**; its cards: the messages and music floating, the music, and a grid of your home |
| Messages and the music, floating on the right (the Switcher's first card) | **Roost Float** | **How cards show**: all at once, one under another, spread over the side, every card the same size; the messages leave when there are none and the music rises |

## What the music page is made of

| Part | Card | Setting |
|---|---|---|
| The big album cover | Roost Media | Look **Album cover** |
| Volume, play and skip | Roost Media | Look **Full player** |
| Every speaker | Roost Buttons | Look **A small list**, titled Speakers |

## Roost Map

![Everyone moving on a floor plan made in Roost Atelier](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/map-plan.gif)


Roost Map shows where everyone is, on one of three backgrounds:

- **A real map**: Home Assistant's own map, so Roost loads nothing from outside. It can keep one person or the car in the middle; the round button brings it back after you move the map.
- **A floor plan of the home**: a picture of your plan (for example one made in Roost Atelier). Add the rooms under **Places**, and for each person a sensor that says which room they are in (for example from Bermuda or ESPresense). Everyone slides from room to room. A place can also use a motion sensor.
- **A picture of your own**: a photo of the house, the street or the town, with places such as Home, Work or School, which follow Home Assistant's zones.

While you edit, tap the picture to see where a spot is, to type it into a place. Anyone not at a place shows in a small **Away** group in the corner.

An optional **Trip box** shows the time to get somewhere from a travel time sensor (for example Waze), the distance, when you would arrive and the car's battery.

## Shortcuts to cards: Roost Switcher

![The side bar's buttons change the card on the right](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards-dark/switcher.gif)

On the map page the side bar's buttons don't open apps or pages. Each one is a shortcut to a card: press it and the card on the right changes in place. **Messages and music** shows the messages and the music floating, **Music** shows the music, and **Your home** shows a grid of the home AC and a few switches. The button of the card on show is marked by a short line at the edge of the bar, which glides to the next button you press. Press the lit button again and the card goes away, leaving the whole map.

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
