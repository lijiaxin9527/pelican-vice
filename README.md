# PELICAN VICE

A sun-soaked, funny 3D open-boulevard crime ride. You are **Marlon “The Beak” Vega**, a pelican
with a taste for other pelicans' bicycles. Ride the Coral Coast, steal rides, kick riders into
sprays of feathers, dodge the Santa Pelicano Bike Patrol, and bank the haul at The Perch before
you get busted.

Built with **three.js**, plain ES modules and Vite. Every model, texture, sign and note is
generated in code — no external art or audio assets.

## Play

```bash
npm install
npm run dev
```

Open the printed local URL. The game starts immediately: you are already in the street, on a
bike, with your first victim ahead.

Production build:

```bash
npm run build
npm run preview
```

## Controls

| Action | Keyboard / mouse | Touch |
|---|---|---|
| Throttle / pedal | `W` / `↑` | left stick up |
| Brake / reverse | `S` / `↓` | left stick down, or BRAKE |
| Steer left / right | `A` / `←`, `D` / `→` | left stick left/right |
| Boost (hold) | `Shift` | BOOST |
| Kick a rider | `Space` / right mouse | KICK |
| Grab a bike | `E` / left mouse | GRAB |
| Switch stolen bike | `Q` / mouse wheel | SWAP |
| Camera | `C` | camera button |
| Bell | `H` | bell button |
| Reset if stuck | `R` | — |
| Pause | `P` / `Esc` | pause button |

Steering is always relative to the bike. `A` turns the bike screen-left, even in the widest
camera.

## The loop

- **Steal** by pulling alongside a rider and grabbing. You take their bike and add it to your
  stable; `Q` swaps instantly, keeping your speed.
- **Kick** sends a rider tumbling and leaves their bike loose. Circle back and grab it.
- **Heat** rises with every crime. Cops chase harder as it climbs. Lose them by breaking line of
  sight — duck into a side street, drop to the beach, or outrun them.
- **Bank** at The Perch (the glowing aqua beacon) to secure your carried haul and clear heat.
  Banked money is safe; carried money is lost if you are busted.
- **Combo** multiplies bike values up to ×5. Keep stealing before the chain cools.
- **Golden feathers** are hidden around the coast. Each one pays and tops up your turbo.
- **Cruise** from the title screen has no patrol and no pressure — just the coast, the pier and
  the radio.

## Tech notes

- `src/world/environment.js` — procedural Coral Coast: custom ocean shader, boulevard, blocks,
  palms, Pier 9 and Ferris wheel, skyline, skyline haze, colliders, safehouse and feather spots.
- `src/world/rig.js` — procedural pelican + bicycle rig with animated pedalling, lean, kick,
  grab, wheelie and tumble.
- `src/game/game.js` — run state, theft/kick/chase/bank/bust loop, markers and feedback.
- `src/game/player.js` — weighty arcade bicycle physics.
- `src/game/ai.js` — traffic, victims, patrol cops and loose bikes.
- `src/audio/audio.js` — original code-generated soundtrack (title, cruise, chase) and SFX.
- `src/ui/` — HUD, menus, touch controls.

Smoke test (needs a dev server running):

```bash
node tools/smoke.mjs http://127.0.0.1:5173
```

It checks frame growth, a ride, a steal, a bank, pause, bust, restart and title, and saves
desktop/mobile screenshots to `shots/`.

## Cast & coast

- **Marlon “The Beak” Vega** — retired stunt pelican in a teal bomber jacket. Your guy.
- **Big Gus Gular**, **Pouchette LaPouch**, **Skeevy Steve**, **Mimi LaPouf**, **Sunny Delight** and the tourists — the rides you are about to improve.
- **The Santa Pelicano Bike Patrol** — Officer Cletus, Deputy Dina, Sarge Beaksley and Cadet Plume.
- **Coral Coast / Santa Pelicano** — boulevard, boardwalk, beach, Pier 9, the Ferris wheel, the Pelican Motel and **The Perch**.
- **KPEL 88.8 “The Beak”** — an original code-synthesised sunset-funk station with cruise, chase and title cues.

No external art, audio, fonts or network requests. Built to run from a static folder (GitHub Pages),
on a 13" screen or a phone, with keyboard + mouse or touch.
