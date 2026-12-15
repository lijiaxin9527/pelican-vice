# PELICAN VICE — build contract (v1)

Read this before writing a single line. The root agent owns gameplay/integration; you own only the
files named in your task. Do not edit files outside your write scope. Do not run `git`.

Project: `/root/wyc/games/pelican-vice` — Vite + three.js r187, vanilla ES modules, no TypeScript.
Everything is procedural: **no downloaded art, models, audio or fonts**. Bundled fontsource
packages (`@fontsource/bungee`, `@fontsource/space-grotesk`) are installed and allowed.

## Fantasy

A funny, sun-soaked 3D crime ride. You are a pelican on a bicycle in **Santa Pelicano**: a
candy-coloured beach boulevard with palms, turquoise ocean, a carnival pier and a distant skyline.
Steal bikes from other pelicans, kick them into sprays of feathers, outrun the pelican patrol, and
bank a bigger haul at The Perch before you get busted. GTA energy, cartoon proportions, real
weight, 1980s Miami-vice palette. Original cast, city, look and soundtrack.

Tone: confident, silly, warm. No grimdark, no generic sci-fi, no purple-gradient AI slop.

## Non-negotiable quality bar

- 60 fps target on a tablet, 30 fps floor on a weak phone. Keep draw calls and per-frame
  allocations low. Instancing/merging for repeated props. No postprocessing stack required.
- Reads clearly on a 13" laptop and a 6" phone. Nothing gameplay-critical hidden behind the rider.
- All controls: W/↑ throttle, S/↓ brake+reverse, A/← left, D/→ right, Shift boost, Space kick,
  E grab, Q swap bike, P/Esc pause, C camera, H bell, R reset. Mouse: LMB grab, RMB kick, wheel
  swap. Touch: full parity.
- A/D steering is **relative to the rider's heading**, never the camera, and left key turns the
  bike screen-left while the chase camera is behind it.
- No external network calls at runtime. Build must work on GitHub Pages with `base: './'`.

## Palette (use these exact values)

| token | hex | use |
|---|---|---|
| sun | `#FFCB6B` | sun, gold signs, highlights |
| coral | `#FF6B5A` | hero accent, danger, heat |
| flamingo | `#FF4F9A` | logo, VICE, rare bikes |
| aqua | `#2ED8C8` | ocean, player UI, calm |
| mint | `#9BE8C4` | secondary UI, palms |
| cream | `#FFF3DC` | paper, text panels |
| sand | `#F3D3A2` | beach |
| navy | `#14233D` | outlines, dark text |
| asphalt | `#4A5568` | road |
| lilac | `#C9A7EB` | buildings, dusk accents |

Typography: Bungee for display, Space Grotesk for UI/body. Big, chunky, letter-spaced labels.
Shadows are hard offset shadows (no soft blur soup). Use grain/halftone textures via CSS/SVG.

## World coordinates

- Y up. Ground y = 0. Bike/rider group origin is at ground level, between the wheels.
- Road runs along **X**, centreline **z = 0**, half-width 9 (z from -9 to 9). Sidewalks to ±13.
- North (negative Z, buildings) is the "city" side. South (positive Z) is boardwalk, beach, ocean.
- Player starts near **x = -12, z = 3.6**, heading east (+X). First victim at about **x = 24**.
- Safehouse **The Perch** near **x = -70, z = -20**.
- Side streets north at x ≈ -420, -300, -180, -60, 60, 180, 300, 420 (width ~14, depth to z ≈ -62).
- Pier at **x = 310**, from z ≈ 18 to z ≈ 78, carnival at the end.
- Playable land x ∈ [-540, 540], z ∈ [-68, 44]. Water beyond z = 44.
- Rig local forward is **+Z**. Root sets `group.rotation.y = heading` where
  `forward = (sin(heading), 0, cos(heading))`. heading = +π/2 faces east (+X).

## Shared modules

Root owns:
`src/main.js`, `src/game/*`, `src/world/particles.js`, `src/core/*`, `tools/*`, `public/*` except
`public/favicon.svg`.

### 1. Rig art — `src/world/rig.js` (owner: art agent)

```js
export const RIDER_STYLES = {
  player:    { label: 'Marlon “The Beak” Vega', jacket: 0x..., beak: 0x..., accent: 0x... },
  gus:       { ... }, pouchette: { ... }, steve: { ... }, mimi: { ... },
  cop:       { ... }, racer: { ... }, tourist: { ... }
};

// bikeId: 'bomber' | 'fixie' | 'tank' | 'tandem' | 'goldwing' | 'cop'
export function createRiderBike({ bikeId = 'bomber', style = 'player', isPlayer = false } = {}) -> rig;

// Same, no rider; for parked / loose bikes.
export function createBikeProp(bikeId = 'bomber') -> { group, parts };

// Cheap per-frame animation. No allocations in the hot path.
export function animateRig(rig, s);

// Optional: give root a rough visual height/radius for camera + collision.
export const RIG_DIMENSIONS = { riderHeight: 1.9, bikeLength: 1.85, bikeWidth: 0.55 };
```

`rig` must include `{ group, rider, bike, parts, style, bikeId }`. `parts` must include at least
`frontWheel`, `rearWheel`, `crank`, `handlebar`, `seat`, `head`, `neck`, `beak`, `pouch`,
`wingL`, `wingR`, `legL`, `legR`, `tail`. Add mounts if useful. `group` origin ground between
wheels, forward +Z. Scale: wheels r≈0.42, wheelbase≈1.35, saddle y≈0.95, pelican standing
height≈1.75 above saddle (total ≈2.6). Make it read at 15 m.

`animateRig(rig, s)` with:

```js
s = { t, speed, speedNorm, steer, throttle, brake, boost, kick, grab, wheelie,
      tumble, crash, headYaw, pedal }
```

- Wheels spin from `speed`; crank/legs pedal for real when `pedal` true. Legs must reach pedals.
- Body bobs and leans; neck/head counter-lean; beak/pouch has secondary jiggle.
- `steer` turns front wheel/handlebar. `kick` swings a leg out (0..1). `grab` reaches a wing.
- Avoid per-frame object creation. Reuse refs / set rotations directly.
- Cast shadows on rider and bike meshes.

Pelican must have a **great beak**: long upper mandible, big hanging throat pouch, nostril, a
slightly hooked tip; expressive eyes with brows; wing-arms with feather tips; big webbed feet;
tail feathers. Add swagger accessories (aviators, gold chain, sun hat, fanny pack, patrol cap,
headband) per style. Player must be unmistakable. Bikes must be visually distinct: cruiser,
fixie, heavy cargo tank, long tandem, gold lowrider, police bike with lights. Use low-poly
primitives + `MeshStandardMaterial`, flat-ish roughness 0.55–0.9, a few emissive bits. No GLB.

### 2. Environment — `src/world/environment.js` (owner: environment agent)

```js
export function buildEnvironment(scene, { quality = 'high', seed = 9 } = {}) -> env;

env = {
  group,
  colliders: [ { minX, maxX, minZ, maxZ } ],   // building blocks, props, railings, walls
  circles:   [ { x, z, r } ],                  // palm trunks / round props
  road: { xMin, xMax, centerZ, halfWidth, sidewalk },
  sideStreets: [ { x, width, zMin, zMax } ],
  start: { x, z, heading },
  safehouse: { x, z, radius },
  pier: { x, zMin, zMax },
  featherSpots: [ THREE.Vector3, ... ],        // 12 reachable spots
  npcSpawns: [ { x, z, heading }, ... ],       // 24+ points on the road
  sun: THREE.DirectionalLight,
  hemi: THREE.HemisphereLight,
  update(dt, camera, playerPos),
  setQuality(q)
};
```

Build a beautiful, lively **Coral Coast** boulevard:

- gradient sky dome, sun disc + flare-ish glow, warm haze/fog, drifting cloud sprites.
- animated turquoise ocean shader (waves + foam line + sparkle), wet-sand strip, dry sand.
- asphalt road with lane paint, crosswalks, curbs; sidewalks with tile pattern (procedural
  CanvasTexture or geometry), street lamps, bus stops, benches, hydrants.
- 8–12 city blocks of walk-up buildings (2–5 storeys) in coral/mint/cream/lilac, windows,
  awnings, neon signs with readable made-up names (`TIKI TIKI`, `PELICAN ARMS`, `SUNNYSIDE`,
  `BEAK FM 88.8`, `MARLIN ROW`). Balconies, AC units, roof water tanks. Some alleys.
- many palms with sway, sea grape, bougainvillea, planters, umbrellas, towels, volleyball net,
  lifeguard towers, food trucks, parked cars/scooters, beach signs.
- **Pier 9** at x≈310: boardwalk planks, railings, string lights, carnival sign, a slowly turning
  Ferris wheel with lit gondolas, ticket booth, bunting. Ocean underneath.
- distant skyline silhouettes in haze to the north/east, a big pelican statue or motel sign
  landmark, boats and buoys on the water, circling gulls.
- The Perch safehouse: a retro garage/motel courtyard with a big glowing sign and a clear
  arrival beacon root can find. It is at the coordinates above.
- `colliders` must cover buildings and solid props, but must **not** block the road, sidewalks,
  beach or pier deck. Return enough side-street walls to make alleys feel real.
- `featherSpots` reachable by bike (beach, pier, alleys, under the boardwalk, side streets).
- `npcSpawns` on the road with sensible lane positions/headings both directions.
- `update` must animate water, palms, flags, ferris wheel, gulls, boats. It gets called every
  frame; keep allocations out of it. Use camera position for culling if useful.
- Quality: `high` full props + shadows; `low` fewer distant props, no shadow casting from tiny
  objects. Must still look good.
- Aim < 220 draw calls on high. Use `InstancedMesh` for windows/palms/umbrellas where possible,
  merge static geometry. Use CanvasTexture for signs, at most 8–10 canvases.

Root spawns NPC riders/particles/camera, so environment must not create moving bikes.

### 3. Audio — `src/audio/audio.js` (owner: audio agent)

```js
export class AudioEngine {
  constructor();
  async unlock();                       // create/resume AudioContext on first gesture
  get ready();
  setMode(mode);                        // 'title' | 'cruise' | 'chase' | 'paused' | 'busted'
  setIntensity(v);                      // 0..1, optional chase intensity
  setMusicVolume(v); setSfxVolume(v);   // 0..1
  setMuted(bool);
  setSpeed({ speed, speedNorm, boost, surface, airborne }); // continuous bike/ambience mix
  play(name, opts = {});                // one-shot; see names
  startSiren(); stopSiren(); setSirenLevel(0..1);
  duckMusic(amount);                    // 0..1 brief dip for theft/bust
  update(dt);                           // call every frame; scheduler + smoothing
}
export function createAudio() -> AudioEngine;
```

Required one-shots (all synthesized; no samples): `bell`, `kick`, `grab`, `feathers`, `crash`,
`theft`, `bank`, `bust`, `pickup`, `boost`, `ui`, `warn`, `tire`, `splash`, `horn`, `swap`,
`countdown`, `success`, `fail`, `sirenTest`. Unknown names must be harmless no-ops.

Music: **three original looped cues** with adaptive layers, all code-generated WebAudio:
- `title` — dreamy 92 BPM sunset funk.
- `cruise` — 104 BPM warm slap-bass / Rhodes-ish chords / funk guitar chops / shaker, sunny and
  relaxed; must not get annoying after 5 minutes.
- `chase` — 124 BPM urgent synthwave/funk with arpeggio, kick, snare, siren-ish lead; layers in
  when heat is active.
- A short `busted` sting and a `bank` jingle.
Use a lookahead scheduler (setInterval 25 ms, schedule 0.1–0.2 s), proper envelopes to avoid
clicks, a master compressor/limiter, and buses for music/sfx. No clipping. Handle browsers that
suspend the context. Make volume changes smooth. `setMode` crossfades over ~0.8 s. Pause should
muffle/duck music, not kill it abruptly. Zero network requests.

### 4. UI — `index.html`, `src/ui/ui.js`, `src/ui/ui.css`, `public/favicon.svg` (owner: UI agent)

`index.html` must contain:

```html
<canvas id="game"></canvas>
<div id="ui-root"></div>
<script type="module" src="/src/main.js"></script>
```

(plus meta/title/theme-color, safe-area viewport, no external links). Root's main.js creates the
renderer on `#game`. UI owns every pixel over the canvas.

```js
export function createUI(callbacks) -> ui;

// callbacks (all optional; guard with ?.)
onStart(mode)            // mode: 'shift' | 'cruise'
onResume()
onRestart()
onQuit()
onSettings(settings)     // { music, sfx, quality, shake, reduceMotion, touchControls }
onAction(name)           // 'kick' | 'grab' | 'boostStart' | 'boostEnd' | 'swap' |
                         // 'bank' | 'pause' | 'camera' | 'bell'
onTouch?                 // optional notification

ui.ready()                             // hide loading, fade in
ui.showScreen(name, data)              // 'playing'|'title'|'paused'|'settings'|'help'|'busted'
ui.setHUD(model, dt)                   // ~15 Hz; cheap, no layout thrash
ui.showToast({ eyebrow, title, body, tone, ms })  // tone: 'info'|'steal'|'warn'|'good'
ui.showPrompt({ key, label, sub, progress })       // bottom-centre contextual prompt
ui.hidePrompt()
ui.banner({ title, sub, tone, ms })                // short top-centre announcement
ui.flash(tone)                                     // subtle full-screen tint pulse
ui.setTouchVisible(bool)
ui.getTouchState() -> { steer, throttle, brake }   // -1..1 / 0..1 / 0..1, live
ui.setSettings(settings)
ui.setBest({ bestBanked, bestCombo, runs, thefts, feathers })
ui.isTouch
```

`setHUD` model:

```js
{
  mode, haul, banked, bestBanked, heat, heatMax, wanted, combo, comboTimer,
  boost, boosting, bikeName, bikeColor, speedKph, feathers, feathersTotal,
  thefts, time, objective, objectiveDist, safehouseDist, atSafehouse, canBank,
  busting, paused
}
```

Create these screens/states, all responsive:

1. **Playing HUD** — corners only, never blocking the rider. Top-left: haul + banked + combo
   multiplier. Top-right: heat pips (5 feather/flame pips) + best. Bottom-left: chunky segmented
   boost meter and current bike name/colour. Bottom-centre: contextual prompt. Small objective
   chip top-centre with distance. Tiny pause button top-right on touch. Tutorial hints appear as
   `prompt`s, not a wall of text. A subtle speed readout.
2. **Title** — appears only via Quit to title. Full-bleed sun-bleached poster: logo, pelican/bike
   silhouette (inline SVG), tagline, two big buttons START A SHIFT / CRUISE, best stats, small
   HOW TO PLAY. Must not feel like a generic SaaS landing page.
3. **Pause** — freeze with a warm scrim, PAUSED, run stats, RESUME / RESTART SHIFT / CONTROLS /
   SETTINGS / QUIT TO TITLE. Keyboard focus management (Escape closes, arrow keys navigate).
4. **Busted** — a funny police report / mugshot card with pelican silhouette, “BUSTED”, run stats,
   a deadpan bust line, RIDE AGAIN / QUIT TO TITLE. No scolding.
5. **Help** — full control map (keyboard + touch), readable on phone.
6. **Settings** — music/SFX sliders, quality (Auto/High/Low), camera shake, reduce motion; values
   fire `onSettings` live. Persist nothing; root saves.

Touch controls (visible only on touch devices or when `touchControls` forced): left thumb
joystick = steer + throttle (vertical), right-bottom round buttons for BRAKE, BOOST, KICK, GRAB,
and small SWAP/BANK. 44px+ targets, safe-area aware, translucent so the road stays visible.
`getTouchState` is polled by root; buttons call `onAction`.

Visual direction: 1980s Miami sun-bleached crime poster + cartoon sticker sheet. Cream paper
panels, 3–4 px navy outlines, offset hard shadows, coral/aqua/flamingo blocks, halftone dots,
sun-ray lines, Bungee display type, Space Grotesk UI. Authored layouts, not centered stacks of
rounded rectangles. Animate with springy cubic-bezier; respect reduced motion. No purple
gradient text, no glassmorphism soup, no emoji icons. Use inline SVG for icons/logo.

## Root integration facts

- Root calls `createUI(callbacks)` once and then `ui.ready()`, `ui.showScreen('playing')` on boot.
- Root poll `ui.getTouchState()` every fixed step.
- Root exposes `window.__PELICAN__` for smoke tests with `{ game, scene, camera, renderer, state,
  audio, env }` and sets `document.title` on fatal errors.
- Root calls `audio.setSpeed(...)` with speed in m/s and `speedNorm` 0..1.
- Environment and rig coordinates above are law. If you must deviate, document it in your final
  message so root can adapt.

## Definition of done for every agent

- Your files parse and the project at least builds (`npm run build` may fail only because root
  files are still being written; isolate your module and check with `node --check`).
- No external assets/network. No huge loops or per-frame garbage.
- Include a small `docs/<AREA>.md` note only if you changed an interface. Do not edit root files.
- Reply with: files written, interface deviations, how you verified, known risks.
