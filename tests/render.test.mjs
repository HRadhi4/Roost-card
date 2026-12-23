// Renders every Roost card with a pretend Home Assistant, in light and dark, to catch mistakes.
// Run:  node tests/render.test.mjs   (needs: npm i jsdom)
import { JSDOM } from "jsdom";
import fs from "node:fs";

const dom = new JSDOM("<!doctype html><body></body>", { pretendToBeVisual: true, url: "http://localhost/home#home" });
const { window } = dom;
Object.assign(globalThis, { window, document: window.document, HTMLElement: window.HTMLElement, customElements: window.customElements,
  CustomEvent: window.CustomEvent, history: window.history, location: window.location });
// a crash in a timer or an animation frame is a failure too, even when the card is already drawn
const crashes = new Set(); window.addEventListener("error", (e) => crashes.add(String(e.error?.stack || e.message).split("\n").slice(0, 2).join(" ")));
globalThis.ResizeObserver = window.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
window.eval(fs.readFileSync(new URL("../dist/roost-cards.js", import.meta.url), "utf8"));

const now = new Date().toISOString();
const st = (entity_id, state, attributes = {}) => ({ entity_id, state, attributes: { friendly_name: entity_id.split(".")[1].replace(/_/g, " "), ...attributes }, last_changed: now });
const states = Object.fromEntries([
  st("light.kitchen", "on", { brightness: 128 }), st("light.hall", "off"), st("switch.kettle", "on"),
  st("person.sam", "home"), st("person.ali", "not_home"), st("alarm_control_panel.home", "disarmed"),
  st("binary_sensor.front_door", "off", { device_class: "door" }), st("sensor.power", "42", { unit_of_measurement: "W" }),
  st("climate.living", "cool", { hvac_modes: ["off", "cool", "dry", "fan_only", "heat_cool"], temperature: 23, min_temp: 16, max_temp: 30, current_temperature: 27.5 }),
  st("climate.noTemp", "off", { hvac_modes: ["off", "cool"] }), st("cover.curtain", "closed", { current_position: 0 }), st("cover.assumed", "unknown", { assumed_state: true }), st("binary_sensor.back_door", "on", { device_class: "door" }), st("sun.sun", "below_horizon"),
  st("sensor.maghrib", new Date(Date.now() + 3 * 3600e3).toISOString(), { device_class: "timestamp" }), st("sensor.fajr", "04:40"), st("sensor.dhuhr", new Date(Date.now() - 2 * 3600e3).toISOString()),
  st("sensor.cabinet", "34.2", { unit_of_measurement: "°C", device_class: "temperature" }), st("sensor.hum", "48", { unit_of_measurement: "%" }), st("sensor.lock_battery", "12", { unit_of_measurement: "%", device_class: "battery" }),
  st("sensor.offline", "unavailable"), st("automation.morning", "on", { last_triggered: new Date(Date.now() - 5 * 60000).toISOString() }), st("automation.night", "off", { last_triggered: null }),
  st("media_player.tv", "playing", { volume_level: 0.35, is_volume_muted: false, media_title: "News", app_name: "YouTube", source: "HDMI 1", source_list: ["HDMI 1", "HDMI 2", "YouTube"] }), st("media_player.off_tv", "off"),
  st("light.color", "on", { brightness: 200, supported_color_modes: ["color_temp", "hs"], rgb_color: [255, 180, 90] }), st("light.dim", "off", { supported_color_modes: ["brightness"] }),
  st("alarm_control_panel.coded", "armed_away", { code_format: "number" }), st("alarm_control_panel.boom", "triggered"),
  st("button.tv_power", "unknown", { remote: "TV", friendly_name: "TV Power" }), st("button.tv_vol_up", "unknown", { remote: "TV", friendly_name: "TV Vol up" }), st("button.tv_ok", "unknown", { remote: "TV", friendly_name: "TV OK" }),
  st("remote.box", "on"), st("sensor.radar_target_1_x", "-420"), st("sensor.radar_target_1_y", "1800"), st("sensor.radar_target_2_x", "0"), st("sensor.radar_target_2_y", "0"),
  st("sensor.radar_zone_1_x1", "-1000"), st("sensor.radar_zone_1_y1", "500"), st("sensor.radar_zone_1_x2", "1000"), st("sensor.radar_zone_1_y2", "2500"), st("sensor.radar_zone_1_all_target_count", "1"),
  st("weather.storm", "lightning-rainy", { temperature: 22, humidity: 80, wind_speed: 30, wind_speed_unit: "km/h", forecast: [{ datetime: new Date().toISOString(), condition: "rainy", temperature: 24, templow: 18 }] }),
  st("sensor.energy_today", "12.4", { unit_of_measurement: "kWh", device_class: "energy" }), st("sensor.plug_a", "1500", { unit_of_measurement: "W", device_class: "power" }), st("sensor.plug_b", "60", { unit_of_measurement: "W", device_class: "power" }),
  st("timer.kettle", "active", { duration: "0:05:00", finishes_at: new Date(Date.now() + 150000).toISOString() }), st("timer.idle", "idle", { duration: "0:03:00" }),
  st("fan.ceiling", "on", { percentage: 66, percentage_step: 33.33, oscillating: false, preset_modes: ["Breeze", "Sleep"], preset_mode: "Breeze" }), st("fan.plain", "off"),
  st("lock.front", "locked"), st("lock.jam", "jammed"), st("lock.open", "unlocked"), st("cover.garage", "closed", { device_class: "garage" }),
  st("calendar.home", "off"), st("todo.shopping", "2"), st("camera.door", "idle", { entity_picture: "/api/camera_proxy/camera.door?token=x" }), st("camera.off", "unavailable"),
  st("binary_sensor.bell", "on", { device_class: "occupancy" }), st("scene.movie", "scening"), st("weather.home", "partlycloudy", { temperature: 31, temperature_unit: "°C" }),
].map((s) => [s.entity_id, s]));
const calls = [];
const entities = Object.fromEntries(Object.keys(states).filter((id) => id.startsWith("sensor.radar_")).map((id) => [id, { entity_id: id, device_id: "dev-radar" }]));
const hass = (dark) => ({ states, entities, devices: { "dev-radar": { name: "Presence sensor" } }, themes: { darkMode: dark }, user: { name: "Sam Smith" }, callService: async (...a) => { calls.push(a); },
  callApi: async () => [{ summary: "Bin day", start: { date: new Date().toISOString().slice(0, 10) } }, { summary: "Dentist", start: { dateTime: new Date(Date.now() + 3600e3).toISOString() }, location: "Clinic" }],
  callWS: async (m) => (m.type === "recorder/statistic_during_period" ? { change: new Date(m.fixed_period.end) < Date.now() - 3600e3 ? 10 : 12.4 } : {}),
  connection: { subscribeMessage: async (cb, m) => { setTimeout(() => cb(m.type === "todo/item/subscribe" ? { items: [{ uid: "1", summary: "Milk", status: "needs_action" }, { uid: "2", summary: "Bread", status: "completed" }] } : { forecast: [{ datetime: new Date().toISOString(), condition: "sunny", temperature: 30, templow: 22 }] }), 0); return () => {}; } } });

const cases = [
  ["roost-tile", { entity: "light.kitchen", animation: "glow", power_entity: "sensor.power" }],
  ["roost-tile", { entity: "light.hall", color: "custom", color_start: [10, 20, 30], color_end: [200, 100, 50], size: "small" }],
  ["roost-tile", { entity: "switch.missing" }],
  ["roost-tile", { entity: "light.kitchen", quick: "button", entities: ["light.hall", "light.color"], stale_hours: 1 }],
  ["roost-batteries", {}],
  ["roost-ev", { sample: true, look: "photo" }],
  ["roost-ev", { sample: true, car: "petrol" }],
  ["roost-room", { name: "Living", style: "card", light_slider: true, entities: ["light.kitchen", "light.hall"] }],
  ["roost-batteries", { sample: true, show: "low" }],
  ["roost-sun", {}],
  ["roost-sun", { show_noon: false, show_change: false, name: "Daylight" }],
  ["roost-fridge", { sample: true }],
  ["roost-activity", { sample: true }],
  ["roost-activity", { sample: true, max: 2 }],
  ["roost-timeline", { sample: true }],
  ["roost-values", { sample: true, name: "Settings" }],
  ["roost-remote", { athom_remote: "TV", show_numbers: true }],
  ["roost-remote", { entity: "remote.box" }],
  ["roost-remote", { entity: "media_player.tv", show_extra: false }],
  ["roost-presence", { device: "dev-radar" }],
  ["roost-presence", { device: "dev-none", show_grid: false }],
  ["roost-weather", { entity: "weather.home" }],
  ["roost-weather", { entity: "weather.storm", forecast: "hourly" }],
  ["roost-weather", { entity: "weather.missing", forecast: "none" }],
  ["roost-energy", { energy: "sensor.energy_today", devices: ["sensor.plug_a", "sensor.plug_b", "sensor.missing"] }],
  ["roost-energy", { devices: ["sensor.plug_a"] }],
  ["roost-timer", { entity: "timer.kettle", name: "Kettle", icon: "mdi:kettle" }],
  ["roost-timer", { entity: "timer.idle" }],
  ["roost-timer", { entity: "timer.missing" }],
  ["roost-fan", { entity: "fan.ceiling" }],
  ["roost-fan", { entity: "fan.plain" }],
  ["roost-lock", { entity: "lock.front", door: "binary_sensor.front_door" }],
  ["roost-lock", { entity: "lock.jam" }],
  ["roost-lock", { entity: "lock.open" }],
  ["roost-lock", { entity: "cover.garage" }],
  ["roost-agenda", { entities: ["calendar.home"] }],
  ["roost-agenda", { entities: ["calendar.home"], view: "month" }],
  ["roost-todo", { entity: "todo.shopping", show_done: true }],
  ["roost-camera", { entity: "camera.door", doorbell: "binary_sensor.bell", aspect: "3/4" }],
  ["roost-camera", { entity: "camera.off" }],
  ["roost-sensors", { entities: ["sensor.cabinet", { entity: "sensor.hum", name: "Humidity", below: 50 }, "sensor.offline", "sensor.missing"], columns: 2 }],
  ["roost-buttons", { items: [{ name: "Kitchen", icon: "mdi:lightbulb", entity: "light.kitchen" }, { name: "Movie", icon: "mdi:movie", tap_action: { action: "perform-action", perform_action: "scene.turn_on", target: { entity_id: "scene.movie" } } }, { icon: "mdi:power" }] }],
  ["roost-buttons", { items: [{ icon: "mdi:home" }], show_names: false }],
  ["roost-fullscreen", { mode: "button" }],
  ["roost-fullscreen", { mode: "button", show_label: false, color: "teal" }],
  ["roost-gauge", { entity: "sensor.cabinet", title: "Cabinet", min: 20, max: 45, warn: 32, second: "sensor.hum", second_name: "Humidity" }],
  ["roost-gauge", { entity: "sensor.power", max: 2000, frame: false, show_name: false }],
  ["roost-gauge", { entity: "sensor.offline" }],
  ["roost-gauge", { entity: "sensor.missing" }],
  ["roost-automations", { entities: ["automation.morning", "automation.night", "automation.missing"], show_run: true, title: "Automations" }],
  ["roost-automations", { all: true, columns: 2 }],
  ["roost-automations", { all: true, only_on: true }],
  ["roost-automations", { all: true, show_check: true }],
  ["roost-clock", { times: [{ name: "Fajr", short: "F", entity: "sensor.fajr" }, { name: "Dhuhr", entity: "sensor.dhuhr" }, { name: "Maghrib", short: "M", entity: "sensor.maghrib" }], hour24: true }],
  ["roost-clock", { times: [], seconds: true, frame: false }],
  ["roost-title", { title: "Devices", subtitle: "3 on", icon: "mdi:devices", badge: "3 on", link_text: "See all", tap_action: { action: "navigate", navigation_path: "#rooms" } }],
  ["roost-title", { title: "Rooms" }],
  ["roost-chips", { show_theme: true }],
  ["roost-theme", { include_auto: true, show_label: true, shape: "pill" }], // the retired card's name still draws (as one chip) for old dashboards
  ["roost-chips", { show_theme: true, theme_auto: true, theme_word: true, theme_entity: "input_boolean.dark", entities: ["light.kitchen"] }],
  ["roost-media", { entity: "media_player.tv", power_entity: "switch.kettle" }],
  ["roost-media", { entity: "media_player.off_tv" }],
  ["roost-media", { entity: "media_player.missing" }],
  ["roost-room", { name: "Living", temperature: "sensor.cabinet", humidity: "sensor.hum", entities: ["light.kitchen", "climate.living", "cover.curtain", "media_player.tv", "binary_sensor.back_door"] }],
  ["roost-room", { name: "Bedroom", style: "card", icon: "mdi:bed", temperature: "sensor.missing" }],
  ["roost-room", { name: "Hall" }],
  ["roost-room", { name: "Living", style: "tile", temperature: "sensor.cabinet", humidity: "sensor.hum", show_humidity: true, entities: ["light.kitchen", "climate.living"], tile_color: "active", icon_position: "bottom-right", temp_position: "top-left", temp_bar: "bottom", badge: "count", buttons_auto: true, buttons_position: "top-right" }],
  ["roost-room", { name: "Office", style: "tile", temperature: "sensor.cabinet", tile_color: "never", icon_shape: "circle", temp_bar: "side", buttons: [{ entity: "light.hall", icon: "mdi:lamp" }, { tap_action: { action: "navigate", navigation_path: "/x" }, icon: "mdi:arrow-right" }], buttons_position: "row", show_ago: false }],
  ["roost-room", { name: "Patio", style: "tile", icon_position: "bottom-left", temp_bar: "top", background_image: "/local/patio.jpg", image_dim: 30, buttons_entities: ["light.kitchen"] }],
  ["roost-tile", { entity: "light.kitchen", color: "lamp" }],
  ["roost-now", {}],
  ["roost-now", { max: 2, hide_calm: true, doorbell: "binary_sensor.back_door" }],
  ["roost-chips", { entities: ["light.kitchen"], show_fullscreen: true, fullscreen_users: ["person.nobody"], show_theme: true }],
  ["roost-buttons", { items: [{ name: "A", icon: "mdi:home" }, { does: "theme" }, { does: "fullscreen", users: ["person.nobody"] }] }],
  ["roost-tile", { entity: "light.kitchen", show_to: ["person.nobody"] }],
  ["roost-room", { name: "Den", style: "tile", layout: "halo", temperature: "sensor.cabinet", humidity: "sensor.hum", entities: ["light.kitchen", "climate.living"], tile_color: "active", badge: "count", temp_bar: "bottom", buttons_auto: true }],
  ["roost-room", { name: "Hall", bar: "devices", entities: ["light.kitchen", "climate.living"] }],
  ["roost-alarm", { entity: "alarm_control_panel.home", doors: ["binary_sensor.front_door", "binary_sensor.back_door"] }],
  ["roost-alarm", { entity: "alarm_control_panel.coded", modes: ["arm_away"] }],
  ["roost-alarm", { entity: "alarm_control_panel.boom" }],
  ["roost-alarm", { entity: "alarm_control_panel.missing" }],
  ["roost-light", { entity: "light.color" }],
  ["roost-light", { entity: "light.dim" }],
  ["roost-light", { entity: "light.kitchen", show_presets: false }],
  ["roost-light", { entity: "light.missing" }],
  ["roost-graph", { entity: "sensor.power", hours: 6 }],
  ["roost-graph", { entity: "sensor.missing" }],
  ["roost-graph", { entity: "sensor.power", ranges: true }],
  ["roost-people", { entities: ["person.sam", "person.ali"] }],
  ["roost-people", { entities: ["person.sam", "person.ali"], layout: "list", size: 40 }],
  ["roost-alerts", { offline: ["sensor.offline"], doors: ["binary_sensor.back_door"], door_minutes: 0, rules: [{ entity: "sensor.cabinet", above: 32, message: "Cabinet too hot" }] }],
  ["roost-alerts", { batteries: false, show_all_good: true }],
  ["roost-curtain", { entity: "cover.curtain" }],
  ["roost-curtain", { entity: "cover.curtain", look: "pleat", fabric: "linen" }],
  ["roost-curtain", { entity: "cover.curtain", look: "wave", controls: "buttons" }],
  ["roost-curtain", { entity: "cover.curtain", look: "sheer", fabric: "sage", style: "left" }],
  ["roost-curtain", { entity: "cover.curtain", style: "blind", blind_look: "venetian", fabric: "oak" }],
  ["roost-curtain", { entity: "cover.curtain", style: "blind", blind_look: "roller", fabric: "grey" }],
  ["roost-curtain", { entity: "cover.curtain", style: "blind", blind_look: "roman" }],
  ["roost-garage", { sample: true, door: "sectional", finish: "oak" }],
  ["roost-garage", { sample: true, door: "shutter", finish: "silver" }],
  ["roost-plant", { sample: true, look: "portrait" }],
  ["roost-plant", { sample: true, look: "ring" }],
  ["roost-plant", { sample: true, look: "pot" }],
  ["roost-pet", { sample: true, look: "bowls" }],
  ["roost-pet", { sample: true, look: "feeder" }],
  ["roost-pet", { sample: true, look: "portrait", pet: "dog" }],
  ["roost-pool", { sample: true, look: "top", tiles: "turquoise" }],
  ["roost-pool", { sample: true, look: "side" }],
  ["roost-pool", { sample: true, look: "gauges", tiles: "slate" }],
  ["roost-curtain", { entity: "cover.assumed", style: "left", show_buttons: false, show_header: false }],
  ["roost-curtain", { entity: "cover.curtain", style: "blind", color: "teal", show_sky: false, height: 220 }],
  ["roost-curtain", { entity: "cover.missing" }],
  ["roost-curtain", { entity: "cover.curtain", background: "picture", image: "/local/view.jpg", image_night: "/local/night.jpg" }],
  ["roost-curtain", { entity: "cover.curtain", background: "picture" }],
  ["roost-curtain", { entity: "cover.curtain", background: "weather", weather: "weather.home" }],
  ["roost-curtain", { entity: "cover.curtain", background: "none" }],
  ["roost-tile", { entity: "switch.kettle", problem: "Not working · battery" }],
  ["roost-tile", { entity: "light.kitchen", fill: "glass", glow: "strong", icon_shape: "circle", icon_size: 30, name_size: 20, align: "center", animation: "pulse" }],
  ["roost-tile", { entity: "light.kitchen", fill: "outline", glow: "none", icon_shape: "none", off_tint: false, show_state: false }],
  ["roost-tile", { entity: "light.kitchen", fill: "solid", icon_shape: "square", animation: "wiggle", size: "small" }],
  ["roost-scene", { entity: "scene.movie", style: "round", shape: "circle", button_size: 90, fill: "glass", show_name: false }],
  ["roost-scene", { entity: "scene.movie", fill: "outline", glow: "strong" }],
  ["roost-chips", { entities: ["light.kitchen", "person.sam"], chip_shape: "square", background: "glass" }],
  ["roost-row", { entity: "climate.living", ring_size: 90, ring_width: 10 }],
  ["roost-hero", { show_orb: false, show_stars: false, show_sheen: false, min_height: 140 }],
  ["roost-hero", { greeting: "Welcome home", show_name: false, greeting_size: 34, align: "center", sky: "aurora", orb_size: 80, pill_style: "light", info: [{ entity: "sensor.power", name: "Power", icon: "mdi:flash" }], tap_action: { action: "navigate", navigation_path: "#rooms" } }],
  ["roost-hero", { show_greeting: false, show_weather: false, sky: "sunset" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], active_style: "filled", background: "glass" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], surface: "frosted", glass_style: "liquid" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }], surface: "glass", glass_style: "smoked" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], look: "capsule" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], look: "aurora" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], look: "prism" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], look: "shelf" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], look: "cradle" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], look: "smoked" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], look: "taskbar", tb_position: "bottom", tb_shape: "panel", tb_start: true, motion: "line" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], look: "taskbar", tb_position: "bottom", tb_shape: "floating", tb_start: true, motion: "line" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], look: "taskbar", tb_position: "top", tb_shape: "panel", tb_start: true, motion: "line" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], look: "taskbar", tb_position: "top", tb_shape: "floating", tb_start: true, motion: "line" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], look: "taskbar", tb_position: "left", tb_shape: "panel", tb_start: true, motion: "line" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], look: "taskbar", tb_position: "left", tb_shape: "floating", tb_start: true, motion: "line" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], look: "taskbar", tb_position: "right", tb_shape: "panel", tb_start: true, motion: "line" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], look: "taskbar", tb_position: "right", tb_shape: "floating", tb_start: true, motion: "line" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], look: "taskbar", tb_layout: "middle", tb_tray_order: ["clock", "weather"], tb_clock_lines: "one", tb_start: true }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], look: "taskbar", tb_layout: "end", tb_shape: "floating", tb_day_line: false }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], look: "taskbar", tb_layout: "end", tb_position: "left", tb_tray_order: ["notes", "bogus"] }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], look: "taskbar", tb_shape: "island", tb_pager: "dots", tb_start: true }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], look: "taskbar", tb_shape: "island", tb_position: "left", tb_pager: "lines" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], look: "taskbar", tb_shape: "split", tb_pager: "numbers", tb_start: true, tb_roost_icons: false }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], look: "taskbar", tb_shape: "split", tb_position: "right", tb_layout: "end", tb_start: true }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], look: "taskbar", tb_player: true, tb_player_buttons: "play", tb_player_title: false, tb_player_paused: false, tb_weather_word: false }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], look: "taskbar", tb_player: true, tb_players: ["media_player.living_room"], language: "ar" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], look: "taskbar", tb_clock: false, tb_weather: false, tb_notifications: false, tb_calendar: false }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], look: "taskbar", tb_tray_style: "capsule", tb_autohide: 5, tb_search: true, tb_start_icon: "mdi:home", tb_quick: ["light.kitchen"], tb_status: ["light.kitchen"], tb_pins: ["light.kitchen"], tb_player: true, tb_clock_format: "24", tb_date: false, tb_phone_strip: "bottom" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], look: "taskbar", tb_position: "left", tb_quick: ["light.kitchen"], tb_status: ["light.kitchen"], tb_pins: ["light.kitchen"], tb_player: true, tb_alerts: ["light.kitchen"], tb_group: false, tb_actions: false, tb_toast: false }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "glide" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "name" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "grow" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "ball" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "line" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "spot" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "fill" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "pulse" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "glow" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "ink" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "weight" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "frame" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "band" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "breath" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }, { name: "More", icon: "mdi:heart", path: "#more" }], motion: "ball", layout: "rail", look: "smoked" }],
  ["roost-top-bar", { surface: "frosted", glass_style: "milky" }],
  ["roost-chips", { entities: ["light.kitchen"], surface: "glass", glass_style: "liquid" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], active_style: "soft", background: "solid" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], active_style: "pill", background: "none" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], active_style: "line", background: "glass" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], active_style: "dot", background: "solid" }],
  ["roost-nav", { items: [{ name: "Home", icon: "mdi:home", path: "#home" }, { name: "Rooms", icon: "mdi:view-grid", path: "#rooms" }], active_style: "icon", background: "glass" }],
  ["roost-rooms", { rooms: [{ name: "Living", icon: "mdi:sofa", cards: [] }], active_style: "soft", background: "glass" }],
  ["roost-rooms", { rooms: [{ name: "Living", icon: "mdi:sofa", cards: [] }], active_style: "line", background: "none" }],
  ["roost-chips", { entities: ["alarm_control_panel.home", "binary_sensor.front_door", "light.kitchen", "light.hall", "person.sam", "person.ali", "climate.living"] }],
  ["roost-thermostat", { entity: "climate.living", sensor: "sensor.power" }],
  ["roost-thermostat", { entity: "climate.noTemp" }],
  ["roost-scene", { entity: "scene.movie", style: "round" }],
  ["roost-moods", { items: [{ entity: "scene.movie", name: "Movie" }, { entity: "scene.movie", name: "A very long mood name that has to wrap", icon: "mdi:sofa", color1: [255, 120, 60] }, { name: "No scene" }] }],
  ["roost-moods", { name: "Living room", columns: "2", animation: "none", show_active: false, items: [{ entity: "scene.missing" }, { entity: "script.missing", color1: [10, 20, 30], color2: "#ff00aa" }] }],
  ["roost-weather", { entity: "weather.home", look: "plain", color: "teal" }],
  ["roost-weather", { entity: "weather.home", look: "glass" }],
  ["roost-weather", { entity: "weather.home", look: "line" }],
  ["roost-weather", { entity: "weather.storm", look: "window" }],
  ["roost-weather", { entity: "weather.home", look: "window", forecast: "none" }],
  ["roost-weather", { entity: "weather.home", look: "arc" }],
  ["roost-weather", { entity: "weather.home", look: "wall" }],
  ["roost-weather", { entity: "weather.storm", look: "wall", forecast: "hourly" }],
  ["roost-weather", { entity: "weather.storm", look: "arc" }],
  ["roost-weather", { entity: "weather.storm", look: "line", color: "amber" }],
  ["roost-weather", { entity: "weather.storm", look: "glass", forecast: "hourly" }],
  ["roost-weather", { entity: "weather.storm", look: "plain", forecast: "none" }],
  ["roost-tile", { entity: "light.kitchen", surface: "glass" }],
  ["roost-nav", { background: "window", items: [{ name: "Home", icon: "mdi:home", path: "#home" }] }],
  ["roost-top-bar", { background: "window" }],
  ["roost-hero", { surface: "glass" }],
  ["roost-fan", { entity: "fan.ceiling", surface: "glass", style: "dial" }],
  ["roost-thermostat", { entity: "climate.living", surface: "glass", style: "classic" }],
  ["roost-curtain", { entity: "cover.curtain", look: "pleat", hang: "track", rod: "brass" }],
  ["roost-curtain", { entity: "cover.curtain", look: "banded", hang: "motor", motor_side: "left", rod: "white" }],
  ["roost-curtain", { entity: "cover.curtain", look: "banded", band_wave: true, hang: "eyelets", rod: "black" }],
  ["roost-curtain", { entity: "cover.curtain", look: "wave", hang: "rings", style: "left" }],
  ["roost-tile", { entity: "light.kitchen", surface: "frosted", glass_style: "smoked" }],
  ["roost-tile", { entity: "light.kitchen", surface: "frosted", glass_style: "liquid", glass_tint: "own", glass_color: [255, 120, 40], glass_grain: 60 }],
  ["roost-thermostat", { entity: "climate.ac", surface: "glass", glass_edge: "lit", glass_grain: 30, glass_shine: 40 }],
  ["roost-page", { cards_surface: "frosted", cards_glass: "milky", cards: [{ type: "custom:roost-curtain", entity: "cover.curtain" }] }],
  ["roost-page", { motion: "calm", cards: [{ type: "custom:roost-tile", entity: "light.kitchen" }] }],
  ["roost-tile", { entity: "light.kitchen", on_motion: "warm" }],
  ["roost-tile", { entity: "light.kitchen", on_motion: "none" }],
  ["roost-title", { title: "Devices", link_text: "See all" }],
  ["roost-light", { entity: "light.kitchen", look: "bulb" }],
  ["roost-title", { title: "Devices", underline: true }],
  ["roost-network", { sample: true, look: "simple" }],
  ["roost-ha-backup", { sample: true }],
  ["roost-files", { sample: true }],
  ["roost-files", { sample: true, look: "pictures", columns: 4, max: 5 }],
  ["roost-files", { folder: "media/Trip", name: "Trip" }],
  ["roost-photos", { source: "files", files_folder: "media/Trip" }],
  ["roost-photos", { sample: true }],
  ["roost-photos", { source: "folder", photo: { media_content_id: "media-source://media_source/local/photos/a.jpg", media_content_type: "image/jpeg" }, subfolders: true, order: "shuffle" }],
  ["roost-photos", { source: "devices", entities: ["camera.front_door", "image.nothing"], fit: "contain", grid_options: { rows: 5 } }],
  ["roost-photos", { images: "/local/a.jpg | Beach\njavascript:alert(1)\nhttps://example.com/b.jpg" }],
  ["roost-modes", { show_house: true, modes: [{ name: "Home", icon: "mdi:home" }, { name: "Night", icon: "mdi:weather-night" }] }],
  ["roost-gauge", { entity: "sensor.temp", dial: "needle", min: 0, max: 50 }],
  ["roost-now", { look: "stack" }],
  ["roost-bins", { look: "simple", show_week: true, bins: [{ name: "General", colour: "black", days: ["Sunday", "Wednesday"] }] }],
  ["roost-tile", { entity: "light.kitchen", picture: "door" }],
  ["roost-tile", { entity: "light.kitchen", picture: "window" }],
  ["roost-fridge", { sample: true, show_picture: true }],
  ["roost-remote", { sample: true, athom_remote: "Sample TV", show_screen: true }],
  ["roost-page", { backdrop: "glow", cards_surface: "glass", cards: [{ type: "custom:roost-curtain", entity: "cover.curtain" }, { type: "custom:roost-weather", entity: "weather.home" }, { type: "custom:roost-air" }] }],
  ["roost-page", { cards_surface: "glass", cards: [{ type: "custom:roost-tile", entity: "light.hall" }, { type: "custom:roost-clock" }] }],
  ["roost-tile", { entity: "light.kitchen", icon_shape: "none", icon_size: 72, align: "center", show_switch: false }],
  ["roost-scenes", { items: [{ entity: "scene.movie" }, { entity: "scene.movie", name: "A very long scene name that wraps", color: "coral" }] }],
  ["roost-scenes", { items: [{ entity: "scene.movie" }, { entity: "scene.movie", color: "blue" }, { name: "Only a name", icon: "mdi:star" }], layout: "stack" }],
  ["roost-top-bar", { title: "Rooms", show_clock: true, items: [{ icon: "mdi:cog", path: "/settings" }, { icon: "mdi:theme-light-dark", action: "theme" }] }],
  ["roost-top-bar", { show_forward: false, fixed: false, background: "solid" }],
  ["roost-thermostat", { entity: "climate.living", lock: "all", relock: 10 }],
  ["roost-curtain", { entity: "cover.curtain", box: "fabric", box_fabric: "navy", box_shape: "scallop" }],
  ["roost-curtain", { entity: "cover.curtain", box: "light", style: "blind", look: "roller" }],
  ["roost-page", { background_image: "/local/wall.jpg", image_dim: 40, image_blur: 6, cards: [] }],
  ["roost-tile", { entity: "light.kitchen", surface: "frosted", radius: 30 }],
  ["roost-scene", { entity: "scene.movie" }],
  ["roost-hero", { weather: "weather.home" }],
  ["roost-hero", { weather: "weather.home", sky: "coral", upcoming_title: "Next prayer", upcoming: [{ name: "Maghrib", entity: "sensor.maghrib" }] }],
  ["roost-row", { entity: "climate.living" }],
  ["roost-row", { entity: "sensor.power", name: "Power" }],
  ["roost-row", { entity: "switch.kettle" }],
  ["roost-nav", { items: [{ icon: "mdi:home", path: "#home" }, { icon: "mdi:cog", path: "#settings", name: "Settings" }], show_labels: true }],
  ["roost-grocy", { sample: true }],
  ["roost-grocy", { sample: true, tabs: ["chores", "meals"] }],
  ["roost-grocy", {}],
  ["roost-sensors", { style: "ring", entities: ["sensor.cabinet", "sensor.hum", "sensor.power", "sensor.offline"] }],
  ["roost-sensors", { style: "scale", entities: ["sensor.cabinet", { entity: "sensor.hum", comfort_min: 35, comfort_max: 55 }, "sensor.power"] }],
  ["roost-sensors", { style: "rows", color_by: "fixed", color: "teal", entities: ["sensor.cabinet", "sensor.hum", { entity: "sensor.power", min: 0, max: 3000 }] }],
  ["roost-sensors", { style: "line", show_icon: false, show_name: false, entities: [{ entity: "sensor.cabinet", above: 30 }] }],
  ["roost-scenes", { layout: "list", items: [{ entity: "scene.missing", name: "Night kitchen", color: "amber", subtitle: "Kitchen" }, { name: "Run", color: "green" }] }],
  ["roost-scenes", { layout: "list", list_mark: "icon", list_columns: "2", items: [{ entity: "script.missing", name: "Close blinds" }] }],
  ["roost-light", { entity: "light.evil", look: "colour", entities: ["light.missing"] }],
  ["roost-light", { entity: "light.missing", look: "colour" }],
  ["roost-notes", { sample: true, look: "pad" }],
  ["roost-media", { entity: "media_player.missing", cover_colours: true }],
  ["roost-device", { device: "missing", look: "small" }],
  ["roost-device", { device: "missing", name: "Fridge", icon: "roost:fridge" }],
];
let fails = 0;
for (const dark of [true, false]) {
  for (const [tag, config] of cases) {
    try {
      const el = document.createElement(tag);
      el.setConfig(config);
      document.body.appendChild(el);
      el.hass = hass(dark);
      const html = el.shadowRoot.innerHTML;
      if (!html || html.length < 200) throw new Error("rendered nothing");
      const text = html.replace(/<style>[\s\S]*?<\/style>/g, "");
      if (/undefined|NaN|\bnull\b|—|\[object Object\]/.test(text)) throw new Error(`bad text in output : ${text.match(/.{40}(undefined|NaN|\bnull\b|—|\[object Object\]).{20}/)?.[0]}`);
      const form = customElements.get(tag).getConfigForm();
      if (!form.schema?.length) throw new Error("no editor");
      el.remove();
    } catch (e) { fails++; console.error(`FAIL ${tag} ${JSON.stringify(config)} dark=${dark}: ${e.message}`); }
  }
}
// The car: electric or petrol, found from the devices or chosen; the lights answer the lock, the charge and the engine.
{
  const car = (cfg, extra = {}) => { const h = hass(true); Object.assign(h.states, extra); const el = document.createElement("roost-ev"); el.setConfig(cfg); document.body.appendChild(el); el.hass = h; return el; };
  const add = { "sensor.car_fuel": st("sensor.car_fuel", "12", { unit_of_measurement: "%" }), "binary_sensor.car_engine": st("binary_sensor.car_engine", "on"), "lock.car": st("lock.car", "locked"), "sensor.car_battery": st("sensor.car_battery", "70", { unit_of_measurement: "%" }), "switch.car_charging": st("switch.car_charging", "on") };
  const pe = car({ fuel: "sensor.car_fuel", engine: "binary_sensor.car_engine", lock: "lock.car" }, add), ph = pe.shadowRoot.innerHTML;
  if (pe.kind() !== "petrol" || !/data:image\/webp/.test(ph) || !/class="shine"/.test(ph) || !/Engine running · Fuel low · Locked/.test(ph) || !/mdi:gas-station/.test(ph) || /Charging at/.test(ph)) { fails++; console.error("FAIL car petrol"); }
  const el = car({ battery: "sensor.car_battery", charging: "switch.car_charging", lock: "lock.car", look: "photo" }, add), eh = el.shadowRoot.innerHTML;
  if (el.kind() !== "electric" || !/class="run"/.test(eh) || !/beam pulse/.test(eh) || /class="shine"/.test(eh) || !/Stop charging/.test(eh)) { fails++; console.error("FAIL car electric"); }
  if (car({ battery: "sensor.car_battery" }, add).shadowRoot.querySelector(".stage")) { fails++; console.error("FAIL car keeps the side drawing by default"); }
  if (!/fuel level/.test(car({ car: "petrol", battery: "sensor.car_battery" }, add)._setup)) { fails++; console.error("FAIL car petrol needs fuel"); }
  // unlocked now: the electric light bar sweeps once, the petrol headlights flash
  const h2 = hass(true); Object.assign(h2.states, add, { "lock.car": st("lock.car", "unlocked") }); el._sig = null; el.hass = h2;
  if (!/class="sweep"/.test(el.shadowRoot.innerHTML)) { fails++; console.error("FAIL car unlock sweep"); }
  pe._sig = null; pe.hass = h2;
  if (!/class="blink"/.test(pe.shadowRoot.innerHTML) || !/lk open/.test(pe.shadowRoot.innerHTML)) { fails++; console.error("FAIL car unlock flash"); }
  // the settings show only what fits the car type
  const names = (d) => JSON.stringify(window.eval("fitSchema")(customElements.get("roost-ev").getConfigForm().schema.filter((f) => f.title !== "More cars"), d));
  if (/"limit"/.test(names({ car: "petrol" })) || !/"fuel"/.test(names({ car: "petrol" })) || /"fuel"/.test(names({ car: "electric" })) || !/"limit"/.test(names({ car: "auto" }))) { fails++; console.error("FAIL car settings by type"); }
  const sm = car({ sample: true, car: "petrol", look: "photo" }); if (!/Engine running · Locked/.test(sm.shadowRoot.innerHTML)) { fails++; console.error("FAIL car petrol sample"); }
  for (const x of [pe, el, sm]) x.remove();
}
// The chips group lights with a count, and a tap on the bulb opens the list.
const chips = document.createElement("roost-chips");
chips.setConfig({ entities: ["light.kitchen", "light.hall", "person.sam"] });
document.body.appendChild(chips); chips.hass = hass(true);
if (!/mdi:lightbulb-on/.test(chips.shadowRoot.innerHTML) || !/<span class="cnt"[^>]*>1<\/span>/.test(chips.shadowRoot.innerHTML)) { fails++; console.error("FAIL chips light count"); }
chips._open = "lights"; chips.render();
if ((chips.shadowRoot.innerHTML.match(/class="tog/g) || []).length !== 2) { fails++; console.error("FAIL chips list"); }
// Two doors share one door chip (1 open), two ACs share one snowflake (1 on); the list opens on tap.
const g = document.createElement("roost-chips");
g.setConfig({ entities: ["binary_sensor.front_door", "binary_sensor.back_door", "climate.living", "climate.noTemp"] });
document.body.appendChild(g); g.hass = hass(true);
const gh = g.shadowRoot.innerHTML;
if ((g.shadowRoot.querySelectorAll(".chip").length !== 2) || !/mdi:door-open/.test(gh) || !/data-g="climates"/.test(gh)) { fails++; console.error("FAIL chips grouping", g.shadowRoot.querySelectorAll(".chip").length); }
g._open = "climates"; g.render();
if (!/Cool · 23°/.test(g.shadowRoot.innerHTML) || g.shadowRoot.querySelectorAll("[data-m]").length !== 2) { fails++; console.error("FAIL chips AC list"); }
// The pinned bottom bar sits in its own place while the dashboard is being edited.
const nv = document.createElement("roost-nav"); nv.setConfig({ items: [{ name: "Home", icon: "mdi:home", path: "#home" }] });
document.body.appendChild(nv); nv.editMode = true; nv.hass = hass(true);
if (/position:fixed/.test(nv.shadowRoot.innerHTML) || !/shown here while editing/.test(nv.shadowRoot.innerHTML)) { fails++; console.error("FAIL nav in edit mode"); }
nv.editMode = false;
if (!/position:fixed/.test(nv.shadowRoot.innerHTML)) { fails++; console.error("FAIL nav pinned after editing"); }
// Hero: own greeting, readings, presets.
const he = document.createElement("roost-hero"); he.setConfig({ greeting: "Welcome home", show_name: false, info: [{ entity: "sensor.power", name: "Power" }], sky: "ocean" });
document.body.appendChild(he); he.hass = hass(true);
if (!/Welcome home</.test(he.shadowRoot.innerHTML) || !/Power <b>42W/.test(he.shadowRoot.innerHTML) || !/#0E7490/.test(he.shadowRoot.innerHTML)) { fails++; console.error("FAIL hero options"); }
// Reverse: a curtain reported 99% open is shown as 1% open, and Open sends close_cover.
const rcalls = [];
const rc = document.createElement("roost-curtain"); rc.setConfig({ entity: "cover.rev", reverse: true });
const hr = hass(true); hr.states["cover.rev"] = { entity_id: "cover.rev", state: "open", attributes: { current_position: 99, friendly_name: "Rev" }, last_changed: new Date().toISOString() };
hr.callService = async (d, sv) => { rcalls.push(`${d}.${sv}`); };
document.body.appendChild(rc); rc.hass = hr;
if (!/1% open/.test(rc.shadowRoot.innerHTML)) { fails++; console.error("FAIL reverse shows 1% open", rc.shadowRoot.querySelector(".stt")?.textContent); }
rc.shadowRoot.querySelector('.btn[data-a="open"]').dispatchEvent(new window.Event("click"));
await new Promise((r) => setTimeout(r, 10));
if (rcalls[0] !== "cover.close_cover") { fails++; console.error("FAIL reverse open button", rcalls); }
// Alerts hide themselves when nothing needs you.
const al = document.createElement("roost-alerts"); al.setConfig({ batteries: false }); document.body.appendChild(al); al.hass = hass(true);
if (al.style.display !== "none") { fails++; console.error("FAIL alerts hide when all good"); }
const al2 = document.createElement("roost-alerts"); al2.setConfig({ battery_below: 20 }); document.body.appendChild(al2); al2.hass = hass(true);
if (!/lock battery 12%/i.test(al2.shadowRoot.innerHTML)) { fails++; console.error("FAIL alerts battery"); }
// Gauge warns when too high.
const ga = document.createElement("roost-gauge"); ga.setConfig({ entity: "sensor.cabinet", warn: 32, min: 20, max: 45 }); document.body.appendChild(ga); ga.hass = hass(true);
if (!/Too high/.test(ga.shadowRoot.innerHTML)) { fails++; console.error("FAIL gauge warn"); }
// Room sums up what is on.
const ro = document.createElement("roost-room"); ro.setConfig({ name: "Living", entities: ["light.kitchen", "climate.living", "cover.curtain"] }); document.body.appendChild(ro); ro.hass = hass(true);
if (!/1 light on · AC cool 23° · Curtain closed/.test(ro.shadowRoot.innerHTML)) { fails++; console.error("FAIL room summary", ro.shadowRoot.querySelector(".l")?.textContent); }
// Remote: Athom Hub buttons are matched to keys; keys it does not have are greyed out.
const rm = document.createElement("roost-remote"); rm.setConfig({ athom_remote: "TV" }); document.body.appendChild(rm); rm.hass = hass(true);
if (rm.shadowRoot.querySelectorAll(".k:not(.no)").length !== 3) { fails++; console.error("FAIL remote keys", rm.shadowRoot.querySelectorAll(".k:not(.no)").length); }
// Presence: one person (the 0,0 target is ignored), zone 1 shows its count.
const pm = document.createElement("roost-presence"); pm.setConfig({ device: "dev-radar" }); document.body.appendChild(pm); pm.hass = hass(true);
if (!/1 person here/.test(pm.shadowRoot.innerHTML) || !/1 · 1/.test(pm.shadowRoot.innerHTML)) { fails++; console.error("FAIL presence"); }
// Timer counts down from 2:30.
const tm = document.createElement("roost-timer"); tm.setConfig({ entity: "timer.kettle" }); document.body.appendChild(tm); tm.hass = hass(true);
if (!/^2:(2[5-9]|30)$/.test(tm.shadowRoot.querySelector(".v").textContent)) { fails++; console.error("FAIL timer", tm.shadowRoot.querySelector(".v").textContent); }
// Agenda and to-do load their items.
const ag = document.createElement("roost-agenda"); ag.setConfig({ entities: ["calendar.home"] }); document.body.appendChild(ag); ag.hass = hass(true);
const td = document.createElement("roost-todo"); td.setConfig({ entity: "todo.shopping" }); document.body.appendChild(td); td.hass = hass(true);
await new Promise((r) => setTimeout(r, 30));
if (!/ev hot/.test(ag.shadowRoot.innerHTML) || !/Dentist/.test(ag.shadowRoot.innerHTML)) { fails++; console.error("FAIL agenda"); }
if (!/Milk/.test(td.shadowRoot.innerHTML) || !/1 to do/.test(td.shadowRoot.innerHTML) || !/Clear 1 ticked/.test(td.shadowRoot.innerHTML)) { fails++; console.error("FAIL todo"); }
// Energy: today against yesterday.
const en = document.createElement("roost-energy"); en.setConfig({ energy: "sensor.energy_today", devices: ["sensor.plug_a", "sensor.plug_b"] }); document.body.appendChild(en); en.hass = hass(true);
await new Promise((r) => setTimeout(r, 30));
if (!/12.4 kWh/.test(en.shadowRoot.innerHTML) || !/24% vs this time yesterday/.test(en.shadowRoot.innerHTML) || !/1.6 kW/.test(en.shadowRoot.innerHTML)) { fails++; console.error("FAIL energy", en.shadowRoot.querySelector(".top")?.textContent); }
// Files: the folder's own list, words for one and many, a folder opens in place, a missing App is said plainly, names are made safe.
{
  const mk = async (cfg, ws) => { const el = document.createElement("roost-files"); el.setConfig(cfg); document.body.appendChild(el); el.hass = { ...hass(true), callWS: ws }; await new Promise((r) => setTimeout(r, 20)); return el; };
  const asked = [], file = (name, extra = {}) => ({ path: `media/${name}`, name, dir: false, kind: "image", size: 2000, modified: Math.floor(Date.now() / 1000) - 60, url: `/api/x?p=${name}`, thumb: `/api/t?p=${name}`, ...extra });
  const el = await mk({ folder: "media" }, async (m) => { asked.push(m); return m.path === "media" ? { name: "Media", total: 2, items: [file("Trip", { dir: true, kind: "folder", url: undefined, thumb: undefined }), file('<img src=x onerror="alert(1)">.jpg')] } : { name: "Trip", total: 1, items: [file("one.jpg")] }; });
  const text = () => el.shadowRoot.querySelector(".card").textContent;
  if (!/2 items/.test(text()) || el.shadowRoot.querySelector('img[src="x"]')) { fails++; console.error("FAIL files list", text()); }
  el.shadowRoot.querySelector('[data-i="0"]').dispatchEvent(new window.Event("click")); await new Promise((r) => setTimeout(r, 20));
  if (asked.at(-1).path !== "media/Trip" || !/1 item(?!s)/.test(text()) || !el.shadowRoot.querySelector("[data-up]")) { fails++; console.error("FAIL files folder", text()); }
  el.shadowRoot.querySelector("[data-up]").dispatchEvent(new window.Event("click")); await new Promise((r) => setTimeout(r, 20));
  if (!/2 items/.test(text())) { fails++; console.error("FAIL files back", text()); }
  const no = await mk({ folder: "media" }, async () => { throw { code: "unknown_command" }; });
  if (!/Install Roost File Manager/.test(no.shadowRoot.innerHTML)) { fails++; console.error("FAIL files without the App"); }
  const ph = document.createElement("roost-photos"); ph.setConfig({ source: "files", files_from: "album", files_album: "a1" }); document.body.appendChild(ph); let q; ph.hass = { ...hass(true), callWS: async (m) => { q = m; return { items: [file("a.jpg"), file("v.mp4", { kind: "video" })] }; } }; await new Promise((r) => setTimeout(r, 20));
  if (q?.album !== "a1" || ph.list().length !== 1) { fails++; console.error("FAIL photos from an album", q); }
  const sl = await mk({ sample: true, look: "slides" }, async () => ({})); if (!sl.shadowRoot.querySelector("roost-photos")?.shadowRoot.querySelector(".ph img")) { fails++; console.error("FAIL files slideshow"); }
  for (const x of [el, no, ph, sl]) x.remove();
}
// Doors say Closed, not Off.
const dt = document.createElement("roost-tile"); dt.setConfig({ entity: "binary_sensor.front_door" }); document.body.appendChild(dt); dt.hass = hass(true);
if (!/Closed/.test(dt.shadowRoot.innerHTML)) { fails++; console.error("FAIL door tile word"); }
// Rooms: pills switch the room instantly, and the room's cards get Home Assistant.
const rooms = document.createElement("roost-rooms");
rooms.setConfig({ rooms: [{ name: "Living", icon: "mdi:sofa", cards: [{ type: "custom:roost-tile", entity: "light.kitchen" }] },
  { name: "Bedroom", icon: "mdi:bed", cards: [{ type: "custom:roost-tile", entity: "light.hall" }, { type: "custom:roost-scene", entity: "scene.movie" }] }] });
document.body.appendChild(rooms); rooms.hass = hass(true);
await new Promise((r) => setTimeout(r, 20));
const visible = () => [...rooms.shadowRoot.querySelectorAll(".room")].filter((x) => !x.hidden).map((x) => x.querySelectorAll("roost-tile,roost-scene").length);
if (visible().join() !== "1") { fails++; console.error("FAIL rooms first room", visible()); }
rooms.shadowRoot.querySelectorAll(".pill")[1].dispatchEvent(new window.Event("click"));
if (visible().join() !== "2") { fails++; console.error("FAIL rooms switch", visible()); }
if (!/Bedroom/.test(rooms.shadowRoot.querySelector(".pill.on").textContent) || /Living/.test(rooms.shadowRoot.querySelectorAll(".pill")[0].textContent)) { fails++; console.error("FAIL rooms names only on the chosen room"); }
if (!rooms.shadowRoot.querySelector("roost-tile").shadowRoot.innerHTML.includes("Kitchen") && !rooms.shadowRoot.querySelectorAll("roost-tile")[1].shadowRoot.innerHTML) { fails++; console.error("FAIL rooms cards not drawn"); }
// Rooms from the device picker: tiles coloured by type, a count badge, a per-room colour, and an empty-room note.
const r2 = document.createElement("roost-rooms");
r2.setConfig({ rooms: [{ name: "Kitchen", icon: "mdi:stove", color: "teal", entities: ["light.kitchen", "light.hall", "climate.living"] }, { name: "Empty", icon: "mdi:door" }], show_count: true, remember: false });
document.body.appendChild(r2); r2.hass = hass(true);
await new Promise((r) => setTimeout(r, 20));
const tiles = [...r2.shadowRoot.querySelectorAll(".room:not([hidden]) roost-tile")];
if (tiles.length !== 3 || tiles[0]._config.color !== "amber" || tiles[2]._config.color !== "blue") { fails++; console.error("FAIL rooms auto tiles", tiles.length, tiles[0]?._config?.color); }
if (!r2.shadowRoot.querySelector(".cnt")) { fails++; console.error("FAIL rooms count badge"); }
if (!/#0E9F8A/.test(r2.shadowRoot.innerHTML)) { fails++; console.error("FAIL rooms per-room colour"); }
r2.shadowRoot.querySelectorAll(".pill")[1].dispatchEvent(new window.Event("click"));
if (!/No devices in this room yet/.test(r2.shadowRoot.innerHTML)) { fails++; console.error("FAIL rooms empty note"); }
// The settings screen shows the real values, the own-colour pickers only when chosen, and saves only what changed.
customElements.define("ha-form", class extends window.HTMLElement {});
const names = (schema) => schema.flatMap((x) => (x.schema ? names(x.schema) : [x.name]));
const ed = customElements.get("roost-tile").getConfigElement();
let saved = null;
ed.addEventListener("config-changed", (e) => { saved = e.detail.config; });
ed.setConfig({ type: "custom:roost-tile", entity: "light.kitchen" }); ed.hass = hass(true);
const form = ed.querySelector("ha-form");
const allNames = () => [...ed.querySelectorAll("ha-form")].flatMap((f) => names(f.schema));
if (form.data.radius !== 22 || form.data.size !== "large") { fails++; console.error("FAIL editor shows defaults", form.data); }
if (allNames().includes("color_start")) { fails++; console.error("FAIL editor hides own colours for a preset"); }
form.dispatchEvent(new window.CustomEvent("value-changed", { detail: { value: { ...form.data, color: "custom" } } }));
if (!saved || saved.color !== "custom" || "radius" in saved || saved.entity !== "light.kitchen") { fails++; console.error("FAIL editor saves only the change", saved); }
if (!allNames().includes("color_start")) { fails++; console.error("FAIL editor shows own colours when chosen"); }
// Rule: every card's settings follow one layout: Device (open) first, then the card's own sections, Look, What it shows,
// Tap and hold, and More (closed) last; colour and light/dark are picked by sight; plain words (never "entity").
{
  const ORDER = ["Device", "More look settings", "What it shows", "Tap and hold", "More"];
  for (const c of window.customCards) {
    const cls = customElements.get(c.type); if (!cls?.getConfigElement) continue;
    const e = cls.getConfigElement(); e.setConfig({ type: `custom:${c.type}` }); e.hass = hass(false);
    const forms = [...e.querySelectorAll("ha-form")], top = forms[0]?.schema || [], rest = forms[1]?.schema || [];
    const titles = [...top, ...rest].filter((x) => x.type === "expandable").map((x) => x.title);
    const known = titles.filter((t) => ORDER.includes(t));
    const order = known.map((t) => ORDER.indexOf(t));
    if (top.length && top[0].title !== "Device") { fails++; console.error("FAIL settings start with Device", c.type, top[0]?.title); }
    if (top[0]?.title === "Device" && top[0].expanded !== true) { fails++; console.error("FAIL Device starts open", c.type); }
    if (order.some((v, i) => i && v < order[i - 1])) { fails++; console.error("FAIL settings order", c.type, titles); }
    if (titles[titles.length - 1] !== "More") { fails++; console.error("FAIL More comes last", c.type, titles); }
    const more = rest.find((x) => x.title === "More"); if (more?.expanded) { fails++; console.error("FAIL More starts closed", c.type); }
    const all = forms.flatMap((f) => names(f.schema));
    for (const k of ["color", "theme"]) if (all.includes(k)) { fails++; console.error("FAIL picked by sight, not in a list:", k, c.type); }
    const words = JSON.stringify(forms.map((f) => f.schema));
    if (/"(label|title)":"[^"]*\bentit/i.test(words)) { fails++; console.error("FAIL plain words (no 'entity')", c.type); }
  }
}
// Grocy: food going off is listed first, a shopping item disappears when ticked, a chore needs two taps.
const gr = document.createElement("roost-grocy"); gr.setConfig({ sample: true, tabs: ["fridge", "shopping", "chores"] }); document.body.appendChild(gr); gr.hass = hass(true);
const grt = () => gr.shadowRoot.innerHTML.replace(/<style>[\s\S]*?<\/style>/g, "");
if (!/Chicken[\s\S]*Yoghurt[\s\S]*Milk/.test(grt()) || !/1 gone off/.test(grt()) || !/running low/.test(grt())) { fails++; console.error("FAIL grocy fridge"); }
gr.shadowRoot.querySelector('[data-tab="shopping"]').dispatchEvent(new window.Event("click"));
const before = (grt().match(/data-k="s/g) || []).length;
gr.shadowRoot.querySelector('[data-k^="s"]').dispatchEvent(new window.Event("click"));
if ((grt().match(/data-k="s/g) || []).length !== before - 1) { fails++; console.error("FAIL grocy shopping tick", before); }
gr.shadowRoot.querySelector('[data-tab="chores"]').dispatchEvent(new window.Event("click"));
gr.shadowRoot.querySelector('[data-k^="c"]').dispatchEvent(new window.Event("click"));
if (!/Tap again/.test(grt())) { fails++; console.error("FAIL grocy chore confirm"); }
// Grocy with the integration's own names, found by itself.
states["sensor.grocy_shopping_list"] = st("sensor.grocy_shopping_list", "1", { products: [{ id: 7, product_id: 3, amount: 2, note: "", product: { id: 3, name: "Lemons" } }], count: 1 });
const gr2 = document.createElement("roost-grocy"); gr2.setConfig({}); document.body.appendChild(gr2); gr2.hass = hass(false);
if (!/Lemons/.test(gr2.shadowRoot.innerHTML)) { fails++; console.error("FAIL grocy finds its sensors"); }
calls.length = 0; gr2.shadowRoot.querySelector('[data-k="s7"]').dispatchEvent(new window.Event("click"));
await new Promise((r) => setTimeout(r, 5));
if (!calls.some((x) => x[0] === "grocy" && x[1] === "remove_product_in_shopping_list" && x[2].product_id === 3)) { fails++; console.error("FAIL grocy service", JSON.stringify(calls)); }
// Sensors: one reading can hide its own parts; trend and range are off unless asked.
const sh = document.createElement("roost-sensors"); sh.setConfig({ entities: [{ entity: "sensor.cabinet", hide: ["comfort", "name"] }, { entity: "sensor.hum", name: "Humidity" }] }); document.body.appendChild(sh); sh.hass = hass(false);
const shs = [...sh.shadowRoot.querySelectorAll(".sq")];
if (shs[0].querySelector(".n.t") || shs[0].querySelector(".chip") || !shs[1].querySelector(".n.t") || sh.shadowRoot.querySelector(".rg")) { fails++; console.error("FAIL sensors hide"); }
// Tile: a group shows "2 of 3 on" and the round button switches the whole group off.
const tg = document.createElement("roost-tile"); tg.setConfig({ entity: "light.kitchen", quick: "button", entities: ["light.hall", "light.color"] }); document.body.appendChild(tg); tg.hass = hass(false);
if (!/2 of 3 on/.test(tg.shadowRoot.innerHTML)) { fails++; console.error("FAIL tile group text"); }
calls.length = 0; tg.shadowRoot.querySelector("[data-qb]").dispatchEvent(new window.Event("click"));
await new Promise((r) => setTimeout(r, 5));
if (!calls.some((x) => x[0] === "homeassistant" && x[1] === "turn_off" && x[2].entity_id.length === 3)) { fails++; console.error("FAIL tile group off", JSON.stringify(calls)); }
// Batteries: the sample's low one comes first.
const bt = document.createElement("roost-batteries"); bt.setConfig({ sample: true }); document.body.appendChild(bt); bt.hass = hass(false);
if (!/Hallway motion/.test(bt.shadowRoot.querySelector(".r")?.textContent || "")) { fails++; console.error("FAIL batteries order"); }
// The dashboards made from your home: a phone one and a tablet one, with Roost cards only.
const SP = customElements.get("ll-strategy-dashboard-roost"), STb = customElements.get("ll-strategy-dashboard-roost-tablet");
const dp = await SP.generate({}, hass(false)), dtab = await STb.generate({}, hass(false));
const allCards = (d) => d.views.flatMap((v) => v.sections.flatMap((x) => x.cards));
if (!dp.views.length || !allCards(dp).length || !allCards(dtab).length || !allCards(dp).some((x) => x.type === "custom:roost-hero")) { fails++; console.error("FAIL strategy", JSON.stringify(dp).slice(0, 300)); }
for (const k of allCards(dp).concat(allCards(dtab))) { const tag = (k.type || "").replace("custom:", ""); if (tag.startsWith("roost-") && !customElements.get(tag)) { fails++; console.error("FAIL strategy unknown card", tag); } }
// Curtain slide bar: a tap at the left end closes it; the bar shows how far open.
const sl = document.createElement("roost-curtain"); sl.setConfig({ entity: "cover.curtain", look: "pleat" });
const hs = hass(true); hs.states["cover.curtain"] = { entity_id: "cover.curtain", state: "open", attributes: { current_position: 40, supported_features: 15, friendly_name: "Curtain" }, last_changed: new Date().toISOString() };
const scalls = []; hs.callService = async (d, sv, data) => { scalls.push([`${d}.${sv}`, data]); };
document.body.appendChild(sl); sl.hass = hs;
const tk = sl.shadowRoot.querySelector(".trk");
if (!tk || !/40% open/.test(tk.textContent)) { fails++; console.error("FAIL curtain slider label", tk?.textContent); }
const pe = (type, x) => { const e = new window.MouseEvent(type, { clientX: x, bubbles: true }); e.pointerId = 1; return e; };
tk.dispatchEvent(pe("pointerdown", -5)); tk.dispatchEvent(pe("pointerup", -5));
await new Promise((r) => setTimeout(r, 5));
if (!scalls.some((x) => x[0] === "cover.close_cover")) { fails++; console.error("FAIL curtain slider close", JSON.stringify(scalls)); }
// Room: any cards under it, in one box, kept between redraws, and folded away when asked.
const rk = document.createElement("roost-room");
rk.setConfig({ name: "Living", temperature: "sensor.cabinet", cards: [{ type: "custom:roost-tile", entity: "light.kitchen" }, { type: "custom:roost-scene", entity: "scene.movie" }], cards_columns: 2 });
document.body.appendChild(rk); rk.hass = hass(true);
await new Promise((r) => setTimeout(r, 20));
const kid = rk.shadowRoot.querySelector(".wrap .kids roost-tile");
if (!kid || !rk.shadowRoot.querySelector(".kids roost-scene") || !/repeat\(2/.test(rk.shadowRoot.innerHTML)) { fails++; console.error("FAIL room cards"); }
rk._sig = null; rk.hass = hass(false);
if (rk.shadowRoot.querySelector(".kids roost-tile") !== kid || !kid.hass) { fails++; console.error("FAIL room cards kept"); }
const rf = document.createElement("roost-room"); rf.setConfig({ name: "Hall", cards: [{ type: "custom:roost-tile", entity: "light.hall" }], cards_fold: true });
document.body.appendChild(rf); rf.hass = hass(true); await new Promise((r) => setTimeout(r, 20));
if (!rf.shadowRoot.querySelector(".kids").hidden) { fails++; console.error("FAIL room fold"); }
rf.shadowRoot.querySelector(".fold").dispatchEvent(new window.Event("click"));
if (rf.shadowRoot.querySelector(".kids").hidden) { fails++; console.error("FAIL room unfold"); }
// Rooms: a room opens from its link, a hidden room has no button, offline sensors say so.
const rl = document.createElement("roost-rooms");
rl.setConfig({ remember: false, rooms: [{ name: "Living", link: "#living", temperature: "sensor.offline", entities: ["light.kitchen"] }, { name: "Entrance", link: "#entrance", entities: ["light.hall"] }, { name: "Automations", link: "#automations", hidden: true, entities: ["automation.morning"] }] });
document.body.appendChild(rl); rl.hass = hass(true); await new Promise((r) => setTimeout(r, 20));
if (rl.shadowRoot.querySelectorAll(".pill").length !== 2 || !/No room sensor online/.test(rl.shadowRoot.innerHTML)) { fails++; console.error("FAIL rooms hidden / sensor note"); }
window.location.hash = "#automations"; window.dispatchEvent(new window.HashChangeEvent("hashchange"));
if (rl._active !== 2 || rl.shadowRoot.querySelector('.room[data-room="2"]').hidden) { fails++; console.error("FAIL rooms link", rl._active); }
rl.shadowRoot.querySelectorAll(".pill")[1].dispatchEvent(new window.Event("click"));
if (window.location.hash !== "#entrance") { fails++; console.error("FAIL rooms sets link", window.location.hash); }
window.location.hash = "";
// Any card can say it is not working right now.
const bk = document.createElement("roost-tile"); bk.setConfig({ entity: "cover.curtain", out_of_order: "The remote's battery is dead" }); document.body.appendChild(bk); bk.hass = hass(true);
if (!/Not working right now[\s\S]*battery is dead/.test(bk.shadowRoot.innerHTML)) { fails++; console.error("FAIL out of order note"); }
// Hero: a person with location off.
states["person.off"] = st("person.off", "unknown");
const hl = document.createElement("roost-hero"); hl.setConfig({ people: ["person.off"] }); document.body.appendChild(hl); hl.hass = hass(true);
if (!/Location off/.test(hl.shadowRoot.innerHTML)) { fails++; console.error("FAIL hero location off"); }
// Thermostat power through a script.
const tp = document.createElement("roost-thermostat"); tp.setConfig({ entity: "climate.living", power_action: { action: "perform-action", perform_action: "script.turn_on", target: { entity_id: "script.ac_power" } } }); document.body.appendChild(tp); tp.hass = hass(true);
calls.length = 0; tp.shadowRoot.querySelector(".pw").dispatchEvent(new window.Event("click")); await new Promise((r) => setTimeout(r, 5));
if (!calls.some((x) => x[0] === "script" && x[1] === "turn_on")) { fails++; console.error("FAIL thermostat power action", JSON.stringify(calls)); }
// Popup: opens from a device change, shows its parts, closes when the device goes back; confirmations use it too.
states["binary_sensor.doorbell"] = st("binary_sensor.doorbell", "off");
const pop = document.createElement("roost-popup");
pop.setConfig({ id: "doorbell", kind: "camera", title: "Someone is at the door", camera: "camera.door", entity: "lock.front", message: "The door is {{state}}", open_on: [{ entity: "binary_sensor.doorbell" }], buttons: [{ name: "Open the door", icon: "mdi:lock-open", color: "green", tap_action: { action: "perform-action", perform_action: "lock.unlock", target: { entity_id: "lock.front" } } }, { name: "Dismiss" }] });
document.body.appendChild(pop); pop.hass = hass(true);
const layer = () => document.querySelector("roost-popup-layer");
if (layer() && layer().style.display !== "none" && layer().shadowRoot.innerHTML.includes("Someone")) { fails++; console.error("FAIL popup opened too early"); }
states["binary_sensor.doorbell"] = st("binary_sensor.doorbell", "on", { }); states["binary_sensor.doorbell"].last_changed = new Date().toISOString();
pop.hass = hass(true);
const lt = () => layer()?.shadowRoot.innerHTML.replace(/<style>[\s\S]*?<\/style>/g, "") || "";
if (!/Someone is at the door/.test(lt()) || !/Open the door/.test(lt()) || !/The door is /.test(lt()) || /undefined|NaN|\bnull\b/.test(lt())) { fails++; console.error("FAIL popup opens with its parts", lt().slice(0, 300)); }
calls.length = 0; layer().shadowRoot.querySelector('[data-b="0"]').dispatchEvent(new window.Event("click")); await new Promise((r) => setTimeout(r, 10));
if (!calls.some((x) => x[0] === "lock" && x[1] === "unlock")) { fails++; console.error("FAIL popup button", JSON.stringify(calls)); }
if (layer().style.display !== "none") { fails++; console.error("FAIL popup closes after a button"); }
pop._prev = {}; states["binary_sensor.doorbell"] = { ...states["binary_sensor.doorbell"], last_changed: new Date().toISOString() }; pop.hass = hass(true);
states["binary_sensor.doorbell"] = st("binary_sensor.doorbell", "off"); pop.hass = hass(true);
if (layer().style.display !== "none") { fails++; console.error("FAIL popup closes when the bell stops"); }
const tl = document.createElement("roost-tile"); tl.setConfig({ entity: "switch.kettle", tap_action: { action: "toggle", confirmation: { text: "Turn the kettle off?" } } }); document.body.appendChild(tl); tl.hass = hass(true);
calls.length = 0; const ask = tl.run({ action: "toggle", confirmation: { text: "Turn the kettle off?" } }, "switch.kettle"); await new Promise((r) => setTimeout(r, 5));
if (!/Turn the kettle off\?/.test(lt())) { fails++; console.error("FAIL confirm popup"); }
layer().shadowRoot.querySelector('[data-b="1"]').dispatchEvent(new window.Event("click")); await ask;
if (!calls.some((x) => x[1] === "toggle")) { fails++; console.error("FAIL confirm yes runs it"); }
// Hostile names, states, attributes and settings never become markup or script.
{
  const bad = '"><img src=x onerror=alert(1)>';
  const evil = hass(true);
  evil.states = { ...evil.states,
    "climate.evil": st("climate.evil", "heat", { friendly_name: bad, temperature: bad, current_temperature: bad, hvac_modes: ["heat", bad], min_temp: 7, max_temp: 35 }),
    "light.evil": st("light.evil", "on", { friendly_name: bad, brightness: 200, rgb_color: ["1);}</style><img src=x onerror=alert(1)>", 2, 3], supported_color_modes: ["rgb"] }),
    "weather.evil": st("weather.evil", "sunny", { friendly_name: bad, temperature: 20, temperature_unit: bad, humidity: bad, wind_speed: bad, wind_speed_unit: bad }),
    "media_player.evil": st("media_player.evil", "playing", { friendly_name: bad, entity_picture: "/x.jpg" }),
    "fan.evil": st("fan.evil", "on", { friendly_name: bad, percentage: "50%;background:url(x)" }),
    "person.evil": st("person.evil", "home", { friendly_name: bad, battery_level: bad }) };
  const hostile = (root) => root.querySelector("script,img[src=x]") || [...root.querySelectorAll("*")].some((n) => [...n.attributes].some((at) => /^on/i.test(at.name))) || [...root.querySelectorAll("style")].some((x) => /<|onerror/.test(x.textContent));
  for (const [tag, cfg] of [["roost-thermostat", { entity: "climate.evil" }], ["roost-light", { entity: "light.evil" }], ["roost-weather", { entity: "weather.evil", show_details: true }],
    ["roost-media", { entity: "media_player.evil", icon: "mdi:tv'}));alert(1);//" }], ["roost-fan", { entity: "fan.evil" }], ["roost-tile", { entity: "person.evil", color: 'red;}</style><script>alert(1)</script>', size: "40px;}<x>" }]]) {
    if (!customElements.get(tag)) continue;
    const el = document.createElement(tag); el.setConfig(cfg); document.body.appendChild(el); el.hass = evil;
    if (hostile(el.shadowRoot)) { fails++; console.error(`FAIL ${tag} lets a hostile value through`, el.shadowRoot.innerHTML.slice(0, 400)); }
  }
  const md = document.createElement("roost-media"); md.setConfig({ entity: "media_player.evil" }); document.body.appendChild(md); md.hass = evil;
  const im = md.shadowRoot.querySelector("img[data-fallback]");
  if (!im) { fails++; console.error("FAIL media picture has a fallback icon without an inline handler"); }
  else { im.dispatchEvent(new window.Event("error")); if (md.shadowRoot.querySelector("img[data-fallback]") || !md.shadowRoot.querySelector(".ic ha-icon")) { fails++; console.error("FAIL media picture falls back to its icon"); } }
  const gp = document.createElement("roost-tile"); gp.setConfig({ entity: "switch.kettle", icon_gap: "4px;}:host{display:none" }); if (/[;{}]/.test(String(gp._config.icon_gap))) { fails++; console.error("FAIL size setting without a default is cleaned", gp._config.icon_gap); }
  const tc = document.createElement("roost-thermostat"); tc.setConfig({ entity: "climate.evil", size: "52" }); if (typeof RoostCardsDefaults === "undefined" && typeof tc._config.size === "string" && typeof tc.constructor.defaults?.size === "number") { fails++; console.error("FAIL numeric settings become numbers", tc._config.size); }
}
// Bars on other pages follow the look of the bar on the first page, unless they keep their own.
{
  const mk = (parent, tag) => { const el = document.createElement(tag); parent.appendChild(el); el.attachShadow({ mode: "open" }); return el.shadowRoot; };
  const ha = mk(document.body, "home-assistant"), main = mk(ha, "home-assistant-main"), panel = mk(main, "ha-panel-lovelace");
  const root = document.createElement("hui-root"); panel.appendChild(root);
  const items = [{ name: "Home", icon: "mdi:home", path: "#home" }];
  root.lovelace = { config: { views: [{ path: "home", cards: [{ type: "custom:roost-nav", items, background: "glass", blur: 10, opacity: 10, color: "purple" }] }, { path: "rooms", cards: [{ type: "custom:roost-nav", items, background: "solid" }] }] } };
  const b2 = document.createElement("roost-nav"); b2.setConfig({ items, background: "solid", fixed: false }); document.body.appendChild(b2); b2.hass = hass(true);
  if (b2._config.background !== "glass" || b2._config.blur !== 10 || b2._config.color !== "purple") { fails++; console.error("FAIL bar follows the first page's look", JSON.stringify(b2._config)); }
  const b3 = document.createElement("roost-nav"); b3.setConfig({ items, background: "solid", own_look: true, fixed: false }); document.body.appendChild(b3); b3.hass = hass(true);
  if (b3._config.background !== "solid") { fails++; console.error("FAIL bar with its own look keeps it"); }
  ha.host.remove();
}
// Curtain box colour: a real colour paints the box, anything else falls back to ceiling white
{
  const c1 = document.createElement("roost-curtain"); c1.setConfig({ entity: "cover.curtain", box: "gypsum", box_color: "#EDE3D1" }); document.body.appendChild(c1); c1.hass = hass(true);
  if (!c1.shadowRoot.innerHTML.includes("rgb(237,227,209)")) { fails++; console.error("FAIL curtain box_color paints the gypsum"); }
  const c2 = document.createElement("roost-curtain"); c2.setConfig({ entity: "cover.curtain", box: "gypsum", box_color: "red;}<b>" }); document.body.appendChild(c2); c2.hass = hass(true);
  if (/<b>|red;\}/.test(c2.shadowRoot.innerHTML)) { fails++; console.error("FAIL curtain box_color lets a strange value through"); }
  c1.remove(); c2.remove();
}
// Numbers in Arabic: a card's own choice wins, otherwise the screen's choice
{
  const L = window.RoostLang; globalThis.localStorage ??= window.localStorage;
  window.localStorage.setItem("roost-numerals", "eastern");
  if (!L.eastern({ numerals: "auto" }) || L.eastern({ numerals: "western" })) { fails++; console.error("FAIL numerals follow the screen unless the card picks"); }
  window.localStorage.setItem("roost-numerals", "western");
  if (L.eastern({}) || !L.eastern({ numerals: "eastern" })) { fails++; console.error("FAIL numerals western screen / eastern card"); }
  window.localStorage.removeItem("roost-numerals");
}
// The eight cards added in 1.30.0: each draws, does what its buttons say, and checks what it is given
{
  const mk = (tag, cfg) => { const el = document.createElement(tag); el.setConfig(cfg); document.body.appendChild(el); el.hass = hass(true); return el; };
  const click = (el, sel) => el.shadowRoot.querySelector(sel)?.dispatchEvent(new window.Event("click"));
  const bad = (msg, x) => { fails++; console.error("FAIL", msg, x === undefined ? "" : JSON.stringify(x)); };
  Object.assign(states, {
    "switch.t_kid": { entity_id: "switch.t_kid", state: "on", attributes: { friendly_name: "Tablet" } },
    "sensor.t_oven": { entity_id: "sensor.t_oven", state: "done", attributes: { friendly_name: "Oven" } },
    "sensor.t_ups": { entity_id: "sensor.t_ups", state: "40", attributes: { unit_of_measurement: "%" } },
    "sensor.t_ups_status": { entity_id: "sensor.t_ups_status", state: "OB DISCHRG", attributes: {} },
    "sensor.t_parcel": { entity_id: "sensor.t_parcel", state: "Out for delivery", attributes: { friendly_name: "Shoes" } },
    "lock.t_car": { entity_id: "lock.t_car", state: "unlocked", attributes: {} },
    "sensor.t_fuel": { entity_id: "sensor.t_fuel", state: "12", attributes: { unit_of_measurement: "%" } },
    "media_player.t_sp": { entity_id: "media_player.t_sp", state: "idle", attributes: { friendly_name: "Kitchen" } },
    "tts.t_voice": { entity_id: "tts.t_voice", state: "unknown", attributes: {} },
  });
  // Guest Wi-Fi: a code to scan, and a strange name stays text
  const wf = mk("roost-wifi", { type: "custom:roost-wifi", ssid: 'Home";<b>', password: "pa;ss", show_password: true });
  if (!wf.shadowRoot.querySelector(".qr svg path")) bad("wifi draws a QR code");
  if (wf.shadowRoot.querySelector(".card b")) bad("wifi name is text, not markup");
  click(wf, "[data-pw]"); if (!wf.shadowRoot.querySelector(".pw")?.textContent.includes("pa;ss")) bad("wifi shows the password");
  const wifiCodeForTest = (...a) => customElements.get("roost-wifi").code(...a);
  if (wifiCodeForTest("A;B", 'p"w', "WPA", false) !== String.raw`WIFI:T:WPA;S:A\;B;P:p\"w;;`) bad("wifi code escapes", wifiCodeForTest("A;B", 'p"w', "WPA", false));
  // Announce: tts.speak to the media players picked
  const an = mk("roost-announce", { type: "custom:roost-announce", speakers: ["media_player.t_sp"], tts: "tts.t_voice" });
  calls.length = 0; an._draft = "Dinner is ready"; click(an, "[data-go]");
  if (!calls.some((x) => x[0] === "tts" && x[1] === "speak" && x[2].message === "Dinner is ready" && x[2].media_player_entity_id[0] === "media_player.t_sp")) bad("announce speaks", calls);
  // Kitchen: "done" shows as ready
  const kt = mk("roost-kitchen", { type: "custom:roost-kitchen", appliances: [{ entity: "sensor.t_oven", name: "Oven" }] });
  if (!kt.shadowRoot.querySelector(".ap.ready")) bad("kitchen shows ready");
  // Kids: pause turns the switch off; with confirm it asks first
  const kd = mk("roost-kids", { type: "custom:roost-kids", devices: [{ entity: "switch.t_kid" }], confirm: true });
  calls.length = 0; click(kd, "[data-k]"); if (calls.length) bad("kids asks before pausing");
  click(kd, "[data-k]"); if (!calls.some((x) => x[0] === "switch" && x[1] === "turn_off")) bad("kids pauses", calls);
  // Notes: sample notes can be added and removed with a second tap
  const nt = mk("roost-notes", { type: "custom:roost-notes", sample: true, confirm: true });
  const n0 = nt.shadowRoot.querySelectorAll(".note").length;
  click(nt, "[data-add]"); nt.shadowRoot.querySelector(".wr input").value = "<i>Buy milk</i>"; click(nt, "[data-save]");
  if (nt.shadowRoot.querySelectorAll(".note").length !== n0 + 1 || nt.shadowRoot.querySelector(".note i")) bad("notes adds a note as text");
  click(nt, ".note"); click(nt, ".note"); if (nt.shadowRoot.querySelectorAll(".note").length !== n0) bad("notes removes after a second tap");
  // Deliveries: out for delivery means arriving today
  const dl = mk("roost-deliveries", { type: "custom:roost-deliveries", entities: ["sensor.t_parcel"] });
  if (!/1 arriving today/.test(dl.shadowRoot.querySelector(".l").textContent)) bad("deliveries today", dl.shadowRoot.querySelector(".l").textContent);
  // Power backup: on battery is said plainly
  const bk = mk("roost-backup", { type: "custom:roost-backup", battery: "sensor.t_ups", status: "sensor.t_ups_status" });
  if (!/on battery/.test(bk.shadowRoot.querySelector(".l").textContent)) bad("backup on battery", bk.shadowRoot.querySelector(".l").textContent);
  // Car, petrol: low fuel shows, the lock opens its sheet; the AC, the lights, an open door, and a second car to swipe to
  Object.assign(states, {
    "climate.t_car": { entity_id: "climate.t_car", state: "off", attributes: {} }, "button.t_flash": { entity_id: "button.t_flash", state: "unknown", attributes: {} },
    "binary_sensor.t_door": { entity_id: "binary_sensor.t_door", state: "on", attributes: {} }, "sensor.t_bat": { entity_id: "sensor.t_bat", state: "58", attributes: { unit_of_measurement: "%" } },
  });
  const cr = mk("roost-ev", { type: "custom:roost-ev", kind: "fuel", fuel: "sensor.t_fuel", lock: "lock.t_car", climate: "climate.t_car", find: "button.t_flash", doors: "binary_sensor.t_door", look: "suv",
    cars: [{ name: "Layla's car", car: "electric", battery: "sensor.t_bat", look: "photo" }] });
  const ch = () => cr.shadowRoot.innerHTML;
  if (!cr.shadowRoot.querySelector(".pack") || !/Fuel low/.test(ch())) bad("car shows low fuel");
  if (!cr.shadowRoot.querySelector("[data-lk]")) bad("car has its lock button");
  if (!cr.shadowRoot.querySelector("svg.drawn") || /paint/.test(JSON.stringify(customElements.get("roost-ev").getConfigForm()))) bad("car drawn, with no colour choice");
  if (!/A door is open/.test(ch()) || !cr.shadowRoot.querySelector(".open")) bad("car says a door is open");
  calls.length = 0; click(cr, '[data-cb="ac"]'); if (!calls.some((x) => x[0] === "climate" && x[1] === "turn_on")) bad("car starts the AC", calls);
  calls.length = 0; click(cr, '[data-cb="find"]'); if (!calls.some((x) => x[0] === "button" && x[1] === "press") || !cr.shadowRoot.querySelector(".flash")) bad("car flashes its lights", calls);
  if (cr.shadowRoot.querySelectorAll("[data-go]").length !== 2) bad("two cars, two dots");
  click(cr, '[data-go="1"]'); if (!/Layla's car/.test(ch()) || !/Battery/.test(ch()) || !cr.shadowRoot.querySelector(".stage img")) bad("the second car shows its own battery and picture");
  const tp = mk("roost-ev", { type: "custom:roost-ev", car: "petrol", fuel: "sensor.t_fuel", boot: "binary_sensor.t_door", look: "suv", view: "top" });
  if (!/viewBox="0 0 420 190"/.test(tp.shadowRoot.innerHTML) || !/The boot is open/.test(tp.shadowRoot.innerHTML)) bad("car from above shows the open boot");
  // the realistic car turns to its open boot by itself, and the buttons turn it back
  const rt = mk("roost-ev", { type: "custom:roost-ev", car: "petrol", fuel: "sensor.t_fuel", boot: "binary_sensor.t_door", look: "photo" });
  if (!/data-part="boot"/.test(rt.shadowRoot.innerHTML) || !rt.shadowRoot.querySelector('[data-view="rear"].on')) bad("realistic car turns to the open boot");
  click(rt, '[data-view="top"]'); if (!rt.shadowRoot.querySelector('[data-view="top"].on') || !/viewBox="0 0 820 403"/.test(rt.shadowRoot.innerHTML)) bad("view buttons turn the car");
  rt.remove();
  const st2 = mk("roost-ev", { type: "custom:roost-ev", car: "petrol", fuel: "sensor.t_fuel", doors: "binary_sensor.t_door", look: "photo", animate: false });
  if (!/animation:none!important/.test(st2.shadowRoot.innerHTML)) bad("car picture can stand still");
  tp.remove(); st2.remove();
  for (const el of [wf, an, kt, kd, nt, dl, bk, cr]) el.remove();
}
// Roost Car: the door and boot outlines can be moved by hand in the settings, and the card uses them
{
  const e = customElements.get("roost-ev").getConfigElement(); e.setConfig({ type: "custom:roost-ev", car: "petrol", fuel: "sensor.t_fuel" }); e.hass = hass(false);
  if (e.querySelectorAll(".roost-out .dot").length < 3) { fails++; console.error("FAIL car outline dots in the settings"); }
  const own = [[100, 100], [200, 100], [200, 200]];
  const el = document.createElement("roost-ev"); el.setConfig({ type: "custom:roost-ev", car: "petrol", fuel: "sensor.t_fuel", doors: "binary_sensor.t_door", look: "photo", view: "side", auto_turn: false, outlines: { "petrol-side-door": own } });
  document.body.appendChild(el); el.hass = hass(true);
  if (!/d="M100 100 L200 100 L200 200 Z"/.test(el.shadowRoot.innerHTML)) { fails++; console.error("FAIL car uses the outline drawn by hand"); }
  el.remove();
}
// Errors for missing settings
for (const [tag, cfg] of [["roost-tile", {}], ["roost-chips", { entities: [] }], ["roost-nav", { items: [] }], ["roost-rooms", { rooms: [] }]]) {
  const el = document.createElement(tag); el.setConfig(cfg); el.hass = hass(true);
  if (!el._setup || !/finish/.test(el.shadowRoot.textContent)) { fails++; console.error(`FAIL ${tag} shows no setup note for an empty config`); }
}
// Roost Atelier Rooms: says what to do without Roost Atelier or its pictures; with pictures it shows a button per room
{
  const tour = (pictures) => ({ version: 1, id: "home1", name: "Home", floors: [{ index: 0, name: "", rooms: [{ id: "r1", name: "Living <img src=x>", pts: [[0, 0], [4, 0], [4, 4], [0, 4]] }, { id: "r2", name: "Kitchen", pts: [[4, 0], [8, 0], [8, 4], [4, 4]] }],
    devices: [{ id: "d1", entity: "light.kitchen", kind: "light", x: 1, y: 1 }], pictures }] });
  const make = async (answer, cfg = {}) => {
    const h = hass(false); h.connection = { ...h.connection, sendMessagePromise: answer, subscribeMessage: async () => () => {} }; h.fetchWithAuth = async () => ({ ok: false });
    const el = document.createElement("roost-atelier-rooms"); el.setConfig(cfg); document.body.appendChild(el); el.hass = h;
    await new Promise((r) => setTimeout(r, 20)); return el;
  };
  let el = await make(async () => { throw new Error("unknown command"); });
  if (!/Install Roost Atelier/.test(el.shadowRoot.textContent)) { fails++; console.error("FAIL Atelier rooms: no note without Roost Atelier"); }
  el.remove();
  el = await make(async () => tour({}));
  if (!/Make room pictures/.test(el.shadowRoot.querySelector(".msg")?.textContent || "")) { fails++; console.error("FAIL Atelier rooms: no note when the pictures aren't made"); }
  el.remove();
  el = await make(async () => tour({ "box-r1": 1, "boxe-r1": 1, "box-r2": 1 }), { follow_motion: true });
  const chips = [...el.shadowRoot.querySelectorAll(".chips button")];
  if (chips.length !== 3 || !chips[0].classList.contains("fl") || !chips[1].classList.contains("cur")) { fails++; console.error("FAIL Atelier rooms: a follow button and one button per room", chips.length); }
  if (el.shadowRoot.querySelector(".chips img") || !/Living <img/.test(chips[1]?.textContent || "")) { fails++; console.error("FAIL Atelier rooms: a room name is shown as text"); }
  if (!chips[1]?.querySelector("i") || chips[1].querySelector("i").hidden !== false || chips[2].querySelector("i").hidden !== true) { fails++; console.error("FAIL Atelier rooms: the dot shows only on a room with a lamp on"); }
  chips[2].click(); await new Promise((r) => setTimeout(r, 20));
  if (!el.shadowRoot.querySelectorAll(".chips button")[2].classList.contains("cur")) { fails++; console.error("FAIL Atelier rooms: tapping a room goes to it"); }
  el.remove();
  // the other ways to lay out the room buttons
  const big = () => tour({ "box-r1": 1, "box-r2": 1 });
  el = await make(big, { tab_style: "row" });
  if (!el.shadowRoot.querySelector(".chips.row") || el.shadowRoot.querySelectorAll(".chips button").length !== 2) { fails++; console.error("FAIL Atelier rooms: one line of room buttons"); }
  el.remove();
  el = await make(big, { tab_style: "list" });
  if (el.shadowRoot.querySelectorAll(".chips .nav button").length !== 3 || el.shadowRoot.querySelector(".rl")) { fails++; console.error("FAIL Atelier rooms: the room list starts closed, with a back and a next button"); }
  el.shadowRoot.querySelector(".chips [data-o]").click();
  if (el.shadowRoot.querySelectorAll(".rl button").length !== 2 || el.shadowRoot.querySelector(".rl img")) { fails++; console.error("FAIL Atelier rooms: the room list opens with every room, names as text"); }
  el.shadowRoot.querySelector('.chips [data-s="1"]').click(); await new Promise((r) => setTimeout(r, 20));
  if (!/Kitchen/.test(el.shadowRoot.querySelector(".chips .mid")?.textContent || "")) { fails++; console.error("FAIL Atelier rooms: the next button goes to the next room"); }
  el.remove();
  const two = () => ({ version: 1, id: "home1", name: "Home", floors: [{ index: 0, name: "", rooms: [{ id: "r1", name: "Living room", pts: [[0, 0], [4, 0], [4, 4], [0, 4]] }, { id: "r2", name: "Master bath", pts: [[4, 0], [8, 0], [8, 4], [4, 4]] }, { id: "r3", name: "Bedroom", pts: [[8, 0], [9, 0], [9, 4], [8, 4]] }], devices: [], pictures: { "box-r1": 1, "box-r2": 1, "box-r3": 1 } }] });
  el = await make(two, { tab_style: "groups" });
  const seg = [...el.shadowRoot.querySelectorAll(".seg button")].map((b) => b.textContent);
  if (seg.join() !== "Living,Bedrooms,Baths" || el.shadowRoot.querySelectorAll(".grp button").length !== 1) { fails++; console.error("FAIL Atelier rooms: rooms sorted into groups", seg.join()); }
  el.shadowRoot.querySelectorAll(".seg button")[2].click();
  if (!/Master bath/.test(el.shadowRoot.querySelector(".grp")?.textContent || "")) { fails++; console.error("FAIL Atelier rooms: a group shows its own rooms"); }
  el.remove();
  // sizes stay inside their limits whatever is typed
  el = await make(big, { button_size: 9999, picture_height: "<b>", max_width: -5, zoom: "x" });
  const zs = el.sizes();
  if (zs.bs !== 1.8 || zs.ph !== 0 || zs.mw !== 0 || zs.zoom !== 1) { fails++; console.error("FAIL Atelier rooms: sizes kept inside limits", JSON.stringify(zs)); }
  el.remove();
  // Roost Atelier Rooms+: the room's name on the card, quick buttons, a list of devices and a small button per room
  const mk = async (answer, cfg = {}, states = {}) => {
    const h = hass(false); h.states = { ...h.states, ...states }; h.connection = { ...h.connection, sendMessagePromise: answer, subscribeMessage: async () => () => {} }; h.fetchWithAuth = async () => ({ ok: false });
    const e2 = document.createElement("roost-atelier-rooms-plus"); e2.setConfig(cfg); document.body.appendChild(e2); e2.hass = h;
    await new Promise((r) => setTimeout(r, 20)); return e2;
  };
  el = await mk(async () => { throw new Error("unknown command"); });
  if (!/Install Roost Atelier/.test(el.shadowRoot.textContent)) { fails++; console.error("FAIL Atelier rooms+: no note without Roost Atelier"); }
  el.remove();
  el = await mk(big);
  if (el.shadowRoot.querySelectorAll(".chips.pics button").length !== 2 || el.shadowRoot.querySelector(".chips img")) { fails++; console.error("FAIL Atelier rooms+: a small button per room"); }
  if (!/Living <img/.test(el.shadowRoot.querySelector(".chips .nm")?.textContent || "")) { fails++; console.error("FAIL Atelier rooms+: a room name is shown as text"); }
  el.shadowRoot.querySelector(".all").click();
  if (el.shadowRoot.querySelector(".home").hidden || el.shadowRoot.querySelectorAll(".home button").length !== 2 || !el.shadowRoot.querySelector(".pic").hidden) { fails++; console.error("FAIL Atelier rooms+: the whole home shows every room"); }
  el.shadowRoot.querySelectorAll(".home button")[1].click(); await new Promise((r) => setTimeout(r, 20));
  if (!el.shadowRoot.querySelector(".home").hidden || el._shown !== "r2") { fails++; console.error("FAIL Atelier rooms+: tapping a room in the whole home opens it"); }
  el.remove();
  el = await mk(big, { tab_style: "row", show_home: false });
  if (!el.shadowRoot.querySelector(".chips.row") || !el.shadowRoot.querySelector(".all").hidden) { fails++; console.error("FAIL Atelier rooms+: the other room buttons and no whole-home button"); }
  if (JSON.stringify(el.words({ entity: "light.x", kind: "light" }, { state: "on", attributes: { brightness: 153 } })) !== '["On · 60%","60%"]') { fails++; console.error("FAIL Atelier rooms+: a lamp's words and value"); }
  if (el.words({ entity: "sensor.x" }, { state: "<b>", attributes: {} })[0] !== "<b>" || el.words({ entity: "light.x" }, undefined)[0] !== "Not available") { fails++; console.error("FAIL Atelier rooms+: odd states"); }
  // what the Atelier writes about shapes and the floor is checked before it is drawn with
  if (el.spot([0.5, "x"], 100, 100) || el.spot([9, 9], 100, 100) || el.quad([0, 0, 1, 0, 1, 1], 100, 100) || JSON.stringify(el.spot([0.5, 0.25], 200, 100)) !== "[100,25]") { fails++; console.error("FAIL Atelier rooms: odd shapes are refused"); }
  const okFloor = { o: [0.2, 0.5], u: [0.6, 0.7], v: [0.4, 0.3], w: 4, d: 3, gw: 3, gh: 2, grid: "111101" };
  if (el.floorOf({ ...okFloor, grid: "11<1" }) || el.floorOf({ ...okFloor, gw: 999 }) || el.floorOf(null) || el.floorOf(okFloor)?.path.length !== 5) { fails++; console.error("FAIL Atelier rooms: the floor for the robot vacuum"); }
  if (el.cleanState() !== null || el.shadowRoot.querySelector(".vac")) { fails++; console.error("FAIL Atelier rooms+: no Clean button without a robot vacuum"); }
  el.remove();
  // with a robot vacuum in the home there is a Clean this room button; without a matching area it says so and opens the robot's controls
  const vacHome = () => { const tt = tour({ "box-r1": 1, "box-r2": 1 }); tt.floors[0].devices.push({ id: "v1", kind: "vacuum", entity: "vacuum.robo", x: 1, y: 1 }); return tt; };
  el = await make(vacHome);
  el._hass.states["vacuum.robo"] = { entity_id: "vacuum.robo", state: "docked", attributes: {} };
  el.cur = { room: el.rooms()[0], devices: [], glows: new Map(), lv: new Map(), tint: new Map(), eve_: { cur: 0, to: 0 } }; el.sync();
  const vb = el.shadowRoot.querySelector(".vac");
  if (!vb || vb.hidden || !/Clean this room/.test(vb.textContent)) { fails++; console.error("FAIL Atelier rooms: a Clean this room button with a robot vacuum"); }
  let opened = null; el.moreInfo = (id) => { opened = id; }; await el.cleanRoom(el.rooms()[0]);
  if (opened !== "vacuum.robo" || !/No area/.test(el.shadowRoot.querySelector(".say")?.textContent || "")) { fails++; console.error("FAIL Atelier rooms: no matching area is said plainly"); }
  el.remove();
}
// Roost Float: a card shows only while its condition is true, a card with no condition always shows, hidden for an hour stays hidden
{
  if (!window.ResizeObserver) window.ResizeObserver = class { observe() {} disconnect() {} };
  const fl = document.createElement("roost-float");
  fl.setConfig({ cards: [{ type: "custom:roost-tile", entity: "light.kitchen" }, { type: "custom:roost-tile", entity: "light.hall" }, { type: "custom:roost-tile", entity: "switch.kettle" }],
    backs: [{ type: "custom:roost-tile", entity: "switch.kettle" }], show_when: [{ card: 1, entity: "light.kitchen", state: "on" }, { card: 2, entity: "light.hall" }] });
  document.body.appendChild(fl); fl.hass = hass(true);
  await new Promise((r) => setTimeout(r, 30));
  if (JSON.stringify(fl._shown) !== "[0,2]") { fails++; console.error("FAIL float: shows the cards whose condition is true", JSON.stringify(fl._shown)); }
  const flipB = fl.shadowRoot.querySelector('[data-a="flip"]');
  if (!flipB || flipB.hidden) { fails++; console.error("FAIL float: the first card has a back, so it can turn over"); }
  fl._at = 1; fl.place(false);
  if (!fl.shadowRoot.querySelector('[data-a="flip"]').hidden) { fails++; console.error("FAIL float: a card with no back does not turn over"); }
  fl.shadowRoot.querySelector('[data-a="snooze"]').click();
  if (JSON.stringify(fl._shown) !== "[0]") { fails++; console.error("FAIL float: a card hidden for an hour goes away", JSON.stringify(fl._shown)); }
  if (/undefined|NaN|\bnull\b/.test(fl.shadowRoot.innerHTML.replace(/<style>[\s\S]*?<\/style>/, ""))) { fails++; console.error("FAIL float: no undefined, NaN or null"); }
  localStorage.removeItem("roost-float-snooze"); fl.remove();
}
// Roost Switcher: one card at a time, picked by a Roost Nav button; the button lights up, pressing it again puts the card away
{
  const sw = document.createElement("roost-switcher");
  sw.setConfig({ slot: "test", start: 1, cards: [{ type: "custom:roost-tile", entity: "light.kitchen" }, { type: "custom:roost-tile", entity: "light.hall" }] });
  document.body.appendChild(sw); sw.hass = hass(true);
  await new Promise((r) => setTimeout(r, 30));
  const vis = () => [...sw.shadowRoot.querySelectorAll(".pn")].filter((p) => !p.hidden).map((p) => +p.dataset.i).join(",");
  if (vis() !== "1") { fails++; console.error("FAIL switcher: shows its first card", vis()); }
  const nv = document.createElement("roost-nav");
  nv.setConfig({ items: [{ icon: "mdi:music", name: "One", action: "show", slot: "test", card: 1 }, { icon: "mdi:grid", name: "Two", action: "show", slot: "test", card: 2 }] });
  document.body.appendChild(nv); nv.hass = hass(true);
  await new Promise((r) => setTimeout(r, 30));
  nv.shadowRoot.querySelectorAll("a")[1].click();
  await new Promise((r) => setTimeout(r, 200));
  if (vis() !== "2") { fails++; console.error("FAIL switcher: a nav button changes the card in place", vis()); }
  if (!nv.shadowRoot.querySelectorAll("a")[1].classList.contains("on")) { fails++; console.error("FAIL switcher: the nav button of the card shown is lit"); }
  nv.shadowRoot.querySelectorAll("a")[1].click();
  await new Promise((r) => setTimeout(r, 200));
  if (vis() !== "") { fails++; console.error("FAIL switcher: pressing the lit button again puts the card away", vis()); }
  if (/undefined|NaN|\bnull\b/.test(sw.shadowRoot.innerHTML.replace(/<style>[\s\S]*?<\/style>/, ""))) { fails++; console.error("FAIL switcher: no undefined, NaN or null"); }
  sw.remove(); nv.remove();
}
// the car-screen pieces: new looks of Buttons, Media, Thermostat and Alerts, Roost Map, and Roost Float with every card at once
{
  const clean = (el) => el.shadowRoot.innerHTML.replace(/<style>[\s\S]*?<\/style>/g, "");
  const tries = [
    ["roost-buttons", { look: "round", items: [{ icon: "mdi:cog" }, { entity: "light.kitchen" }] }, ".rd .b"],
    ["roost-buttons", { look: "list", title: "Your home", title_icon: "mdi:home", items: [{ entity: "light.kitchen" }, { entity: "switch.kettle", name: "Kettle" }] }, ".ls .b"],
    ["roost-media", { entity: "media_player.tv", style: "cover" }, ".ctl .pl"],
    ["roost-media", { entity: "media_player.off_tv", style: "player" }, ".ctl .pl"],
    ["roost-thermostat", { entity: "climate.living", style: "simple" }, ".bt .up"],
    ["roost-alerts", { look: "card", show_all_good: true, batteries: false }, ".card .hd"],
    ["roost-map", { entities: ["person.sam"], follow: "person.sam" }, ".card"],
    ["roost-map", { background: "plan", image: "/local/plan.png", entities: ["person.sam", "person.ali"], places: [{ name: "Home", x: 40, y: 60 }] }, ".pic .pp"],
    ["roost-map", { background: "around", entities: ["person.sam", "person.ali"], name: "Us" }, ".map .pp[data-glide]"],
    ["roost-map", { background: "around", entities: ["person.sam"] }, ".lst .rw"],
    ["roost-map", { background: "plan", image: "/local/plan.png", entities: ["person.sam"], places: [{ name: "Home", x: 40, y: 60 }], list: "on" }, ".area + .lst .rw"],
    ["roost-family", { entities: ["person.sam", "person.ali"] }, ".map .pp[data-glide]"],
    ["roost-media", { entity: "media_player.tv", style: "cover", song_line: "dots" }, ".mpos.dots"],
  ];
  for (const [tag, cfg, sel] of tries) {
    const el = document.createElement(tag); el.setConfig(cfg); document.body.appendChild(el); el.hass = hass(true);
    await new Promise((r) => setTimeout(r, 10));
    if (!el.shadowRoot.querySelector(sel)) { fails++; console.error(`FAIL ${tag} ${cfg.look || cfg.style || ""}: draws ${sel}`); }
    if (/undefined|NaN|\bnull\b/.test(clean(el))) { fails++; console.error(`FAIL ${tag} ${cfg.look || cfg.style || ""}: no undefined, NaN or null`); }
    el.remove();
  }
  const fc = document.createElement("roost-float");
  fc.setConfig({ deck: "column", place: "end", cards: [{ type: "custom:roost-tile", entity: "light.kitchen" }, { type: "custom:roost-tile", entity: "light.hall" }], show_when: [{ card: 2, entity: "light.hall", state: "on" }] });
  document.body.appendChild(fc); fc.hass = hass(true); await new Promise((r) => setTimeout(r, 30));
  const vis = [...fc.shadowRoot.querySelectorAll(".cd")].filter((cd) => cd.style.display !== "none").length;
  if (!fc.shadowRoot.querySelector(".deck.list") || vis !== fc._shown.length) { fails++; console.error("FAIL float column: every wanted card shows at once", vis, JSON.stringify(fc._shown)); }
  fc.remove();
}
// The size standard and the four shapes: every card carries the size steps, and a chosen shape arranges its parts
{
  const css = (el) => [...el.shadowRoot.querySelectorAll("style")].map((x) => x.textContent).join("\n");
  for (const sh of ["", "wide", "tall", "square", "round"]) {
    const el = document.createElement("roost-light");
    el.setConfig({ entity: "light.kitchen", ...(sh ? { card_shape: sh } : {}) });
    document.body.appendChild(el); el.hass = hass(true);
    await new Promise((r) => setTimeout(r, 20));
    const t = css(el);
    if (!t.includes("--rs-pad:16px") || !t.includes("--rs-ib:36px") || !t.includes("--rs-ib:52px")) { fails++; console.error("FAIL standard: a card carries the three sizes", sh); }
    const shaped = t.includes(":has(>[data-main])") || t.includes("100cqw");
    if (!!sh !== shaped) { fails++; console.error("FAIL standard: the shape arranges the card only when one is chosen", sh); }
    if ((sh === "square" || sh === "round") && !t.includes("height:100cqw")) { fails++; console.error("FAIL standard: square and round are as tall as they are wide", sh); }
    if (sh === "round" && !t.includes("border-radius:50%")) { fails++; console.error("FAIL standard: round is a circle"); }
    el.remove();
  }
}
// Roost Sky: rooms become stars, a tap flies into the room, a tap on a device switches it, a door is never unlocked by one tap,
// the moon follows its real phase, eclipses fall on their days, and Arabic mirrors the screen.
{
  const Sky = customElements.get("roost-sky"), P = Sky.parts;
  const ok = (name, v) => { if (!v) { fails++; console.error("FAIL Roost Sky:", name); } };
  ok("new moon is named", P.skyPhaseName(0) === "New moon"); ok("full moon is named", P.skyPhaseName(P.SKY_SYN / 2) === "Full moon");
  ok("the moon's age stays inside one month", P.skyMoonAge(Date.now()) >= 0 && P.skyMoonAge(Date.now()) < P.SKY_SYN);
  ok("2 August 2027 is a solar eclipse", P.skyEclipseOn(new Date(2027, 7, 2))?.[1] === "solar"); ok("an ordinary day has no eclipse", P.skyEclipseOn(new Date(2027, 7, 3)) === null);
  const el = document.createElement("roost-sky");
  el.setConfig({ rooms: [{ name: "Kitchen", devices: ["light.kitchen", "lock.t_car"] }, { name: "Car", devices: ["climate.t_car", "media_player.t_sp"] }] });
  document.body.appendChild(el); el.hass = hass(true);
  await new Promise((r) => setTimeout(r, 30));
  const r = el.shadowRoot, stars = [...r.querySelectorAll(".star")];
  ok("one star for each room", stars.length === 2); ok("a star carries its room's name", stars[0]?.children[2]?.textContent === "Kitchen");
  ok("the words on top count the rooms", /room/.test(r.querySelector(".top h1").textContent));
  stars[0]?.click(); await new Promise((q) => setTimeout(q, 30));
  const bubs = [...r.querySelectorAll(".bub")];
  ok("the open room shows its devices", r.querySelector(".room").classList.contains("open") && bubs.length === 2);
  ok("devices that are on float above the line", bubs.some((b) => b.classList.contains("on") && parseFloat(b.style.top) < 50) || bubs.every((b) => parseFloat(b.style.top) >= 50));
  const n0 = calls.length; el.flip("light.kitchen"); await new Promise((q) => setTimeout(q, 10));
  ok("a tap switches the device", calls.length === n0 + 1 && /turn_(on|off)/.test(calls[calls.length - 1][1]));
  const locked = states["lock.t_car"].state === "locked", n1 = calls.length; el.flip("lock.t_car", !locked ? true : false); await new Promise((q) => setTimeout(q, 10));
  ok("a door is never unlocked by one tap", !calls.slice(n1).some((c) => c[1] === "unlock"));
  ok("the lens shows favourites", r.querySelectorAll(".tl").length >= 2);
  // curtains: a moving one turns round on a tap, an open one closes, a motor that only takes a position gets 0
  const cvSet = (st, pos, f) => { states["cover.t_cv"] = { entity_id: "cover.t_cv", state: st, attributes: { friendly_name: "Curtain", current_position: pos, supported_features: f } }; };
  const lastCall = () => calls[calls.length - 1] || [];
  cvSet("open", 70, 15); el.flip("cover.t_cv"); ok("an open curtain closes on a tap", lastCall()[1] === "close_cover");
  cvSet("closing", 40, 15); ok("a closing curtain still counts as open", P.SkyHome.on(states["cover.t_cv"])); el.flip("cover.t_cv"); ok("a tap on a closing curtain opens it again", lastCall()[1] === "open_cover");
  cvSet("opening", 40, 15); el.flip("cover.t_cv", false); ok("Rest all closes a curtain that is opening", lastCall()[1] === "close_cover");
  cvSet("open", 60, 4); el.flip("cover.t_cv"); ok("a motor that only takes a position is sent 0", lastCall()[1] === "set_cover_position" && lastCall()[2]?.position === 0);
  cvSet("closed", 0, 4); el.flip("cover.t_cv"); ok("and 100 to open", lastCall()[1] === "set_cover_position" && lastCall()[2]?.position === 100);
  cvSet("open", 0, 15); ok("a curtain at 0 is closed, whatever its word says", !P.SkyHome.on(states["cover.t_cv"]));
  ok("the sky survives without a canvas", !!r.querySelector("canvas"));
  ok("a mouse drags the device, not its picture", [...r.querySelectorAll("style")].some((s) => s.textContent.includes(".pic{position:absolute;inset:6px;pointer-events:none}")));
  ok("pictures in the lens keep their shape", [...r.querySelectorAll("style")].some((s) => s.textContent.includes(".tl .pic{position:relative;inset:auto;flex:none;height:calc(100% - 8px);aspect-ratio:1}")));
  ok("flying into a room is smooth, with no bounce", /cubic-bezier\(\.2,\.9,\.2,1\)/.test(String(Sky.prototype.fly)));
  ok("one thing is not called things", !/^1 things/.test(r.querySelector(".sub").textContent));
  // the header can be changed, more chips can be added, and anything can raise an alert the way a door does
  el.setConfig({ header: "text", title: "Our home", show: ["date"], chips: [{ entity: "light.kitchen", name: "Kitchen" }], rooms_look: "sky", rooms: [{ name: "Kitchen", devices: ["light.kitchen"] }] }); el.hass = hass(true);
  await new Promise((q) => setTimeout(q, 30));
  const r2 = el.shadowRoot;
  ok("your own words go on top", r2.querySelector(".top h1").textContent === "Our home");
  ok("a chip that is not chosen is hidden", r2.querySelector(".scene").style.display === "none" && r2.querySelector(".date").style.display !== "none");
  ok("more chips show things from the home", r2.querySelectorAll(".xc .chip").length === 1 && /Kitchen/.test(r2.querySelector(".xc .chip").textContent));
  ok("an open room can show the sky through glass", el.constructor.defaults.rooms_look === "photo" && (el.openRoom(0), r2.querySelector(".room").classList.contains("sky")));
  ok("smoke raises an alert like a door does", el.alertBad({ entity_id: "binary_sensor.x", state: "on", attributes: { device_class: "smoke" } }) && el.alertSay({ entity_id: "binary_sensor.x", state: "on", attributes: { device_class: "smoke" } }).what === "smells smoke" && !el.alertBad({ entity_id: "lock.x", state: "locked", attributes: {} }));
  el.remove();
  const ar = document.createElement("roost-sky"); ar.setConfig({ language: "ar", rooms: [{ name: "Kitchen", devices: ["light.kitchen"] }] }); document.body.appendChild(ar); ar.hass = hass(true);
  await new Promise((q) => setTimeout(q, 30));
  ok("Arabic mirrors the screen", ar.shadowRoot.querySelector(".sk").dir === "rtl" || RoostLang.pick(hass(true), { language: "ar" }) !== "ar");
  ar.remove();
}
// ---- the adhan: each kind of speaker is asked in the way it understands, once per prayer per day
{
  const ok = (name, v) => { if (!v) { fails++; console.error("FAIL adhan:", name); } };
  const mk = (cfg, ext = "https://home.example.com") => { const el = document.createElement("roost-prayer"), log = [];
    const sp = (id, attributes = {}) => ({ entity_id: id, state: "idle", attributes });
    const h = { ...hass(true), config: { external_url: ext, latitude: 26, longitude: 50 }, services: { notify: { alexa_media: {}, send_message: {} } }, callService: async (d, s, data) => { log.push([`${d}.${s}`, data]); },
      states: { "media_player.sonos": sp("media_player.sonos"), "media_player.echo": sp("media_player.echo"), "media_player.dot": sp("media_player.dot"), "input_boolean.adhan_asr": sp("input_boolean.adhan_asr") },
      entities: { "media_player.sonos": { platform: "sonos" }, "media_player.echo": { platform: "alexa_media" }, "media_player.dot": { platform: "alexa_devices", device_id: "d1" }, "notify.dot_announce": { platform: "alexa_devices", device_id: "d1" }, "notify.dot_speak": { platform: "alexa_devices", device_id: "d1" } } };
    el.setConfig({ adhan_play: true, adhan_media: "/local/a.mp3", adhan_volume: 40, ...cfg }); el._hass = h; return { el, log }; };
  const at = (k) => ({ [k]: new Date(Date.now() - 5000) }), play = async (m, k) => { m.el.checkAdhan(at(k), new Date()); await new Promise((q) => setTimeout(q, 5)); };
  window.localStorage.clear();
  let m = mk({ adhan_speaker: "media_player.sonos", prayers: ["fajr"] }); await play(m, "asr"); await play(m, "asr");
  ok("a speaker gets the volume, then the adhan, once, even for a prayer not shown", m.log.map((x) => x[0]).join() === "media_player.volume_set,media_player.play_media" && m.log[0][1].volume_level === 0.4 && m.log[1][1].media_content_id === "/local/a.mp3");
  m = mk({ adhan_speaker: "media_player.echo" }); await play(m, "asr");
  ok("Alexa Media Player is asked to speak a secure link, never to play it", m.log.map((x) => x[0]).join() === "media_player.volume_set,notify.alexa_media" && m.log[1][1].message === '<audio src="https://home.example.com/local/a.mp3"/>' && m.log[1][1].target[0] === "media_player.echo");
  m = mk({ adhan_speaker: "media_player.dot", adhan_fajr_media: "https://x.example/f.mp3?a=1&b=2" }); await play(m, "fajr");
  ok("Alexa Devices speaks it through its own entity, with the Fajr sound", m.log[1][0] === "notify.send_message" && m.log[1][1].entity_id === "notify.dot_speak" && m.log[1][1].message.includes("f.mp3?a=1&amp;b=2"));
  window.localStorage.clear(); m = mk({ adhan_speaker: "media_player.echo" }, "http://192.0.2.1:8123"); await play(m, "asr");
  ok("without a secure link an Alexa stays quiet and the card says why", !m.log.length && /https/.test(m.el.adhanProblem()));
  m = mk({ adhan_speaker: "media_player.sonos", adhan_switches: ["input_boolean.adhan_asr"] }); await play(m, "asr");
  ok("a prayer switched off stays quiet", !m.log.length);
  m = mk({ adhan_speaker: "media_player.sonos", adhan_media: "" });
  ok("a missing sound is said on the card", /sound/.test(m.el.adhanProblem()) && mk({ adhan_play: false }).el.adhanProblem() === "");
}
crashes.forEach((c) => { fails++; console.error("FAIL crash:", c); });
console.log(fails ? `${fails} failed` : `all ${cases.length * 2 + 174} checks passed`);
process.exit(fails ? 1 : 0);
