/* Pelican Vice — boot, renderer, quality, title attract, wiring. */

import * as THREE from 'three';
import { buildEnvironment } from './world/environment.js';
import { Particles } from './world/particles.js';
import { ChaseCamera } from './game/camera.js';
import { Game } from './game/game.js';
import { Input } from './core/input.js';
import { loadSave, saveNow } from './core/save.js';
import { createAudio } from './audio/audio.js';
import { createUI } from './ui/ui.js';
import './ui/ui.css';

const DEBUG = new URLSearchParams(window.location.search);
const canvas = document.getElementById('game') || (() => {
  const c = document.createElement('canvas');
  c.id = 'game';
  document.body.prepend(c);
  return c;
})();

const save = loadSave();
const isCoarse = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 1;
const startDpr = () => Math.min(window.devicePixelRatio || 1, isCoarse ? 1.5 : 2);

const renderer = new THREE.WebGLRenderer({
  canvas, antialias: true, alpha: false, powerPreference: 'high-performance',
  stencil: false,
});
renderer.setPixelRatio(startDpr());
renderer.setSize(window.innerWidth, window.innerHeight, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.02;
renderer.shadowMap.enabled = !DEBUG.has('noshadow');
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = true;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x8fe3ee);
scene.fog = new THREE.Fog(0xffd9b0, 120, 620);

const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.1, 1200);
camera.position.set(-20, 6, 12);

function fallbackEnvironment() {
  const group = new THREE.Group();
  group.name = 'fallback-env';
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(1100, 130),
    new THREE.MeshStandardMaterial({ color: 0x4a5568, roughness: 0.9 }),
  );
  ground.rotation.x = -Math.PI / 2;
  group.add(ground);
  const ocean = new THREE.Mesh(
    new THREE.PlaneGeometry(1100, 120),
    new THREE.MeshStandardMaterial({ color: 0x2ed8c8, roughness: 0.35, metalness: 0.1 }),
  );
  ocean.rotation.x = -Math.PI / 2;
  ocean.position.set(0, -0.2, 80);
  group.add(ocean);
  scene.add(group);
  const sun = new THREE.DirectionalLight(0xfff1d0, 2.7);
  sun.position.set(52, 92, 34);
  sun.castShadow = false;
  scene.add(sun);
  const hemi = new THREE.HemisphereLight(0xbfe8ff, 0xf3d3a2, 1.1);
  scene.add(hemi);
  return {
    group, colliders: [], circles: [], bounds: { xMin: -536, xMax: 536, zMin: -66, zMax: 43 },
    road: { xMin: -540, xMax: 540, centerZ: 0, halfWidth: 9, sidewalk: 4 },
    sideStreets: [], start: { x: -12, z: 3.6, heading: Math.PI / 2 },
    safehouse: { x: -70, z: -20, radius: 7.5 }, pier: { x: 310, zMin: 18, zMax: 78 },
    featherSpots: [], npcSpawns: [], sun, hemi, update() {}, setQuality() {},
  };
}

const env = DEBUG.has('noenv') ? fallbackEnvironment() : buildEnvironment(scene, { quality: 'high', seed: 9 });
if (env) {
  env.colliders = env.colliders || [];
  env.circles = env.circles || [];
  env.bounds = env.bounds || { xMin: -536, xMax: 536, zMin: -66, zMax: 43 };
  env.road = env.road || { xMin: -540, xMax: 540, centerZ: 0, halfWidth: 9, sidewalk: 4 };
  env.sideStreets = env.sideStreets || [];
  env.featherSpots = env.featherSpots || [];
  env.npcSpawns = env.npcSpawns || [];
  env.start = env.start || { x: -12, z: 3.6, heading: Math.PI / 2 };
  env.safehouse = env.safehouse || { x: -70, z: -20, radius: 7.5 };
  if (!env.sun) {
    env.sun = new THREE.DirectionalLight(0xfff1d0, 2.6);
    env.sun.position.set(40, 80, 30);
    scene.add(env.sun);
  }
  if (!env.hemi) {
    env.hemi = new THREE.HemisphereLight(0xbfe8ff, 0xf3d3a2, 1.1);
    scene.add(env.hemi);
  }
  scene.userData.bounds = env.bounds;
  if (env.background) scene.background = env.background;
  if (env.fog && !scene.fog) scene.fog = env.fog;
  if (env.sun && !env.sun.parent) scene.add(env.sun);
  if (env.hemi && !env.hemi.parent) scene.add(env.hemi);
  if (env.sun) {
    env.sun.castShadow = true;
    env.sun.shadow.mapSize.set(isCoarse ? 1024 : 2048, isCoarse ? 1024 : 2048);
    const cam = env.sun.shadow.camera;
    cam.left = -30; cam.right = 30; cam.top = 30; cam.bottom = -30;
    cam.near = 1; cam.far = 170;
    env.sun.shadow.bias = -0.0006;
    env.sun.shadow.normalBias = 0.035;
    scene.add(env.sun.target);
  }
}

const particles = new Particles(scene, { quality: DEBUG.has('noparticles') ? 'low' : 'high' });
const cameraRig = new ChaseCamera(camera, env);
const audio = DEBUG.has('noaudio') ? { unlock(){}, setMode(){}, setIntensity(){}, setMusicVolume(){}, setSfxVolume(){}, setMuted(){}, setSpeed(){}, play(){return false}, startSiren(){}, stopSiren(){}, setSirenLevel(){}, duckMusic(){}, update(){} } : createAudio();
const input = new Input();

let ui = null;
const game = new Game({ scene, env, input, particles, cameraRig, save, audio });

const settings = { ...save.settings };

function applySettings(next = {}) {
  Object.assign(settings, next);
  save.settings = { ...settings };
  audio?.setMusicVolume?.(settings.music);
  audio?.setSfxVolume?.(settings.sfx);
  audio?.setMuted?.(false);
  cameraRig.shakeScale = settings.reduceMotion ? 0.35 : settings.shake;
  particles.setQuality(settings.quality === 'low' ? 'low' : 'high');
  game.setTrafficBudget(settings.quality === 'low' ? 4 : isCoarse ? 5 : 8);
  env?.setQuality?.(settings.quality === 'low' ? 'low' : 'high');
  applyDpr();
  saveNow(save);
}

let currentQuality = 'auto';
let dprCap = startDpr();
let autoDpr = dprCap;
let fpsAccum = 0, fpsFrames = 0, fpsWindow = 0;

function applyDpr() {
  currentQuality = settings.quality || 'auto';
  dprCap = currentQuality === 'low' ? 1 : currentQuality === 'high' ? (isCoarse ? 2 : 2) : startDpr();
  autoDpr = Math.min(autoDpr, dprCap);
  renderer.setPixelRatio(Math.max(0.75, Math.min(autoDpr, dprCap)));
}

function adaptResolution(dt) {
  if (currentQuality !== 'auto') return;
  fpsAccum += dt; fpsFrames += 1;
  if (fpsAccum < 2.4) return;
  const fps = fpsFrames / fpsAccum;
  fpsAccum = 0; fpsFrames = 0;
  if (fps < 46 && autoDpr > 0.8) {
    autoDpr = Math.max(0.8, autoDpr - 0.2);
    applyDpr();
  } else if (fps > 58 && autoDpr < dprCap) {
    autoDpr = Math.min(dprCap, autoDpr + 0.1);
    applyDpr();
  }
}

ui = createUI({
  onStart: (mode) => {
    audio.unlock();
    game.startShift(mode === 'cruise' ? 'cruise' : 'shift');
    cameraRig.snap(game.player);
  },
  onResume: () => game.resume(),
  onRestart: () => { game.restart(); cameraRig.snap(game.player); },
  onQuit: () => game.quitToTitle(),
  onSettings: (next) => { applySettings(next); ui?.setSettings?.(settings); },
  onAction: (name) => {
    switch (name) {
      case 'pause': game.pause(); break;
      case 'kick': game.doKick(); break;
      case 'grab':
        if (game.screen === 'playing' && !game.paused) {
          if (game._canBank()) game.bankHaul();
          else game.doGrab();
        }
        break;
      case 'bank': game.bankHaul(); break;
      case 'swap': game.switchBike(1); break;
      case 'boostStart': input.setTouchBoost(true); break;
      case 'boostEnd': input.setTouchBoost(false); break;
      case 'camera': {
        const n = cameraRig.cycle();
        game.toast({ eyebrow: 'CAMERA', title: n.toUpperCase(), tone: 'info', ms: 1100 });
        break;
      }
      case 'bell': audio.play('bell'); break;
      default: break;
    }
  },
});
game.attachUI(ui);
ui.setBest?.(game.titleData());
ui.setSettings?.(settings);
ui.setTouchVisible?.(isCoarse || settings.touchControls === true || settings.touchControls === 'on');
applySettings();

// First gesture unlocks sound.
const unlock = () => {
  audio.unlock();
  window.removeEventListener('pointerdown', unlock);
  window.removeEventListener('keydown', unlock);
  window.removeEventListener('touchstart', unlock);
};
window.addEventListener('pointerdown', unlock, { passive: true });
window.addEventListener('keydown', unlock);
window.addEventListener('touchstart', unlock, { passive: true });

// Boot directly in the street, on the bike. (Title is only reachable via pause → quit.)
ui.ready?.();
game.startShift('shift');
cameraRig.snap(game.player);
ui.setBest?.(game.titleData());
setTimeout(() => {
  if (game.screen === 'playing' && !game.paused) {
    ui.showToast({ eyebrow: 'KPEL 88.8 · THE BEAK', title: 'Two wheels, no rules, one very long coastline.', body: 'First victim dead ahead. Show them the beak.', tone: 'info', ms: 4200 });
  }
}, 3400);

let titleAngle = 0;
let probeVec = null;
const PROBE = DEBUG.has('probe');
const SCENARIO = DEBUG.get('scenario');
if (SCENARIO === 'title') setTimeout(() => game.quitToTitle(), 1400);
if (SCENARIO === 'paused') setTimeout(() => game.pause(), 1400);
if (SCENARIO === 'bust') setTimeout(() => { game.haul = 2450; game.banked = 1800; game.heat = 3; game.player.speed = 0; game._triggerBust(); }, 1500);
if (SCENARIO === 'pier') setTimeout(() => { game.teleport = null; game.player.pos.set(306, 0, 32); game.player.heading = Math.PI; game.player.speed = 10; cameraRig.snap(game.player); }, 1200);
if (SCENARIO === 'chase') setTimeout(() => { game.heat = 3; game.traffic?.spawnCop(game.player, game); game.traffic?.spawnCop(game.player, game); }, 1600);

let last = performance.now();
let frame = 0;
let fps = 60;
let errorCount = 0;

function updateTitleCamera(dt) {
  const s = env.start || { x: -12, z: 3.6 };
  titleAngle += dt * 0.07;
  const r = 21;
  camera.position.set(s.x + Math.cos(titleAngle) * r, 8.2 + Math.sin(titleAngle * 0.7) * 1.2, s.z + Math.sin(titleAngle) * r);
  camera.lookAt(s.x + 6, 2.6, s.z - 1);
  const portrait = camera.aspect < 0.82 ? (0.82 - camera.aspect) * 30 : 0;
  camera.fov += (52 + portrait - camera.fov) * Math.min(1, dt * 2);
  camera.updateProjectionMatrix();
  camera.up.set(0, 1, 0);
}

function updateSun() {
  if (!env?.sun) return;
  const p = game.player?.pos || env.start || { x: 0, z: 0 };
  env.sun.position.set(p.x + 52, 92, p.z + 34);
  env.sun.target.position.set(p.x, 0, p.z);
  env.sun.target.updateMatrixWorld();
}

function animate(now) {
  const rawDt = Math.min(0.1, Math.max(0, (now - last) / 1000));
  last = now;
  const dt = Math.min(0.05, rawDt);
  frame += 1;
  fps = fps * 0.95 + (rawDt > 0 ? 1 / rawDt : 60) * 0.05;

  // Touch steering/throttle feed the same intents as keys.
  const touch = ui.getTouchState?.();
  if (touch) input.setTouchState(touch);

  if (game.screen === 'playing' && !game.paused) {
    game.update(dt);
    env.update?.(dt, camera, game.player?.pos);
  } else if (game.screen === 'title') {
    updateTitleCamera(dt);
    env.update?.(dt * 0.7, camera, game.player?.pos);
    particles.update(dt * 0.5, camera, game.player);
    audio.update?.(dt);
  } else {
    env.update?.(dt * 0.18, camera, game.player?.pos);
    particles.update(dt * 0.35, camera, game.player);
    audio.update?.(dt);
    if (game.screen === 'playing' && game.paused) cameraRig.update(dt * 0.1, game.player);
  }

  if (game.screen !== 'title' && game.screen !== 'paused') {
    audio.update?.(dt);
  }
  updateSun();
  adaptResolution(dt);
  input.endFrame();
  renderer.render(scene, camera);
  if (window.__PELICAN__) window.__PELICAN__.frame = frame;
  if (PROBE) {
    if (!probeVec) probeVec = new THREE.Vector3();
    const p = game.player;
    if (p) {
      probeVec.set(p.pos.x, 1.35, p.pos.z).project(camera);
      const sx = Math.round((probeVec.x * 0.5 + 0.5) * window.innerWidth);
      const sy = Math.round((-probeVec.y * 0.5 + 0.5) * window.innerHeight);
      document.title = `PV|px=${sx},${sy}|ndc=${probeVec.x.toFixed(2)},${probeVec.y.toFixed(2)}|spd=${Math.round(Math.abs(p.speed) * 3.6)}|calls=${renderer.info.render.calls}|tris=${renderer.info.render.triangles}|dpr=${renderer.getPixelRatio()}|lost=${renderer.getContext().isContextLost()}`;
    }
  }
}

renderer.setAnimationLoop(animate);

window.addEventListener('resize', () => {
  const w = window.innerWidth, h = window.innerHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h, false);
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden && game.screen === 'playing' && !game.paused) game.pause();
});

window.addEventListener('error', (e) => {
  errorCount += 1;
  document.title = 'PELICAN VICE — ERROR: ' + (e.message || 'unknown');
  if (window.__PELICAN__) window.__PELICAN__.errors = errorCount;
  console.error('[pelican-vice]', e.error || e.message);
});
window.addEventListener('unhandledrejection', (e) => {
  errorCount += 1;
  document.title = 'PELICAN VICE — ERROR: ' + (e.reason?.message || 'promise');
  if (window.__PELICAN__) window.__PELICAN__.errors = errorCount;
  console.error('[pelican-vice] unhandled', e.reason);
});

window.__PELICAN__ = {
  game, scene, camera, renderer, env, audio, ui, input, save,
  frame, fps, errors: errorCount,
  startShift: (mode = 'shift') => { game.startShift(mode); cameraRig.snap(game.player); },
  teleport: (x, z, heading) => {
    game.player.pos.set(x, 0, z);
    if (typeof heading === 'number') game.player.heading = heading;
    game.player.speed = 8;
    cameraRig.snap(game.player);
  },
  addHaul: (n = 1000) => { game.haul += n; game.ui?.setHUD(game.hudModel(), 0); },
  addHeat: (n = 1) => { game.heat = Math.min(5, game.heat + n); },
  spawnCop: () => game.traffic?.spawnCop(game.player, game),
  pause: () => game.pause(),
  resume: () => game.resume(),
  bust: () => game._triggerBust(),
  bank: () => game.bankHaul(),
  steal: () => { const f = game.traffic?.findGrab(game.player); if (f) game._steal(f); },
  setQuality: (q) => { settings.quality = q; applySettings({ quality: q }); },
};
window.scene = scene;
window.renderer = renderer;
window.camera = camera;

// Loading splash fallback: if UI never becomes ready, never leave a black page.
setTimeout(() => {
  const splash = document.getElementById('boot-splash') || document.querySelector('.boot-splash');
  if (splash) splash.style.opacity = '0';
}, 5000);

console.info('%cPELICAN VICE%c — ride safe-ish', 'font-weight:bold;color:#FF4F9A', 'color:#2ED8C8');
