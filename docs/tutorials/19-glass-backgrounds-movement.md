# 19 · Styling: glass, backgrounds, moods and movement

▶ **Watch:** [A glass phone dashboard](https://youtu.be/AwW9T3BcAUY)

Everything here is chosen in the visual editor. No code.

## Glass styles

Every card can be glass. Open **See-through (frosted glass)** in a card's editor, set **Background** to **Frosted glass**, then pick a **Glass style**:

| Style | What it looks like |
|---|---|
| **Smoked** | Dark, grainy glass with an edge that catches the light. Colour from behind glows through. |
| **Milky** | Pale, soft glass. |
| **Liquid** | Almost clear, with a bright rim and a soft glow inside it. |
| **Crystal** | Nearly invisible: a thin lit edge and a little shine. |
| **Tinted** | The glass takes the card's own colour. |

![The glass styles on real cards](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/glass-styles.gif)

A style is a ready mix. The settings under it fine-tune it, or build your own from nothing:

- **How solid** and **Blur** (blur goes up to 60).
- **Glass tint**: smoke, pale, clear, warm, cool, the card's colour, or your own colour.
- **Grain**: a fine sandy texture in the glass.
- **Edge**: none, thin and even, lit from one side, or liquid.
- **Shine across the top**.
- **Colour from behind**: how strongly the colour under the glass comes through.

**Window glass** (the other glass choice, the one the weather window uses) takes the grain, edge and shine too.

**One style for a whole page:** in **Roost Page**, set **All cards on this page look like** to *Frosted glass* and choose a **Glass style for all cards on this page**. Roost Builder has the same two choices in its **Screen** tab.

Glass needs something behind it to show. Use your own picture, or one of the backgrounds below.

## Soft blurry backgrounds

**Roost Page** has twelve ready-made backgrounds made of soft colour, with no picture files: Evening glow, Sunset haze, Dawn, Ocean mist, Aurora, Forest light, Rose, City lights, Storm, Midnight, and two light ones (Peach and Sky). Pick one under **Soft blurry background**. Roost Builder lists the same ones in its **Background** tab.

![The soft backgrounds behind glass cards](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/backdrops.gif)

## Weather looks

**Roost Weather** has seven looks under **Look**: Sky, Plain, Line, Window, Day arc, Glass and Wall. On a glass page the weather card turns to glass by itself.

![The seven weather looks](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/weather-looks.gif)

## Moods

**Roost Moods** is a wall of colour swatches for a room. Each tile is painted with the colours its scene gives the lights, the colours drift slowly, and the mood used last wears a ring. Add the card, then add your scenes or scripts to it.

![Roost Moods](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/moods.gif)

## Movement

Roost moves a little everywhere, and one setting decides how much.

- **Cards arrive** one after another when a page opens.
- A button, or a small card you tap as a whole, **dips under your finger** and springs back.
- **Switches stretch** as they flip, and a bar swells slightly while you drag it.
- **Numbers count** to their new value.
- **Holding a card** fills a ring round your finger, so you can see its pop-up is coming.
- A device that **comes back online** flashes once.

![Movement on a real dashboard](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/motion.gif)

In **Roost Page**, **Movement (for the whole dashboard)** is **Lively**, **Calm** or **Off**. Roost Builder has the same choice in its **Screen** tab. A phone or tablet set to *Reduce motion* always gets Off.

### What moves

- **Touch:** a card dips under the finger; on Tile, Light, Lock and Room cards the new colour spreads from where you touched (or warms up from the icon when something else changed it). Scenes, moods and buttons answer with a shine and a small tick.
- **Values:** numbers count, dials and rings sweep, bars grow, chart lines draw themselves when the card arrives, and a working thermostat breathes.
- **Changes:** a state's word rolls over ("Off" to "On"), a new icon pops in, pictures melt into the next one, and the highlight in a row of choices comes over from the one before.
- **Lists:** an entry that moves glides to its place and a new one lands; the card's icon swings when something new arrives.
- **Moments:** someone coming home, a doorbell ringing, a timer's last ten seconds, the weather turning.

The Tile card has its own setting for the colour change, **When it turns on or off**: automatic, ripple, warm up, or none (`on_motion`).

![Touch: ripple, dial sweep and scene shine](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/motion-touch.gif)

![Changes: people, weather, rooms, lists and locks](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/motion-changes.gif)

### Pictures that move (you switch these on)

Each of these is a setting in its own card, off until you choose it, so nothing on your dashboard changes by surprise.

- **Roost Light**, look **Card with a real bulb that lights up**: the filament warms first, the glass fills with light, and the glow spreads on the wall behind.
- **Roost Remote**, **A small TV on the card that answers each button**: arrows move the highlight, OK opens it, volume shows a bar, Power turns the screen off.
- **Roost Fridge**, **A fridge picture whose door opens**: the door swings on its hinge, the light comes on, and a ring counts how long it has been open.
- **Roost Tile**, **A small picture instead of the icon**: a door that swings open or a window that slides, for door and window sensors.
- **Roost Bins**, **The week ahead**: a dot on each collection day and a marker on the next one.
- **Roost Now**, look **A stack**: the most important thing in front, the next ones waiting behind.
- **Roost Gauge**, dial **A half dial with a needle**: the needle swings to the reading and settles.
- **Roost Modes**, **A small house picture**: its sky and windows change with the mode.
- **Roost Lock**, look **A big padlock whose shackle opens**: green when locked, amber when open.
- **Roost Title**, **A line under the title**: it draws itself when the page opens.
- **Roost Timer**, **Say “Done” with the name**: shown on the green ring when the timer ends.
- **Roost Network**, **Devices to show by name**: each pops in when it joins the network.
- **Roost Sleep**, **Sleep stages**: the night drawn as a line.

![The padlock](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/lock-padlock.gif)

![The real bulb](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/light-bulb.gif)

## Pop-ups

A card's pop-up arrives the way it opens: up from the bottom, growing in the middle, or in from the side. It runs a little past its place and settles, and what is inside follows row by row. Under **Pop-up** in a card's editor:

- **How it arrives**: automatic, up, grow, from the side, soft, or no movement.
- **Feel of the movement**: bouncy, jelly, or smooth.

![Pop-ups arriving](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/popup-motion.gif)

## Curtains that hang properly

**Roost Curtain** hangs from something real. Under **What it hangs from** choose a **rod with rings**, a **rod through the curtain** (eyelets), a **track with gliders**, or a **motorised track** with its motor at the left or right end. **Rod or track finish** is steel, brass, copper, black, white or wood.

![Rings, eyelets, a track and a motorised track](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/curtain-rods.gif)

## The flip clock

The **Flip** face of **Roost Clock** now falls like a real flap: it speeds up, casts a shadow on the half below, and lands with a small bounce.

![The flip clock](https://raw.githubusercontent.com/HRadhi4/Roost-card/main/docs/gifs/cards/clock-flip.gif)

[← Back to the README](../../README.md)
