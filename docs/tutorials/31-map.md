# 31 · Roost Map: where everyone is, four ways

**Roost Map** is the one card for showing where people are. It used to be two cards (Roost Map and Roost Family Map). They are one card now, with one setting that chooses the look: **What is behind everyone**.

A Roost Family Map already on a dashboard keeps working. You don't need to change anything.

![The simple drawing around home](../gifs/cards/family.gif)

## Which look to pick

| Look | Pick it when | What you need |
|---|---|---|
| **A real map (streets)** | You want real streets, and to follow one person or the car | Nothing extra. It uses Home Assistant's own map |
| **A simple drawing around home** | You want a small, calm card: who is home, who is out, and how far | Nothing extra. No map service is used, so nothing leaves the house |
| **A floor plan of the home** | You want to see who is in which room | A picture of your floor plan, and a way to know the room (a room sensor or motion sensors) |
| **A picture of your own** | You want places such as Home, Work and School on a photo or a drawing | Any picture |

## Start: add the card

1. Edit your dashboard and press **Add card**.
2. Search for **Roost Map** and choose it.
3. Under **Who or what it shows**, pick the people (and the car, if you like).
4. Under **What is behind everyone**, pick one of the four looks.

To see people move, each person needs the Home Assistant app on their phone, signed in as themselves. That is what tells Home Assistant where they are.

## Look 1: a real map

1. **Keep this one in the middle**: pick a person or the car and the map follows them. Leave it empty and the map fits everyone.
2. **How close**: a bigger number is closer to the streets.
3. **Map colours**: like the card, always dark, or always light.
4. **Buttons**: round buttons to zoom and to come back to the middle. You can put them on either side.
5. **Trip box** (optional): pick a travel time sensor, for example from Waze, and the card shows how long it takes, how far, when you would arrive, and the car's battery.

## Look 2: a simple drawing around home

Home sits in the middle. Each place is a circle, each person is a face, and the list under it says where each one is.

1. **Places to draw**: pick zones such as Work or School. Home is always there. You make zones in Home Assistant under **Settings**, **Areas, labels and zones**, **Zones**.
2. **Title on top**: your own words. Empty shows "Family".
3. **Distance rings around home**: the two dashed circles. Turn them off for a cleaner look.
4. **Names of the places**: turn off to show only the icons.
5. **Show sample data**: shows three made-up people, to try the look before you set anything up.

The line under the title counts who is home and who is out. Tap a face, or a line in the list, for that person's details.

## Look 3: a floor plan of the home

![Everyone moving on a floor plan](../gifs/map-plan.gif)

1. **The picture or floor plan**: put the picture in Home Assistant's `www` folder and type its address, for example `/local/plan.png`. A picture made in Roost Atelier works well.
2. **Places on the picture**: add one line for each room, with its name.
3. For each room, type **Across** and **Down**. To find them, tap the room on the picture while you are editing: the card shows the two numbers for that spot.
4. Tell the card who is in which room, in one of two ways:
   - **Which room each person is in**: for each person, a sensor that says the room's name (for example from Bermuda or ESPresense). The room's name in the sensor must match the place's name.
   - Or give a place a **motion or presence sensor**: someone at home shows there while it is on.
5. Anyone who is not at a place shows in a small **Away** group in the corner.

## Look 4: a picture of your own

It works like the floor plan, with places named after your zones.

1. Add the picture, the same way as the floor plan.
2. Add places named exactly like your zones, such as **Home**, **Work** or **School**, and set where each one is on the picture.
3. Each person shows at the place whose zone they are in.

## The list of people

Every look can show a list under it, with each person and where they are: **Home**, the room or place, or how far away from home.

Under **The list of people under it**, choose:

- **Only with the simple drawing** (the usual choice)
- **Always**
- **Never**

The distance is in kilometres or miles, following your Home Assistant settings.

## If something looks wrong

| What you see | What to do |
|---|---|
| "No location yet" | That person's phone has not sent a place yet. Open the Home Assistant app on their phone and allow location |
| Someone shows "Away" with no distance | Their phone shares home or away but not a spot on the map. Allow precise location in the app |
| Nobody moves on the floor plan | The name the room sensor says must match the place's name, letter for letter |
| A place is in the wrong spot | Tap the picture while editing and type the two numbers it shows |
| The old Roost Family Map is not in the card list | It is Roost Map now: choose **A simple drawing around home** |

## Written by hand

```yaml
type: custom:roost-map
background: around             # map, around, plan or picture
entities: [person.saeed, person.layla, person.daniel]
zones: [zone.work, zone.school]
name: Family
rings: true
show_places: true
list: auto                     # auto, on or off
```
