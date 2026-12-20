# AERO NUSANTARA — Sunset Ring Runner (v4)

A single-file, offline, real-time 3D arcade flight game rendered with raw WebGL2 and hand-written GLSL shaders. No Three.js, no CDN, no network, no external fonts, images or audio — every texture is painted to a canvas at startup and every sound is synthesized with WebAudio.

Open `game/index.html` in a modern desktop browser (WebGL2 required), press **Enter**, and fly.

## v4 (user spec iteration)

Real bloom post-process (bright-pass threshold, separable blur, additive composite) with ACES-style tone mapping and vignette; sun at ~6 degrees in #FF9A3C with sky zenith #3B3A8C; orange rim light on buildings; height fog and aerial perspective; PK-RAI registration and fin bird-logo decals; wingtip trails; HUD mission progress pips, next-ring distance, Flap/Gear/throttle readouts (G gear, V flap). Code is organised as renderSky / renderCity / renderRiver / buildAircraft / postProcess / updateFlight / drawHUD.

## What's in the world

- **Nature panorama (north)**: the whole mountain is leaf-green canopy (dark-to-light green variation, no bare rock slope) with seven animated waterfalls (flow shader, foam discs, mist glows), a teal lake joining the river, and only a few chosen low-poly trees at the rim and shores. Rings 3–4 route past the falls; `?shot=city` stages the plane before the panorama with ring 3 ahead.

- **Sunset sky**: full-screen procedural shader with an orange-to-purple gradient, sun disc and glow, twinkling stars, painted cloud bands and warm distance fog tinted by the sun direction.
- **City**: 16×16 street grid with ~600+ instanced buildings (four lit-window facade variants from a canvas atlas, emissive windows, rooftop AC boxes, antennas with red beacons, stepped towers downtown), a procedural road shader with lane dashes, crosswalks and lamp pools, and ~1,300 additive streetlight glows.
- **River & bridge**: animated reflective river strip with curved banks and a cable-stayed bridge (deck, ramps, twin-leg pylon, 48 cables, lamps, beacon).
- **Parkland & mountains**: ~700 instanced low-poly trees in parks and along the riverbanks, plus a ring of snow-capped low-poly mountains and instanced billboard clouds tinted pink/orange.
- **Runway 18**: textured runway with edge/centreline/threshold/aiming markings, "18" numerals, apron, edge/threshold/approach/PAPI lights, terminal, hangars and a control tower.
- **Hero plane**: procedurally modelled red-and-white sport plane with lathe fuselage, glossy dark canopy, low wings with red tips and aileron lines, winglets, tail, spinning propeller with blur disc, fixed tricycle gear with wheel fairings, nav lights and a double-flash strobe, boost trail, blob shadow, and a cockpit view with DOM instrument panel.
- **Rings**: 8 golden torus rings with pulsing additive halos and a vertical light pillar on the next ring; passed rings turn dim green.

## Run

Open `game/index.html` directly in a desktop browser. No build step, no server needed.

### Staged screenshot scenes

Append a query string (hash form also works) for a deterministic, physics-paused scene with the camera already framed:

- `game/index.html?shot=menu` — attract orbit over the city with the menu overlay
- `game/index.html?shot=bridge` — high right diagonal camera as the plane passes the cable-stayed bridge, ring 7 ahead
- `game/index.html?shot=city` — chase view before the waterfall panorama, ring 3 ahead
- `game/index.html?shot=city&cam=cockpit` (or `?shot=cockpit`) — same pose from the cockpit
- `game/index.html?shot=ring` — lined up on the first ring
- `game/index.html?shot=runway` — final approach to Runway 18 with all rings cleared

The propeller, clouds and water keep animating in shot mode; gameplay input is ignored.

## Controls

| Input | Action |
| --- | --- |
| `W` / `↑` | Pitch up (climb) |
| `S` / `↓` | Pitch down (dive) |
| `A` / `←`, `D` / `→` | Bank left / right |
| `Shift` / `Ctrl` or `F` | Throttle up / down |
| Left-mouse drag | Steer (virtual stick) |
| `Space` | Boost (drains boost meter, regenerates when released) |
| `1`–`6` | Camera preset: 1 chase side, 2 chase rear, 3 cockpit, 4 wing, 5 front, 6 top-down |
| `C` | Cycle camera preset |
| Right-mouse drag | Free orbit camera around the plane |
| Mouse wheel | Zoom camera distance |
| `R` / middle click | Reset camera to preset 1 |
| `P` | Pause / resume |
| `M` | Mute / unmute |
| `Enter` | Start / restart / resume |
| `Esc` | Back to menu (while playing, paused or on the result screen) |

## How to play

Thread the eight golden rings **in order** before the 150-second clock runs out. Each ring gives +500, a time bonus (+100 + 2 per second left) and +10 seconds; the next ring pulses brighter, projects a light pillar and is marked on the HUD arrow and minimap. Low speed causes sink and a stall warning — throttle up. The soft world boundary turns you back toward the city.

After ring 8, land on **Runway 18**: line up with the runway, wings level, keep vertical speed gentle and speed under 100 m/s. A clean touchdown scores 800 + 6×hull + 8×time-left and is rated S / A / B / C. Touching down hard, misaligned or before all rings are cleared makes the plane bounce and costs 32 hull; hitting a building, the ground off-runway, or running out of time ends the run.

## Technical notes

- Single file, ~102 KB, zero external requests; all geometry is merged or instanced (buildings, trees, clouds, glows).
- Raw WebGL2 (`#version 300 es`) with 14 small shader programs; device pixel ratio capped at 1.5 with resize handling.
- Deterministic world generation via a seeded PRNG (mulberry32); no unseeded `Math.random`.
- Procedural WebAudio: engine oscillators + filtered noise, wind, ring chime arpeggio, crash thud; starts on the first user gesture.
- Runtime hook for automated checks: `window.__game = { state, rings, score, speed, altitude, start(), errors }`; uncaught errors are collected in `errors`.

## Build / packaging

`node main.ts` copies `game/` and `screenshots/` into `$MAKEFUN_OUTPUT_DIR` (default `/output`) and writes `dossier.json` using `vendor/makefun-game.ts`.

## License

MIT — see `LICENSE`.
