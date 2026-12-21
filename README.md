# AERO NUSANTARA: Sunset Ring Run — 8 Golden Rings Over City, Bridge and Waterfalls

[![make.fun](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/wendywooyyy-creator/aero-nusantara-flight-game/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/wendywooyyy-creator/aero-nusantara-flight-game/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)

An arcade sunset flight over the city of Nusantara: take off from the runway,
fly through **8 golden rings** — over the lit-up city, a cable bridge across
the river, waterfalls and a lake at the foot of a snow-capped mountain — then
land back smoothly.

One WebGL2 file (`game/index.html`), no network, no CDN, no external assets.
All geometry, decal textures and audio are generated procedurally inside the
file.

## How to play

Open `game/index.html` in a desktop browser and click **FLY**.

| Control | Action |
|---|---|
| W / S | throttle up / down |
| Arrow up / down | pitch (climb / descend) |
| Arrow left / right | roll (bank) |
| A / D | rudder |
| Shift | boost |
| F | flaps |
| G | landing gear |
| 1–6 or C | camera: chase, cockpit, wing, side, top, cinematic |
| Mouse drag / wheel | look around / camera zoom |
| P / R / M | pause / restart / sound |

## What is in the game

- Gradient sunset sky in orange, magenta and purple, a low sun with glow,
  early stars, real bloom (bright pass + blur + composite), tone mapping and
  a vignette.
- Procedural city: varied buildings with warm and cool lit windows, stepped
  roofs, air-conditioning units, beacon antennas, marked roads, street
  lights, moving cars with headlights, parks and low-poly trees.
- A river with Fresnel reflection, moving ripples and sun glitter; a lit
  cable bridge; a snow-capped mountain shaded by altitude with aerial
  perspective and height fog in the valley.
- Natural panorama: cliffs, seven animated waterfalls with mist, a lake and
  dense forest.
- The PK-RAI aircraft in a red-and-white livery with a navy stripe, bird logo
  and registration on the fin and fuselage, dark canopy, blurred propeller
  disc, navigation lights, strobe, wingtip trails and a blob shadow.
- Full HUD: mission panel with ring progress, compass tape, speed, altitude,
  vertical speed, throttle, Flap/Gear/Boost indicators, a round minimap with
  the ring route, and the distance to the next ring.
- Flight feel: pitch/roll/yaw inertia, a damped chase camera, FOV kick on
  boost, stalls, flaps and gear affecting speed, scored landings, and
  procedural WebAudio engine sound.

## Structure

- `game/index.html` — the complete game (shaders, world, aircraft, HUD, audio).
- `main.ts` — deterministic packaging: copies `game/` and `screenshots/` to
  the output and writes the make.fun dossier.
- `vendor/makefun-game.ts` — the make.fun kit, unmodified.
- `screenshots/` — 4 real captures from the running game.

## License

MIT — see `LICENSE`.
