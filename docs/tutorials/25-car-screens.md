# 25 · Car screens: a home screen and a map, made of Roost cards

Two ready-made screens for a screen in the car (or any wide screen): a **home screen** with the time, the weather and a row of small cards over a picture, and a **map** with floating cards over it. Both are built from ordinary Roost cards, so every part can be changed in the visual editor. No code.

![The car map screen](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/car-map.gif)

The pictures in this tutorial were recorded on a test page with sample devices. The streets are real (map data © OpenStreetMap contributors).

## The quick way: Roost Builder

1. Open **Roost Builder** and press **New screen**.
2. Under **Screen**, pick **Car screen** (1280 × 720) or **Wide car screen** (1920 × 720).
3. Under **Start from**, pick **Car: home screen** or **Car: map**.
4. Press **Make it**. The builder fills in your own devices: your air conditioner, your music player, a few switches, the first person and, for the map, a travel time sensor and the car's battery if you have them.

Change anything by tapping it: each card opens its own settings on the right.

## What the home screen is made of

![The car home screen](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/car-home.gif)


| Part | Card | Setting that gives this look |
|---|---|---|
| Time and date over the picture | Roost Clock | Face **Digital**, **Card background** off, **Line up** left |
| The weather in the corner | Roost Chips | A weather device: its sky and temperature |
| Climate control with **+** and **−** | Roost Thermostat | Look **Simple** |
| The music | Roost Media | Look **Small player** |
| Your home | Roost Buttons | Look **A small list**, with a title |
| Notifications | Roost Alerts | Look **One card with a title**, and **Home Assistant's own notifications** on |
| The dock with round app buttons | Roost Nav | The task bar look, with an **App colour** for each button |
| The pink evening sky | Roost Builder | Background **Evening drive** |

## What the map is made of

| Part | Card | Setting |
|---|---|---|
| The map that fills the screen, with everyone on it | **Roost Map** (new) | Who it shows, who stays in the middle, how close |
| Zoom and come-back buttons | Roost Map | **Buttons on** the start side, with room kept for the side bar |
| The side bar with round app buttons | Roost Nav | Always a side rail, full height, an **App colour** per button |
| Messages and the music, floating on the right | **Roost Float** | **How cards show**: all at once, one under another; **Where it floats**: middle of the end side; the music shows only while it plays |

## Roost Map

![Everyone moving on a floor plan made in Roost Atelier](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/map-plan.gif)


Roost Map shows where everyone is, on one of three backgrounds:

- **A real map**: Home Assistant's own map, so Roost loads nothing from outside. It can keep one person or the car in the middle; the round button brings it back after you move the map.
- **A floor plan of the home**: a picture of your plan (for example one made in Roost Atelier). Add the rooms under **Places**, and for each person a sensor that says which room they are in (for example from Bermuda or ESPresense). Everyone slides from room to room. A place can also use a motion sensor.
- **A picture of your own**: a photo of the house, the street or the town, with places such as Home, Work or School, which follow Home Assistant's zones.

While you edit, tap the picture to see where a spot is, to type it into a place. Anyone not at a place shows in a small **Away** group in the corner.

An optional **Trip box** shows the time to get somewhere from a travel time sensor (for example Waze), the distance, when you would arrive and the car's battery.

## The cards panel

Beside it, the full screen button hides and brings back Home Assistant's top bar and side bar.


The side panel button at the bottom of the side bar (its picture opens and closes with the panel) opens the **cards panel**: a panel beside the bar with any cards you like (the air conditioner, a few switches, the weather). The button at its top makes it fill the screen, and the same button makes it small again. Tap outside it or the ✕ to close it.

To set it up, edit the side bar: give a button **Or does: Cards panel**, then add cards under **Cards in the panel**. Under **Cards panel** you give it any title you like and choose whether it opens beside the bar or filling the screen.

## Making your own

Any Roost card can float. Put cards in a **Roost Float**, choose **All at once** (one under another, or side by side) and a spot, and add a line under **When each card shows** for cards that should only come when they are needed. Turn **Buttons under the cards** off for a clean look.
