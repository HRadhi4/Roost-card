# Changelog

Every version of Roost Cards, newest first.

## 1.47.1 — 2026-12-23

**Roost Prayer: the adhan on an Alexa**
- **Fixed:** in 1.47.0 an Echo did not play the adhan and could read out an error message instead. The card now asks the Echo to play it the way Amazon allows, with **Alexa Media Player** or Home Assistant's own **Alexa Devices**.
- An Alexa needs a sound link that starts with **https** and opens from outside your home, to an MP3 shorter than 4 minutes. A file in your `www` folder works when Home Assistant has an https address for outside.
- **The card tells you when something is missing** (no speaker, no sound, a link an Alexa cannot open), so you do not find out at Fajr.
- The volume is set before the adhan starts, and a prayer you hide on the card still sounds.

**Pop-ups you design**
- A row of blocks that is not full sits in the middle, cards side by side are equally tall, and a side or full-screen pop-up keeps its blocks in the middle instead of at the top.

**Also**
- **Navigation bar:** the added movement of the chosen page (glide, line, ball and the others) works again. It had stopped with an error at every page change.
- The pet feeder's bowl fills with a small movement again.

## 1.47.0 — 2026-12-23

**Movement that tells you something**
- **Kept:** anything that shows what is really happening. A fan turns, water runs, a curtain moves, music bars jump, the washer spins, the vacuum drives, weather falls, a press answers, and what needs you (an alarm, a low battery, a door left open) still catches the eye.
- **Removed:** movement that was only decoration and never stopped. Lamps no longer pulse while they are on, plants no longer sway, the sun and the stars behind some cards stand still, people at home no longer send out rings, a running timer no longer shakes, and the next prayer, the next event and the newest entry are marked without blinking.
- A calm screen, so the one thing that moves is the one to look at. It also gives older tablets less to do.
- You can still choose a movement for a tile yourself under **Animation when on**.

**Roost Prayer plays the call to prayer**
- Pick a **speaker** (an Alexa, a Google speaker, a Sonos, any media player), the **adhan sound** and a **volume**, turn on **Play it at each prayer time**, and the card sounds the adhan by itself — no automation to write. A different sound can be set for Fajr.
- Turn it on for **one screen only** (your wall tablet), so it is not played twice. It plays once per prayer each day.
- The per-prayer bells still work for anyone who drives the adhan from their own automation.

## 1.46.1

- **Roost Sky:** a star sparkles again when something in its room is on, and in Arabic the sparkle and the lamp's light sit on the star. Rooms with many devices share the height evenly, and names on two lines no longer cover their picture.
- **French, Spanish, Russian, Chinese and Arabic:** a few words read more naturally ("3 on now", "All off", "Following you").

## 1.46.0

- **French, Spanish, Russian and Chinese**, beside English and Arabic: every card, its details sheet and its settings. The cards follow your Home Assistant language; each card can also have its own. Dates, plurals and numbers read the way each language writes them, and only Arabic turns the page right to left.
- **The language button** goes between English and your own language, not only Arabic. A button can also go to **the next language**.
- **Arabic, more complete**: over 500 words of the cards and their settings that were still in English, "Open" on a button now says "open it", and a person is "at home" in place of "main page".
- **Curtains close properly.** In Roost Sky a curtain now counts as open until it is really closed, so it stays under "On now" while it closes; a tap while it moves turns it round; "Rest all" and Good night close it all the way. In every Roost card, a curtain motor that only takes a position (0 to 100) and ignores a plain Open or Close is now sent 100 or 0, so Open and Close work on it too.
- **Roost Sky in Arabic:** a room opened on a phone now shows its name and its devices in Arabic, as the tablet already did; "Kids room", "Standing fan", "Ceiling fan" and a few more have their Arabic.
- **Roost Sky: a stars button back to the sky**, in place of the arrow, and the new **stars** icon in the icon pack. **Favourites you can shape**: square (the new default), round, or wide as before, in three sizes; they grow in place under your finger, and on a phone "Rest all" stays on one line.
- **Roost Sky: one page or side by side, your choice.** A tall screen (a phone, a tablet held upright, a tall screen in Roost Builder) is now always one page that flies into a room; before, a tall but large screen was split in two. A new setting, **The sky and an open room**, lets you choose: by itself, always one page, or always side by side.
- **Roost Sky:** the lines between rooms now meet the stars themselves. Before, each line ended at the room's name, because the name sat on the spot and the star floated above it.

## 1.45.0

- **New card: Roost Files** (tutorial 32). A folder, the newest camera pictures or a photo slideshow from Roost File Manager. Tap a folder to go in, a picture to see it big. Each person sees only what the App lets them open.
- **Roost Photos** can show a folder or an album from Roost File Manager.

## 1.44.0

- **One map card instead of two.** Roost Family Map is now a look inside **Roost Map**: under **What is behind everyone** choose a real map, a simple drawing around home, a floor plan or a picture of your own. A Roost Family Map already on a dashboard keeps working. New: a list of people with where each one is, under any look (home, the room or place, or how far away, in kilometres or miles); distance rings and place names you can turn off; and a full guide (tutorial 31).
- **Roost Sky, made yours.** The words on top can be the rooms that are awake, the time and date, a greeting or your own words; you choose which chips show and can add chips for anything in your home; an open room can show a picture, the sky through glass or plain dark, and uses the area's own picture when it has one; and anything can raise an alert the way a door does (windows, motion, smoke, a leak, the garage). Flying into a room and back is smooth with no bounce, and the favourites keep square pictures on wide screens.
- **Roost Sky** (tutorial 30): a whole-screen card that puts the home under a lifelike sky. The sky follows the clock and the real sunrise and sunset, with the sun, the moon in its real phase, stars, clouds, and eclipses on the days they happen (2027 to 2030). Each room is a star with the names of the people in it. Tap a star to fly into a picture of the room, where devices that are on float at the top and resting ones sit below; tap to switch, hold for the usual sheet, drag across the line, or swipe to the next room. A lens of favourites at the bottom learns what you use. Rooms come from Home Assistant's areas by themselves. Works with or without Roost Builder, on tablets and phones, and mirrors in Arabic. Built in three parts (the sky, the home, the card) so more can be added later.
- **One size standard for every card.** Spacing, icon badges and buttons now come from one set of steps in three sizes, and a card picks its size from its own width, so cards side by side match (tutorial 29). The tests fail if a card gives its badge or its edge spacing a size of its own.
- **Four shapes for a card.** A new setting under **Box and text**, **Shape of the card**: wide, tall, square or round. Cards with one main control or picture keep it in every shape; list cards show their summary; a part too big for the shape is drawn smaller, never cut.
- **Three whole-screen cards**, each for a tablet and a phone:
  - **Roost Orbit** (tutorial 26): a dial in the middle and your cards around it in groups.
  - **Roost River** (tutorial 27): your day as one line, each card at its hour, with a marker for now.
  - **Roost Deck** (tutorial 28): your rooms as sheets stacked like folders.
- **Colour schemes.** One scheme colours every card on a screen: graphite, paper, sand, ink, deep sea and shore.
- **Roost Activity** and **Roost Medicine** no longer break a word on a narrow card: the time, or the pill picture, moves to its own line.
- **Roost Fan**: the speed words sit outside the ring, each beside its own mark and evenly spaced.
- **Roost To-do** and **Roost Tour** gained the usual header with a badge. **Roost Sensors** tiles are laid out the same way at every width. **Roost Now** drops its button under the words on a narrow card. **Roost Prayer** no longer breaks a name on a narrow card.
- **Car-style kiosk.** Everything needed to build a one-screen tablet or wall-screen kiosk inspired by car dashboards from Roost cards (tutorial 25):
  - **New card: Roost Switcher.** One place on the screen that shows one card at a time: a card, a grid of cards, or a Roost Float with several. A Roost Nav button set to **Shows a card in a Roost Switcher** changes it in place (it is not an app launcher), its button lights up, and pressing it again puts the card away.
  - **Roost Nav: a line at the edge.** A new look for the chosen button: a short line on the bar's edge beside it (the start side of a rail, the bottom of a bar), which glides to the next button.
  - **Full screen** hides the page's scroll bar, so the screen reaches the edge.
  - **New card: Roost Map.** Where everyone is, on a real map (Home Assistant's own), a floor plan of the home where each person moves from room to room, or a picture of your own. Round zoom buttons, an Away group, and an optional trip box (time to get there, distance, arrival time, battery).
  - **Roost Float** can show every wanted card at once, one under another or side by side, spread over the whole side if you like, and floats in more places: the middle of either side and every corner. Its buttons can be turned off. A card with nothing to show (no notifications left) leaves, and the cards under it glide up; when it comes back they make room again.
  - **Roost Buttons**: round buttons that each float on their own, and a small list with each device's state under a title.
  - **Roost Media**: an album-cover look and a small player, with a choice of line for the song: straight, wavy (it moves while the song plays), dots or none.
  - **Roost Thermostat**: a simple look with a big number and warmer and cooler buttons.
  - **Roost Alerts**: one card with a title, like a phone's notifications, and Home Assistant's own notifications (each can be cleared).
  - **Roost Nav**: an app colour for each button, a round coloured button like an app icon.
  - **Roost Nav: a cards panel.** A button can open a panel beside the bar with the cards you choose, under a title you name. It opens as a side panel or filling the screen, and a button switches between the two with a smooth move. Its icon is a side panel that shows open or closed with the panel; a second button can show and hide Home Assistant's top and side bars.
  - **Roost Float**: every card shown at once can be as big as the biggest one, so the messages match the music.
  - **Roost Chips**: a weather device shows a round coloured sky (a glowing sun, a moon, rain) and the temperature; chips can line up at the far end, like a corner badge.
  - **Roost Nav**: a round app button that is chosen gets a ring that follows its circle.
  - **Cards in a screen with a set height** (like a Roost Builder screen) that use the small look now fill their place, with the picture in the middle, so a row of cards ends at the same line.
  - **Cards panel**: it stays inside the screen with the same gap from the edge as the bar, filled or not, and each card in it keeps its own height.
  - **Roost Media**: the small player's header matches the other cards.
- **New card: Roost Float.** Cards that float over the dashboard, each one only when it is wanted: someone rings the doorbell, the washing is done, a window is open while the AC cools. It leaves by itself when it is no longer true, or after the minutes you choose. Swipe sideways between the cards (as a stack, a fan or a cube), turn one over to its back card, shrink them all to a bubble, or hide one for an hour. They float at the bottom, the top or a corner, above a pinned Roost Nav bar, and arrive with a little bounce. While the dashboard is being edited, all of them show in the card so you can try them. In Roost Builder it floats over a screen at the spot you pick.
- **Roost Atelier Rooms and Rooms+: the robot vacuum cleans the room on show.** With a robot vacuum in your home there is a **Clean this room** button. It sends the robot to the Home Assistant area with that room's name (Home Assistant 2026.3 or newer, with the robot's rooms matched to your areas). While it cleans, the robot drives across the room in the picture, row by row round the furniture, and goes back to its dock when it is done. Tap the button again to send it home.
- **Better motion in the room pictures.** The TV shows a moving picture on its own screen and lights the room. Air leaves along the bottom of the AC, flows into the room and falls to the floor, in the colour of cooling or heating and at the fan's speed. A ceiling fan blurs into a disc in its own shape. A humidifier gives off mist, and a camera blinks while it records. These need room pictures made with Roost Atelier 0.27 or newer; older pictures keep the simpler motion.
- **New card: Roost Atelier Rooms+.** Roost Atelier Rooms with more around the picture. The room stands on the card itself, without its grey ground. Next to its name are its temperature and humidity. Buttons that are on show a value (60%, 23°). Under the picture: **All off**, **Evening** (the room's lights on and its curtains closed, or a scene you choose) and **Follow me**, then a list of the room's devices, then a small picture of every room with a count of what is on. The grid button shows the whole home at once. Swipe the picture for the next room. Holding any device opens the same pop-up as every other Roost card, with the same pop-up settings.
- **Roost Atelier Rooms: three more ways to lay out the room buttons.** One line that slides sideways, groups (living, bedrooms, baths, outside), or one button that opens a list of rooms with what is on in each. The old layout stays the default.
- **More sizes.** Roost Atelier Rooms and Rooms+ have a **Size** section: height of the picture, how big the room is drawn, size of the device buttons, size of the room buttons, and the widest the card gets. Roost Home Tour gets a widest width and a size for the buttons on its pictures. Roost 3D Home gets a widest width and can be taller.
- **Fixed: Roost Atelier Rooms in Arabic.** The device buttons could jump to the mirrored side of the picture. They now stay on their devices.
- **New card: Roost Atelier Rooms.** Each room as a little model, from pictures Roost Atelier makes. The lamps that are on glow the way they really light the room (and in their own colour), the room turns to evening after sunset, the AC blows, the fan turns, the TV flickers and an open door pulses. Tap anything to switch it, hold for its controls. Room buttons sit under the picture, a line says what is on, and **Follow me** changes the room by itself from a room sensor or from movement. It needs Roost Atelier's **Make room pictures**.
- **Roost Photos: your own photos without typing addresses.** Choose **A folder in My media**, pick any photo in it, and every photo in that folder is shown (and the folders inside it, if you like). Photos can also come from image and camera devices. Typing web addresses still works.
- **Roost Photos: real sample pictures** instead of drawn ones.
- **Roost Photos: go back, swipe and pause.** Tap the right side or swipe for the next photo, the left side to go back (the other way round in Arabic), and hold to pause. Arrows show when you point at it on a computer, and the arrow keys and space bar work.
- **Roost Photos: shuffled or in order, and photos shown whole.** Upright photos can be shown whole over a soft blurred copy instead of being cut.
- **Fixed: Roost Photos' size in the editor.** In a Sections view the Layout tab now shows its real size, and the photos fill whatever size you drag it to.

## 1.43.0

- **The task bar is its own choice now.** It used to hide in More look settings, as a glass look. Now the first thing in the bar's settings is **What kind of bar**: two pictures, Navigation bar or Task bar. Pick Task bar and its ready-made arrangements appear right under it, and everything it holds has its own section, straight after the buttons: where it sits, clock and calendar, weather, music, notifications, quick controls, status icons, pinned shortcuts, start button and search, and behaviour. Settings that only make sense for the other kind are hidden. Bars already set up as a task bar keep working as they are.
- **Task bar music:** show or hide the song name, choose previous/play/next or only play, and whether the player stays while paused. Picking Task bar now turns the player and the start button on.
- **Task bar weather:** the weather in words can be switched off, and it is in Arabic when the card is.
- **Fixed: the task bar while editing.** Its page names now follow the width it really has, so they no longer run into each other in the editor's preview.
- **Fixed: the task bar's top strip in full screen.** With Home Assistant's bars hidden, the strip along the top covered the top of the first card. The cards now keep their room.
- **Task bar: the floating ball becomes the line.** A ball has no room to rise over so thin a bar, so on the task bar that movement shows as the line.

## 1.42.1

- **The task bar inside Roost Builder screens.** Placed on a Builder screen, the task bar now fills the edge it is given: across the top or bottom, or standing down a side, with its panels opening next to it.

## 1.42.0

- **Three glass looks for the bottom bar.** A new "Glass look" setting on Roost Nav: **Liquid capsule** (a clear lens slides to the chosen page), **Aurora** (your colour glows up from under the chosen page) and **Prism edge** (a rim that splits light into colours).
- **The bottom bar and the top bar wear the glass styles.** Liquid, crystal, smoked, milky and tinted now give the bars the same bright rim, shine and grain as the cards, and the same blur.
- **A task bar look for the navigation bar.** Your pages on one side and a tray on the other, with the weather, the notifications, quick controls, status icons, a small player, pinned shortcuts, and the time and date. The clock opens a calendar you can add events to; the bell opens grouped notifications with a button to act (Lock, Close, Turn off); a start button lists every page and can search pages and devices. It can hide by itself and leave a thin handle.
- **Task bar: four shapes and three ready-made arrangements.** Edge to edge panel, one floating island, a dock with a separate tray, or a side dock with a strip along the top. It sits at the bottom, the top, or either side. "Ready-made arrangement" sets one up in a tap (classic panel, floating island, side dock) and everything stays yours to change: pages first, in the middle or last, the order of the tray, plain or capsule tray items, one or two lines for the clock.
- **Task bar: pages as icons, dots, lines or numbers.** A small pager instead of icons, if you like it quieter.
- **Task bar: a day line.** A thin line along the bar fills from sunrise to sunset, then again through the night.
- **Twelve new Roost icons,** drawn for the task bar (the Roost nest for the start button, bells, skip buttons, sliders, light and dark, clouds). The task bar and its panels use Roost's own icons wherever there is one; a switch turns that off.
- **Arabic for the whole task bar:** every setting, panel, button name and weather word, with the bar and its day line running right to left.
- **Fourteen ways for the bar to move.** A new setting on the bottom bar and side rail, "Movement of the chosen page": glide, rising name, growing pill, floating ball, line, spotlight, fill up, soft pulse, underglow, ink dot, weight, frame, band of light and breath. All calm, in one soft colour. A movement is added to the chosen-button style, it never replaces it, and it works on any background, glass or not.
- **Three more glass looks for the bar:** frosted shelf (joined to the bottom edge), cradle (the middle button is raised) and smoked rail (dark glass for bright wallpapers).
- **The Device card moves.** Its list arrives row by row, readings count to their new number, the small card's value steps up or down with the arrow, its icon breathes while the device is catching up, and a ring says "done" when it has the new value. Opening and closing the list is animated too. It follows the movement setting (lively, calm, off).
- **Glass styles now always show.** A bar set to "Frosted glass" by its own Background setting did not change when you picked milky, smoked, liquid, crystal or tinted, and a solid card or bar ignored the choice. The bars now follow the style fully (sheet, blur, rim and grain), and picking a glass style on a solid or clear card or bar switches it to frosted glass, so you see the change at once.
- **Chips and the room strip wear glass piece by piece.** The rim used to be drawn around the empty space; now every chip and the room strip is its own piece of glass.
- **Light and dark is now a chip.** The Roost Light/Dark card has moved into Roost Chips: a sun in light, a moon in dark, and it turns as it changes. The chip can show its word, offer "Automatic" (follow the phone) and switch a helper for automations. Dashboards that still use the old card keep working and show that one chip; it is no longer offered in the card list.
- **Arabic:** about a hundred more words and phrases across the cards ("3 days ago", "Next: General, Thursday", "Watering Front lawn"), the bins week letters, photo captions, and all the new settings.

## 1.41.0

- **Extra looks you can switch on.** Roost Lock: a big padlock whose shackle opens. Roost Title: a line under the title that draws itself. Roost Timer: "Done" with the timer's name when it ends. Roost Network: chosen devices shown by name, popping in when they join. Roost Sleep: the night drawn as a line, from a sleep-stages sensor.
- **Fixed:** the small TV on the remote now answers even when movement is Off; a ticked to-do item no longer overlaps the "Clear ticked" line.
- **Fixed: Roost Sun's arc.** The bright part of the sun's path was drawn as a few broken strokes on some screens; it is one clean arc again.
- **New card: Roost Backup.** Is the home backed up? When the last backup was, when the next one is due, and a button to back up now. A running backup shows itself climbing; when it is done the ring closes into a tick.
- **New card: Roost Photos.** A picture frame for your own photos: each drifts slowly, melts into the next, and thin bars show when it will change.
- **Roost Sleep: a score ring.** When a sleep score is set, a ring fills to it. **Roost Row:** its number rolls digit by digit, its state word stretches, and a ring that fills up ends on a tick. **Roost Tank:** the water keeps a gentle wave. **Roost Water heater:** the reading gives one beat when the water is ready.
- **Roost Now: a stack look.** The most important thing sits in front with the next ones waiting behind; when it is over it lifts away and the next comes forward.
- **Roost Gauge: a needle dial.** A half dial from green to red with a needle that swings to the reading and settles.
- **Roost Modes: a house picture.** A small house whose sky and windows change with the mode (day, away, night).
- **Roost Bins: the week ahead.** A new setting shows the next seven days with a dot on each collection day and a marker that glides to the next one.
- **Roost Tile: door and window pictures.** A new setting, "A small picture instead of the icon (doors and windows)": a door that swings on its hinge with light spilling in, or a window whose pane slides open. Automatic picks the right one from the sensor's kind.
- **Roost Fridge: a fridge picture.** A new setting, "A fridge picture whose door opens, with a ring that counts how long": a thick door with its own shelves swings open on its hinge, light comes on inside, and a ring fills until your warning time is reached, then turns red and the card pulses.
- **Roost Remote: a small TV on the card.** A new setting, "A small TV on the card that answers each button": the arrows move the highlight across the screen, OK opens what is highlighted, the volume keys bring up a volume bar, and Power turns the screen off and on. Each button sinks under the finger with a soft light.
- **Roost Light: a real bulb.** A new look, "Card with a real bulb that lights up": the filament warms first, the glass fills with light, and the glow spreads on the wall behind, in the light's own colour. Going off, it happens the other way round.
- **More movement, still under the one setting.**
  - **On and off:** on Tile, Light, Lock and Room cards the new colour spreads from where you touched, or warms up from the card's icon when the change came from somewhere else. The Tile card has a setting for it ("When it turns on or off": automatic, ripple, warm up, none).
  - **Scenes, moods and buttons** answer a tap with a shine that runs across and a small tick.
  - **Dials and rings** sweep to a new value (the thermostat's knob rides its arc, and the arc breathes while the unit is working), and rings fill when the card arrives. Bars grow and chart lines draw themselves when the card arrives.
  - **Words roll over:** a state that changes its word ("Off" to "On", "Locked" to "Unlocked", "Away" to "Home") rolls in instead of swapping. A changed icon pops in with a small turn.
  - **Pictures melt:** an album cover turns to the next one; other pictures fade over instead of blinking.
  - **Choices:** in a row of choices the highlight comes over from the one chosen before. In Rooms and Room list, a room's cards come in one after another from the side the room is on.
  - **Lists:** an entry that moves glides to its new place, a new one lands (a family note lands like paper), and the card's icon swings when something new arrives in Alerts, Activity, Timeline, Deliveries, Notes and To-do.
  - **People:** someone coming home sends two soft waves out from their ring. **Doorbell:** a ring sends waves out from the picture. **Weather and Sun:** the sky changes over instead of swapping. **Timer:** the last ten seconds beat softly and it ends with a quiet tick. **Title:** a section title writes itself in when the page opens.
  - **Automations:** when one runs, a light runs across its row and its icon beats once. **Buttons:** a press sends a ripple from the middle, the icon turns while it works, and a tick confirms. **Graphs:** a new reading glides in from the side and the dot at the end beats.
  - **Prayer times and Agenda:** what comes next glows softly and steps up when the list moves on. **Alarm:** each digit typed drops in, and a wrong code makes the card shake its head. **Medicine:** a dose marked as taken drops its pill into place. **Kids:** pausing dims the child's picture; resuming wakes it. **Announce:** sending a message sends waves out from the speaker. **Swipe:** the page dots stretch with a spring.
  - **Sliders:** the value rides in a small bubble above your finger while you drag. **Lists:** an entry that is removed leaves in sight (a note lifts away, anything else sinks). **Sun:** the sun travels along its path to where it is now when the card arrives. **Lock on a tile or row:** the icon lifts open or drops shut. **Alarm:** the shield beats while it is arming. **Plant:** a thirsty plant droops and stands back up when watered. **Family map:** arriving somewhere sends out a ripple. **Deliveries:** a soft light travels along a parcel's line. **Remote:** a soft light under the button you press. **Loading:** a card whose device has not answered yet breathes.
  - **To-do:** a ticked task draws its tick and a line strikes through its words. **Timer:** the ring warms to pink in the last seconds and ends on a green ring with a tick. **Alarm:** an arc runs round the shield while it is arming, and typed digits show as dots. **Lock on a tile or row:** a padlock's shackle swings open or snaps shut. **People:** the status dot pops. **Doorbell:** the picture slides in. **Announce:** the words appear as they are said. **Timeline:** a new event's dot pops and the line grows to it. **Title:** a line draws across under it. **Car:** a light sweeps through the battery while charging. **Loading:** a soft light sweeps across a card that is still waiting for its device.
  - **Media:** a thin bar shows how far the track is and flows on by itself while it plays. **Deliveries:** a glowing dot sits where the parcel is and glides on when it moves a step.
  - **Irrigation:** a running zone fills along its bottom edge as its time runs down. **Room list:** the room that opens unrolls from its row. **Top bar:** the greeting and the clock roll over when they change. **Sleep:** the night's arc draws itself. **Swipe:** at the first and last card the page resists like rubber.
  - **Kids:** a ring runs round a child's picture while they are online and stands still while paused. **Medicine:** a dose not yet taken shows as an empty dashed slot. **Network:** signal bars fill one after another. **Device:** a dot on the icon breathes while the device is online, and an update shows its progress.
  - **Grocy:** each thing in stock shows how fresh it still is as a thin line that drains towards its date, and an item taken off a list slips into the basket.
  - **Attention:** something that is waiting for you (a dose that is due, ink running low, a thirsty plant, a delivery arriving today) breathes softly.
  - Calm keeps all of this short and plain; Off stops it, and so does the device's own "reduce motion" setting.

## 1.40.0

- **Movement everywhere, with one setting.** Cards arrive one after another when a page opens, a button or small card dips under the finger and springs back, switches stretch as they flip, a bar swells while it is dragged, more numbers count to their new value, a ring fills round the finger while a card is held, and a device that comes back online flashes once. Roost Page has one setting for the whole dashboard: Lively, Calm or Off. Devices set to reduce motion always get Off.
- **Roost Clock, flip face:** the flap now falls with a shadow and lands with a small bounce.
- **Frosted glass: glass styles and fine controls.** Five ready-made styles (Smoked, Milky, Liquid, Crystal, Tinted with the card's colour), and new settings to fine-tune any of them: glass tint (or your own colour), grain, a lit or liquid edge, shine across the top, and how much colour comes through from behind. Blur now goes up to 60. Roost Page can give one glass style to every card. Window glass takes the grain, edge and shine too.
- **Roost Page: soft blurry backgrounds.** Twelve ready-made backgrounds made of soft colour (Evening glow, Sunset haze, Dawn, Ocean mist, Aurora, Forest light, Rose, City lights, Storm, Midnight, and two light ones), made for window glass cards. No picture files needed.
- **Pop-ups arrive with a movement.** Up from the bottom, growing in the middle, or in from the side, matching where the pop-up opens. It springs: it runs a little past its place and settles, what is inside follows row by row, and it leaves quickly the way it came. Two settings: "How it arrives" (the movement, or none) and "Feel of the movement" (bouncy, jelly or smooth). The Roost Popup card has both too.
- **Roost Curtain: a proper rod.** The curtain now hangs from the rod instead of sitting behind it: rings that go around the rod, a rod that threads through the curtain (eyelets), a track with gliders, or a motorised track with its motor at one end. New settings: "What it hangs from" and "Rod or track finish" (steel, brass, copper, black, white, wood).
- **Window glass:** accents turn a calm white (or dark in the light theme) unless a card has its own colour, the weather card follows the glass by itself, and the "set me up" placeholder follows the theme.
- **New: Roost Moods.** Lighting moods for a room. Each tile shows the colours its scene gives the lights, the mood used last wears a ring, and the colours drift slowly.
- **Window glass on every card.** A new background choice in every card (More look settings): a light, shiny sheet of glass that blurs what is behind it, like the weather window. Roost Page can give it to all its cards at once.
- **Roost Weather: five new looks.** Glass (frosted glass over a sky that follows the time of day), Line (thin drawn weather that moves gently), Window (real-looking rain running down the glass), Day arc (the sun moving from sunrise to sunset) and Wall (one wide line for a tablet).
- **Roost Weather: a plain look.** The card's own colour with one quiet weather icon (in a colour you pick), for calm dashboards.
- **Roost Thermostat:** the dial colour now works in the Nest look too (arc, power button, mode and glow), and the status badge in the corner can be hidden.
- **Roost Tile:** icons can be much bigger (up to 72).
- **Fixes:** the water heater's boost button; a "set me up" card now follows the theme; words on dark glass stay readable in the light theme.

## 1.39.0

- **On and off, your way:** cards with an on/off control (Tile, Light, Values, Device, Automations, Curtain, Kids) have a new choice in **Box and text**: a switch, the words On and Off, a round power button, or a pill that fills with colour when on. It follows the card's colours and speaks Arabic.
- **Roost icons in thin lines, 445 of them:** `roost:` icons are now thin, line-only drawings, light and calm on a tile, and the main devices have more detail. The pack grew from 210 to 445: the furniture, light fittings and stairs from Roost Atelier, and the everyday controls (play, pause, volume, undo, redo, search, copy, save, arrows, RF, infrared, 3D, floor plan and more). The two-tone set is still there as `roost-duo:`.

## 1.38.0

- **Roost icons:** a two-tone icon pack drawn for Roost (a line drawing with a soft filled part), 210 icons for the home: every room and piece of furniture, kitchen and bathroom things, lights, AC and heating, curtains and blinds, doors, locks and every kind of sensor, energy and water, electronics, weather, the garden, cars and bikes, family, health, cleaning, travel and places, and local touches such as a dallah, incense burner, majlis, mosque, crescent and prayer mat. Type **roost:** in any icon picker in Home Assistant to use them in any card.
- **New: Roost Device.** Pick a device and the card shows everything it can do by itself: temperatures, modes, switches, buttons and readings. A small look shows its main value with up and down arrows, and the change (3.0° → 3.5°) in orange until the device has it.
- **Roost Light: a colour look.** The whole card takes the colour the light gives, with a slim brightness bar. Add more lights to the same card: they switch and dim together, and their colours blend from one side to the other.
- **Roost Scenes: a list layout.** Rows with a colour dot (or the icon in its colour), the name, and a small line with its room, in as many columns as fit. Good for moods and for scripts you run often.
- **Roost Media: colours from the album cover.** The card takes its colours from what is playing, with a big cover picture.
- **Roost Family notes: one yellow pad, written by hand.**
- **Roost Values:** switches, lights and buttons can be added too, readings get fitting icons, and switches slide the right way in Arabic.

## 1.37.0

- **Box and text, on every card:** a new section in each card's settings to pick the box colour (the Roost style, one colour of your own, or a Roost colour with the same soft gradient as the Roost buttons), the text colour, the box shape (rounded corners, square corners, pill or a **circle**), the font, and the size of the text and buttons. On a chosen box colour the text turns dark or light by itself so it stays easy to read. A card that lights up when on keeps its colour.
- **Nothing runs into anything:** with a circle or bigger text, everything inside the card is made smaller together until it fits in its box, so words and buttons never overlap or get cut off.
- **Your own pop-up, made of blocks:** a card can open a pop-up you make yourself in Roost Builder: titles, text, icons, buttons that do anything (switch a device, run a scene or script, call any action, open a page or a link), switches, sliders, values, pictures, space, and whole Roost cards, side by side on a grid. A button can close the pop-up after it runs.
- **Pop-ups can be changed fully:** besides where it opens, its size, roundness and darkness, a card's pop-up now has its own box colour, text colour, font and size of text and buttons.
- **Roost Rooms Selector: names always fit their buttons.** A name too long for its button gets smaller (a name of two words may take two lines); if it still does not fit, the button grows to it. Never cut off, never spilling out. With "Same width, filling the bar", the chosen room's button takes the room its name needs.
- **Text size** for the room buttons, and a switch to turn the shrinking off.

## 1.36.0

- **The card settings in Arabic.** When Home Assistant (or the screen's Roost language button) is set to Arabic, every Roost card's settings form speaks Arabic and runs right to left: labels, section titles, help lines and choices.

## 1.35.0

- **Pop-up settings on every card** (Pop-up, in the card's settings):
  - **Pop-up on or off:** Roost's pop-up, Home Assistant's own window, or no pop-up at all when the card is held.
  - **Where it opens:** from the bottom (as before), in the middle, or from the side (the other side in Arabic).
  - **Size:** small, medium, large or full screen.
  - **Look:** solid or frosted glass, how round its corners are, how dark it gets behind it, and its own colour.
  - **Title** of your own, **opens with everything shown**, **history and details** on or off, and **closes by itself** after a number of seconds.
  - Nothing changes on a card until one of these is set.
- **Navigation rail inside a Roost Builder screen:** its buttons and picture are centred and spaced exactly as on a dashboard.
- **Full screen buttons work on Roost Builder wall screens:** switching full screen off brings Home Assistant's top bar and side menu back, and on again hides them.

## 1.34.1

- **Top Bar inside a Roost Builder screen:** it stays in its own space on the screen (and in the builder's list of cards) instead of pinning itself to the top of the whole page, and shows no editing notes there. On dashboards nothing changes.
- The navigation bar and the Top Bar recognise Roost Builder screens under the new name too.

## 1.34.0

- **Robot vacuum, more real:**
  - **Two side brushes made like real ones** (short arms, fans of thin dark bristles) that spin while it cleans.
  - **Mopping:** robots that mop show their mop pads down and turning, one pad and one brush reaching out for the edges, and a light wet shine on the floor. It says "Mopping".
  - **Lanes:** while cleaning, the robot drives back-and-forth lanes over a floor.
  - **On your real map:** when your map camera says where the robot is (Xiaomi Cloud Map Extractor, Valetudo and others give its position and calibration points), the 3D robot sits on the map at that spot, turned the way it faces.
- **The navigation bar fits anywhere in a Roost Dashboard screen:** left, right, top, bottom or in the middle. In a wide space it is a bar across, in a tall space a rail down. Dashboards that already use the bar are unchanged.

## 1.33.0

- **The 3D model is the control.** With the 3D model on, the card is now just the model, its name and one line. Tap, swipe sideways, or hold it for more; a line under the model says what each does. Prefer all the buttons? Pick **Controls → Full card** under Look.
  - **Fan:** each tap goes off → low → medium → high → off. Swipe sideways to start the swing, swipe again to stop it.
  - **Air conditioner:** no dial. Tap for on or off, swipe sideways for the next swing, and − 22° + under the model.
  - **Air purifier:** taps step the speed like the fan; swipe for the next mode.
  - **Water heater:** tap for on or off, − and + for the water.
  - **Garage, front door lock and robot vacuum:** tap twice, so nothing moves by accident. Swipe the robot twice to send it home.
  - **Washer, tank, pool, 3D printer, router and power backup:** tap for the details.
- **A better front door.** The lock is seen straight on, close up: the keypad with its light and the lever, the wall beside the frame, and the door swinging away when it opens.
- **Roost Room List:** your rooms as a list with each room's temperature and what is on. Tap one to show its devices beside the list (or under it on a phone), or to open its own page.
- **Roost Swipe:** put any cards in it and swipe between them, with dots under (or over) them. It can move on by itself and waits while you touch it.
- **Sensor chips in Roost Chips:** readings get their own icon and colour (cold blue, warm orange, low battery red, poor air orange), and motion, leak, smoke and gas sensors become chips that turn red when they go off.
- Fixes: the kitchen card's rows stay together on narrow screens; the washing machine at rest no longer asks for a missing picture.
- **Fix for HACS installs:** HACS now installs the 3D pictures together with the card file. Before, only the card file came along, so the 3D models could not show.

## 1.32.0

- **3D models for the machines in your home**, made in Blender, each moving with what the device is doing:
  - **Air conditioner** (Roost Thermostat): the flap follows the swing (fixed, up and down, or left and right), blue air when cooling, orange when heating.
  - **Fan**: the blades turn at the fan's speed, and it swings left and right when it oscillates.
  - **Washing machine**: the drum rocks while washing, spins fast, and the door opens when it is done.
  - **Air purifier**: the light ring shows how clean the air is; the fan turns faster at higher speeds.
  - **Water heater**: its dial points to the water temperature and the lamp glows while it heats.
  - **Garage door, rooftop water tank, pool, 3D printer, kitchen machines, router, power backup, wheelie bins, robot vacuum and front door with its smart lock.**
- **3D model on or off.** Every one of these cards has a **3D model** switch at the top of its Look settings. Off brings back the 2D drawings, and you pick which one.
- **Three new cards:** **Roost Sun** (sunrise to sunset, midday, and how much longer or shorter the day is than yesterday), **Roost Fridge** (fridge and freezer temperatures, open-door warnings, eco or quick-freeze modes) and **Roost Activity** (which rooms had something happen, and how long ago).
- **Roost Agenda** has a month view. **Roost Graph** has look-back buttons (day, week, month, year). **Roost Automations** can check itself: automations that are not working, switched off, never ran, or quiet for a month.
- **Snappier.** Card settings no longer redraw on every change in the home, and the 3D cards keep only two pictures on the page at a time and pause their motion when they are off screen.
- The power backup's battery number sits straight on its little screen.

## 1.31.0

- **Roost Car from every side.** The realistic petrol and electric cars now also come seen from the side, from the back corner and from above. Buttons under the car turn it: Front, Side, Back, Above.
- **It turns to what is open.** Open the boot and the car turns to its back; open a door and it shows the side, with that door or the boot glowing orange. When it closes, the car turns back. Tap the glowing part for its details.
- **Lights on every side.** The front light bar glows, pulses and flashes from the front and the side; from the back, the red tail bar does.
- **Outlines that sit on the real seams**, the window frame included, for every door and boot. If one does not fit your picture, move it yourself in the settings under **Door and boot outlines**: drag the square dots, tap the outline to add one, double-tap one to remove it.

## 1.30.0

- **Every card's settings look the same.** Top to bottom: **Start from**, **Device** (open), **Look**, the card's own parts, **More look settings**, **What it shows**, **Tap and hold**, and **More** (closed). The settings people rarely touch (not working, frosted glass, who sees the card, language, numbers) now wait under More instead of filling half the screen.
- **Pick the look by seeing it.** Styles are small live pictures of the card itself (curtain kinds, thermostat dials, clock faces), colours are dots, and light or dark is three buttons: Auto, Light, Dark.
- **A one-line explanation** under every setting whose name is not enough.
- **Start from Simple or Detailed.** One tap shows only the main control or everything; change anything after.
- **Easier on the dashboard.** The first time you tap a card that does more when held, a small note says so (in Arabic too). Buttons that were small are now at least 40 px, and switches are easier to hit.
- **Plain words.** "Only show this card to these people" lists the people by name with a tick box; no setting says "entity" any more.
- **Seven new cards**, each with the same settings layout:
  - **Roost Guest Wi-Fi**: a QR code guests scan with their camera to join, plus show or share the password and turn the guest network on.
  - **Roost Announce**: type, tap a ready message or speak, pick rooms, and it plays on those speakers.
  - **Roost Kitchen**: oven, air fryer, dishwasher and coffee machine with time left and a green "Ready to serve".
  - **Roost Kids' internet**: pause or resume each child's device (tap twice), and a bedtime switch.
  - **Roost Family notes**: sticky notes for the whole family, kept in a to-do list so every screen shows the same.
  - **Roost Deliveries**: parcels with a step bar and the day they arrive.
  - **Roost Power backup**: UPS battery ring, how long the home keeps running in a power cut, and what it keeps on.
- **Roost Car, rebuilt.**
  - **Petrol or electric**, chosen in the settings or found from your devices. A petrol car shows its fuel, range, engine and distance driven; an electric one its charging.
  - **A realistic car whose lights mean something**: a soft glow while unlocked, a blue pulse while charging, a shine over the grille while the engine runs, and a greeting when you unlock.
  - **Or a drawn car**: an SUV, sedan, hatchback or pickup, seen from the side or from above.
  - **Cool it, find it**: start the AC (cold air moves over the windows), flash the lights to find it, hold the picture to see where it is, and an open door or boot glows.
  - **More than one car on one card**: swipe the picture or tap the dots.
  - **A lock button on the car** opens the lock's sheet, where you slide to unlock, so a stray tap never opens your car.
- Every new card works in sample mode, in Arabic, and in light and dark.
- **Fix: sample cards follow dark mode and Arabic.** Cards showing sample data were always light and in English.

## 1.29.3

- **Arabic numerals or Indian numerals.** In Arabic, choose 123 or ١٢٣ for the whole screen with a new numbers chip or bar button, or for one card with **Numbers in Arabic** in its editor. The clock and prayer cards follow the screen's choice unless you pick one. Units such as °C keep the right order next to Indian numerals.
- **Gypsum colour for curtain boxes.** The gypsum, cornice and light-strip boxes above a curtain can now match your ceiling: pick a colour from the list or type your own (`box_color`).
- **The bar looks the same on every page by itself.** The bottom bar and the top bar on every page now follow the look of the bar on the dashboard's first page (glass, blur, colours, size, shape), while each page keeps its own buttons. Change the first page's bar and every page changes with it. A bar that should look different can turn on **Its own look**. While editing, each bar shows its own settings.

- **Arabic and other right-to-left languages, checked card by card.** The big room icon of the halo room card sits bottom right; every bar fills from the right and its slider follows the finger the right way; prayer and day timelines and good-range bars start on the right; graphs and small trend lines run from the right; the lock slides to the left; swiping between rooms goes the other way. A TV remote's direction pad and the thermostat and fan dials stay as they are, like real ones. Many more words are in Arabic: dates, sunset, "See all", "in 4 h 35 min", room summaries, graphs, the lock, the light's Warm / Neutral / Cool, and more. These rules now run with every test.

- **Fixes found while filming on a real Home Assistant.** Tapping the thermostat's lock no longer also opens the details sheet. The details sheet now uses the name and icon you gave the card ("Living room AC", not the device's own "Hvac"). In Arabic, the thermostat's − and + and a media player's previous / play / next stay where they are, like the dial; the alarm says "arming", "armed away" and "off" the same way; the prayer card shows Arabic names and the Hijri month when the dashboard is in Arabic (unless English names were chosen); and "last ran 9 d ago", "in 43 min", the curtain's "Tap to stop" and the prayer calculation methods are in Arabic.
- **Every GIF recorded on a real Home Assistant** with its own fonts, icons and theme.

## 1.29.2

- **Safer with unusual names and values.** Everything the cards show that comes from Home Assistant (names, states, attributes such as temperatures, units, modes, colours, battery levels and positions) and every card setting is now checked before it is drawn: text is escaped, numbers must be real numbers, colours must be real colours, and pictures and fonts can only hold what an address or a font name needs. A name or value with odd characters now just shows as text.
- **Media card picture.** When the cover picture can't load, the icon now takes its place through an event listener instead of an inline handler.
- **Safety rules run with every test.** A new check (`tests/safety.test.mjs`) stops a release if any card goes back to inline handlers, unescaped values in attributes, raw colours, or anything loaded from outside sites.
- **Fonts.** Inter and Space Grotesk are bundled with the cards (since 1.28.1), so no dashboard loads anything from Google Fonts.

## 1.29.1

- **One look for the bar on every page.** The bottom bar is a card on each page, so each page kept its own look (frosted on one page, solid on another). While editing a bar, press **Use this look on every page**: its look (glass, colours, size, shape, labels) is copied to the bar on every page of the dashboard and saved, while each page keeps its own buttons. The top bar has the same button.

## 1.29.0

- **Thermostat lock.** Roost Thermostat has a new **Lock** setting so it can't be changed by accident: lock the temperature only, or everything (temperature, power and modes). A small lock sits next to the status; tap it to unlock, and it locks itself again after the time you choose (15 seconds unless you change it). Touching the locked dial just wiggles the lock.
- **Holding a sensor says each thing once.** The sheet no longer repeats itself: the line under the name says when it changed (the big number already shows the value), the small chart hides once the full 24-hour chart is open, and the "last change", "since" and "that is" lines that said the same thing are gone.
- **New: Roost Top Bar.** The bottom bar's twin at the top of the screen, in the same frosted glass and colours: back and forward buttons that follow where you have been (dimmed when there is nowhere to go), the page's name or your own title in the middle, the time if you like, and a few buttons of your own on the right (a page, full screen, light and dark mode, Arabic and English). It leaves room so it never covers cards, and in Arabic the arrows turn round.
- **New: Roost Scenes.** A row of round scene buttons in one card. With two, three or eight buttons they are always spread evenly and centred, and long names wrap under their own button instead of running into the next one. Choose **Stacked** to overlap them like a dock: the button under your finger (or mouse) lifts and shows its name; slide along to pick one and let go to run it.
- **Roost Scene (round button):** a long name now wraps under its own button instead of spilling over its neighbours.
- **Curtain box.** Roost Curtain has a new **Top of the curtain** choice: the rail as before, a gypsum curtain box, a gypsum box with cornice, a gypsum box with hidden light, a fabric pelmet (in any of the fabrics, straight or scalloped), or a wooden pelmet (oak or walnut).
- **Your own background picture.** Roost Page (and Roost Panel) can show your own picture behind the whole page, staying still while you scroll, with darkening and softening sliders.
- **Frosted glass on every card.** Choosing Frosted glass now blurs what is behind any card, the same way as the bottom bar, not only on some of them.

## 1.28.1

- **Safer icons.** Every icon name, including ones that come from devices (like a robot vacuum's dock buttons), is now made safe before it is shown, so an odd value can never break the dashboard.
- **Fully local fonts.** Inter and Space Grotesk are now built into the card, so dashboards no longer load fonts from Google (no viewer's address is sent anywhere). See docs/FONTS-LICENSE.md.

## 1.28.0

- **Home Tour: zoom in on a room from above.** A new setting, Tapping a room: Goes inside it in 360° (as before) or Zooms in on it from above. Zooming flies the whole-home picture smoothly in to the room, then shows the room's own close-up from the same angle with every device big enough to tap. The home button flies back out. A 360° button goes inside from there.
- **Tap anywhere on a room** on the whole-home picture to go to it (not only its name).

## 1.27.1

- **Home Tour outlines sit right on each device.** With pictures made by Roost Atelier 0.19.4 or newer, every dotted outline covers the device exactly (older pictures use the old guess). Smaller outlines sit on top, so a lamp in front of a curtain can still be pressed.
- **Home Tour shows only this room's devices.** Moving to another room no longer leaves the last room's outlines behind.
- **Every press works in the Home Tour side panel.** Its buttons are never rebuilt while your finger is on them.

## 1.27.0

- **Follow me** (Roost Rooms Selector): the card opens the room you are in, from the presence or motion sensors in each room, or from a Bluetooth room tracker such as Bermuda. After you pick a room yourself it waits a couple of minutes before following again.
- **Arabic fits properly.** Buttons and switches move to the left and the room icon to the right, so names never run under them; switch knobs slide the right way, and numbers keep their units in order (214 km, 1240 L). The slide-to-unlock bar still slides left to right.
- **A language button in the navigation bar.** A bar item set to *Arabic and English* now switches the language.
- **Home Tour:** devices have dotted outlines; pressing one opens a side panel with the device in 3D and all its controls. Picture addresses are plain, so they always load.

## 1.26.0

- **Roost Chips has five new looks** (card settings → Look). The classic pills stay the default.
  - **One status bar:** one bar split into equal parts, with a short word under each icon ("Closed", "Armed", "3 on", "22°", "2 home").
  - **Pills, plus a line for anything that needs you:** a door or window left open, a leak or smoke, an unlocked lock, or the alarm off while nobody is home gets its own big line on top, with how long it has been like that. Tap it for the device.
  - **Rings that fill:** each chip is a ring that shows how many are on: 3 of 9 lights, 1 of 2 ACs, who is home.
  - **Grouped:** capsules for safe (doors, alarm, locks), comfort (lights, AC, TV) and who is home.
  - **Glass dock:** a floating glass bar of icons; the one you tap opens in purple with its words.
- Every look keeps one row on phones, works in light and dark, and opens the same lists (lights with switches, who is where).
- Fixed: chips for full screen, light and dark, and language had their name read out twice by screen readers.

## 1.25.1

- **While a details sheet or popup is open, your finger only moves the popup.** The page behind no longer scrolls, swipes don't change the dashboard page, and a list inside the popup scrolls only itself. Everything behind is free again the moment it closes.
- **Smoother pull-up for more.** Pulling the details sheet up now grows it under your finger, and it settles with a short glide when you let go (a quick flick is enough). Pulling down shrinks it back or closes it the same way, and a small pull just springs back.
- The Roost Home Tour picture can be dragged without changing the dashboard page.

## 1.25.0

- **New card: Roost Home Tour.** Your home as finished pictures made by Roost Atelier: the whole floor, and every room in 360°. Tap a room to step in, drag to look around, follow the arrows on the doors to the next room, or use the buttons along the bottom. Every light, AC, curtain and TV sits on the picture where it really is: tap it for its controls (or set it to switch on and off). Lights that are on glow in their own colour. The room button opens everything in that room at once.
- It loads no 3D engine, so it opens fast on phones and wall tablets. Make the pictures in Roost Atelier: open the home settings and press *Make dashboard pictures*.

## 1.24.3

- Room tiles (halo layout) never split a word of the room name across two lines. If a word like "Bathroom" is too wide, the name gets a little smaller until it fits. Room tiles side by side then all use that same smaller size, so the names on a page always match. Name size still sets the size to aim for.

## 1.24.2

- Curtains read the way people say it: up to 10% open counts as Closed, below half is Partly closed, from half is Partly open, and from 90% it is Open. The same words show on every card, the details sheet and the hero.

## 1.24.1

- Fix: dragging a curtain's bar or the curtain itself changed the dashboard page when a page-swipe add-on (like swipe navigation) is installed. Roost's sliders now keep the finger to themselves.

## 1.24.0

- **Greeting card: how the house is, as glass chips** next to the people, in plain words: “Door open”, “Doors closed”, “Someone in or near Entrance”, “Alarm off”. The room comes from the sensor's area in Home Assistant, so sensor names never show.
- New settings under *Weather and readings*: **Show** (doors and windows, someone moving, alarm, how many are home) and **Look** (chips or one sentence).

## 1.23.0

- **Presence Map: much more to set.**
  - A settings button on the card for the sensor's own settings: how long it waits before "Nobody here", tracking one or more people, the sensor's light and Bluetooth, and restarting it.
  - **Draw zones with your finger** right on the map (up to 3), choose what zones do (count only inside, or ignore inside), and remove a zone. Saved on the sensor.
  - In the card editor: name each zone, the room width and where the sensor sits (draws the walls), flip left and right, show where people walked, distance and walking or still by each person, and a row with light level, motion, moving and still counts, and how long the room has been busy or empty.

## 1.22.0

- Curtain card: new **How many folds** setting, from 1 (few, wide folds) to 6 (many, narrow folds). Works for every curtain look, your own fabric picture too.

## 1.21.1

- Details sheet: the lowest and highest numbers now match the chart, and are not repeated once you swipe up.

## 1.21.0

- **Details sheet: swiping up now works.** Swipe up anywhere on the sheet (buttons too) to see more, swipe down to go back or close.
- **"More" now shows new things, not the same numbers again.**
  - Sensors: a 24-hour chart with times, the average, the change since yesterday, and when the highest and lowest were.
  - Switches, lights, doors, people and the like: a 24-hour strip showing when it was on or open, for how long, how many times, and a short list of recent changes with how long each lasted.
  - Extra controls: light colours and effects, air-conditioner fan, preset and swing, fan modes and swing, TV or speaker source and mute.
  - Details list shows only what is not already on screen, in plain words.

## 1.20.1

- **"Not working right now" stays inside its card.** The note no longer covers the bottom bar; the bar and pop-ups always stay on top.
- **Curtain ripple look:** white folds with a straight grey band by default. The wavy band edge and curved hem are an option ("Wavy band edge and curved hem"); cream and taupe are still there as colours.

## 1.20.0

- **Curtain: softer ripple folds.** The "Ripple folds with a band at the bottom" look now has cream folds, a gentle wave where the fabric meets the band (taupe by default) and a softly curved hem, and the folds bunch together as it opens.
- **Curtain: one side, clearer.** "One curtain, opens from right to left (gathers on the left)" and "… from left to right (gathers on the right)".
- **Curtain: a picture of your fabric is enough.** Give a plain photo of the fabric and the card adds the folds (and, if you like, the bottom band). For a photo of the real hanging curtain, switch "Add folds" off.

## 1.19.0

- **Curtain: ripple folds with a band at the bottom.** A new look like most modern ripple-fold curtains: soft white folds with a second fabric sewn along the hem (light grey by default; choose its colour and height).
- **Curtain: your own curtain photo.** Give the card a photo of your real curtain (for example `/local/roost/curtain.jpg`) and it is drawn with your fabric; the folds bunch up as it opens, like the real thing. Works best with a straight-on photo of the closed curtain, cropped to the fabric.

## 1.18.1

- **Reversed curtains, everywhere.** When a curtain is set to *Reverse*, every control now follows: the Open and Close buttons, the slide bar, tapping the window, and the details sheet that opens when you hold the card (it also shows the right "% open"). Open always opens, Close always closes.
- **Slide the curtains with your finger.** Drag sideways on the window to open or close the curtains (up and down for blinds); let go and the curtain goes there.
- In the room switcher, dragging a curtain, a slider or a dial no longer changes the room.

## 1.18.0

- **Roost 3D Home (new card).** Your home from Roost Atelier on the dashboard: one calm line about what is going on, the live 3D view and the realistic photos of the whole floor and every room (tap one to see it big). Without Roost Atelier it explains how to get it.
- **A logo.** Roost Cards has its own logo: a proud rooster in front of a purple card.
- The Roost popup can now show a picture.

## 1.17.0

- **Roost Now (new card).** What matters right now, most urgent first: the alarm going off, a water leak or smoke, someone at the door (with the camera picture), the next prayer or the iftar countdown in Ramadan, a door or window open while it is hot, at night or when nobody is home, lights left on when everyone is out (one tap turns them off), low batteries. When nothing needs you: one calm line, or the card hides.
- **Arabic, right to left.** Every Roost card follows the person's Home Assistant language: in Arabic the cards turn right to left and their words are in Arabic (your own device names stay as you wrote them). Choose Arabic or English on one screen with the Arabic / English chip, a bar or Roost Buttons button ("Or does: Arabic and English"), or per card ("Language of this card"). Arabic numbers (٢١) with `numerals: eastern`.

## 1.16.0

- **Who sees what.** Every Roost card has "Only these people see this card": pick people and everyone else does not see it (it stays visible while you edit the dashboard).
- Chips: the full screen chip and the light and dark chip can each be shown only to the people you pick.
- Roost Buttons: each button can be shown only to the people you pick.
- The bar and side rail already let each button be shown to chosen people; the whole bar can now be hidden from others too.

## 1.15.2

- Tablets and computers: the page keeps the same width whether it scrolls or not, so switching to a room with more cards (like the kitchen) never moves the greeting or the other cards.

## 1.15.1

- Details sheet: more sensors say what they mean in plain words (Running or Stopped, Charging, Hot, Cold, Safe, Update ready).

## 1.15.0

- Details sheet for every kind of device, in the same "only what matters, swipe up for more" style:
  - Camera: the live picture. Alarm: Home, Away and Off (the code keypad opens when the alarm asks for one).
  - Robot vacuum: start or pause, back to dock, find it. Water heater: − and + and its modes.
  - Garage doors and gates: Close, Stop and Open. Door, window, motion, leak and smoke sensors: the state in plain words and since when.
  - People: their picture, home or away, battery. Weather: the temperature, sky, humidity and wind.
  - Lists (select): the choices as buttons. Numbers: a drag bar. Updates: Install.
- Holding a room card opens the room's sheet: one bar for all its lights and its devices as small tiles (tap to switch). Swipe up for every device and a link to the room's page.

## 1.14.1

- Rooms Selector: the glow under the chosen room is soft all round (it was cut off with sharp edges at the bottom and sides).
- Switching to a room with more or fewer cards no longer nudges the cards above it sideways (the page keeps room for its scroll bar).

## 1.14.0

- **Details sheet.** Holding any Roost card now opens Roost's own sheet from the bottom instead of Home Assistant's window. It shows only what matters: the name, the state and one main control (brightness for lights, − and + for ACs, a drag bar for curtains, a big power button for plugs, the reading and a small curve for sensors, one button for locks, play and volume for TVs). Swipe up for what happened lately, a few details and "More in Home Assistant". Light and dark both. A card can keep Home Assistant's window with `details: home-assistant`.

## 1.13.0

- Roost Rooms is now called **Roost Rooms Selector** in the card picker (nothing to change in your dashboards).
- Rooms Selector: tiles are square by default. Pick wide (4:3), tall (3:4), by the tile size, or your own height (`tile_shape`, `tile_height`).
- Room tile and device tile: a shape option, square by default for room tiles (`shape: square | wide | tall | custom` with `height`).
- Room tiles use the same purple gradient, glow and soft top highlight as the device tiles; when nothing is on they use the calm tile colour.

## 1.12.0

- Alarm: a new compact look (the default): the state in one line and a slim switch for Home, Away and Off, the same size as the other cards. The old big shield is `style: big`. Asking before arming now uses Roost's own question box.
- Light and dark mode everywhere a button can "do" something: the bar or rail (Or does), Roost Buttons (Or does), and chips (`show_theme: true`). Any card can also use `{ action: fire-dom-event, roost_theme: toggle }`.
- Chips: a full screen chip (`show_fullscreen: true`).

## 1.11.0

- Room tile: a new **halo** layout (name and readings on top, a big room icon in a soft circle at the bottom left, quick buttons down the right).
- Room tile: put the icon, the temperature and the buttons in any corner; colour the tile always, only when something is on, or never; icon shape, size and badge (someone here, or how many devices are on); a temperature bar along the bottom, top or side; humidity next to the temperature; hide the summary or "for 3 min"; name and temperature sizes; a photo behind the tile; a long-press action.
- Room tile: quick buttons. Tap starts a device, scene, script or automation; hold shows its details. Pick them, or use the room's own devices.
- Room slim row: small device icons instead of the temperature bar (`bar: devices`).
- Tile: `color: lamp` glows in the light's own colour while it is on.
- "Cards on it" in the editor: the card picker was empty when adding a card. Fixed.
- Automations: on phones the list is always one column, so long names never break mid-word.
- Bottom bar: leaves room under the last card so it is never covered.

## 1.10.3

- Hero: the moon or sun no longer sits on top of the greeting when the house picture is on, or on narrow screens.
- New README pictures: the phone dashboard (home, rooms, a room page) and the tablet dashboard, built from the same layout used in the demo.

## 1.10.2
- **Rooms:** the highlight behind the chosen room could end up narrower than its name, leaving the text outside it. It now follows its pill whenever the bar changes size.
- **Same icon style everywhere:** icons on a switched-on tile are always white on a see-through background, and amber and green tiles now use white text too.

## 1.10.1
Bugs fixed:
- **Pool:** said "Ready to swim" with no pH or chlorine sensor, even in cold water. Without them it now only describes the water ("Cold water", "Warm water"), and with them it warns when the water is cold.
- **Plant:** with no readings at all it said "Happy"; it now says "No reading". The cut-open pot shows "No soil reading" instead of a made-up level.
- **Curtain:** the live-weather temperature in the window was hidden behind the new fabrics.
- **Checks:** a new automatic test for the curtain slide bar.

## 1.10.0
Real-looking styles for six cards, chosen in each card's editor.
- **Curtains:**
  - **New looks:** pinch pleat drapes on a metal rod, a wave curtain on rings, or a sheer behind a blackout curtain. Folds bunch up as they open.
  - **Blinds:** venetian slats that tilt, a roller blind that rolls into a tube, or a Roman shade with soft folds.
  - **Fabrics and finishes:** linen, sand, sage, navy, charcoal, blush, white, oak, walnut, stone grey and black.
  - **New control:** one slide bar with two small arrows, instead of three buttons. Drag to any position; tap while it moves to stop. The three buttons are still an option.
- **Garage door:** a sectional panel door with a row of windows, or an aluminium roller shutter, in six finishes. The door rolls up into the wall and the car shows behind it.
- **Plant:** a lifelike monstera with split leaves whose leaves droop and fade when thirsty. Three looks: the plant with each reading's good range, a health ring with a score, or the pot cut open to show how deep the water reaches.
- **Pet:** real bowls on a mat, a smart feeder and fountain with today's meals, or your pet's face (cat or dog) with a ring that fills.
- **Pool:** from above with tiles, steps and moving light; a side view from shallow to deep end; or water quality gauges with a plain tip. Four tile colours.
- **Rooms GIF:** now shows eight full rooms.

## 1.9.0
- **New: ready dashboards made from your home.** The first time, Roost asks once whether to make two dashboards from your own rooms and devices: **Roost Home** for phones and **Roost Tablet view** for tablets. They stay up to date by themselves. They are also in *Add dashboard → Community dashboards* (Home Assistant 2026.5 and newer), and anyone can use `strategy: { type: custom:roost }`.
- **Bugs fixed:**
  - Thermostat: a device with both “Auto” and “Heat and cool” showed “Auto” twice.
  - Grocy: on narrow phones the last tabs were cut off; they now fit, with a dot for counts.
  - Light: the colour dots ran off the edge; they now wrap to a second line.
  - Timeline: in-between steps such as “Locking” or “Arming” are left out.

## 1.8.0
More ideas, made the Roost way.
- **New: Roost Batteries.** Every battery in the home, lowest first. Low ones glow orange, ones that stopped reporting say so. It finds them by itself.
- **New: Roost Timeline.** What happened at home, newest first: “Front door opened · 5 min ago”, “Layla arrived home”, “Kitchen leak sensor: water found”. The newest one pulses.
- **New: Roost Values.** Your own settings in one card: slide a number, tap a choice, flip a switch, type a short note.
- **Tile:**
  - **Round quick button:** the button in the corner switches; tapping the tile opens all the controls.
  - **Groups:** several lights or curtains in one tile, switched together. It says “2 of 3 on · 70%” with a dot for each one.
  - **“Not seen for 2 days”:** an orange clock when a device stops reporting, often a flat battery.
- **Room:** “Someone here” with a soft pulsing dot (and which sensor saw them), or “Empty · movement 12 min ago”. One slider for all the room's lights.
- **Graph:** the line now runs across the whole width with a pulsing dot for now, and a steady reading draws a calm flat line instead of a short stub.
- **People:** “Location off” instead of “Unknown”.
- **Vacuum:** each setting says what it is (“Suction · Balanced”, “Water · Medium”).
- **Medicine:** the tick circles are easier to see.

## 1.7.0
- **Sensors: calmer, and you choose what shows.**
  - By default each reading now shows its icon, name, number, how it feels and its line. The hourly change and the lowest/highest are off; turn them on if you want them.
  - “What it shows” now sits at the top of the editor, already open.
  - **New:** each reading can hide its own parts (“Hide on this reading”), for example no line on the power plug.
- **Water that moves like water.** The water tank, water heater and pet water bowl now have real ripples: the surface sways, settles and splashes when you tap it, and bubbles more while heating or pumping. It pauses when off screen and stays still if your phone asks for less motion.
- **Friendlier text everywhere.** One set of text sizes and even spacing on every card, no dark inner shadows, and plain words instead of codes (for example “Heat pump” instead of “heat_pump”, “1 h” instead of “1 h 0 min”).
- **Air purifier:** “Cleaning · Auto”, the unit under the ring, and the buttons in their own row so nothing is cut off.
- **Water heater:** clearer words and the mode button no longer overflows.

## 1.6.7
- **New: Roost Popup.** One popup for everything:
  - **Uses:** the doorbell with its camera, alarms, leaks, a door left open, the washing done, or any cards.
  - **Opening:** it opens by itself when a device changes, from a link (`#popup-doorbell`) or a button, or from an automation (the `roost_popup` event, or the `input_text.roost_popup` helper).
  - **Closing:** it closes when the device goes back, after a time you choose, with ✕, by tapping outside or with Esc.
  - **Look:** up to 4 buttons running any action. It rises from the bottom on phones and sits in the middle on tablets, in light and dark.
- **Every “Are you sure?”** on a Roost card now uses the same popup instead of the browser's grey box.

## 1.6.6
- **Sensors: four styles to choose from.**
  - **A · Line:** a comfort word, a line of the last hours, today's lowest and highest.
  - **B · Ring:** a dial with the comfortable part in green.
  - **C · Scale:** one bar from cold to hot, or dry to humid, with a dot for now.
  - **E · Rows:** short rows with a fill bar, for wall panels.
- **Many settings for each reading:** its own comfortable range, where the scale starts and ends, its own colour, warnings and decimals. For the whole card:
  - show or hide the icon, the name, the word, the trend, the line, the range and the scale words;
  - colours by how it feels, by kind, or one colour.
- On narrow screens the comfort word moves under the name instead of squeezing it.

## 1.6.5
- **Sensors, redesigned.** Each reading now shows:
  - a word for how it feels, in its colour (temperature: Cold, Cool, Comfortable, Warm, Hot; humidity: Dry, Comfortable, Humid; air quality: Fresh, Stuffy and so on);
  - a smooth line of the last 24 hours;
  - how it changed in the last hour, such as “↑ 1.4° in 1 h”;
  - today's lowest and highest, with a dot for now.
- The line and the range can be turned off, and the number of hours chosen, in the editor.

## 1.6.4
- **Tile**: a new **Compact** size for wall panels: shorter, without the “for 2 h” line.
- **Thermostat**: a **Compact** option. The power and +/- buttons sit in the open gap of the dial, so the card is about 70 px shorter.
- A whole wall-tablet dashboard now fits one 1280 × 800 screen without scrolling.

## 1.6.3
- **Rooms: add or remove any card in a room from the visual editor.** Under “Cards in each room”, pick a room and use Home Assistant's own card picker to add, move or remove cards. No YAML is needed. Each room button shows how many cards it has.
- Cards in a Page, Panel or Room no longer show a “Title” box that did nothing.

## 1.6.2
- **Side rail**: a full screen button that switches it on and off, with the icon following, and only for the people you choose. No more floating button over the page.
- **Clock line of times**:
  - it counts down only to the times marked for it, so the next prayer is Fajr, not “end of the night”;
  - the line has the colours of the day's sky and a glowing dot for now;
  - names of close times sit side by side instead of on top of each other;
  - “Next prayer” stays beside the clock.

## 1.6.1
Everything a hand-built wall tablet needed, so a whole tablet dashboard can be made from Roost cards alone:
- **Rooms**:
  - a room can open from a link, such as a side-rail button or a Room card's tap;
  - a room can have no button in the bar, for an Automations page;
  - a card in a room can take two columns;
  - the room bar can fill the width;
  - “No room sensor online” shows when the room's sensors are off.
- **Any device card**: a “Not working right now” note with your reason.
- **Thermostat**: the power button can run a script, for ACs sent by infrared.
- **Light/Dark button**: can also switch a helper, so automations and other screens follow.
- **Panel**: cards side by side.
- **Hero**: “Location off” for someone whose phone location is off.
- **Full screen**: also hides the sidebar space on newer Home Assistant versions.

## 1.6.0
- **New: Roost Grocy**: the kitchen from Grocy, with food that goes off soon (use it, open it or throw it away), the shopping list to tick off, chores and tasks, and the meal plan.
- **Room: any cards under it**: Roost cards or Home Assistant's own, in one box with the room or just below it, side by side, and folded away behind “3 more” if you like.
- **Nine more new cards**:
  - **Tank** (water tank or gas cylinder);
  - **Pool**;
  - **Pet** (feeder and water fountain);
  - **Nursery**;
  - **Network** (internet or a server, with a safe restart);
  - **Bins**;
  - **Medicine**;
  - **Modes** (home, away, holiday, guests with a Wi-Fi code to scan);
  - **Sleep**.
- **Added to cards you already have** instead of making near-copies:
  - **Prayer Times**: a bell on each prayer for the adhan, and a Ramadan countdown to suhoor and iftar with the day of the fast.
  - **Energy**: this month's electricity bill so far, the likely total, last month and a budget, with stepped prices.
  - **Curtain**: opens with the sunrise and closes at sunset, with the times and an on/off switch for the automation.
- **The “every card” video** now shows the new cards (Grocy and the room's cards join it in the next batch).

## 1.5.2
- **Roost Car**: use a picture of your own car instead of the drawing (Picture setting). The battery cells show under it and fill while it charges.

## 1.5.1
- **Roost Car** has a new drawing: an original side view drawn to real sedan sizes.
  - Door lines, pillars, mirror, flush handles, lights and the charge port.
  - Metallic two-tone paint in the card's colour and alloy wheels.
  - The battery cells fill inside the floor, and power runs down the cable while it charges.

## 1.5.0
- **Twelve new cards**:
  - **Air** (purifier and air quality);
  - **Water Heater**;
  - **Doorbell**;
  - **Laundry** (washer, dryer, dishwasher);
  - **Garage** (door or gate);
  - **Energy Flow** (sun, house, battery, grid);
  - **Irrigation**;
  - **Car** (electric car charging);
  - **Plant**;
  - **Printer** (ink or 3D);
  - **Moments** (the right scene for now);
  - **Family Map**.

  Each has sample data, so you can try it without the device.
- **Clock**: the flip face now really flips, half by half, like a split-flap clock.
- **Design check of every card**, in light and dark:
  - Readings that are times (such as sunrise) no longer show as the number 2026.
  - A setting left empty no longer borrows the card's main device by mistake.
  - Light card colour chips stay on one row.
  - Cards inside a Roost Page, Panel or Rooms follow its light/dark setting.
  - Timer: the knob no longer covers the word under the time.

## 1.4.0
- **New: Roost Vacuum**, a full card for robot vacuums.
  - The robot is drawn from above, like the common models: round with a laser tower (Roborock, Dreame, Xiaomi, Eufy X, Tapo), tower at the back (Ecovacs), hidden tower (Dreame X40/X50), round without a tower (Roomba, Eufy G, Shark ION), Shark AI, flat front (Roomba s9, Neato) and slim discs (Eufy 11S/30C). It picks the right one from the brand, or you can use your own picture.
  - It cleans in lanes on a little floor, mops with a wet trail, spirals for spot cleaning, drives home, charges, pauses and shows errors.
  - Rooms (Home Assistant's area cleaning), suction, water flow and mop mode, dock buttons, care of the filter and brushes, battery, area and time, and the robot's map.
  - It finds these on the robot's device by itself.
  - Try it with sample data.
- **Roost Fan**:
  - a big square dial like the thermostat;
  - the room's temperature and humidity;
  - the chips stay on one row.
- **Roost Remote**, show what you want:
  - round pad or a swipe touch pad;
  - play and skip keys, coloured keys and number keys;
  - your own app shortcuts;
  - button size;
  - your own action for any key.
- Lists (fan modes, vacuum settings) no longer close by themselves when the device updates.

## 1.3.9
- **Works like a built-in card in Sections views**:
  - a card that still needs a device shows a friendly "open the settings to finish" note instead of a red error;
  - cards stretch to the height you give them when you resize them;
  - right sizes on older Home Assistant versions too.
- **Roost Fan**, new dial look (the default):
  - turn the dial to Off, Low, Medium or High; the fan spins faster with each step and air rings pulse out;
  - tap the fan to switch it on or off;
  - Swing, Direction and Mode are small chips, and the modes open in a short list.
  - The old look with a button for every speed is still there (Look → buttons).
- **Roost Timer**: turn the ring to set the time, then press play. The quick-time buttons are now optional.
- **Roost Media**: the volume bar is enough, so the extra − and + buttons are gone when the bar can be dragged.

## 1.3.8
- **Tablet and wall panel look**, like the tablet mockup:
  - **Roost Nav**: a full-height side rail (Look → Side rail), a letter or a person's picture at the top, buttons that sit at the far end (for example Settings), and the page moves over so the rail never covers cards.
  - **Roost Nav** no longer hides under Home Assistant's own side menu on a computer.
  - **Roost Hero**: a house picture with lit windows, a sentence about the house ("Doors are closed, the alarm is off and no one is home.") and people chips.
  - **Roost Rooms**: the room's temperature and humidity next to the room buttons.
  - **Roost Clock**: a new face with the big time and the line of prayer times, worked out here with no sensors needed.
- **Roost Rooms** buttons can show icons only, names only, icons and names, or icons with the name on the chosen room. New "Same width, filling the bar" line-up and a button width setting (0 = automatic).

## 1.3.7
- **Full Screen** stays off once you leave it: opening another page or reloading no longer switches it back on. Press the button again to go back to full screen.
- **Roost Nav** buttons like `#rooms` now jump to that part of the page (the Roost Title with the same name, or a new **Jump name** setting). Before, they only lit up and nothing moved.
- **Roost Title** has a new **Jump name** setting for those buttons.
- Docs: how to keep the Roost look in a normal Sections view, so every card has its own edit button.

## 1.3.6 — 2026-11-17
- **Roost Rooms** starts with four rooms (Living, Bedroom, Kitchen, Bathroom), each filled with a mix of your lights, air conditioners, curtains, TVs, fans and plugs.
- Editor: the room list and the bottom bar's button list now have proper titles.

## 1.3.5 — 2026-11-17
- **Roost Media**: when the cover picture can't load, the card shows its icon instead of a broken picture.

## 1.3.4 — 2026-11-17
- **Roost Thermostat: new "Nest" look, now the default.** The same dial as the phone dashboard: a cyan-to-purple ring that glows, little breeze bars that breathe while the AC runs, a bigger glowing power button and blue mode buttons. The old look is still there as "Classic".
- **Roost Alarm (pills)**: the title and the Disarm / Arm home / Arm away buttons now sit 8 px in from the sides, exactly like the phone dashboard (`inset` changes it).

## 1.3.3 — 2026-11-17
- **To-do card fixed**: after switching pages the list stopped updating, so ticked or added items did not show. It now keeps listening, and ticks, new items and "Clear" show straight away.
- **To-do card**: what you are typing is no longer lost when the list updates.
- **Softer shadow in light mode** under the frosted bottom bar and Roost Buttons.

## 1.3.2 — 2026-11-17
- **Frosted glass on every card**: each card now has a "See-through" setting (solid, frosted glass or fully clear) with sliders for how see-through it is and how strong the blur is. The nav bar gets the same sliders for its glass.
- **Roost Buttons are coloured like the nav bar**: the same six looks when a button is on (filled, soft, pill, line, dot or icon only) and the same bar backgrounds (frosted glass, solid or none).

## 1.3.1 — 2026-11-17
- **Roost Prayer Times** keeps your own calendar: any time (Imsak, Fajr, Dhuhr and the rest) can come from your own sensor, such as the Al-Hadi calendar, and only the times you have no sensor for are calculated. You can name your calendar at the bottom of the card.

## 1.3.0 — 2026-11-17
**New: Roost Prayer Times**
- Today's prayer times, the next one with a countdown ring, a line of the day, and the Hijri date.
- Times **calculated on the spot** with any common method (Umm al-Qura, Muslim World League, Egypt, ISNA, Karachi, Gulf, Kuwait, Qatar, Dubai, Shia Ithna-Ashari, Tehran and more), Standard or Hanafi Asr, and your own minute adjustments. Or **online** (aladhan.com), or **your own sensors**.
- List, tiles or one-line looks; English or Arabic names; Western or Eastern-Arabic numbers; 12 or 24 hours; Jumu'ah on Fridays; Imsak, midnight and the last third of the night if you want them.

**Roost Clock is now a real clock** with eight faces: digital, analog, minimal, flip, ring, words, neon and LCD. Any time zone with a label, world clocks underneath, Hijri date, Western, Eastern-Arabic or Roman numbers, hand styles, sweeping seconds and four sizes. (Clocks that already showed prayer times keep working as before.)

**Fixes**
- **Roost Energy**: numbers shrink to fit narrow cards, and "Loading" no longer spills out of its box; a sensor without history says so.
- **Roost Page and Roost Panel** can now be edited in the visual editor: their own settings, plus a tab for each card on them.

## 1.2.9 — 2026-11-17
**Try a card without the device**
- **Sample data**: Roost Fan, Lock, Camera, Timer and Remote can show pretend devices (`sample: true`, or "Show sample data" in the editor). They react to taps like the real thing, the sample doorbell rings now and then, and nothing is sent to Home Assistant.

**More movement**
- The coloured pill of the **bottom bar** and of the **room pills** now slides to the button you tap, even between pages.
- **Remote** keys glow when pressed; a new **alert** gives a small nudge; ticking a **to-do** item bounces its box; the **next event** of the day has a soft pulsing dot; a **title badge** bounces when it changes; a folding **panel** opens smoothly.

## 1.2.8 — 2026-11-17
- **Watts, lux and ppm** show whole numbers everywhere ("43 W", not "43.0 W").
- **Roost Energy** compares today with yesterday up to the same time of day, so the morning no longer shows a big drop. Small totals show two decimals ("0.04 kWh"). Devices can have short names.
- **Roost Clock**: the date is written like the hero ("Tuesday 17 November"), and the labels of times that are close together no longer touch.
- **Roost Light/Dark** and the **Full screen** button can stretch to the width of their card.

## 1.2.7 — 2026-11-17
- **Bottom bar**: it no longer jumps sideways when you open a page that is shorter than the screen (on computers the scroll bar used to push it).

## 1.2.6 — 2026-11-17
- **Bottom bar fixed**: Home Assistant's pop-up messages (for example "Starting broadlink" while an integration starts) sat on top of the bar and caught the taps, so the buttons seemed dead. The messages now appear above the bar.
- Room lines show power and light level as whole numbers ("Plug 42 W").
- The card guide explains the new options (small media player, alarm pills, room lines, room readings under a title).

## 1.2.5 — 2026-11-17
**More of the original phone dashboard**
- **Roost Media** has a small look ("TV & sound"): name, state and volume buttons; it turns purple while the TV is on, and a tap switches it.
- **Roost Panel** can list devices as rows with their state in colour (alarm, doors, someone at the door, light level), fold open and closed, and show a picture or icon with a line under the title (like the power strip).
- **Roost Alarm** has a pills look: Disarm, Arm home, Arm away.
- **Roost Room** can say every device's state ("Light off · fan off", "Doors closed · no one there", "51.4% humidity").
- **Roost Title** can show the room's temperature and humidity under the name ("Room sensor offline" when it has no reading).
- **Roost Thermostat** can sit inside a panel without its own box.

## 1.2.4 — 2026-11-17
- Text lines are spaced like the original dashboard (the hero's "next prayer" line is no longer taller), and the round quick-action buttons sit exactly where the original's do.

## 1.2.3 — 2026-11-17
- **Bottom bar**: a button can also light up on other pages (for example **Rooms** stays lit on every room's page), and "only for these people" now takes people from your list.

## 1.2.2 — 2026-11-17
**Matches the original phone dashboard**
- Same fonts as the original (Inter and Space Grotesk, loaded automatically), same spacing, sizes and shadows.
- **Chips**: same height, colours, icons and order (door, alarm, lights, air conditioners, people); people are small overlapping circles; the count takes the icon's colour.
- **Hero**: greeting size, date written as "Tuesday 17 November", smaller moon at night.
- **Quick actions, room pills, tiles, the AC row and the bottom bar**: sizes, gaps and glows now match the original. Tiles sit 8 px apart.
- **Bottom bar**: a button can be shown only to some people (for example Settings).
- New **Roost Page**: lays a whole phone page out like the original. New **Roost Panel**: a box with a title around other cards.
- **Roost Room** has a new big coloured **tile** look (like the Rooms page) and can sit inside a panel without its own box. **Roost Title** can show a back button.

## 1.2.1 — 2026-11-16
**Design fixes**
- **Graph**: the line is now one smooth, calm curve. Tiny ups and downs no longer look like waves, but a real sudden change (like the AC switching on) stays sharp.
- **Weather**: clouds drift on the right side of the sky and no longer cover the temperature or the words.
- **Lock**: while it is locking or unlocking, a "Locking" bar stays in place of the slider, so the card no longer jumps in size.
- **Light**: when you pick a colour, the brightness bar takes that colour (no more orange-to-purple mix), and its icon stays readable.
- Numbers and units: a space before words like `1460 W` and `612 ppm`, none before `°C` and `%`; no extra `.0` added to readings.
- **People**: the "home" ring now glows evenly around the picture.

**See every card in action**
- A short animated picture for **every card** in the README and in the card guide, and new animated pictures in the tutorials (first card, light/dark, full screen).
- All screenshots redone with realistic times, prayer times, weather and temperatures.

## 1.2.0 — 2026-11-16
**New: Roost Full Screen**
- Hides Home Assistant's top bar and sidebar so a dashboard feels like an app. Three ways: **invisible** (the dashboard opens full screen by itself, for everyone or only the people you choose, with a small exit button for the people you choose), a **button** that maximizes and minimizes, or the **tap action of any card** (`fire-dom-event` with `roost_fullscreen: toggle | on | off`).
- Everything comes back while you edit the dashboard, and on other dashboards. `?roost_full=off` in the address turns it off on that screen.

**Every card checked and polished**
- Every card now rearranges itself when it sits in a narrow column (half a phone screen): words no longer break letter by letter, nothing sticks out past the card, buttons shrink, rows stack and names step aside when there is no room.
- **Meaningful movement**: numbers count to their new value instead of jumping (gauge, graph, room temperature, light, volume, weather, energy, sensors, the AC row's ring), bars and rings grow and shrink smoothly, tiles, lights, fans, locks, the alarm, people and buttons give a gentle bounce when their state changes, an automation's row glows when it runs, and people glide across the presence map. Nothing moves when the phone asks for reduced motion.
- Fixed: on very narrow screens the bottom bar's buttons could stick out of the bar.

## 1.1.2 — 2026-11-16
- **Tutorials**: eight short step-by-step guides with pictures and GIFs, from installing to a full phone home screen.
- New README with screenshots, GIFs of the cards in use, and a one-tap "Open in HACS" button.
- Forms for reporting a problem or suggesting an idea.

## 1.1.1 — 2026-11-16
- **Roost Curtain** now sits on a card background like the other cards (can be turned off with "Card background").
- Fan, light, lock and media cards stack the icon above the name in narrow columns, so names never break inside a word.
- The presence map's last metre label is no longer clipped.
- Screenshots of every card, in dark and light mode, in the README.
- The HACS store checks now run on GitHub for every change.

## 1.1.0 — 2026-11-16
**Twelve more cards**
- **Roost Remote**: a remote-control pad with power, arrows and OK, back / home / menu / input, volume and channel rockers, mute, play / pause and number keys. Works with an Athom Hub remote (its buttons are matched to the keys by name), any remote entity, or a TV. Keys it cannot send are greyed out.
- **Roost Presence Map**: the room from above, as a presence radar sees it: a glowing field of view, metre lines, people as pulsing dots, and the sensor's zones with how many people are inside each.
- **Roost Weather**: the weather now on an animated sky (rain, snow, drifting clouds, storm flashes, sun or moon and stars), humidity, wind and "feels like", and the next days or hours.
- **Roost Energy**: power used now (the chosen devices added up), today's energy against yesterday's, and the hungriest devices as bars.
- **Roost Timer**: a countdown ring that ticks every second, start / pause / cancel and quick times (1, 3, 5, 10 minutes or your own).
- **Roost Fan**: the fan icon spins faster at higher speeds; Off / Low / Medium / High (or numbered speeds), swing, and its modes.
- **Roost Lock**: slide to unlock (so it is not opened by accident), tap to lock; shakes when jammed; also for garage doors; can show the door sensor.
- **Roost Agenda**: your calendars' events for the next days, grouped by Today / Tomorrow; bin day (or any word you choose) is highlighted.
- **Roost To-do**: tick items off with a little pop, add new ones, and clear the ticked ones. Updates live.
- **Roost Camera**: a picture that refreshes or live video; when the doorbell rings the card glows and says "Someone is at the door".
- **Roost Sensors**: many readings in neat squares with fitting icons and colours; orange when outside the range you set.
- **Roost Buttons**: several small actions in one rounded bar; a button lights up when its device is on.

## 1.0.0 — 2026-11-16
**Twelve new cards**
- **Roost Gauge**: a big ring for one reading. Turns orange and glows when too high (or too low), shows a second reading, and the ring grows smoothly to new values.
- **Roost Graph**: a smooth line of a reading over the last hours (1 to 168), with the lowest and highest.
- **Roost Room**: one room at a glance: a temperature bar that turns orange when too hot, humidity, and a short line of what is on ("1 light on · AC cool 24° · Curtain open"). Tap to open the room.
- **Roost Light**: brightness you drag with your finger, warm / neutral / cool buttons and colour dots for colour bulbs. The bulb glows brighter as you turn it up.
- **Roost Media**: power, what is playing with moving sound bars, volume you drag, mute, play / pause / skip, and the inputs and apps. Can use a separate sound bar for the volume and a plug for the power.
- **Roost Alarm**: the alarm in a big shield that pulses while armed and shakes when triggered; Away, Home, Night, Holiday and Off with a question first (it warns if a door is open), a keypad when a code is needed, and the doors.
- **Roost People**: a picture or initials with a green ring and a gentle pulse when home, and for how long.
- **Roost Automations**: a list with a switch and when each last ran; an optional "run now" button; all automations or only the ones you pick.
- **Roost Clock**: a big clock and date, a line of the day's times with the next one glowing, and a countdown to it.
- **Roost Alerts**: shows only when something needs you: a low battery, a device gone offline, a door left open too long, or your own rules. Hides itself when all is fine.
- **Roost Title**: section headings with a small line, a badge and a "See all" link.
- **Roost Light/Dark**: a sun / moon button that switches this phone or tablet between light, dark and (optionally) automatic.

## 0.9.0 — 2026-11-16
**Roost Curtain: choose what is behind the window**
- **Sky that follows the sun** (as before), **your own picture** (for example a photo of your view, with an optional night photo), **live weather**, or nothing.
- **Live weather** is animated: the sun's rays turn, clouds drift, rain and snow fall, storms flash and fog rolls by, with the temperature in the corner. The sky turns grey when it is overcast.
- Everything behind the window rests while the curtain is fully closed, and moves again as soon as it opens.

## 0.8.1 — 2026-11-16
- **Reverse for curtains**: for curtains that report open and closed the wrong way round (99% open when they are really 1% open). Turn on "Reverse" on the Roost Curtain card or on a curtain tile: the picture, the words and the percentage are flipped, and Open, Close and a tap send the command the motor understands.
- When a curtain reports its position, the position now decides whether it says "Open" or "Closed", because some integrations mix the two up.

## 0.8.0 — 2026-11-16
**New: Roost Curtain**
- A window with a sky that follows the sun (sun by day, moon and twinkling stars at night) and curtains that **really slide** open and closed.
- While the curtain moves, the fabric ripples and sways, and a small note says "Opening" or "Closing".
- Kinds: two curtains that meet in the middle, one curtain (left or right), or a roller blind that goes up and down.
- Settings: fabric colour, window height, roundness, slide time, sky on or off, the name and state line, Open / Stop / Close buttons, the percentage, what a tap or hold does, and what the Stop button does (for curtains whose remote has its own stop command).

## 0.7.0 — 2026-11-16
**A much more flexible room card, a hero you can shape, and an easier bottom bar**
- **Roost Rooms**
  - Pick each room's devices in the editor: every device becomes a tile, coloured by type (lights amber, ACs blue, curtains coral, TVs purple, plugs green, fans teal). Extra cards can still be added.
  - Each room can have its own button colour.
  - Room buttons: shape (pill, rounded, square), height, icon size, line-up (spread, left, centre), and an optional badge with how many things are on in each room.
  - Tiles in the rooms: size, look when on, glow, roundness, tiles per row and the space between them.
  - Swipe left or right to change room, open the last room used, or choose the room to show first.
  - An empty room says how to add devices instead of showing nothing.
- **Roost Hero**: your own greeting (for example "Welcome home"), show or hide the greeting, name, weather, date and clock, greeting size, left or centred text, small readings under the weather (for example the inside temperature), ready-made skies (day, night, sunrise, sunset, ocean, aurora, desert), sun or moon size, the pill's look, and what a tap on the card does.
- **Roost Nav**: while you edit the dashboard, the bottom bar now sits in its own place with a short note, so you can find it and tap it to change it. It goes back to the bottom of the screen when you are done.

## 0.6.3 — 2026-11-16
- **Tiles now look exactly like the original phone dashboard by default**: plain grey when off (the hint of colour when off is now a setting you can turn on), a 42 px icon box with a 22 px icon, and a 15 px name with smaller state and "for 5 min" lines.

## 0.6.2 — 2026-11-16
- **Tiles say the right word**: doors and windows show "Open" or "Closed", motion and presence sensors show "Someone there" or "Nobody", alarms show "Disarmed" or "Armed (away)", locks show "Locked" or "Unlocked" (instead of "On" and "Off").

## 0.6.1 — 2026-11-16
- **Round scene buttons are smaller by default** (58 px with small names), like the original quick actions. The size can still be changed with "Button size".

## 0.6.0 — 2026-11-16
**Many more ways to style every card**
- **Tiles**: choose how a tile looks when on (colour fade, one colour, see-through glass, or a coloured outline), how strong the glow is, the icon box (rounded, circle, square or none), the icon size, the name size, left or centred text, and whether it shows a hint of colour when off. New animations: pulse, bounce and wiggle. The state line can be hidden.
- **Scene buttons**: the same looks and glow, plus the round button's shape (circle, rounded, square) and size, and the name can be hidden.
- **Bottom bar (Roost Nav)**: names under the icons are back by default. Choose how the chosen button looks (filled with glow, soft tint, pill, a line or a dot under it, or a coloured icon), the background (glass, solid or none), the bar height, the icon size and the roundness.
- **Chips**: pill, rounded or square chips, on a solid, glass or no background.
- **Rooms bar**: the chosen room can be filled, softly tinted or underlined, on a solid, glass or no bar.
- **Rows**: ring size and thickness.
- **Hero**: turn the sun or moon, the stars and the light sweep on or off, and set the height.

## 0.5.3 — 2026-11-16
- **Roost Nav**: when the bar is pinned to the bottom of a phone, it keeps space free under the last card, so nothing hides behind it.

## 0.5.2 — 2026-11-16
**Closer to the original home screen**
- **Chips**: two or more doors now share one door chip (green = all closed, orange with a number = how many are open), and two or more air conditioners share one snowflake (blue with a number = how many are on). Tap either to see the list; tap a name to open it.
- **Round scene buttons**: smaller names, so "Arm away" and "Good night" fit on one line.
- **Roost Hero**: a slightly bigger greeting.

## 0.5.1 — 2026-11-16
**Tiles for things that are broken**
- **Tiles can say they are not working**: set "Not working? Say why" (for example "Not working · battery"). The tile greys out, shows a battery warning, and a tap opens its details instead of switching it.

## 0.5.0 — 2026-11-16
**The look of the original dashboard, with its animations**
- **Roost Hero** is rebuilt: the sky follows the sun (blue to peach by day, deep purple with twinkling stars at night), a glowing sun or moon floats in the corner, a soft light sweeps across, the date and time sit on top, and the weather reads "26°C · sunny". New **"what's next" pill** with a pulsing dot counts down to the soonest of your times (for example prayer times): "Next prayer **Maghrib** at 5:05 PM · in 3h 36m".
- **New: Roost Row**, a long row with a ring (an AC's set temperature or any number), a name, a state line and an arrow.
- **Roost Rooms**: the rooms now sit inside one rounded bar, with the chosen room highlighted, as in the original.
- **Tiles**: a bigger icon box and text. Animation is automatic: lights glow, fans spin, and a playing TV shows moving sound bars.
- **Scene buttons**: the round style is bigger, with a stronger glow.
- **Chips**: icons only. A green door means closed, orange means open (words can be turned back on).
- **Nav**: a full-width floating bar with equal buttons; the chosen one is a glowing rounded square.
- Animations stop for people who turn on "reduce motion" on their phone.

## 0.4.0 — 2026-11-16
**Colours you can see, and a clearer settings screen**
- A switched-off tile now shows its colour too: the icon in its colour, a tinted icon box and a coloured edge. Switched on, it fills with its full colour. Before, every switched-off tile looked the same, so changing the colour seemed to do nothing.
- The settings screen shows the values a card really uses (for example "Large" and 22 px corners) instead of empty boxes.
- The two "own colour" pickers appear only after choosing "My own colours".
- Saving from the settings screen keeps your card short: only what you changed is written.

## 0.3.1 — 2026-11-16
**Cards no longer overlap**
- Every card now tells Home Assistant to give it as much height as it needs. Before, a card with large text (or on a phone with bigger system text) spilled over the card below it: chips on the greeting card, scene buttons on the people bubbles, the navigation bar on the thermostat's buttons.
- The look check now blocks any card that asks for a fixed height.

## 0.3.0 — 2026-11-16
**A calmer, more consistent look**
- Status chips share the width equally in one row that never wraps; on very narrow phones the door chip shows only its icon. A TV chip appears only while the TV is on, and light groups no longer count as lights.
- The chosen room, page or button uses the selected purple (#6D4BFF → #8B6CFF).
- Space Grotesk for headings and numbers, Inter for text (when installed).
- Every movement is 0.12 s or quicker.
- The thermostat never shows "—": with no room sensor, that line is simply hidden.
- Tiles can be **locked** (for things that must stay on) or **ask before switching** (for things that affect many devices).
- Fits phones as narrow as 300 px without cutting or overflowing.
- The rules are checked automatically before every release.

## 0.2.0 — 2026-11-16
**New: Roost Rooms**
- A room switcher: a row of room pills, and the chosen room's cards below. Switching is instant.
- Room names show only on the chosen room (or on all, or icons only), and the pills scroll sideways when there are many rooms.
- Put any cards in a room, including other Roost cards; add `wide: true` to a card to give it the full width.

## 0.1.0 — 2026-11-16
**First version: six cards, each with its own visual editor**
- **Roost Tile**: a big tile with a switch, colour, icon, size, corner roundness, a power reading and how long it has been on. Glow or spin when on.
- **Roost Chips**: status chips in one centred row. Doors, alarm, AC, TV; lights are grouped into one bulb with a count, people into bubbles (colour = home, grey = away). Tap the bulb or the bubbles to see the list, with switches for the lights.
- **Roost Thermostat**: an air conditioner card with a dial you drag with your finger, a power button, − and +, and mode buttons.
- **Roost Scene**: a coloured card or round button that runs a scene, script or action, with a tick when done.
- **Roost Hero**: a greeting with the time, date and weather.
- **Roost Nav**: icon navigation: a bar at the bottom on phones and a rail at the side on tablets.
- Eight colour sets or your own two colours, light and dark mode (or always one), and text that is never cut off.
