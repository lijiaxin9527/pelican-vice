# UI — implementation notes (Pelican Vice)

Owner: UI agent. Files: `index.html`, `src/ui/ui.js`, `src/ui/ui.css`,
`public/favicon.svg`, `tools/ui-preview.html` (dev-only harness), this note.

Everything is DOM/CSS over the three.js canvas, no external assets or requests.
Fonts come from the installed `@fontsource/bungee` / `@fontsource/space-grotesk`
packages, imported at the top of `ui.css`; inline SVG supplies the logo, pelican art,
mugshot, icons, palm/skyline/wave backdrops and the favicon.

## DOM / boot

`index.html` contains `canvas#game`, `#ui-root` and `<script type="module" src="/src/main.js">`,
plus viewport `viewport-fit=cover`, theme-color, description, title and `./favicon.svg`.
Inline critical CSS styles a full-viewport boot poster (`#boot`, z-index 999, navy) so the
first paint never shows a bare canvas. `createUI()` appends `.pv` to `#ui-root`; `ui.ready()`
fades out `#boot` (and removes it after 900 ms) and adds `.pv.is-ready`.

## Public interface

Matches `docs/CONTRACT.md` §4: `createUI(callbacks)` → `ready`, `showScreen`, `setHUD`,
`showToast`, `showPrompt`, `hidePrompt`, `banner`, `flash`, `setTouchVisible`,
`getTouchState`, `setSettings`, `setBest`, `isTouch`.

Callbacks used: `onStart(mode)`, `onResume`, `onRestart`, `onQuit`, `onSettings(settings)`,
`onAction(name)` and optional `onTouch({type,steer,throttle,brake})`. All are guarded and
wrapped in try/catch so a bad callback can't kill the overlay.

Extras (harmless, useful for smoke tests): `ui.destroy()`, `ui.screen`, `ui.touchVisible`,
and `window.__PV_UI__` pointing at the latest instance.

## Behaviour that root should know

- `showScreen('settings'|'help')` are overlays; the UI remembers the base screen and a
  `BACK` button or `Escape` returns to it. `showScreen('playing')` blurs focus and hides
  prompts/banners.
- `showScreen('paused', runSummary)` accepts root's summary object and fills the stats;
  `showScreen('busted', bustData)` accepts root's flat `bustData` (`line`, `charge`, `bike`,
  `haul`, `banked`, `time`, `best`); `showScreen('title', titleData)` merges
  `bestBanked/bestCombo/runs/thefts/feathers` into the record ticket. No extra root calls needed
  for best records after a run.
- `getTouchState()` returns a **stable, reused** `{ steer, throttle, brake }` object
  (`steer -1..1` left-negative, `throttle 0..1`, `brake 0..1`); read it each step, don't retain it.
- `setHUD` assumptions: `comboTimer` ≤ 1 is treated as a 0..1 fraction (root divides by 18,
  which works); `> 1` is treated as seconds over ~6. `wanted` as boolean marks "patrol aware"
  (does **not** inflate heat pips); a numeric `wanted` is treated as an explicit pip level.
  `busting` numeric > 0.06 (bust pressure) or boolean triggers the danger state.
  `objectiveDist` is hidden when 0/absent; `safehouseDist` renders the Perch line.
- `setSettings(settings)` accepts `shake` as `1/0` or boolean (source save stores a number)
  and `touchControls` as `'auto'|'on'|'off'|boolean`. `onSettings` emits
  `{ music, sfx, quality, shake: 1|0, reduceMotion, touchControls: boolean }` to match the
  existing save shape. A settings update clears any boot-time `setTouchVisible` force and falls
  back to `isTouch || touchControls`.
- Tones are normalised: `flash('bad')` → coral, `banner({tone:'bad'})` → danger,
  `banner({tone:'sun'})` → gold. `steal/good/warn/info` are styled throughout.
- Screen keyboard behaviour: `Escape` closes settings/help, `Escape` in pause calls
  `onResume`; arrows move focus between buttons; focus is placed on the first action when a
  screen opens and restored when an overlay closes.

## Layout / touch

- HUD corners only: haul+combo (top-left), objective chip + Perch distance (top-centre),
  heat pips/best + pause/cam/bell (top-right), boost/bike/speed/clock (bottom-left),
  contextual prompt (bottom-centre). No HUD element covers the screen centre.
- Touch: left stick = steer + throttle (pull down to brake), right pad = KICK/GRAB/BOOST/
  BRAKE, mini SWAP/BANK, plus CAM/BELL by the pause button; all targets ≥ 44 px, `touch-action:none`,
  safe-area aware. `setTouchVisible(bool)` forces; otherwise visible on coarse pointers or when
  the Touch Controls setting is on.
- Safe-area insets are applied through `--safe-t/r/b/l` on every corner, sheet and touch control.
  HUD is checked from 280 px to 1920 px: on ≤ 560 px portrait the objective sits on its own top
  strip; on ≤ 380 px portrait the boost/dash card moves under the haul ticket and the prompt is
  lifted above the joystick; on touch-hidden narrow screens the prompt is lifted above the
  bottom-left dash. Short landscape (≤ 540 px high) has a compact HUD/title/pause layout.
- `reduceMotion` and `prefers-reduced-motion` collapse animations/transitions. Other settings:
  quality radios, camera shake and touch-control switches fire `onSettings` live.

## Verification

- `node --check src/ui/ui.js` passes.
- `tools/ui-preview.html` (+ mock 2D "gameplay" backdrop, mock callbacks and `window.demo`)
  drives a Playwright suite in `/tmp/pv-ui`: 77/77 functional checks (API, HUD formatting,
  prompt/banner/toast/flash, every button's callback, settings flow, focus/Escape, all touch
  actions, joystick `getTouchState`, no page errors) and geometry sweeps from 280→1920 px with
  zero HUD/touch-card overlaps.
- Screenshots (system Chromium + playwright-core) in `/tmp/pv-ui/`: required
  `hud-1440x900`, `title-1440x900`, `pause-1440x900`, `busted-1440x900`, `hud-390x844`,
  `hud-844x390`, plus busy HUD, settings, help, 320/280 portraits, non-touch 390 and the boot
  splash. Pixel checks confirm cream/navy panels, coral/aqua/flamingo/gold accents and
  boot coverage; DOM measurements confirm font loading, min font sizes, 44 px touch targets and
  viewport/safe-area containment.
- The container's WebGL/SwiftShader was exhausted during the session, so real-game (three.js)
  screenshots could not be captured after the UI integration; the harness pass is the visual
  evidence and the real `index.html` boot path was verified with `/src/main.js` blocked.

## Root integration risks to double-check

1. `src/main.js` line ~202: `ui.setTouchVisible(isCoarse || Boolean(settings.touchControls))`
   with `DEFAULT_SAVE.settings.touchControls = 'auto'` makes `Boolean('auto') === true`, which
   forces touch controls on **desktop**. Suggested root fix:
   `const touchOn = isCoarse || settings.touchControls === true || settings.touchControls === 'on';`
   (`ui.setSettings` already clears the force on settings changes.)
2. Same mismatch: the save default is the string `'auto'` while the UI emits a boolean for
   `touchControls`; `core/save.js` merge only keeps same-typed values, so the toggle won't
   persist until the default becomes `false` (or both sides use the string form).
3. `settings.shake` is numeric in the save; the UI now emits `1/0` to match, keep it numeric in
   `applySettings`/`cameraRig.shakeScale`.
