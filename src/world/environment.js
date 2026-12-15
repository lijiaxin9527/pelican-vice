/**
 * PELICAN VICE — CORAL COAST ENVIRONMENT
 * Owner: environment agent. Contract: docs/CONTRACT.md § 2.
 *
 * Santa Pelicano's beach boulevard, built 100% procedurally:
 *   · gradient sky + sun + haze, drifting clouds
 *   · animated turquoise ocean (custom ShaderMaterial: swell, foam, sparkle)
 *   · asphalt boulevard, lane paint, crosswalks, curbs, tiled sidewalks
 *   · 9 blocks of candy-coloured 2–5 storey walk-ups + back row, awnings,
 *     instanced windows, neon signs (single canvas atlas), roof tanks
 *   · boardwalk, sand, umbrellas, towels, palms, lifeguards, food trucks,
 *     parked cars/scooters, bus stops, benches, hydrants, alleys
 *   · Pier 9 with planks, railings, string lights, ticket booth, turning
 *     Ferris wheel with upright lit gondolas
 *   · distant skyline, boats, buoys, circling gulls, giant pelican statue
 *   · The Perch safehouse at (-70, -20) with a pulsing beacon
 *
 * Perf strategy: everything static is merged into a handful of vertex-coloured
 * BufferGeometries per material; repeated props are InstancedMesh. Total main
 * pass draw calls ≈ 35 at 1280×720, well under the 220 budget.
 *
 * Module is import-safe without a DOM (textures degrade to plain colours), so
 * `node` smoke checks can build the whole world headless.
 */

import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const PI = Math.PI;
const TAU = PI * 2;
const HAS_DOM = typeof document !== 'undefined' && typeof document.createElement === 'function';

/* ------------------------------------------------------------------ */
/* Palette (contract tokens + derived pastels)                         */
/* ------------------------------------------------------------------ */

const PAL = {
  sun: 0xffcb6b,
  coral: 0xff6b5a,
  flamingo: 0xff4f9a,
  aqua: 0x2ed8c8,
  mint: 0x9be8c4,
  cream: 0xfff3dc,
  sand: 0xf3d3a2,
  navy: 0x14233d,
  asphalt: 0x4a5568,
  lilac: 0xc9a7eb,
  // derived / supporting
  sandHot: 0xf9dfb4,
  sandWet: 0xc99d68,
  foam: 0xfff8ec,
  white: 0xfffaf0,
  trunk: 0x9a6e4a,
  trunkDark: 0x7c5438,
  trunkLight: 0xb08457,
  coco: 0x5d3f28,
  leaf: 0x4fbf8f,
  leafLight: 0x9be8c4,
  leafDark: 0x2c7f63,
  wetRoad: 0x3c4555,
  glassDark: 0x1e3a5f,
  glassBlue: 0x4f86ad,
  metal: 0x8f9aa8,
  wood: 0xa87b4f,
  woodDark: 0x7d5535,
  neonPink: 0xff4f9a,
  neonAqua: 0x2ed8c8,
  neonGold: 0xffcb6b,
  haze: 0xf2d3b3,
};

/* ------------------------------------------------------------------ */
/* Small deterministic RNG + colour utilities                          */
/* ------------------------------------------------------------------ */

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), 1 | t);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

const _tintColor = new THREE.Color();
const _tintHsl = { h: 0, s: 0, l: 0 };

/** Shift a hex colour in intuitive sRGB HSL space and return a hex int. */
function tint(hex, dh = 0, ds = 0, dl = 0) {
  _tintColor.setHex(hex);
  _tintColor.getHSL(_tintHsl, THREE.SRGBColorSpace);
  _tintColor.setHSL(
    (_tintHsl.h + dh + 1) % 1,
    clamp(_tintHsl.s + ds, 0, 1),
    clamp(_tintHsl.l + dl, 0, 1),
    THREE.SRGBColorSpace,
  );
  return _tintColor.getHex(THREE.SRGBColorSpace);
}

/** Cache of linear-space working colours for vertex painting. */
const _linCache = new Map();
function lin(hex) {
  let c = _linCache.get(hex);
  if (c === undefined) {
    c = new THREE.Color().setHex(hex);
    _linCache.set(hex, c);
  }
  return c;
}

/* Derived palettes ------------------------------------------------- */

const WALLS = [
  PAL.cream,
  tint(PAL.cream, 0.015, 0.08, 0.015),
  tint(PAL.coral, 0.0, -0.34, 0.15),
  tint(PAL.coral, 0.02, -0.42, 0.21),
  tint(PAL.mint, 0.0, -0.3, 0.1),
  tint(PAL.mint, -0.02, -0.38, 0.19),
  tint(PAL.lilac, 0.0, -0.2, 0.06),
  tint(PAL.aqua, 0.0, -0.36, 0.17),
  tint(PAL.sun, 0.0, -0.32, 0.09),
  tint(PAL.flamingo, 0.0, -0.44, 0.19),
  tint(PAL.sand, 0.0, -0.12, 0.05),
  tint(PAL.navy, 0.0, -0.58, 0.56),
  tint(PAL.aqua, 0.03, -0.28, 0.08),
  tint(PAL.lilac, 0.03, -0.1, 0.12),
];

const TRIMS = [PAL.navy, PAL.coral, PAL.aqua, PAL.flamingo, PAL.cream, PAL.sun, PAL.mint, PAL.lilac];

const AWNINGS = [PAL.coral, PAL.mint, PAL.cream, PAL.aqua, PAL.flamingo, PAL.sun, PAL.lilac, PAL.navy];

const NWALLS = [
  tint(PAL.lilac, 0.0, -0.24, 0.02),
  tint(PAL.aqua, 0.02, -0.4, 0.12),
  tint(PAL.cream, 0.0, -0.05, -0.04),
  tint(PAL.coral, 0.01, -0.5, 0.16),
  tint(PAL.navy, 0.0, -0.42, 0.42),
];

const UMBRELLA_COLORS = [
  PAL.coral,
  PAL.mint,
  PAL.cream,
  PAL.aqua,
  PAL.flamingo,
  PAL.sun,
  tint(PAL.lilac, 0, 0, 0.04),
];

const TOWEL_COLORS = [PAL.coral, PAL.aqua, PAL.flamingo, PAL.sun, PAL.mint, PAL.cream, PAL.lilac];

/* ------------------------------------------------------------------ */
/* Canvas textures (all procedural, no assets)                         */
/* ------------------------------------------------------------------ */

function makeCanvas(w, h) {
  if (!HAS_DOM) return null;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  return { canvas, ctx };
}

function canvasTexture(canvas) {
  if (!canvas) return null;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  return tex;
}

function noiseRect(ctx, w, h, rng, count, alpha, light) {
  for (let i = 0; i < count; i++) {
    const x = rng() * w;
    const y = rng() * h;
    const s = 1 + rng() * 2;
    const v = light ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${(rng() * alpha).toFixed(3)})`;
    ctx.fillRect(x, y, s, s);
  }
}

/** One window cell: cream frame, navy mullions, sky-reflecting glass. */
function makeWindowTexture() {
  const made = makeCanvas(256, 256);
  if (!made) return null;
  const { canvas, ctx } = made;
  const rng = mulberry32(7);
  ctx.fillStyle = '#fff3dc';
  ctx.fillRect(0, 0, 256, 256);
  const g = ctx.createLinearGradient(28, 22, 228, 236);
  g.addColorStop(0, '#4f86ad');
  g.addColorStop(0.42, '#22405f');
  g.addColorStop(1, '#152b44');
  ctx.fillStyle = g;
  ctx.fillRect(22, 22, 212, 212);
  // sky reflection streak
  ctx.save();
  ctx.beginPath();
  ctx.rect(22, 22, 212, 212);
  ctx.clip();
  ctx.fillStyle = 'rgba(240,252,255,0.22)';
  ctx.beginPath();
  ctx.moveTo(44, 22);
  ctx.lineTo(120, 22);
  ctx.lineTo(40, 234);
  ctx.lineTo(-20, 234);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,243,220,0.10)';
  ctx.beginPath();
  ctx.moveTo(150, 22);
  ctx.lineTo(196, 22);
  ctx.lineTo(150, 234);
  ctx.lineTo(104, 234);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // mullions
  ctx.fillStyle = '#fff3dc';
  ctx.fillRect(122, 22, 12, 212);
  ctx.fillRect(22, 118, 212, 12);
  // frame shadow
  ctx.strokeStyle = 'rgba(20,35,61,0.55)';
  ctx.lineWidth = 3;
  ctx.strokeRect(22, 22, 212, 212);
  ctx.strokeStyle = 'rgba(20,35,61,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, 240, 240);
  noiseRect(ctx, 256, 256, rng, 240, 0.05, false);
  return canvasTexture(canvas);
}

/* Sign atlas: 4×4 cells of 512×256 (16 designs, one canvas, one material). */
const SIGN_CELL_COUNT = 16;

const SIGN_DESIGNS = [
  { text: 'TIKI TIKI', sub: 'COCKTAILS', bg: '#ff6b5a', fg: '#fff3dc', edge: '#ffcb6b', glow: '#ff9a72' },
  { text: 'PELICAN ARMS', sub: 'ROOMS & GIN', bg: '#14233d', fg: '#ffcb6b', edge: '#2ed8c8', glow: '#2ed8c8' },
  { text: 'SUNNYSIDE', sub: 'CAFE 24H', bg: '#9be8c4', fg: '#14233d', edge: '#14233d', glow: '#fff3dc' },
  { text: 'BEAK FM 88.8', sub: 'ALL VICE, ALL DAY', bg: '#ff4f9a', fg: '#fff3dc', edge: '#ffcb6b', glow: '#ff8ec2' },
  { text: 'MARLIN ROW', sub: 'SEAFOOD', bg: '#2ed8c8', fg: '#14233d', edge: '#14233d', glow: '#9be8c4' },
  { text: 'THE PERCH', sub: 'SAFEHOUSE', bg: '#14233d', fg: '#ff6b5a', edge: '#ffcb6b', glow: '#ff6b5a' },
  { text: 'PIER 9', sub: 'CARNIVAL', bg: '#ffcb6b', fg: '#ff6b5a', edge: '#14233d', glow: '#fff3dc' },
  { text: 'CASA CORAL', sub: 'MOTEL · VACANCY', bg: '#c9a7eb', fg: '#14233d', edge: '#fff3dc', glow: '#fff3dc' },
  { text: 'SURF SHACK', sub: 'BOARDS & BIKES', bg: '#fff3dc', fg: '#2ed8c8', edge: '#ff6b5a', glow: '#9be8c4' },
  { text: 'TACOS PELICANO', sub: 'OPEN LATE', bg: '#ff6b5a', fg: '#fff3dc', edge: '#14233d', glow: '#ffcb6b' },
  { text: 'PELICAN MOTEL', sub: 'SWIM · EAT · NAP', bg: '#14233d', fg: '#ffcb6b', edge: '#ff4f9a', glow: '#ffcb6b' },
  { text: 'BAIT & TACKLE', sub: 'ICE · BEER', bg: '#2ed8c8', fg: '#fff3dc', edge: '#14233d', glow: '#9be8c4' },
  { text: 'SEA BREEZE', sub: 'HOTEL', bg: '#9be8c4', fg: '#14233d', edge: '#ff4f9a', glow: '#fff3dc' },
  { text: 'FERRIS', sub: 'RIDE THE WHEEL', bg: '#ff4f9a', fg: '#ffcb6b', edge: '#fff3dc', glow: '#ffcb6b' },
  { text: 'BIKES 4 RENT', sub: 'NO DEPOSIT', bg: '#c9a7eb', fg: '#fff3dc', edge: '#14233d', glow: '#ff4f9a' },
  { text: 'GULLS DINER', sub: 'FRIES · SHAKES', bg: '#ffcb6b', fg: '#14233d', edge: '#ff6b5a', glow: '#fff3dc' },
];

function makeSignAtlas() {
  const made = makeCanvas(2048, 1024);
  if (!made) return null;
  const { canvas, ctx } = made;
  const cw = 512;
  const ch = 256;
  const rng = mulberry32(31);
  for (let i = 0; i < SIGN_CELL_COUNT; i++) {
    const d = SIGN_DESIGNS[i];
    const ox = (i % 4) * cw;
    const oy = Math.floor(i / 4) * ch;
    ctx.save();
    ctx.beginPath();
    ctx.rect(ox, oy, cw, ch);
    ctx.clip();
    // backdrop
    ctx.fillStyle = d.bg;
    ctx.fillRect(ox, oy, cw, ch);
    // warm / cool gradient wash for tube-lit depth
    const grd = ctx.createLinearGradient(ox, oy, ox, oy + ch);
    grd.addColorStop(0, 'rgba(255,255,255,0.14)');
    grd.addColorStop(1, 'rgba(0,0,0,0.20)');
    ctx.fillStyle = grd;
    ctx.fillRect(ox, oy, cw, ch);
    // border
    ctx.strokeStyle = d.edge;
    ctx.lineWidth = 12;
    ctx.strokeRect(ox + 16, oy + 16, cw - 32, ch - 32);
    ctx.strokeStyle = 'rgba(20,35,61,0.35)';
    ctx.lineWidth = 3;
    ctx.strokeRect(ox + 30, oy + 30, cw - 60, ch - 60);
    // main text, shrink-to-fit
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let size = 108;
    ctx.font = `bold ${size}px Impact, 'Arial Black', 'Helvetica Neue', sans-serif`;
    while (ctx.measureText(d.text).width > cw - 84 && size > 34) {
      size -= 4;
      ctx.font = `bold ${size}px Impact, 'Arial Black', 'Helvetica Neue', sans-serif`;
    }
    ctx.shadowColor = d.glow;
    ctx.shadowBlur = 26;
    ctx.fillStyle = d.fg;
    ctx.fillText(d.text, ox + cw / 2, oy + ch / 2 - 22);
    ctx.shadowBlur = 10;
    ctx.fillText(d.text, ox + cw / 2, oy + ch / 2 - 22);
    ctx.shadowBlur = 0;
    // subtitle
    ctx.font = `bold 30px 'Helvetica Neue', sans-serif`;
    ctx.fillStyle = d.edge;
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 6;
    ctx.fillText(d.sub, ox + cw / 2, oy + ch - 58);
    ctx.shadowBlur = 0;
    // neon tube dots along the frame
    for (let k = 0; k < 26; k++) {
      const t = k / 26;
      const px = ox + 16 + t * (cw - 32);
      ctx.fillStyle = k % 2 ? d.edge : d.glow;
      ctx.beginPath();
      ctx.arc(px, oy + 16, 4, 0, TAU);
      ctx.arc(ox + 16, oy + 16 + t * (ch - 32), 4, 0, TAU);
      ctx.arc(ox + cw - 16, oy + 16 + t * (ch - 32), 4, 0, TAU);
      ctx.arc(px, oy + ch - 16, 4, 0, TAU);
      ctx.fill();
    }
    // grime
    noiseRect(ctx, cw, ch, rng, 120, 0.05, false);
    ctx.restore();
  }
  return canvasTexture(canvas);
}

/** Sidewalk tile texture: 2 m x 2 m, warm concrete with navy grout. */
function makeTileTexture() {
  const made = makeCanvas(256, 256);
  if (!made) return null;
  const { canvas, ctx } = made;
  const rng = mulberry32(77);
  ctx.fillStyle = '#e9d8bd';
  ctx.fillRect(0, 0, 256, 256);
  // 4 tiles of 128px (each = 1 m if the texture covers 2 m at uvScale w/2)
  for (let ty = 0; ty < 2; ty++) {
    for (let tx = 0; tx < 2; tx++) {
      const shade = 0.9 + rng() * 0.16;
      ctx.fillStyle = `rgba(255,250,240,${(0.05 + (shade - 0.9) * 0.6).toFixed(3)})`;
      ctx.fillRect(tx * 128 + 4, ty * 128 + 4, 120, 120);
    }
  }
  ctx.strokeStyle = 'rgba(120,108,92,0.55)';
  ctx.lineWidth = 4;
  for (let i = 0; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 128, 0);
    ctx.lineTo(i * 128, 256);
    ctx.moveTo(0, i * 128);
    ctx.lineTo(256, i * 128);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,255,255,0.20)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 128 + 4, 0);
    ctx.lineTo(i * 128 + 4, 256);
    ctx.moveTo(0, i * 128 + 4);
    ctx.lineTo(256, i * 128 + 4);
    ctx.stroke();
  }
  noiseRect(ctx, 256, 256, rng, 1600, 0.07, false);
  noiseRect(ctx, 256, 256, rng, 700, 0.06, true);
  return canvasTexture(canvas);
}

/** Boardwalk / pier planks: planks run along U (world X). */
function makePlankTexture() {
  const made = makeCanvas(512, 256);
  if (!made) return null;
  const { canvas, ctx } = made;
  const rng = mulberry32(1234);
  ctx.fillStyle = '#9c7247';
  ctx.fillRect(0, 0, 512, 256);
  const planks = 8;
  const ph = 256 / planks;
  for (let i = 0; i < planks; i++) {
    const l = 0.86 + rng() * 0.3;
    ctx.fillStyle = `rgba(${Math.round(196 * l)},${Math.round(146 * l)},${Math.round(92 * l)},1)`;
    ctx.fillRect(0, i * ph + 1, 512, ph - 2);
    // grain
    for (let g = 0; g < 26; g++) {
      const y = i * ph + 2 + rng() * (ph - 4);
      const x = rng() * 512;
      const w = 18 + rng() * 90;
      ctx.fillStyle = `rgba(90,62,36,${(0.04 + rng() * 0.09).toFixed(3)})`;
      ctx.fillRect(x, y, w, 1 + rng() * 1.5);
    }
    // joint shadow
    ctx.fillStyle = 'rgba(58,38,20,0.55)';
    ctx.fillRect(0, i * ph, 512, 2);
  }
  // plank ends
  ctx.fillStyle = 'rgba(58,38,20,0.4)';
  for (let i = 0; i < 9; i++) {
    const x = 12 + rng() * 488;
    ctx.fillRect(x, rng() * 256, 2, ph);
  }
  return canvasTexture(canvas);
}

/** Asphalt road: U = 16 m along X, V = full 18 m across the road. */
function makeRoadTexture() {
  const made = makeCanvas(256, 512);
  if (!made) return null;
  const { canvas, ctx } = made;
  const rng = mulberry32(2024);
  ctx.fillStyle = '#4a5568';
  ctx.fillRect(0, 0, 256, 512);
  // broad tonal variation
  for (let i = 0; i < 22; i++) {
    ctx.fillStyle = `rgba(${i % 2 ? '30,36,48' : '110,122,138'},${(0.04 + rng() * 0.06).toFixed(3)})`;
    ctx.fillRect(rng() * 256, rng() * 512, 10 + rng() * 120, 8 + rng() * 90);
  }
  noiseRect(ctx, 256, 512, rng, 9000, 0.16, false);
  noiseRect(ctx, 256, 512, rng, 3500, 0.10, true);
  // edge lines (z = ±8.6 -> y ~ 11 and ~501, north = top)
  const yFor = (z) => ((z + 9) / 18) * 512;
  ctx.fillStyle = 'rgba(255,243,220,0.82)';
  ctx.fillRect(0, yFor(-8.55) - 3, 256, 6);
  ctx.fillRect(0, yFor(8.55) - 3, 256, 6);
  // double yellow centreline
  ctx.fillStyle = 'rgba(255,203,107,0.9)';
  ctx.fillRect(0, yFor(-0.28) - 2, 256, 5);
  ctx.fillRect(0, yFor(0.28) - 2, 256, 5);
  // dashed lane dividers at z = ±4.5 (3 m dash / 5 m gap over a 16 m tile)
  ctx.fillStyle = 'rgba(255,248,236,0.7)';
  const dashW = 48;
  for (let x = 8; x < 256; x += 128) {
    ctx.fillRect(x, yFor(-4.5) - 2, dashW, 5);
    ctx.fillRect(x, yFor(4.5) - 2, dashW, 5);
  }
  // tyre polish streaks
  for (const z of [-6.4, -2.4, 2.4, 6.4]) {
    ctx.fillStyle = 'rgba(24,30,40,0.12)';
    ctx.fillRect(0, yFor(z) - 16, 256, 32);
  }
  return canvasTexture(canvas);
}

function makeCloudTexture() {
  const made = makeCanvas(256, 128);
  if (!made) return null;
  const { canvas, ctx } = made;
  const rng = mulberry32(99);
  ctx.clearRect(0, 0, 256, 128);
  for (let i = 0; i < 22; i++) {
    const x = 30 + rng() * 196;
    const y = 42 + rng() * 46;
    const r = 14 + rng() * 40;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255,250,242,0.55)');
    g.addColorStop(0.55, 'rgba(255,240,225,0.26)');
    g.addColorStop(1, 'rgba(255,235,220,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }
  const tex = canvasTexture(canvas);
  if (tex) tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function makeGlowTexture() {
  const made = makeCanvas(128, 128);
  if (!made) return null;
  const { canvas, ctx } = made;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,250,1)');
  g.addColorStop(0.25, 'rgba(255,236,200,0.75)');
  g.addColorStop(0.55, 'rgba(255,190,140,0.22)');
  g.addColorStop(1, 'rgba(255,170,120,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = canvasTexture(canvas);
  if (tex) tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

/* ------------------------------------------------------------------ */
/* MeshStandardMap materials                                           */
/* ------------------------------------------------------------------ */

function createMaterials(tex) {
  const matStatic = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.78,
    metalness: 0.06,
  });
  matStatic.name = 'env.static';

  const matDouble = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.86,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  matDouble.name = 'env.double';

  const matGlow = new THREE.MeshBasicMaterial({
    vertexColors: true,
    toneMapped: false,
  });
  matGlow.name = 'env.glow';

  const matWindow = new THREE.MeshStandardMaterial({
    map: tex.window,
    color: 0xffffff,
    roughness: 0.18,
    metalness: 0.5,
    side: THREE.FrontSide,
  });
  matWindow.name = 'env.window';

  const matWindowLit = new THREE.MeshBasicMaterial({
    map: tex.window,
    color: 0xffffff,
    toneMapped: false,
    side: THREE.FrontSide,
  });
  matWindowLit.name = 'env.windowLit';

  const matSign = new THREE.MeshBasicMaterial({
    map: tex.signs,
    color: 0xffffff,
    toneMapped: false,
    side: THREE.FrontSide,
  });
  matSign.name = 'env.sign';
  if (!tex.signs) matSign.color.setHex(0xffcb6b);

  const matRoad = new THREE.MeshStandardMaterial({
    map: tex.road,
    color: 0xffffff,
    roughness: 0.94,
    metalness: 0.0,
  });
  matRoad.name = 'env.road';
  if (!tex.road) matRoad.color.setHex(PAL.asphalt);

  const matTile = new THREE.MeshStandardMaterial({
    map: tex.tile,
    color: 0xffffff,
    roughness: 0.9,
    metalness: 0.0,
  });
  matTile.name = 'env.tile';
  if (!tex.tile) matTile.color.setHex(0xe9d8bd);

  const matPlank = new THREE.MeshStandardMaterial({
    map: tex.plank,
    color: 0xffffff,
    roughness: 0.88,
    metalness: 0.0,
  });
  matPlank.name = 'env.plank';
  if (!tex.plank) matPlank.color.setHex(0xa87b4f);

  const matCloud = new THREE.MeshBasicMaterial({
    map: tex.cloud,
    transparent: true,
    depthWrite: false,
    opacity: 0.92,
    toneMapped: false,
    side: THREE.DoubleSide,
    fog: false,
  });
  matCloud.name = 'env.cloud';
  if (!tex.cloud) matCloud.opacity = 0;

  return { matStatic, matDouble, matGlow, matWindow, matWindowLit, matSign, matRoad, matTile, matPlank, matCloud };
}

/* ------------------------------------------------------------------ */
/* Geometry kit: merge-friendly batch builder                          */
/* ------------------------------------------------------------------ */

const _m4 = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);

function composeMatrix(x, y, z, rx, ry, rz, sx, sy, sz) {
  _e.set(rx, ry, rz);
  _q.setFromEuler(_e);
  _v.set(x, y, z);
  _s.set(sx, sy, sz);
  return _m4.compose(_v, _q, _s);
}

/** Force the minimal, merge-compatible attribute layout (pos/normal/uv/color). */
function prepGeometry(geo, colorHex, paint) {
  const names = Object.keys(geo.attributes);
  for (let i = 0; i < names.length; i++) {
    const n = names[i];
    if (n !== 'position' && n !== 'normal' && n !== 'uv') geo.deleteAttribute(n);
  }
  if (!geo.attributes.normal) geo.computeVertexNormals();
  const count = geo.attributes.position.count;
  if (!geo.attributes.uv) {
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(count * 2), 2));
  }
  if (paint) {
    const c = lin(colorHex);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = c.r;
      arr[i * 3 + 1] = c.g;
      arr[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(arr, 3));
  }
  if (!geo.index) {
    const idx = new Uint32Array(count);
    for (let i = 0; i < count; i++) idx[i] = i;
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
  }
  geo.clearGroups();
  return geo;
}

class Batch {
  constructor(name, material, opts = {}) {
    this.name = name;
    this.material = material;
    this.paint = opts.paint !== false;
    this.castShadow = !!opts.cast;
    this.receiveShadow = opts.receive !== false;
    this.parts = [];
  }

  add(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    const g = prepGeometry(geo, color, this.paint);
    if (x !== 0 || y !== 0 || z !== 0 || rx !== 0 || ry !== 0 || rz !== 0 || sx !== 1 || sy !== 1 || sz !== 1) {
      g.applyMatrix4(composeMatrix(x, y, z, rx, ry, rz, sx, sy, sz));
    }
    this.parts.push(g);
    return g;
  }

  box(color, w, h, d, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    return this.add(new THREE.BoxGeometry(w, h, d), color, x, y, z, rx, ry, rz);
  }

  cyl(color, rTop, rBot, h, seg, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, open = false) {
    return this.add(new THREE.CylinderGeometry(rTop, rBot, h, seg, 1, open), color, x, y, z, rx, ry, rz);
  }

  cone(color, r, h, seg, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    return this.add(new THREE.ConeGeometry(r, h, seg), color, x, y, z, rx, ry, rz);
  }

  sphere(color, r, x = 0, y = 0, z = 0, ws = 7, hs = 5) {
    return this.add(new THREE.SphereGeometry(r, ws, hs), color, x, y, z);
  }

  /** Thin beam between two points (rails, wires, poles). */
  beam(color, x1, y1, z1, x2, y2, z2, radius, seg = 6) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dz = z2 - z1;
    const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (len < 0.001) return null;
    const geo = new THREE.CylinderGeometry(radius, radius, len, seg, 1, true);
    _dir.set(dx, dy, dz).normalize();
    _q.setFromUnitVectors(_up, _dir);
    _v.set((x1 + x2) * 0.5, (y1 + y2) * 0.5, (z1 + z2) * 0.5);
    _s.set(1, 1, 1);
    const g = prepGeometry(geo, color, this.paint);
    g.applyMatrix4(_m4.compose(_v, _q, _s));
    this.parts.push(g);
    return g;
  }

  merge() {
    if (this.parts.length === 0) return null;
    const geo = mergeGeometries(this.parts, false);
    for (let i = 0; i < this.parts.length; i++) this.parts[i].dispose();
    this.parts.length = 0;
    if (!geo) return null;
    geo.computeBoundingSphere();
    return geo;
  }

  build() {
    const geo = this.merge();
    if (!geo) return null;
    const mesh = new THREE.Mesh(geo, this.material);
    mesh.name = 'env.' + this.name;
    mesh.castShadow = this.castShadow;
    mesh.receiveShadow = this.receiveShadow;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    return mesh;
  }
}

/* Geometry primitives with handy defaults -------------------------------- */

/** Flat XZ plane (facing +Y) with optional UV tiling factors. */
function flatPlane(w, d, uvX = 1, uvZ = 1) {
  const geo = new THREE.PlaneGeometry(w, d);
  geo.rotateX(-PI / 2);
  if (uvX !== 1 || uvZ !== 1) {
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) * uvX, uv.getY(i) * uvZ);
    }
  }
  return geo;
}

/** Double-sided triangle (bunting, sculpture fins, sail cloth). */
function triGeo(ax, ay, az, bx, by, bz, cx, cy, cz) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([ax, ay, az, bx, by, bz, cx, cy, cz], 3),
  );
  geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0.5, 1], 2));
  geo.computeVertexNormals();
  return geo;
}

/** Quad strip from 4 corner positions. */
function quadGeo(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz], 3),
  );
  geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  geo.computeVertexNormals();
  return geo;
}

/* ------------------------------------------------------------------ */
/* Composite geometries for instanced props                            */
/* ------------------------------------------------------------------ */

/** A drooping palm frond along +Z, vertex-painted in the leaf palette. */
function buildFrondGeometry(batch, color, len, width, arch, droop, segs, tilt) {
  const rows = segs + 1;
  const pos = new Float32Array(rows * 2 * 3);
  const uvs = new Float32Array(rows * 2 * 2);
  const idx = [];
  for (let i = 0; i < rows; i++) {
    const t = i / segs;
    const z = t * len;
    const y = (arch * t - droop * t * t) * len;
    const w =
      width *
      (0.32 + Math.sin(Math.min(1, t * 1.08) * PI * 0.82) * 0.95) *
      (1 - t * 0.35);
    // slight V-fold so the blade catches light
    for (let s = 0; s < 2; s++) {
      const side = s === 0 ? -1 : 1;
      const k = (i * 2 + s) * 3;
      pos[k] = side * w * 0.5;
      pos[k + 1] = y + (side === 0 ? 0.02 : 0.02) + Math.abs(side) * 0;
      pos[k + 2] = z;
      const u = (i * 2 + s) * 2;
      uvs[u] = s;
      uvs[u + 1] = t;
    }
    if (i < segs) {
      const a = i * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return batch.add(geo, color, 0, 0, 0, tilt, 0, 0);
}

/**
 * Palm crown + curved trunk, base at origin, crown roughly 9 m up (date) or
 * 3.6 m (fan). Vertex painted; used by two InstancedMeshes.
 */
function makePalmGeometry(kind, seed) {
  const rng = mulberry32(seed);
  const batch = new Batch('palmPart', null, { paint: true });
  const fan = kind === 'fan';
  const N = fan ? 5 : 8;
  const H = fan ? 3.7 : 8.8;
  const bend = fan ? 0.45 : 1.75;
  const baseR = fan ? 0.26 : 0.36;
  const topR = fan ? 0.17 : 0.2;

  for (let i = 0; i < N; i++) {
    const t0 = i / N;
    const t1 = (i + 1) / N;
    const x0 = bend * t0 * t0;
    const y0 = H * t0;
    const x1 = bend * t1 * t1;
    const y1 = H * t1;
    const dx = x1 - x0;
    const dy = y1 - y0;
    const len = Math.sqrt(dx * dx + dy * dy) + 0.05;
    const r0 = baseR + (topR - baseR) * t0;
    const r1 = baseR + (topR - baseR) * t1;
    _dir.set(dx, dy, 0).normalize();
    _q.setFromUnitVectors(_up, _dir);
    _v.set((x0 + x1) * 0.5, (y0 + y1) * 0.5, 0);
    _s.set(1, 1, 1);
    const geo = new THREE.CylinderGeometry(r1, r0, len, 7, 1, true);
    const g = prepGeometry(geo, i % 2 ? PAL.trunk : PAL.trunkLight, true);
    g.applyMatrix4(_m4.compose(_v, _q, _s));
    batch.parts.push(g);
    // trunk ring
    if (i < N - 1) {
      batch.add(
        new THREE.CylinderGeometry(r1 * 1.28, r1 * 1.28, 0.12, 7, 1, true),
        PAL.trunkDark,
        x1,
        y1,
        0,
        0,
        0,
        0,
      );
    }
  }

  const crownX = bend;
  const crownY = H;
  // crown kernel + coconuts
  batch.sphere(PAL.leafDark, fan ? 0.34 : 0.4, crownX, crownY, 0, 6, 4);
  const nCoco = fan ? 2 : 3;
  for (let i = 0; i < nCoco; i++) {
    const a = (i / nCoco) * TAU + 0.7;
    batch.sphere(PAL.coco, 0.19, crownX + Math.cos(a) * 0.34, crownY - 0.22, Math.sin(a) * 0.34, 6, 4);
  }
  // fronds
  const nf = fan ? 11 : 13;
  for (let i = 0; i < nf; i++) {
    const a = (i / nf) * TAU + rng() * 0.12;
    const color = i % 3 === 0 ? PAL.leafLight : i % 3 === 1 ? PAL.leaf : PAL.leafDark;
    const len = (fan ? 2.5 : 3.4) * (0.82 + rng() * 0.36);
    const width = fan ? 0.62 : 0.46;
    const arch = fan ? 0.26 : 0.34;
    const droop = fan ? 0.72 : 1.15;
    // local frond along +Z, then yaw into place
    const frond = buildFrondGeometry(batch, color, len, width, arch, droop, 5, 0);
    if (frond) {
      const m = composeMatrix(
        crownX,
        crownY,
        0,
        0,
        a,
        0,
        1,
        1,
        1,
      );
      frond.applyMatrix4(m);
    }
  }
  const geo = batch.merge();
  return geo;
}

/** Simple gull: body, two swept wings, tail. */
function makeGullGeometry() {
  const b = new Batch('gullPart', null, { paint: true });
  b.add(new THREE.OctahedronGeometry(0.34, 0), PAL.white, 0, 0, 0, 0, 0, 0, 1, 0.7, 1.9);
  b.add(new THREE.OctahedronGeometry(0.17, 0), PAL.cream, 0, 0.06, 0.52);
  b.add(new THREE.ConeGeometry(0.07, 0.3, 4), PAL.sun, 0, 0.02, 0.86, PI / 2, 0, 0);
  b.add(triGeo(0, 0, 0.12, 0.95, 0.06, -0.18, 0, 0, -0.28), PAL.white);
  b.add(triGeo(0, 0, 0.12, -0.95, 0.06, -0.18, 0, 0, -0.28), PAL.white);
  b.add(triGeo(0, 0.02, -0.3, 0.24, 0.02, -0.78, -0.24, 0.02, -0.78), PAL.cream);
  return b.merge();
}

/** Ferris-wheel gondola: cabin, roof, seat bar, two hanger rods. */
function makeGondolaGeometry() {
  const b = new Batch('gondolaPart', null, { paint: true });
  b.beam(PAL.metal, 0, 0, 0, 0, -0.62, 0, 0.05, 4);
  b.box(PAL.coral, 1.5, 0.14, 1.25, 0, -0.7, 0);
  b.box(PAL.cream, 1.24, 0.62, 0.98, 0, -1.0, 0);
  b.box(PAL.navy, 0.9, 0.34, 0.9, 0, -0.92, 0);
  b.add(new THREE.ConeGeometry(1.02, 0.42, 4), PAL.flamingo, 0, -0.5, 0, 0, PI / 4, 0);
  b.sphere(PAL.sun, 0.13, 0, -0.6, 0.66, 5, 3);
  b.sphere(PAL.sun, 0.13, 0, -0.6, -0.66, 5, 3);
  return b.merge();
}

/** Small motorboat with mast + sail. */
function makeBoatGeometry(seed) {
  const rng = mulberry32(seed);
  const b = new Batch('boatPart', null, { paint: true });
  const hull = rng() > 0.5 ? PAL.cream : PAL.white;
  const stripe = rng() > 0.5 ? PAL.coral : PAL.aqua;
  b.add(new THREE.BoxGeometry(1.9, 0.72, 5.4), hull, 0, 0.1, 0);
  b.add(new THREE.BoxGeometry(2.0, 0.2, 5.5), stripe, 0, 0.42, 0);
  // bow wedge
  b.add(triGeo(0, 0.44, 3.5, -0.98, 0.44, 2.4, 0.98, 0.44, 2.4), hull);
  b.add(triGeo(0, -0.2, 2.4, -0.98, -0.2, 2.4, 0, 0.1, 3.5), PAL.navy);
  b.box(PAL.navy, 0.24, 0.26, 1.5, 0, -0.2, 0);
  b.box(PAL.cream, 1.2, 0.9, 1.6, 0, 0.85, -1.1);
  b.box(PAL.aqua, 1.24, 0.28, 1.64, 0, 1.06, -1.1);
  b.beam(PAL.wood, 0, 0.5, 0.4, 0, 5.2, 0.4, 0.07, 5);
  b.add(triGeo(0, 5.0, 0.42, 0, 1.6, 0.42, 1.9, 1.3, 0.42), rng() > 0.5 ? PAL.cream : PAL.coral);
  b.add(new THREE.CylinderGeometry(0.02, 0.02, 0.9, 4), PAL.metal, 0, 5.4, 0.4);
  return b.merge();
}

/** Navigation buoy: striped float with a little light mast. */
function makeBuoyGeometry() {
  const b = new Batch('buoyPart', null, { paint: true });
  b.add(new THREE.OctahedronGeometry(0.6, 0), PAL.coral, 0, 0, 0, 0, 0, 0, 1, 0.8, 1);
  b.add(new THREE.CylinderGeometry(0.5, 0.5, 0.16, 8), PAL.cream, 0, 0.18, 0);
  b.beam(PAL.metal, 0, 0.4, 0, 0, 1.3, 0, 0.04, 4);
  b.sphere(PAL.sun, 0.13, 0, 1.36, 0, 5, 3);
  return b.merge();
}

/** Flag on the end of a (world-space) pole: cloth only, pivot at pole. */
function makeFlagGeometry(color) {
  const b = new Batch('flagPart', null, { paint: true });
  b.add(quadGeo(0, 0, 0, 1.9, 0, 0, 1.9, 1.15, 0, 0, 1.15, 0), color);
  return b.merge();
}

/* ------------------------------------------------------------------ */
/* World layout (contract coordinates)                                 */
/* ------------------------------------------------------------------ */

const WORLD = {
  xMin: -560,
  xMax: 560,
  roadHalf: 9,
  sidewalkOuter: 13,
  cityFrontZ: -13,
  cityBackZ: -62,
  boardwalkZ0: 13,
  boardwalkZ1: 18,
  beachZ: 42,
  waterY: -0.36,
  pierX: 310,
  pierZMin: 18,
  pierZMax: 78,
  pierHalfW: 4.6,
  pierDeckY: 0.19,
};

const SIDE_STREETS = [-420, -300, -180, -60, 60, 180, 300, 420];
const SIDE_HALF = 7;

/* ------------------------------------------------------------------ */
/* Build context helpers                                               */
/* ------------------------------------------------------------------ */

function addCollider(ctx, minX, maxX, minZ, maxZ) {
  const x0 = Math.round(Math.min(minX, maxX) * 100) / 100;
  const x1 = Math.round(Math.max(minX, maxX) * 100) / 100;
  const z0 = Math.round(Math.min(minZ, maxZ) * 100) / 100;
  const z1 = Math.round(Math.max(minZ, maxZ) * 100) / 100;
  if (x1 - x0 < 0.04 || z1 - z0 < 0.04) return;
  ctx.colliders.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1 });
}

function addCircle(ctx, x, z, r) {
  ctx.circles.push({ x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100, r: Math.round(r * 100) / 100 });
}

function addWindow(ctx, x, y, z, ry, w, h, lit, tintHex) {
  ctx.windows.push({ x, y, z, ry, w, h, lit: !!lit, tint: tintHex });
}

function addSign(ctx, x, y, z, w, cell, ry = 0) {
  ctx.signs.push({ x, y, z, w, h: w * 0.5, cell, ry });
}

/** Flat plane helper (XZ, faces +Y). */
function addFlat(batch, color, w, d, x, y, z, uvX = 1, uvZ = 1) {
  batch.add(flatPlane(w, d, uvX, uvZ), color, x, y, z);
}

/** Quad strip sloping from (z0,y0) to (z1,y1), width across X. */
function addSlope(batch, color, width, x, z0, z1, y0, y1) {
  const hw = width * 0.5;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [x - hw, y0, z0, x + hw, y0, z0, x + hw, y1, z1, x - hw, y1, z1],
      3,
    ),
  );
  geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, width, 0, width, 1, 0, 1], 2));
  geo.setIndex([0, 2, 1, 0, 3, 2]);
  geo.computeVertexNormals();
  batch.add(geo, color);
}

function cityBatch(ctx, x) {
  return x < -190 ? ctx.B.city0 : x < 180 ? ctx.B.city1 : ctx.B.city2;
}

/* ------------------------------------------------------------------ */
/* Ground: road, sidewalks, curbs, paint, sand, boardwalk              */
/* ------------------------------------------------------------------ */

function buildGround(ctx) {
  const B = ctx.B;
  const rng = ctx.rng;
  const group = ctx.group;

  // --- asphalt boulevard (tiled texture, lane paint baked in)
  const roadMesh = new THREE.Mesh(flatPlane(1160, 18, 1160 / 16, 1), ctx.mats.matRoad);
  roadMesh.position.set(0, 0, 0);
  roadMesh.name = 'env.roadSurface';
  roadMesh.receiveShadow = true;
  roadMesh.matrixAutoUpdate = false;
  roadMesh.updateMatrix();
  group.add(roadMesh);
  ctx.roadMesh = roadMesh;

  // --- side street asphalt (flat colour, joins the boulevard at z=-9)
  for (const sx of SIDE_STREETS) {
    addFlat(B.ground, PAL.asphalt, 14, 53, sx, 0.004, -35.5);
    // side street sidewalks
    for (const side of [-1, 1]) {
      ctx.B.tile.add(flatPlane(1.6, 49, 0.8, 24.5), 0xffffff, sx + side * 6.2, 0.1, -37.5);
      B.ground.box(PAL.cream, 0.22, 0.16, 49, sx + side * 5.32, 0.08, -37.5);
    }
    // centre dashes
    for (let z = -16; z > -60; z -= 5.5) {
      B.ground.box(PAL.cream, 0.16, 0.02, 2.4, sx, 0.014, z);
    }
    // crosswalk across the boulevard
    const stripeCount = 6;
    for (let i = 0; i < stripeCount; i++) {
      const ox = (i - (stripeCount - 1) / 2) * 1.35;
      B.ground.box(PAL.foam, 0.72, 0.022, 15.4, sx + ox, 0.014, 0);
    }
    B.ground.box(PAL.foam, 0.45, 0.022, 7.6, sx - 6.2, 0.014, -4.7);
    B.ground.box(PAL.foam, 0.45, 0.022, 7.6, sx + 6.2, 0.014, 4.7);
    // crosswalk over the side street at the sidewalk line
    for (let i = 0; i < 4; i++) {
      B.ground.box(PAL.foam, 11.6, 0.022, 0.62, sx, 0.014, -14.4 - i * 1.35);
    }
  }

  // --- crosswalk at the pier entrance
  for (let i = 0; i < 6; i++) {
    const ox = (i - 2.5) * 1.35;
    B.ground.box(PAL.foam, 0.72, 0.022, 15.4, WORLD.pierX + ox, 0.014, 0);
  }

  // --- curbs along the boulevard
  const gaps = SIDE_STREETS.map((x) => [x - 6.5, x + 6.5]);
  const stripRanges = [];
  let cursor = WORLD.xMin - 10;
  for (const [g0, g1] of gaps) {
    if (g0 > cursor) stripRanges.push([cursor, g0]);
    cursor = g1;
  }
  stripRanges.push([cursor, WORLD.xMax + 10]);
  for (const [x0, x1] of stripRanges) {
    const len = x1 - x0;
    const cx = (x0 + x1) * 0.5;
    B.ground.box(PAL.cream, len, 0.18, 0.44, cx, 0.09, -9.0);
    B.ground.box(PAL.cream, len, 0.18, 0.44, cx, 0.09, 9.0);
  }
  // boardwalk lip
  B.ground.box(PAL.woodDark, 1140, 0.16, 0.3, 0, 0.06, WORLD.boardwalkZ0 + 0.1);

  // --- sidewalk slabs (tiled texture, raised 12 cm)
  const northSegs = [];
  let c2 = WORLD.xMin;
  for (const [g0, g1] of gaps) {
    if (g0 > c2) northSegs.push([c2, g0]);
    c2 = g1;
  }
  northSegs.push([c2, WORLD.xMax]);
  for (const [x0, x1] of northSegs) {
    const w = x1 - x0;
    if (w < 0.5) continue;
    ctx.B.tile.add(flatPlane(w, 4, w / 2, 2), 0xffffff, (x0 + x1) * 0.5, 0.12, -11);
  }
  // south sidewalk: continuous, plus pier apron
  ctx.B.tile.add(flatPlane(1140, 4, 570, 2), 0xffffff, 0, 0.12, 11);

  // --- beach paths of tile through the sand
  for (const px of [-330, -150, 60, 240, 470]) {
    ctx.B.tile.add(flatPlane(2.6, 5.4, 1.3, 2.7), 0xffffff, px, 0.03, 15.8);
  }

  // --- manholes and scuffs
  for (let i = 0; i < 16; i++) {
    const x = -520 + rng() * 1040;
    const z = (rng() * 2 - 1) * 7.4;
    B.ground.add(new THREE.CircleGeometry(0.46, 10), PAL.wetRoad, x, 0.012, z, -PI / 2, 0, 0);
  }
  // parking bay markings near the safehouse forecourt
  for (let i = 0; i < 4; i++) {
    B.ground.box(PAL.cream, 0.14, 0.02, 4.6, -84 + i * 3.0, 0.012, 11.2);
  }

  // --- sand: dry -> hot -> sloping wet sand
  addFlat(B.ground, PAL.sand, 1160, 14.5, 0, -0.02, 25.25);
  addFlat(B.ground, PAL.sandHot, 1160, 9.9, 0, -0.005, 37.45);
  addFlat(B.ground, PAL.sand, 1160, 3.2, 0, -0.03, 16.6);
  addSlope(B.ground, PAL.sandWet, 1160, 0, 42.4, 45.6, -0.03, -0.4);
  // foam residue lines on the wet sand
  addSlope(B.ground, PAL.foam, 1160, 0, 43.1, 43.75, -0.055, -0.1);
  addSlope(B.ground, tint(PAL.foam, 0, -0.1, -0.05), 1160, 0, 44.4, 44.9, -0.16, -0.24);

  // --- boardwalk planks
  const boardwalk = new THREE.Mesh(flatPlane(1160, 5, 1160 / 4, 5 / 4), ctx.mats.matPlank);
  boardwalk.position.set(0, 0.13, 15.5);
  boardwalk.receiveShadow = true;
  boardwalk.name = 'env.boardwalk';
  boardwalk.matrixAutoUpdate = false;
  boardwalk.updateMatrix();
  group.add(boardwalk);
}

/* ------------------------------------------------------------------ */
/* Palms (two instanced types, CPU sway)                               */
/* ------------------------------------------------------------------ */

function addPalm(ctx, kind, x, z, y = 0) {
  const rng = ctx.rng;
  const base = kind === 'fan' ? 0.82 + rng() * 0.4 : 0.82 + rng() * 0.5;
  const item = {
    x,
    z,
    y,
    ry: rng() * TAU,
    sx: base * (0.9 + rng() * 0.2),
    sy: base,
    phase: rng() * TAU,
    amp: (kind === 'fan' ? 0.01 : 0.016) + rng() * 0.026,
  };
  if (kind === 'fan') ctx.palmsFan.push(item);
  else ctx.palmsTall.push(item);
  addCircle(ctx, x, z, 0.3 * base + 0.08);
}

function buildPalms(ctx) {
  const rng = ctx.rng;
  const nearStreet = (x, pad = 9) => SIDE_STREETS.some((s) => Math.abs(x - s) < pad);

  // north sidewalk edge
  for (let x = -548; x <= 548; x += 24) {
    const px = x + (rng() - 0.5) * 3;
    if (nearStreet(px, 10)) continue;
    if (px > -86 && px < -56) continue; // safehouse driveway
    addPalm(ctx, rng() < 0.16 ? 'fan' : 'tall', px, -12.55);
  }
  // south sidewalk edge / boardwalk
  for (let x = -536; x <= 548; x += 27) {
    const px = x + (rng() - 0.5) * 4;
    if (nearStreet(px, 8)) continue;
    if (Math.abs(px - WORLD.pierX) < 7) continue;
    addPalm(ctx, rng() < 0.2 ? 'fan' : 'tall', px, 12.55);
  }
  // boardwalk row
  for (let x = -540; x <= 540; x += 33) {
    const px = x + (rng() - 0.5) * 6;
    if (Math.abs(px - WORLD.pierX) < 8) continue;
    addPalm(ctx, rng() < 0.3 ? 'fan' : 'tall', px, 17.1 + rng() * 0.8);
  }
  // beach scatter
  for (let i = 0; i < 34; i++) {
    const x = -540 + rng() * 1080;
    const z = 21 + rng() * 17;
    if (Math.abs(x - WORLD.pierX) < 8 && z < 46) continue;
    if (Math.abs(x + 70) < 12 && z < 26) continue;
    addPalm(ctx, rng() < 0.45 ? 'fan' : 'tall', x, z);
  }
  // pier promenade + safehouse courtyard
  addPalm(ctx, 'tall', WORLD.pierX - 6.4, 19.6);
  addPalm(ctx, 'tall', WORLD.pierX + 6.4, 19.6);
  addPalm(ctx, 'fan', WORLD.pierX - 7.2, 24.6);
  addPalm(ctx, 'fan', WORLD.pierX + 7.2, 24.6);
  addPalm(ctx, 'tall', -84.5, -15.2);
  addPalm(ctx, 'fan', -68.5, -25.2);
  addPalm(ctx, 'tall', -85.5, -25.5);
  // front-of-building accents
  for (let i = 0; i < 16; i++) {
    const x = -520 + rng() * 1040;
    if (nearStreet(x, 11)) continue;
    addPalm(ctx, 'fan', x, -12.1);
  }
}

/* ------------------------------------------------------------------ */
/* Beach + beach props                                                 */
/* ------------------------------------------------------------------ */

function buildUmbrella(ctx, x, z) {
  const rng = ctx.rng;
  const B = ctx.B.props;
  const color = UMBRELLA_COLORS[(rng() * UMBRELLA_COLORS.length) | 0];
  const tilt = -0.1 + rng() * 0.2;
  const tilt2 = -0.1 + rng() * 0.2;
  B.cyl(PAL.cream, 0.045, 0.055, 2.2, 5, x, 1.05, z, tilt2, 0, tilt);
  B.add(new THREE.ConeGeometry(1.75, 0.8, 8, 1, false), color, x, 2.35, z, tilt2 + 0.3, rng() * TAU, tilt);
  B.add(new THREE.ConeGeometry(1.78, 0.12, 8, 1, true), tint(color, 0, 0, 0.18), x, 2.72, z, tilt2 + 0.3, 0, tilt);
  // towel
  const tCol = TOWEL_COLORS[(rng() * TOWEL_COLORS.length) | 0];
  B.box(tCol, 1.0, 0.03, 1.9, x + 1.4, 0.02, z + 1.1, 0, rng() * TAU, 0);
  if (rng() < 0.55) {
    // beach chair
    const cc = rng() > 0.5 ? PAL.coral : PAL.aqua;
    B.box(cc, 0.62, 0.09, 0.7, x - 1.7, 0.42, z - 0.4, 0, 0, 0);
    B.box(cc, 0.62, 0.62, 0.09, x - 1.7, 0.72, z - 0.78, -0.3, 0, 0);
    B.box(PAL.metal, 0.06, 0.42, 0.06, x - 1.95, 0.21, z - 0.1);
    B.box(PAL.metal, 0.06, 0.42, 0.06, x - 1.45, 0.21, z - 0.1);
  }
}

function buildLifeguardTower(ctx, x, z) {
  const B = ctx.B.structure;
  const rng = ctx.rng;
  const cabin = rng() > 0.5 ? PAL.coral : PAL.aqua;
  for (const sx of [-1.3, 1.3]) {
    for (const sz of [-1.3, 1.3]) {
      B.beam(PAL.cream, x + sx * 1.15, 0, z + sz * 1.15, x + sx * 1.05, 2.4, z + sz * 1.05, 0.12, 5);
    }
  }
  B.box(PAL.cream, 3.5, 0.22, 3.5, x, 2.5, z);
  B.box(cabin, 2.4, 1.5, 2.2, x, 3.35, z);
  B.box(PAL.navy, 2.46, 0.5, 2.26, x, 3.1, z);
  addWindow(ctx, x + 0.0, 3.5, z + 1.13, 0, 1.0, 0.9, false, tint(PAL.glassBlue, 0, 0, 0.1));
  B.add(new THREE.ConeGeometry(1.95, 0.7, 4), PAL.mint, x, 4.45, z, 0, PI / 4, 0);
  for (const [ax, az] of [[-1.7, 0], [1.7, 0], [0, -1.7], [0, 1.7]]) {
    B.beam(PAL.cream, x + ax, 2.6, z + az, x + ax, 3.3, z + az, 0.05, 4);
  }
  B.box(PAL.cream, 3.5, 0.08, 3.5, x, 3.25, z);
  // ramp down to the sand
  B.box(PAL.wood, 1.3, 0.14, 3.2, x - 1.6, 1.35, z + 2.4, 0.33, 0, 0);
  B.beam(PAL.wood, x - 2.6, 0.2, z + 3.6, x - 1.6, 2.2, z + 1.2, 0.05, 4);
  addCollider(ctx, x - 1.9, x + 1.9, z - 1.9, z + 1.9);
}

function buildFoodTruck(ctx, x, z, color, cell) {
  const B = ctx.B.structure;
  const rng = ctx.rng;
  B.box(color, 6.2, 2.5, 2.4, x, 1.85, z);
  B.box(tint(color, 0, -0.1, -0.12), 2.0, 1.9, 2.35, x + 4.0, 1.35, z);
  B.box(PAL.navy, 2.06, 0.5, 2.4, x + 4.0, 2.0, z);
  B.box(tint(PAL.glassBlue, 0, 0, 0.24), 1.6, 0.8, 0.06, x + 4.0, 1.85, z - 1.2);
  // serving hatch on the road side
  B.box(PAL.navy, 3.0, 1.15, 0.1, x - 0.4, 1.9, z - 1.24);
  B.box(PAL.sun, 2.7, 0.85, 0.08, x - 0.4, 1.9, z - 1.3);
  // awning
  B.box(UMBRELLA_COLORS[(rng() * UMBRELLA_COLORS.length) | 0], 3.6, 0.12, 1.5, x - 0.4, 2.75, z - 1.85, 0.24, 0, 0);
  // wheels
  for (const wx of [-2.1, 2.3]) {
    for (const wz of [-1.15, 1.15]) {
      B.cyl(PAL.navy, 0.42, 0.42, 0.24, 8, x + wx, 0.42, z + wz, 0, 0, PI / 2);
      B.cyl(PAL.metal, 0.2, 0.2, 0.28, 6, x + wx, 0.42, z + wz, 0, 0, PI / 2);
    }
  }
  B.box(PAL.navy, 5.6, 0.24, 0.3, x, 0.42, z - 1.28);
  B.box(PAL.navy, 5.6, 0.24, 0.3, x, 0.42, z + 1.28);
  // roof clutter + sign
  B.box(PAL.metal, 1.2, 0.4, 1.0, x - 2.0, 3.3, z);
  B.box(PAL.metal, 0.6, 0.6, 0.6, x + 1.6, 3.4, z + 0.3);
  B.box(PAL.cream, 3.6, 1.8, 0.16, x - 0.4, 4.1, z - 0.2);
  addSign(ctx, x - 0.4, 4.1, z - 0.09, 3.3, cell, 0);
  addCollider(ctx, x - 3.3, x + 5.1, z - 1.4, z + 1.4);
}

function buildVolleyballNet(ctx, x, z) {
  const F = ctx.B.fine;
  F.cyl(PAL.wood, 0.1, 0.12, 2.6, 6, x - 4.2, 1.3, z);
  F.cyl(PAL.wood, 0.1, 0.12, 2.6, 6, x + 4.2, 1.3, z);
  for (let i = 0; i < 7; i++) {
    F.box(PAL.cream, 8.4, 0.035, 0.035, x, 2.05 + i * 0.16, z);
  }
  for (let i = 0; i < 11; i++) {
    F.box(PAL.cream, 0.035, 1.05, 0.035, x - 4.0 + i * 0.8, 2.5, z);
  }
  F.box(PAL.coral, 8.5, 0.09, 0.05, x, 3.12, z);
  addCollider(ctx, x - 4.4, x - 4.0, z - 0.2, z + 0.2);
  addCollider(ctx, x + 4.0, x + 4.4, z - 0.2, z + 0.2);
}

function buildBeachProps(ctx) {
  const rng = ctx.rng;
  const B = ctx.B.props;
  const F = ctx.B.fine;

  // --- umbrellas & towels scattered on the dry sand
  let placed = 0;
  let guard = 0;
  while (placed < 30 && guard++ < 400) {
    const x = -535 + rng() * 1070;
    const z = 20.5 + rng() * 18;
    if (Math.abs(x - WORLD.pierX) < 10) continue;
    if (Math.abs(x + 70) < 9 && z < 27) continue;
    if (Math.abs(x - 70) < 6.5 && z < 28) continue; // pelican statue plaza
    if (Math.abs(x - 55) < 9 || Math.abs(x + 215) < 9 || Math.abs(x - 455) < 9) continue;
    buildUmbrella(ctx, x, z);
    placed++;
  }

  // --- lifeguard towers
  for (const lx of [-330, -120, 150, 440]) buildLifeguardTower(ctx, lx, 30.5);

  // --- food trucks
  const trucks = [
    { x: -215, z: 20.4, color: tint(PAL.cream, 0, -0.02, 0), cell: 9 },
    { x: 55, z: 20.8, color: tint(PAL.coral, 0, -0.2, 0.12), cell: 15 },
    { x: 455, z: 20.2, color: tint(PAL.aqua, 0, -0.25, 0.15), cell: 2 },
  ];
  for (const t of trucks) buildFoodTruck(ctx, t.x, t.z, t.color, t.cell);

  // --- volleyball nets
  for (const vx of [-140, 260]) buildVolleyballNet(ctx, vx, 31);

  // --- sea grape shrubs at the sand edge
  for (let i = 0; i < 24; i++) {
    const x = -530 + rng() * 1060;
    const z = 18.6 + rng() * 2.2;
    if (Math.abs(x - WORLD.pierX) < 8) continue;
    const r = 0.5 + rng() * 0.7;
    F.add(new THREE.IcosahedronGeometry(r, 0), rng() < 0.5 ? PAL.leaf : PAL.leafDark, x, r * 0.7, z, 0, rng() * TAU, 0);
    F.add(new THREE.IcosahedronGeometry(r * 0.7, 0), PAL.leafLight, x + 0.7, r * 0.5, z + 0.4, 0, 0, 0);
  }
  // bougainvillea clusters on shop corners
  for (let i = 0; i < 20; i++) {
    const x = -520 + rng() * 1040;
    if (SIDE_STREETS.some((s) => Math.abs(x - s) < 10)) continue;
    F.add(new THREE.IcosahedronGeometry(0.45 + rng() * 0.4, 0), rng() < 0.5 ? PAL.flamingo : PAL.lilac, x, 1.4 + rng() * 2.4, -13.4, 0, rng() * TAU, 0);
  }

  // --- beach signs on the boardwalk
  for (const [sx, cell] of [[-300, 12], [-100, 6], [130, 2], [380, 0]]) {
    B.box(PAL.wood, 0.16, 2.4, 0.16, sx - 0.9, 1.2, 15.9);
    B.box(PAL.wood, 0.16, 2.4, 0.16, sx + 0.9, 1.2, 15.9);
    B.box(PAL.navy, 2.4, 1.35, 0.14, sx, 1.85, 15.9);
    addSign(ctx, sx, 1.85, 15.95, 2.2, cell, 0);
  }

  // --- scooters along the boardwalk
  for (let i = 0; i < 7; i++) {
    const x = -460 + rng() * 920;
    if (Math.abs(x - WORLD.pierX) < 10) continue;
    const z = 16.4;
    const col = rng() < 0.5 ? PAL.coral : PAL.aqua;
    B.box(col, 0.5, 0.12, 1.15, x, 0.52, z, 0, rng() * 0.5, 0);
    B.cyl(PAL.navy, 0.22, 0.22, 0.1, 7, x, 0.24, z - 0.5, 0, 0, PI / 2);
    B.cyl(PAL.navy, 0.22, 0.22, 0.1, 7, x, 0.24, z + 0.5, 0, 0, PI / 2);
    B.beam(PAL.metal, x, 0.55, z - 0.5, x, 1.1, z - 0.62, 0.04, 4);
    B.box(PAL.navy, 0.5, 0.07, 0.09, x, 1.1, z - 0.62, 0, 0.2, 0);
  }
}

/* ------------------------------------------------------------------ */
/* Street furniture: lamps, benches, hydrants, buses, bins             */
/* ------------------------------------------------------------------ */

function buildStreetFurniture(ctx) {
  const rng = ctx.rng;
  const B = ctx.B;
  const G = B.ground;
  const F = B.fine;
  const Glow = B.glow;
  const citySide = (x) => SIDE_STREETS.some((s) => Math.abs(x - s) < 9);

  // --- street lamps
  for (let x = -528; x <= 528; x += 32) {
    if (!citySide(x)) {
      const z = -11.2;
      G.cyl(PAL.navy, 0.075, 0.13, 7.4, 6, x, 3.7, z);
      G.beam(PAL.navy, x, 7.1, z, x, 7.35, z + 1.7, 0.055, 5);
      G.box(PAL.navy, 0.5, 0.16, 0.34, x, 7.32, z + 1.78);
      Glow.box(PAL.sun, 0.42, 0.1, 0.26, x, 7.24, z + 1.78);
    }
    const sx = x + 16;
    if (!citySide(sx) && Math.abs(sx - WORLD.pierX) > 6) {
      const z = 11.2;
      G.cyl(PAL.navy, 0.075, 0.13, 7.4, 6, sx, 3.7, z);
      G.beam(PAL.navy, sx, 7.1, z, sx, 7.35, z - 1.7, 0.055, 5);
      G.box(PAL.navy, 0.5, 0.16, 0.34, sx, 7.32, z - 1.78);
      Glow.box(PAL.sun, 0.42, 0.1, 0.26, sx, 7.24, z - 1.78);
    }
  }
  // pier lamps
  for (let z = 22; z <= 76; z += 9) {
    for (const side of [-1, 1]) {
      const x = WORLD.pierX + side * (WORLD.pierHalfW - 0.4);
      G.cyl(PAL.navy, 0.06, 0.09, 3.4, 5, x, 1.9, z);
      Glow.box(PAL.sun, 0.22, 0.34, 0.22, x, 3.75, z);
    }
  }

  // --- benches
  for (let i = 0; i < 22; i++) {
    const x = -510 + rng() * 1020;
    if (SIDE_STREETS.some((s) => Math.abs(x - s) < 10)) continue;
    const north = i % 2 === 0;
    const z = north ? -12.1 : 12.1;
    const col = rng() < 0.5 ? PAL.wood : PAL.coral;
    F.box(col, 1.9, 0.1, 0.55, x, 0.62, z);
    F.box(col, 1.9, 0.55, 0.1, x, 0.92, z + (north ? 0.25 : -0.25), north ? 0.12 : -0.12, 0, 0);
    F.box(PAL.navy, 0.09, 0.5, 0.42, x - 0.75, 0.35, z);
    F.box(PAL.navy, 0.09, 0.5, 0.42, x + 0.75, 0.35, z);
  }
  // --- hydrants
  for (let i = 0; i < 12; i++) {
    const x = -500 + rng() * 1000;
    if (SIDE_STREETS.some((s) => Math.abs(x - s) < 10)) continue;
    const z = i % 2 === 0 ? -11.9 : 11.9;
    F.cyl(PAL.coral, 0.17, 0.21, 0.62, 7, x, 0.43, z);
    F.add(new THREE.SphereGeometry(0.18, 6, 4), PAL.coral, x, 0.78, z);
    F.box(PAL.coral, 0.5, 0.1, 0.14, x, 0.6, z);
    F.box(PAL.sun, 0.12, 0.12, 0.12, x, 0.9, z);
  }
  // --- trash bins
  for (let i = 0; i < 16; i++) {
    const x = -500 + rng() * 1000;
    if (SIDE_STREETS.some((s) => Math.abs(x - s) < 10)) continue;
    const z = i % 2 === 0 ? -11.6 : 11.6;
    F.cyl(rng() < 0.5 ? PAL.navy : PAL.mint, 0.36, 0.3, 0.95, 8, x, 0.6, z);
    F.cyl(PAL.cream, 0.38, 0.38, 0.08, 8, x, 1.1, z);
  }

  // --- bus stops
  for (const [bx, cell] of [[-262, 12], [-40, 15], [204, 8], [468, 3]]) {
    const z = 10.7;
    for (const ox of [-2.0, 2.0]) F.box(PAL.aqua, 0.12, 2.6, 0.12, bx + ox, 1.3, z + 0.7);
    F.box(PAL.aqua, 4.5, 0.14, 1.9, bx, 2.66, z + 0.2);
    F.box(PAL.cream, 4.5, 1.5, 0.1, bx, 1.85, z + 0.95);
    F.box(PAL.navy, 2.0, 0.12, 0.5, bx, 0.7, z + 0.2);
    F.box(PAL.navy, 0.08, 0.5, 0.42, bx - 0.9, 0.35, z + 0.2);
    F.box(PAL.navy, 0.08, 0.5, 0.42, bx + 0.9, 0.35, z + 0.2);
    B.props.box(PAL.navy, 0.16, 2.8, 0.16, bx + 2.4, 1.4, z + 0.8);
    B.props.box(PAL.cream, 1.5, 0.75, 0.12, bx + 2.4, 2.9, z + 0.8);
    addSign(ctx, bx + 2.4, 2.9, z + 0.87, 1.35, cell, 0);
  }

  // --- planters + hedges at shop fronts
  for (let i = 0; i < 26; i++) {
    const x = -520 + rng() * 1040;
    if (SIDE_STREETS.some((s) => Math.abs(x - s) < 11)) continue;
    F.box(rng() < 0.5 ? PAL.cream : PAL.lilac, 1.7, 0.55, 1.1, x, 0.4, -12.4);
    F.add(new THREE.IcosahedronGeometry(0.62, 0), rng() < 0.5 ? PAL.leaf : PAL.leafLight, x, 1.0, -12.4, 0, rng() * TAU, 0);
  }

  // --- wall AC boxes (adds facade texture)
  for (let i = 0; i < 18; i++) {
    const x = -500 + rng() * 1000;
    if (SIDE_STREETS.some((s) => Math.abs(x - s) < 10)) continue;
    F.box(PAL.metal, 0.9, 0.6, 0.5, x, 2.4 + rng() * 6, -12.75);
  }
}

function buildCar(ctx, x, z, ry, color) {
  const B = ctx.B.structure;
  const c = Math.cos(ry);
  const s = Math.sin(ry);
  const part = (ox, oy, oz) => [x + ox * c + oz * s, oy, z - ox * s + oz * c];
  for (const [wx, wz] of [[-0.86, 1.35], [0.86, 1.35], [-0.86, -1.35], [0.86, -1.35]]) {
    const p = part(wx, 0.34, wz);
    B.cyl(PAL.navy, 0.34, 0.34, 0.24, 8, p[0], p[1], p[2], 0, ry, PI / 2);
    B.cyl(PAL.metal, 0.17, 0.17, 0.27, 6, p[0], p[1], p[2], 0, ry, PI / 2);
  }
  const p0 = part(0, 0.62, 0);
  B.box(color, 1.9, 0.56, 4.4, p0[0], p0[1], p0[2], 0, ry, 0);
  const p1 = part(0, 1.02, -0.35);
  B.box(tint(color, 0, -0.05, -0.18), 1.7, 0.62, 2.1, p1[0], p1[1], p1[2], 0, ry, 0);
  const p2 = part(0, 1.06, 0.7);
  B.box(tint(PAL.glassBlue, 0, 0, 0.1), 1.5, 0.42, 1.1, p2[0], p2[1], p2[2], -0.18, ry, 0);
  const pb = part(0, 0.52, 2.22);
  B.box(PAL.metal, 1.8, 0.24, 0.16, pb[0], pb[1], pb[2], 0, ry, 0);
  const pt = part(0, 0.58, -2.2);
  B.box(PAL.metal, 1.8, 0.22, 0.16, pt[0], pt[1], pt[2], 0, ry, 0);
  const gl = ctx.B.glow;
  for (const wx of [-0.66, 0.66]) {
    const q = part(wx, 0.7, -2.26);
    gl.box(PAL.coral, 0.34, 0.14, 0.06, q[0], q[1], q[2], 0, ry, 0);
  }
  const hl = part(0, 1.02, 0.2);
  B.box(PAL.cream, 1.44, 0.1, 0.04, hl[0], hl[1], hl[2], 0, ry, 0);
  addCollider(ctx, x - 1.2, x + 1.2, z - 2.5, z + 2.5);
}

function buildParkedCars(ctx) {
  const rng = ctx.rng;
  const palette = [PAL.coral, PAL.aqua, PAL.cream, PAL.flamingo, PAL.sun, PAL.lilac, PAL.mint];
  // parked along the west wall so the courtyard + beacon stay reachable
  buildCar(ctx, -80.4, -16.2, 0.04, PAL.flamingo);
  buildCar(ctx, -80.4, -22.4, 0.02, PAL.aqua);
  for (const sx of SIDE_STREETS) {
    if (rng() < 0.75) buildCar(ctx, sx - 3.2, -28 - rng() * 6, 0, palette[(rng() * palette.length) | 0]);
    if (rng() < 0.6) buildCar(ctx, sx + 3.2, -46 - rng() * 8, PI, palette[(rng() * palette.length) | 0]);
  }
  buildCar(ctx, 176, -16.4, 0.03, PAL.lilac);
}

/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
/* Buildings                                                           */
/* ------------------------------------------------------------------ */

const SIGN_CELLS_FRONT = [0, 1, 2, 3, 4, 8, 9, 11, 12, 15];
const GLASS_TINTS = [PAL.glassDark, PAL.glassBlue, tint(PAL.glassBlue, 0, -0.1, 0.12), 0x2c4f70];
const LIT_TINTS = [PAL.sun, PAL.cream, PAL.white, tint(PAL.sun, 0, 0, 0.1), PAL.coral];

function pickLit(rng) {
  return LIT_TINTS[(rng() * LIT_TINTS.length) | 0];
}
function pickGlass(rng) {
  return GLASS_TINTS[(rng() * GLASS_TINTS.length) | 0];
}

function makeBuilding(ctx, x0, x1, opts = {}) {
  const rng = ctx.rng;
  const w = x1 - x0;
  const cx = (x0 + x1) * 0.5;
  const b = cityBatch(ctx, cx);
  const storeys = opts.storeys || [2, 2, 3, 3, 3, 4, 4, 5][(rng() * 8) | 0];
  const groundH = 3.45 + rng() * 0.55;
  const storeyH = 3.15;
  const depth = opts.depth || 14 + rng() * 8;
  const wall = opts.wall || WALLS[(rng() * WALLS.length) | 0];
  const trim = TRIMS[(rng() * TRIMS.length) | 0];
  const frontZ = opts.frontZ !== undefined ? opts.frontZ : WORLD.cityFrontZ;
  const bodyH = groundH + (storeys - 1) * storeyH;
  const zc = frontZ - depth * 0.5;

  // mass
  b.box(wall, w, bodyH, depth, cx, bodyH * 0.5, zc);
  b.box(trim, w + 0.18, 0.55, depth + 0.18, cx, 0.27, zc);
  // storefront band (dark-ish plinth)
  const bandH = groundH - 0.85;
  b.box(tint(wall, 0, -0.04, -0.17), w - 0.38, bandH, 0.3, cx, 0.5 + bandH * 0.5, frontZ + 0.15);

  // upper windows
  const cols = Math.max(2, Math.min(6, Math.floor((w - 2.2) / 2.6)));
  const span = w - 2.0;
  for (let s = 1; s < storeys; s++) {
    const y = groundH + (s - 1) * storeyH + 1.62;
    for (let c = 0; c < cols; c++) {
      const wx = x0 + 1.0 + (span * (c + 0.5)) / cols;
      const lit = rng() < 0.16;
      addWindow(ctx, wx, y, frontZ + 0.04, 0, 1.06, 1.55, lit, lit ? pickLit(rng) : pickGlass(rng));
    }
  }
  // storefront glazing
  const sCols = Math.max(2, Math.floor(w / 3.4));
  for (let c = 0; c < sCols; c++) {
    const wx = x0 + (w * (c + 0.5)) / sCols;
    const lit = rng() < 0.6;
    addWindow(ctx, wx, 1.85, frontZ + 0.32, 0, 1.5, 2.0, lit, lit ? pickLit(rng) : pickGlass(rng));
  }
  // door
  const doorX = x0 + w * (0.18 + rng() * 0.64);
  b.box(PAL.navy, 1.15, 2.35, 0.16, doorX, 1.18, frontZ + 0.34);
  b.box(PAL.cream, 1.45, 2.55, 0.1, doorX, 1.28, frontZ + 0.28);
  b.box(PAL.sun, 0.1, 0.1, 0.1, doorX + 0.4, 1.2, frontZ + 0.44);

  // awning
  if (rng() < 0.74) {
    const aw = w - 1.0;
    const awCol = AWNINGS[(rng() * AWNINGS.length) | 0];
    b.box(awCol, aw, 0.14, 1.75, cx, groundH - 0.5, frontZ + 0.95, 0.24, 0, 0);
    b.box(tint(awCol, 0, -0.05, 0.16), aw, 0.09, 0.3, cx, groundH - 0.79, frontZ + 1.78, 0.24, 0, 0);
    // stripes
    const stripes = Math.max(2, Math.floor(aw / 1.1));
    for (let i = 0; i < stripes; i++) {
      const sx = x0 + 0.5 + (aw * (i + 0.5)) / stripes;
      b.box(tint(awCol, 0, 0, 0.24), aw / stripes - 0.16, 0.16, 1.7, sx, groundH - 0.48, frontZ + 0.95, 0.24, 0, 0);
    }
    // neon strip under the awning
    if (rng() < 0.4) {
      ctx.B.glow.box(rng() < 0.5 ? PAL.neonPink : PAL.neonAqua, aw - 0.4, 0.06, 0.06, cx, groundH - 0.62, frontZ + 1.8);
    }
  }

  // sign
  const cell = SIGN_CELLS_FRONT[(rng() * SIGN_CELLS_FRONT.length) | 0];
  const roll = rng();
  if (roll < 0.36) {
    // rooftop billboard — the GTA-looking kind
    const sw = Math.min(w - 1.4, 9.5);
    const sh = sw * 0.5;
    const sy = bodyH + 1.1 + sh * 0.5;
    const sz = frontZ - 1.9;
    b.box(PAL.navy, sw + 0.45, sh + 0.45, 0.34, cx, sy, sz);
    for (const ox of [-sw * 0.35, sw * 0.35]) b.box(PAL.navy, 0.26, 1.9, 0.26, cx + ox, bodyH + 0.95, sz + 0.05);
    addSign(ctx, cx, sy, sz + 0.23, sw, cell, 0);
    const gc = rng() < 0.5 ? PAL.neonGold : PAL.neonPink;
    ctx.B.glow.box(gc, sw, 0.08, 0.08, cx, sy + sh * 0.5 + 0.1, sz + 0.22);
    ctx.B.glow.box(gc, sw, 0.08, 0.08, cx, sy - sh * 0.5 - 0.1, sz + 0.22);
  } else if (roll < 0.74) {
    // fascia band above the awning
    const sw = Math.min(w - 1.8, 3.3);
    const sh = sw * 0.5;
    const sy = groundH + 0.18;
    b.box(PAL.navy, sw + 0.3, sh + 0.3, 0.18, cx, sy, frontZ + 0.09);
    addSign(ctx, cx, sy, frontZ + 0.2, sw, cell, 0);
    ctx.B.glow.box(PAL.neonAqua, sw, 0.07, 0.07, cx, sy + sh * 0.5 + 0.07, frontZ + 0.19);
  } else {
    // perpendicular blade sign
    const sw = 2.8;
    const sh = sw * 0.5;
    const sx = rng() < 0.5 ? x0 + 1.0 : x1 - 1.0;
    b.box(PAL.navy, 0.22, sh + 0.3, sw + 0.3, sx, 4.4, frontZ + 1.0);
    addSign(ctx, sx, 4.4, frontZ + 1.0, sw, cell, PI / 2);
    b.beam(PAL.navy, sx, 5.15, frontZ, sx, 5.15, frontZ + 0.5, 0.05, 4);
    b.beam(PAL.navy, sx, 3.7, frontZ, sx, 3.7, frontZ + 0.5, 0.05, 4);
    ctx.B.glow.box(PAL.neonGold, 0.08, 0.08, sw, sx, 4.4 + sh * 0.5 + 0.12, frontZ + 1.0);
  }

  // vertical trim + roof band
  b.box(trim, 0.3, bodyH, 0.3, x0 + 0.15, bodyH * 0.5, frontZ + 0.08);
  b.box(trim, 0.3, bodyH, 0.24, x1 - 0.15, bodyH * 0.5, frontZ + 0.08);
  b.box(trim, w + 0.1, 0.42, 0.22, cx, bodyH - 0.62, frontZ + 0.02);
  b.box(trim, w + 0.34, 0.38, depth + 0.34, cx, bodyH + 0.19, zc);

  // balcony
  if (rng() < 0.36 && storeys > 2) {
    const by = groundH + storeyH + 0.25;
    const bw = w * (0.5 + rng() * 0.25);
    b.box(trim, bw, 0.14, 1.2, cx, by, frontZ + 0.6);
    b.box(PAL.cream, bw, 0.09, 0.09, cx, by + 0.85, frontZ + 1.14);
    for (const ox of [-bw * 0.45, 0, bw * 0.45]) {
      b.box(PAL.cream, 0.07, 0.85, 0.07, cx + ox, by + 0.45, frontZ + 1.14);
    }
  }

  // roof gear: tank, AC, stair hut, antennae
  if (rng() < 0.62) {
    const tx = cx + (rng() - 0.5) * (w * 0.35);
    const tz = zc + (rng() - 0.5) * (depth * 0.4);
    b.cyl(PAL.woodDark, 1.15, 1.15, 2.1, 8, tx, bodyH + 1.5, tz);
    b.cyl(PAL.wood, 1.18, 1.18, 0.16, 8, tx, bodyH + 2.6, tz);
    for (const ox of [-0.7, 0.7]) {
      for (const oz of [-0.7, 0.7]) b.box(PAL.woodDark, 0.14, 0.9, 0.14, tx + ox, bodyH + 0.45, tz + oz);
    }
  }
  if (rng() < 0.5) {
    for (let i = 0; i < 2; i++) {
      b.box(PAL.metal, 1.1, 0.7, 0.9, cx + (rng() - 0.5) * w * 0.6, bodyH + 0.42, zc + (rng() - 0.5) * depth * 0.5);
    }
  }
  if (rng() < 0.42) {
    b.box(tint(trim, 0, -0.1, 0.1), 2.2, 2.1, 2.2, cx + (rng() - 0.5) * w * 0.5, bodyH + 1.1, zc + depth * 0.2);
    b.box(PAL.navy, 1.0, 1.7, 0.1, cx + (rng() - 0.5) * w * 0.5, bodyH + 0.95, zc + depth * 0.2 - 1.12);
  }
  if (rng() < 0.24) {
    b.cyl(PAL.navy, 0.06, 0.1, 3.2 + rng() * 3, 4, cx + (rng() - 0.5) * w * 0.6, bodyH + 2.6, zc);
    ctx.B.glow.sphere(PAL.coral, 0.14, cx, bodyH + 4.2 + rng() * 1.4, zc, 5, 3);
  }

  addCollider(ctx, x0 + 0.03, x1 - 0.03, zc - depth * 0.5, frontZ);
}

function makeAlley(ctx, x0, x1, depth) {
  const rng = ctx.rng;
  const w = x1 - x0;
  const cx = (x0 + x1) * 0.5;
  const b = cityBatch(ctx, cx);
  const frontZ = WORLD.cityFrontZ;
  const endZ = frontZ - 15;
  // floor
  b.add(flatPlane(w, 16, 1, 1), PAL.wetRoad, cx, 0.008, frontZ - 8);
  // dead end wall
  b.box(rng() < 0.5 ? PAL.navy : tint(PAL.cream, 0, -0.1, -0.14), w + 0.3, 3.6, 0.5, cx, 1.8, endZ);
  b.box(PAL.coral, w + 0.34, 0.22, 0.54, cx, 3.7, endZ);
  addCollider(ctx, x0, x1, endZ - 0.3, endZ + 0.25);
  // dumpster
  const dz = frontZ - 6 - rng() * 5;
  const dc = rng() < 0.5 ? PAL.mint : PAL.coral;
  b.box(dc, 2.2, 1.25, 1.35, cx, 0.65, dz);
  b.box(tint(dc, 0, -0.1, -0.1), 2.3, 0.14, 1.45, cx, 1.36, dz, 0, 0, 0);
  addCollider(ctx, cx - 1.15, cx + 1.15, dz - 0.72, dz + 0.72);
  // crates + pipes
  b.box(PAL.wood, 0.8, 0.8, 0.8, x0 + 0.6, 0.4, dz - 2.2);
  b.box(PAL.woodDark, 0.65, 0.65, 0.65, x0 + 1.3, 0.33, dz - 1.6);
  b.cyl(PAL.metal, 0.08, 0.08, 3.4, 4, x1 - 0.35, 3.4, endZ - 0.4);
  // lit sign on the alley wall
  const cell = SIGN_CELLS_FRONT[(rng() * SIGN_CELLS_FRONT.length) | 0];
  b.box(PAL.navy, 2.6, 1.4, 0.14, cx, 3.1, endZ + 0.35);
  addSign(ctx, cx, 3.1, endZ + 0.42, 2.4, cell, 0);
  // puddles
  b.add(new THREE.CircleGeometry(1.1, 8), tint(PAL.aqua, 0, -0.2, -0.15), cx + 0.4, 0.011, frontZ - 3.2, -PI / 2, 0, 0);
}

function fillFrontRow(ctx, blockStart, blockEnd) {
  const rng = ctx.rng;
  const specials = [
    [-160, -140],
    [-82, -62],
  ];
  let x = blockStart;
  let guard = 0;
  while (x < blockEnd - 7 && guard++ < 80) {
    let jumped = false;
    for (const [g0, g1] of specials) {
      if (x >= g0 - 0.05 && x < g1 - 0.05) {
        x = g1;
        jumped = true;
        break;
      }
    }
    if (jumped) continue;
    let maxW = blockEnd - x;
    for (const [g0] of specials) if (x < g0 && g0 - x < maxW) maxW = g0 - x;
    if (maxW < 8) {
      x += Math.max(1, maxW);
      continue;
    }
    const storeys = [2, 2, 3, 3, 3, 4, 4, 5][(rng() * 8) | 0];
    let bw = 9 + storeys * 1.7 + rng() * 7;
    bw = Math.min(bw, maxW, 26);
    if (bw < 8) {
      x += Math.max(1, maxW);
      continue;
    }
    makeBuilding(ctx, x, x + bw, { storeys });
    x += bw;
    if (x < blockEnd - 9) {
      const alley = rng() < 0.3;
      const gap = alley ? 2.7 + rng() * 1.7 : 0.5 + rng() * 1.1;
      if (alley) makeAlley(ctx, x, x + gap);
      x += gap;
    }
  }
}

function makeBackBuilding(ctx, x0, x1) {
  const rng = ctx.rng;
  const w = x1 - x0;
  const cx = (x0 + x1) * 0.5;
  const b = ctx.B.back;
  const storeys = [3, 4, 5, 5, 6, 7, 8][(rng() * 7) | 0];
  const h = 9 + storeys * 3.05;
  const depth = 15 + rng() * 9;
  const frontZ = -42;
  const zc = frontZ - depth * 0.5;
  const wall = NWALLS[(rng() * NWALLS.length) | 0];
  const trim = TRIMS[(rng() * TRIMS.length) | 0];
  b.box(wall, w, h, depth, cx, h * 0.5, zc);
  b.box(trim, w + 0.24, 0.45, depth + 0.24, cx, h + 0.22, zc);
  // windows on the alley-facing side (front row hides most of them)
  const cols = Math.max(2, Math.min(5, Math.floor((w - 2.4) / 3.0)));
  for (let s = 0; s < Math.min(4, storeys); s++) {
    const y = 2.2 + s * 3.05;
    for (let c = 0; c < cols; c++) {
      const wx = x0 + 1.2 + ((w - 2.4) * (c + 0.5)) / cols;
      if (rng() < 0.86) addWindow(ctx, wx, y, frontZ + 0.04, 0, 1.0, 1.4, rng() < 0.18, pickGlass(rng));
    }
  }
  // roof stuff for the skyline
  if (rng() < 0.7) {
    const tx = cx + (rng() - 0.5) * w * 0.4;
    b.cyl(PAL.woodDark, 1.2, 1.2, 2.2, 8, tx, h + 1.6, zc + (rng() - 0.5) * depth * 0.4);
    for (const ox of [-0.75, 0.75]) {
      for (const oz of [-0.75, 0.75]) b.box(PAL.woodDark, 0.15, 0.9, 0.15, tx + ox, h + 0.45, zc + oz);
    }
  }
  if (rng() < 0.5) b.box(PAL.metal, 3.2, 1.2, 2.4, cx + (rng() - 0.5) * w * 0.5, h + 0.6, zc);
  if (rng() < 0.35) b.cyl(PAL.navy, 0.07, 0.12, 4 + rng() * 6, 4, cx + (rng() - 0.5) * w * 0.6, h + 3, zc);
  // occasional rooftop billboard to stack the skyline
  if (rng() < 0.16) {
    const sw = Math.min(w - 2, 10);
    const sh = sw * 0.5;
    b.box(PAL.navy, sw + 0.4, sh + 0.4, 0.4, cx, h + 2.6 + sh * 0.5, frontZ - 1.5);
    addSign(ctx, cx, h + 2.6 + sh * 0.5, frontZ - 1.28, sw, [1, 12, 10, 13, 6][(rng() * 5) | 0], 0);
    for (const ox of [-sw * 0.35, sw * 0.35]) b.box(PAL.navy, 0.24, 2.4, 0.24, cx + ox, h + 1.4, frontZ - 1.4);
  }
  addCollider(ctx, x0 + 0.05, x1 - 0.05, zc - depth * 0.5, frontZ);
}

function fillBackRow(ctx, blockStart, blockEnd) {
  const rng = ctx.rng;
  let x = blockStart;
  let guard = 0;
  while (x < blockEnd - 11 && guard++ < 40) {
    const w = Math.min(14 + rng() * 16, blockEnd - x);
    if (w < 11) break;
    makeBackBuilding(ctx, x, x + w);
    x += w + (rng() < 0.35 ? 2.4 : 0.8);
  }
}

function buildLandmarkMotel(ctx, x0, x1) {
  const rng = ctx.rng;
  const b = cityBatch(ctx, (x0 + x1) * 0.5);
  const w = x1 - x0;
  const cx = (x0 + x1) * 0.5;
  const frontZ = WORLD.cityFrontZ;
  const depth = 21;
  const zc = frontZ - depth * 0.5;
  const groundH = 3.9;
  const storeyH = 3.35;
  const storeys = 3;
  const bodyH = groundH + (storeys - 1) * storeyH;
  const wall = tint(PAL.cream, 0, 0.02, 0.02);
  const trim = PAL.coral;
  const accent = PAL.aqua;

  b.box(wall, w, bodyH, depth, cx, bodyH * 0.5, zc);
  b.box(trim, w + 0.2, 0.6, depth + 0.2, cx, 0.3, zc);
  b.box(accent, w + 0.1, 0.5, 0.3, cx, bodyH - 0.7, frontZ + 0.06);
  b.box(trim, w + 0.4, 0.4, depth + 0.4, cx, bodyH + 0.2, zc);
  // windows
  const cols = 6;
  for (let s = 1; s < storeys; s++) {
    const y = groundH + (s - 1) * storeyH + 1.75;
    for (let c = 0; c < cols; c++) {
      const wx = x0 + 1.4 + ((w - 2.8) * (c + 0.5)) / cols;
      addWindow(ctx, wx, y, frontZ + 0.04, 0, 1.15, 1.6, rng() < 0.22, rng() < 0.22 ? pickLit(rng) : pickGlass(rng));
    }
    // balcony rail on every upper floor
    b.box(PAL.cream, w - 1.6, 0.1, 0.1, cx, y + 1.1, frontZ + 0.55);
    for (let c = 0; c <= cols; c++) {
      const wx = x0 + 0.9 + ((w - 1.8) * c) / cols;
      b.box(PAL.cream, 0.06, 0.95, 0.06, wx, y + 0.65, frontZ + 0.55);
    }
    b.box(tint(trim, 0, 0, 0.06), w - 1.4, 0.12, 1.3, cx, y - 0.85, frontZ + 0.62);
  }
  // ground floor arches
  for (let c = 0; c < 4; c++) {
    const wx = x0 + 2.0 + ((w - 4.0) * (c + 0.5)) / 4;
    b.box(PAL.navy, 2.4, 2.9, 0.2, wx, 1.45, frontZ + 0.34);
    addWindow(ctx, wx, 1.55, frontZ + 0.45, 0, 2.0, 2.4, false, PAL.glassDark);
  }
  // rooftop pool + deck (a Coral Coast landmark!)
  const poolW = 9;
  b.box(PAL.cream, w - 2, 0.35, 8.5, cx, bodyH + 0.35, zc);
  b.box(PAL.aqua, poolW + 0.7, 0.5, 5.2, cx, bodyH + 0.5, zc);
  b.box(tint(PAL.aqua, 0, 0, 0.2), poolW, 0.16, 4.5, cx, bodyH + 0.62, zc);
  // pool loungers
  for (let i = 0; i < 3; i++) {
    b.box(PAL.coral, 0.7, 0.14, 1.6, cx - poolW * 0.5 - 1.4, bodyH + 0.7, zc - 2.4 + i * 2.4);
    b.box(PAL.coral, 0.7, 0.14, 1.6, cx + poolW * 0.5 + 1.4, bodyH + 0.7, zc - 2.4 + i * 2.4);
  }
  // giant rooftop sign on posts
  const sw = 17;
  const sh = sw * 0.5;
  const sy = bodyH + 6.2;
  const sz = frontZ - 4.2;
  for (const ox of [-sw * 0.36, sw * 0.36]) b.box(PAL.navy, 0.7, 8.5, 0.7, cx + ox, bodyH + 4.2, sz);
  b.box(PAL.navy, sw + 1.0, sh + 1.0, 0.6, cx, sy, sz);
  addSign(ctx, cx, sy, sz + 0.34, sw, 10, 0);
  ctx.B.glow.box(PAL.neonGold, sw, 0.16, 0.16, cx, sy + sh * 0.5 + 0.5, sz + 0.3);
  ctx.B.glow.box(PAL.neonPink, sw, 0.16, 0.16, cx, sy - sh * 0.5 - 0.5, sz + 0.3);
  // ground lanterns
  for (const ox of [-w * 0.42, w * 0.42]) {
    b.box(PAL.navy, 0.3, 3.4, 0.3, cx + ox, 1.7, frontZ + 0.7);
    ctx.B.glow.sphere(PAL.sun, 0.34, cx + ox, 3.55, frontZ + 0.7, 6, 4);
  }
  addCollider(ctx, x0 + 0.05, x1 - 0.05, zc - depth * 0.5, frontZ);
}

function buildBuildings(ctx) {
  const rng = ctx.rng;
  const edges = [WORLD.xMin];
  for (const sx of SIDE_STREETS) edges.push(sx - SIDE_HALF, sx + SIDE_HALF);
  edges.push(WORLD.xMax);
  for (let i = 0; i < edges.length; i += 2) {
    fillFrontRow(ctx, edges[i], edges[i + 1]);
    fillBackRow(ctx, edges[i], edges[i + 1]);
  }
  buildLandmarkMotel(ctx, -160, -140);
  // side streets dead-end into buildings, which gives the alleys real walls
  for (const sx of SIDE_STREETS) {
    const h = 5.2 + rng() * 3.4;
    ctx.B.back.box(NWALLS[(rng() * NWALLS.length) | 0], 16.4, h, 5.2, sx, h * 0.5, -64.6);
    ctx.B.back.box(PAL.cream, 16.5, 0.4, 5.3, sx, h + 0.2, -64.6);
    addCollider(ctx, sx - 8.2, sx + 8.2, -67.2, -62);
  }
  // a tower on each flank so the boulevard reads long
  for (const [tx, h] of [[-470, 32], [505, 38]]) {
    ctx.B.back.box(tint(PAL.cream, 0, -0.04, -0.02), 20, h, 24, tx, h * 0.5, -38);
    ctx.B.back.box(PAL.coral, 20.4, 0.6, 24.4, tx, h + 0.3, -38);
    addWindow(ctx, tx, h - 4, -25.96, 0, 1.4, 2.0, true, PAL.sun);
    addCollider(ctx, tx - 10, tx + 10, -50, -26);
  }
}

/* ------------------------------------------------------------------ */
/* Pier 9 + Ferris wheel                                               */
/* ------------------------------------------------------------------ */

function buildPier(ctx) {
  const B = ctx.B.structure;
  const Glow = ctx.B.glow;
  const rng = ctx.rng;
  const px = WORLD.pierX;
  const hw = WORLD.pierHalfW;
  const deckY = WORLD.pierDeckY;
  const z0 = WORLD.pierZMin;
  const z1 = WORLD.pierZMax;

  // --- plank deck (textured batch)
  ctx.B.plank.add(flatPlane(hw * 2, z1 - z0, (hw * 2) / 4, (z1 - z0) / 4), 0xffffff, px, deckY, (z0 + z1) * 0.5);

  // --- pilings + cross beams
  for (let z = z0 + 2; z <= z1; z += 5.5) {
    for (const side of [-1, 1]) {
      B.cyl(PAL.woodDark, 0.24, 0.3, 4.6, 6, px + side * (hw - 0.4), deckY - 2.2, z);
    }
    B.box(PAL.woodDark, hw * 2 + 0.3, 0.26, 0.3, px, deckY - 0.18, z);
    B.box(PAL.woodDark, hw * 2 + 0.9, 0.2, 0.22, px, deckY - 1.1, z);
  }
  // deck fascia
  for (const side of [-1, 1]) {
    B.box(PAL.woodDark, 0.18, 0.34, z1 - z0, px + side * hw, deckY - 0.05, (z0 + z1) * 0.5);
  }

  // --- railings (thin edge colliders only; the deck itself stays clear)
  for (const side of [-1, 1]) {
    const rx = px + side * (hw - 0.16);
    for (let z = z0 + 1.4; z <= z1 - 0.4; z += 2.6) {
      B.box(PAL.cream, 0.14, 1.12, 0.14, rx, deckY + 0.56, z);
      Glow.sphere(PAL.sun, 0.075, rx, deckY + 1.14, z, 5, 3);
    }
    B.box(PAL.cream, 0.11, 0.1, z1 - z0 - 1.2, rx, deckY + 1.08, (z0 + z1) * 0.5);
    B.box(PAL.cream, 0.08, 0.08, z1 - z0 - 1.2, rx, deckY + 0.54, (z0 + z1) * 0.5);
    addCollider(ctx, rx - 0.22, rx + 0.22, z0 + 1, z1);
  }

  // --- entrance arch + PIER 9 sign
  for (const side of [-1, 1]) {
    B.cyl(PAL.cream, 0.4, 0.55, 6.2, 7, px + side * hw, deckY + 3.1, z0 + 1.2);
    B.sphere(PAL.cream, 0.5, px + side * hw, deckY + 6.25, z0 + 1.2, 6, 4);
    addCollider(ctx, px + side * hw - 0.6, px + side * hw + 0.6, z0 + 0.6, z0 + 1.8);
  }
  B.box(PAL.navy, hw * 2 + 1.6, 1.0, 0.4, px, deckY + 6.0, z0 + 1.2);
  B.box(PAL.navy, 7.2, 3.4, 0.4, px, deckY + 7.3, z0 + 1.2);
  addSign(ctx, px, deckY + 7.3, z0 + 1.42, 6.6, 6, 0);
  addSign(ctx, px, deckY + 7.3, z0 + 0.98, 6.6, 6, PI);
  Glow.box(PAL.neonGold, 7.4, 0.12, 0.12, px, deckY + 9.05, z0 + 1.2);
  // bunting under the arch
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const bx = px - hw + t * hw * 2;
    const by = deckY + 5.6 - Math.sin(t * PI) * 1.1;
    Glow.add(new THREE.SphereGeometry(0.1, 4, 3), i % 2 ? PAL.flamingo : PAL.sun, bx, by, z0 + 1.42);
  }

  // --- string lights along both rails
  for (const side of [-1, 1]) {
    const rx = px + side * (hw - 0.5);
    for (let z = z0 + 2; z < z1 - 2; z += 8) {
      const z2 = z + 8;
      for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        const bz = z + t * 8;
        const by = deckY + 3.1 - Math.sin(t * PI) * 0.75;
        Glow.sphere(i % 2 ? PAL.sun : PAL.cream, 0.075, rx, by, bz, 4, 3);
      }
      Glow.beam(0x3a2a1a, rx, deckY + 3.1, z, rx, deckY + 3.12, z2, 0.015, 3);
    }
  }

  // --- ticket booth
  const bx = px + hw - 1.9;
  B.box(PAL.cream, 2.4, 2.7, 2.4, bx, deckY + 1.35, z0 + 7.4);
  B.box(PAL.navy, 2.5, 0.4, 2.5, bx, deckY + 2.85, z0 + 7.4);
  B.box(PAL.coral, 2.42, 0.5, 2.42, bx, deckY + 0.25, z0 + 7.4);
  B.box(PAL.glassDark, 1.6, 1.0, 0.06, bx, deckY + 1.9, z0 + 6.18);
  B.add(new THREE.ConeGeometry(2.0, 0.8, 4), PAL.coral, bx, deckY + 3.45, z0 + 7.4, 0, PI / 4, 0);
  addSign(ctx, bx, deckY + 1.9, z0 + 6.1, 1.5, 7, 0);
  addCollider(ctx, bx - 1.25, bx + 1.25, z0 + 6.15, z0 + 8.65);

  // --- deck benches
  for (let z = z0 + 11; z < z1 - 6; z += 11) {
    for (const side of [-1, 1]) {
      const rx = px + side * (hw - 1.0);
      B.box(PAL.wood, 1.7, 0.1, 0.5, rx, deckY + 0.55, z);
      B.box(PAL.wood, 1.7, 0.5, 0.1, rx, deckY + 0.82, z + 0.22);
      B.box(PAL.metal, 0.08, 0.5, 0.4, rx - 0.7, deckY + 0.28, z);
      B.box(PAL.metal, 0.08, 0.5, 0.4, rx + 0.7, deckY + 0.28, z);
    }
  }

  // --- carnival board at the wheel
  const cz = z1 - 12;
  for (const side of [-1, 1]) B.box(PAL.navy, 0.28, 4.6, 0.28, px + side * (hw - 0.5), deckY + 2.3, cz);
  B.box(PAL.navy, hw * 2, 0.3, 0.3, px, deckY + 4.55, cz);
  B.box(PAL.navy, 8.0, 3.8, 0.35, px, deckY + 3.1, cz);
  addSign(ctx, px, deckY + 3.1, cz + 0.2, 7.4, 13, 0);
  Glow.box(PAL.neonPink, 8.2, 0.1, 0.1, px, deckY + 5.05, cz + 0.18);
  addCollider(ctx, px - 0.4, px + 0.4, cz - 0.35, cz + 0.35);

  // --- flags on the pier posts
  for (const [fx, fz, cell] of [[px - hw, z0 + 3.2, PAL.coral], [px + hw, z0 + 3.2, PAL.aqua], [px - hw, z1 - 2, PAL.sun], [px + hw, z1 - 2, PAL.flamingo]]) {
    B.cyl(PAL.navy, 0.07, 0.09, 5.4, 5, fx, deckY + 2.7, fz);
    ctx.flags.push({ x: fx, y: deckY + 5.1, z: fz, ry: rng() * TAU, phase: rng() * TAU, scale: 1.2, color: cell });
  }
}

function buildFerrisWheel(ctx) {
  const B = ctx.B.structure;
  const px = WORLD.pierX;
  const z = WORLD.pierZMax - 10;
  const deckY = WORLD.pierDeckY;
  const radius = 9.0;
  const hubY = deckY + 11.4;

  // A-frame supports
  for (const side of [-1, 1]) {
    for (const dz of [-4.0, 4.0]) {
      B.beam(PAL.cream, px + side * 2.4, deckY, z + dz, px + side * 1.5, hubY, z, 0.26, 6);
      B.beam(PAL.navy, px + side * 2.4, deckY + 0.2, z + dz, px + side * 2.0, deckY + 5.5, z + dz * 0.45, 0.09, 4);
    }
    B.box(PAL.navy, 1.2, 0.5, 9.4, px + side * 2.4, deckY + 0.2, z);
  }
  B.beam(PAL.navy, px - 2.2, deckY + 5.5, z - 4.0, px + 2.2, deckY + 5.5, z + 4.0, 0.1, 4);
  B.beam(PAL.navy, px + 2.2, deckY + 5.5, z - 4.0, px - 2.2, deckY + 5.5, z + 4.0, 0.1, 4);
  B.add(new THREE.CylinderGeometry(0.62, 0.62, 3.2, 10), PAL.metal, px, hubY, z, 0, 0, PI / 2);

  // --- rotating wheel geometry, built around the hub
  const wheelBatch = new Batch('ferrisWheel', null, { paint: true });
  for (const side of [-1, 1]) {
    const rim = new THREE.TorusGeometry(radius, 0.17, 4, 44);
    rim.rotateY(PI / 2);
    wheelBatch.add(rim, PAL.cream, side * 1.15, 0, 0);
    const rim2 = new THREE.TorusGeometry(radius * 0.62, 0.12, 4, 34);
    rim2.rotateY(PI / 2);
    wheelBatch.add(rim2, PAL.coral, side * 1.15, 0, 0);
    // spokes
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * TAU;
      wheelBatch.beam(
        PAL.cream,
        side * 1.15,
        Math.cos(a) * radius * 0.12,
        Math.sin(a) * radius * 0.12,
        side * 1.15,
        Math.cos(a) * radius,
        Math.sin(a) * radius,
        0.075,
        4,
      );
    }
  }
  // cross spokes
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    wheelBatch.beam(
      PAL.navy,
      -1.15,
      Math.cos(a) * radius,
      Math.sin(a) * radius,
      1.15,
      Math.cos(a) * radius,
      Math.sin(a) * radius,
      0.06,
      4,
    );
  }
  const wheelGeo = wheelBatch.merge();
  const wheelGroup = new THREE.Group();
  wheelGroup.position.set(px, hubY, z);
  wheelGroup.name = 'env.ferris';
  const wheelInner = new THREE.Mesh(wheelGeo, ctx.mats.matStatic);
  wheelInner.castShadow = true;
  wheelInner.name = 'env.ferrisWheel';
  wheelGroup.add(wheelInner);
  ctx.group.add(wheelGroup);

  // rim bulbs (rotate with the wheel)
  const glowBatch = new Batch('ferrisBulbs', null, { paint: true });
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * TAU;
    for (const side of [-1, 1]) {
      glowBatch.add(
        new THREE.SphereGeometry(0.16, 4, 3),
        i % 3 === 0 ? PAL.flamingo : i % 3 === 1 ? PAL.sun : PAL.aqua,
        side * 1.22,
        Math.cos(a) * radius,
        Math.sin(a) * radius,
      );
    }
  }
  const bulgeo = glowBatch.merge();
  const bulbs = new THREE.Mesh(bulgeo, ctx.mats.matGlow);
  bulbs.name = 'env.ferrisBulbs';
  wheelGroup.add(bulbs);

  // --- gondolas: instanced, kept upright in world space
  const gondolaGeo = makeGondolaGeometry();
  const gondolas = new THREE.InstancedMesh(gondolaGeo, ctx.mats.matStatic, 12);
  gondolas.name = 'env.gondolas';
  gondolas.frustumCulled = false;
  gondolas.castShadow = true;
  gondolas.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  ctx.group.add(gondolas);

  ctx.anim.wheel = wheelGroup;
  ctx.anim.gondolas = gondolas;
  ctx.anim.gondolaCenter = { x: px, y: hubY, z };
  ctx.anim.gondolaRadius = radius;
  ctx.anim.wheelAngle = 0;
}

/* ------------------------------------------------------------------ */
/* The Perch safehouse                                                 */
/* ------------------------------------------------------------------ */

function buildSafehouse(ctx) {
  const B = ctx.B.structure;
  const Glow = ctx.B.glow;
  const rng = ctx.rng;
  const frontZ = WORLD.cityFrontZ;

  // courtyard slab (tiled)
  ctx.B.tile.add(flatPlane(15, 13, 7.5, 6.5), 0xffffff, -74.5, 0.05, -19.5);

  // back garage building (x -88..-66, z -34.5..-26)
  const wall = tint(PAL.cream, 0.0, 0.0, -0.02);
  B.box(wall, 22, 6.4, 8.5, -77, 3.2, -30.25);
  B.box(PAL.coral, 22.3, 0.55, 8.8, -77, 6.35, -30.25);
  // roll-up garage doors
  for (let i = 0; i < 3; i++) {
    const dx = -84.5 + i * 6.2;
    B.box(PAL.navy, 4.6, 4.3, 0.22, dx, 2.15, -26.02);
    for (let k = 0; k < 6; k++) B.box(tint(PAL.navy, 0, 0, 0.1), 4.5, 0.1, 0.24, dx, 0.6 + k * 0.7, -26.0);
    Glow.box(PAL.neonAqua, 4.7, 0.07, 0.07, dx, 4.36, -25.92);
  }
  // THE PERCH sign
  B.box(PAL.navy, 8.4, 3.2, 0.4, -77, 5.2, -26.1);
  addSign(ctx, -77, 5.2, -25.87, 7.8, 5, 0);
  Glow.box(PAL.neonPink, 8.6, 0.12, 0.12, -77, 6.9, -25.9);
  Glow.box(PAL.neonGold, 8.6, 0.12, 0.12, -77, 3.5, -25.9);

  // west wing (x -88..-82, z -26..-14)
  B.box(tint(PAL.cream, 0, 0.01, 0.01), 6, 4.5, 12, -85, 2.25, -20);
  B.box(PAL.coral, 6.2, 0.45, 12.2, -85, 4.6, -20);
  for (let i = 0; i < 3; i++) {
    addWindow(ctx, -81.96, 2.7, -16.4 - i * 3.1, PI / 2, 1.15, 1.35, i === 1, i === 1 ? PAL.sun : pickGlass(rng));
    B.box(PAL.navy, 0.14, 2.3, 1.05, -81.94, 1.15, -16.4 - i * 3.1);
  }
  Glow.box(PAL.neonPink, 0.1, 0.1, 11.4, -81.88, 4.15, -20);

  // low wall + gate posts framing the boulevard driveway
  for (const gx of [-82.6, -66.4]) {
    B.box(PAL.cream, 0.9, 1.5, 0.9, gx, 0.75, frontZ + 0.7);
    Glow.sphere(PAL.sun, 0.2, gx, 1.72, frontZ + 0.7, 5, 4);
  }
  // trashed crates + drums in the corner
  B.box(PAL.wood, 0.85, 0.85, 0.85, -80.6, 0.43, -24.6);
  B.cyl(PAL.coral, 0.34, 0.34, 1.0, 8, -79.4, 0.5, -25.2);

  // --- beacon at the safehouse centre
  const bx = -70;
  const bz = -20.4;
  B.cyl(PAL.navy, 2.5, 2.7, 0.22, 16, bx, 0.14, bz);
  B.cyl(PAL.cream, 2.1, 2.3, 0.16, 16, bx, 0.32, bz);
  Glow.add(new THREE.TorusGeometry(1.75, 0.11, 6, 34), PAL.sun, bx, 0.42, bz, -PI / 2, 0, 0);
  B.cyl(PAL.metal, 0.14, 0.2, 1.5, 6, bx, 1.2, bz);
  ctx.anim.beacon = { x: bx, y: 0.42, z: bz };

  // flags on the garage roof
  B.box(PAL.navy, 0.12, 2.7, 0.12, -73, 7.5, -27.5);
  B.box(PAL.navy, 0.12, 2.7, 0.12, -81, 7.5, -27.5);
  ctx.flags.push({ x: -73, y: 7.35, z: -27.5, ry: 0.4, phase: 0.7, scale: 1.5, color: PAL.coral });
  ctx.flags.push({ x: -81, y: 7.35, z: -27.5, ry: 2.1, phase: 2.2, scale: 1.5, color: PAL.aqua });
}

/* ------------------------------------------------------------------ */
/* Distant skyline + landmarks                                         */
/* ------------------------------------------------------------------ */

function buildSkyline(ctx) {
  const B = ctx.B.skyline;
  const rng = ctx.rng;
  const far = (hex) => tint(hex, 0, -0.1, -0.02);
  // north wall of towers in the haze
  for (let i = 0; i < 52; i++) {
    const x = -820 + rng() * 1640;
    const w = 14 + rng() * 36;
    const d = 14 + rng() * 28;
    const h = 14 + rng() * 88;
    const z = -150 - rng() * 190;
    B.box(far(NWALLS[(rng() * NWALLS.length) | 0]), w, h, d, x, h * 0.5, z);
    if (rng() < 0.4) B.cyl(PAL.navy, 0.2, 0.4, 6 + rng() * 18, 4, x, h + 6, z);
    if (rng() < 0.22) B.box(far(PAL.coral), w * 0.6, 2.4, 0.4, x, h - 3, z + d * 0.5);
  }
  // east + west flanks so the boulevard does not end in nothing
  for (const side of [-1, 1]) {
    for (let i = 0; i < 16; i++) {
      const x = side * (640 + rng() * 320);
      const z = -110 + rng() * 260;
      const w = 16 + rng() * 30;
      const d = 16 + rng() * 26;
      const h = 12 + rng() * 70;
      B.box(far(NWALLS[(rng() * NWALLS.length) | 0]), w, h, d, x, h * 0.5, z);
    }
  }
  // far horizon strip
  for (let i = 0; i < 26; i++) {
    const x = -1000 + rng() * 2000;
    B.box(tint(PAL.lilac, 0, -0.3, -0.06), 30 + rng() * 50, 8 + rng() * 20, 20, x, 6, -380 - rng() * 120);
  }
}

/** Giant sun-bleached pelican statue on the beach. */
function buildPelicanStatue(ctx) {
  const B = ctx.B.structure;
  const x = 70;
  const z = 22.6;
  // plaza + pedestal
  B.cyl(PAL.cream, 4.2, 4.5, 0.3, 16, x, 0.15, z);
  B.cyl(PAL.sandHot, 3.6, 3.8, 0.22, 16, x, 0.4, z);
  B.box(PAL.navy, 3.0, 0.35, 3.0, x, 0.66, z);
  B.box(PAL.cream, 2.5, 1.2, 2.5, x, 1.44, z);
  B.box(PAL.navy, 2.7, 0.16, 2.7, x, 2.1, z);
  // body (ball-ish, facing -Z toward the boulevard)
  B.add(new THREE.SphereGeometry(1.0, 12, 9), PAL.white, x, 4.2, z, 0, 0, 0, 1.45, 1.9, 1.25);
  B.add(new THREE.SphereGeometry(0.7, 9, 7), PAL.cream, x, 4.5, z + 0.4, 0, 0, 0, 1.2, 1.5, 1.0);
  // tail
  B.add(new THREE.ConeGeometry(0.7, 1.5, 6), PAL.cream, x, 3.9, z + 1.7, -PI / 2.1, 0, 0);
  // neck + head
  B.add(new THREE.CylinderGeometry(0.34, 0.55, 2.5, 8), PAL.white, x, 6.15, z - 0.25, -0.22, 0, 0.06);
  B.add(new THREE.SphereGeometry(0.66, 10, 8), PAL.white, x, 7.45, z - 0.5);
  // big beak + pouch (facing -Z)
  B.add(new THREE.BoxGeometry(0.62, 0.34, 2.1), PAL.sun, x, 7.35, z - 1.75, 0.1, 0, 0);
  B.add(new THREE.SphereGeometry(0.62, 9, 7), PAL.coral, x, 7.0, z - 1.6, 0, 0, 0, 0.8, 0.7, 1.5);
  B.add(new THREE.ConeGeometry(0.14, 0.4, 5), PAL.sun, x, 7.25, z - 2.85, PI / 2, 0, 0);
  // eyes
  B.add(new THREE.SphereGeometry(0.11, 5, 4), PAL.navy, x - 0.44, 7.62, z - 0.86);
  B.add(new THREE.SphereGeometry(0.11, 5, 4), PAL.navy, x + 0.44, 7.62, z - 0.86);
  // wings folded
  B.add(new THREE.BoxGeometry(0.34, 2.4, 1.5), PAL.cream, x - 1.45, 4.3, z - 0.1, 0, 0, 0.18);
  B.add(new THREE.BoxGeometry(0.34, 2.4, 1.5), PAL.cream, x + 1.45, 4.3, z - 0.1, 0, 0, -0.18);
  // legs
  B.beam(PAL.sun, x - 0.45, 2.15, z, x - 0.4, 3.6, z, 0.11, 5);
  B.beam(PAL.sun, x + 0.45, 2.15, z, x + 0.4, 3.6, z, 0.11, 5);
  addCircle(ctx, x, z, 2.4);
}

/* ------------------------------------------------------------------ */
/* Windows (instanced) + signs (single merged atlas mesh)              */
/* ------------------------------------------------------------------ */

function buildWindows(ctx) {
  const dark = [];
  const lit = [];
  for (let i = 0; i < ctx.windows.length; i++) {
    (ctx.windows[i].lit ? lit : dark).push(ctx.windows[i]);
  }
  const geo = new THREE.PlaneGeometry(1, 1);
  const mk = (list, material, name) => {
    const mesh = new THREE.InstancedMesh(geo, material, Math.max(1, list.length));
    mesh.name = name;
    mesh.count = list.length;
    mesh.frustumCulled = false;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    const c = new THREE.Color();
    for (let i = 0; i < list.length; i++) {
      const w = list[i];
      _e.set(0, w.ry, 0);
      _q.setFromEuler(_e);
      _v.set(w.x, w.y, w.z);
      _s.set(w.w, w.h, 1);
      mesh.setMatrixAt(i, _m4.compose(_v, _q, _s));
      c.setHex(w.tint === undefined || w.tint === null ? 0xffffff : w.tint);
      mesh.setColorAt(i, c);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    return mesh;
  };
  ctx.windowDark = mk(dark, ctx.mats.matWindow, 'env.windowsDark');
  ctx.windowLit = mk(lit, ctx.mats.matWindowLit, 'env.windowsLit');
  ctx.group.add(ctx.windowDark, ctx.windowLit);
}

function buildSigns(ctx) {
  const batch = new Batch('signs', ctx.mats.matSign, { paint: false, receive: false });
  const cw = 1 / 4;
  const ch = 1 / 4;
  for (let i = 0; i < ctx.signs.length; i++) {
    const s = ctx.signs[i];
    const geo = new THREE.PlaneGeometry(s.w, s.h);
    const uv = geo.attributes.uv;
    const cx = s.cell % 4;
    const cy = Math.floor(s.cell / 4);
    const u0 = cx * cw + 0.0035;
    const u1 = (cx + 1) * cw - 0.0035;
    const v0 = 1 - (cy + 1) * ch + 0.006;
    const v1 = 1 - cy * ch - 0.006;
    for (let k = 0; k < uv.count; k++) {
      uv.setXY(k, u0 + uv.getX(k) * (u1 - u0), v0 + uv.getY(k) * (v1 - v0));
    }
    batch.add(geo, 0xffffff, s.x, s.y, s.z, 0, s.ry, 0);
  }
  const mesh = batch.build();
  if (mesh) {
    mesh.receiveShadow = false;
    ctx.group.add(mesh);
  }
}

/* ------------------------------------------------------------------ */
/* ------------------------------------------------------------------ */
/* Shader sources                                                      */
/* ------------------------------------------------------------------ */

const SUN_DIR = new THREE.Vector3(0.4, 0.46, 0.79).normalize();

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
}
`;

const SKY_FRAG = /* glsl */ `
uniform vec3 uZenith;
uniform vec3 uMid;
uniform vec3 uHorizon;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform vec3 uFogColor;
uniform float uTime;
varying vec3 vDir;

void main() {
  vec3 dir = normalize(vDir);
  float h = clamp(dir.y, 0.0, 1.0);
  float t = pow(h, 0.62);
  vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.36, t));
  col = mix(col, uZenith, smoothstep(0.22, 1.0, t));
  // warm haze below the horizon so the sea meets the sky softly
  col = mix(uFogColor, col, smoothstep(-0.07, 0.05, dir.y));

  float sd = max(dot(dir, uSunDir), 0.0);
  // broad sun-side warmth
  col += uSunColor * pow(sd, 5.0) * 0.16;
  // sun disc + halo
  float ang = acos(clamp(dot(dir, uSunDir), -1.0, 1.0));
  float disc = 1.0 - smoothstep(0.020, 0.030, ang);
  float halo = pow(sd, 420.0) * 1.5;
  float halo2 = pow(sd, 14.0) * 0.2;
  col += uSunColor * (disc * 2.4 + halo + halo2);

  // soft atmospheric banding near the horizon
  float bands = 0.5 + 0.5 * sin(dir.y * 42.0 + uTime * 0.04);
  col += vec3(0.020, 0.010, 0.0) * bands * smoothstep(0.0, 0.2, dir.y) * (1.0 - smoothstep(0.2, 0.45, dir.y));

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const OCEAN_VERT = /* glsl */ `
uniform float uTime;
varying vec3 vWorld;
varying vec3 vNormalW;
varying float vFogDepth;
void main() {
  vec3 p = position;
  // swell fades out at the shoreline
  float shore = smoothstep(42.0, 64.0, p.z);
  float amp = 0.62 * shore;
  float w1 = sin(p.x * 0.075 + uTime * 0.85) * 0.55;
  float w2 = sin(p.z * 0.11 - uTime * 1.05 + p.x * 0.02) * 0.35;
  float w3 = sin((p.x + p.z) * 0.035 + uTime * 0.5) * 0.55;
  p.y += (w1 + w2 + w3) * amp;
  float dx = (0.075 * cos(p.x * 0.075 + uTime * 0.85) * 0.55
            + 0.02 * cos(p.z * 0.11 - uTime * 1.05 + p.x * 0.02) * 0.35
            + 0.035 * cos((p.x + p.z) * 0.035 + uTime * 0.5) * 0.55) * amp;
  float dz = (0.11 * cos(p.z * 0.11 - uTime * 1.05 + p.x * 0.02) * 0.35
            + 0.035 * cos((p.x + p.z) * 0.035 + uTime * 0.5) * 0.55) * amp;
  vNormalW = normalize(vec3(-dx, 1.0, -dz));
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorld = wp.xyz;
  vec4 mv = viewMatrix * wp;
  vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

const OCEAN_FRAG = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uSunColor;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uFar;
uniform vec3 uFoam;
uniform vec3 uSky;
uniform vec3 uFog;
uniform float uTime;
uniform float uFogDensity;
uniform float uSparkle;
varying vec3 vWorld;
varying vec3 vNormalW;
varying float vFogDepth;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec3 N = normalize(vNormalW);
  // high-frequency ripples so the surface reads as water, not glass
  float r1 = sin(vWorld.x * 0.85 + uTime * 2.1) * 0.5 + sin(vWorld.z * 1.15 - uTime * 1.7) * 0.5;
  float r2 = vnoise(vec2(vWorld.x * 0.5, vWorld.z * 0.5 + uTime * 0.35)) - 0.5;
  N.x += r1 * 0.035 + r2 * 0.05;
  N.z += cos(vWorld.x * 0.7 - uTime * 1.9) * 0.03 + r2 * 0.04;
  N = normalize(N);

  vec3 V = normalize(cameraPosition - vWorld);
  float depthT = smoothstep(45.0, 260.0, vWorld.z);
  vec3 col = mix(uShallow, uDeep, depthT);
  // sky reflection, stronger at grazing angles
  float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);
  col = mix(col, uSky, clamp(fres * 0.9 + 0.08, 0.0, 0.92));

  // sun glitter
  vec3 H = normalize(uSunDir + V);
  float ndh = max(dot(N, H), 0.0);
  float sp1 = pow(ndh, 300.0);
  float sp2 = pow(ndh, 24.0) * 0.22;
  float sparkle = smoothstep(0.55, 1.0, vnoise(vec2(vWorld.x * 1.6 + uTime * 0.6, vWorld.z * 1.6 - uTime * 0.4)));
  col += uSunColor * (sp1 * (0.45 + 1.5 * sparkle) * uSparkle + sp2);

  // foam: a wash line plus rolling bands near the shore
  float shoreFoam = smoothstep(48.0, 43.2, vWorld.z);
  float bands = 0.5 + 0.5 * sin(vWorld.z * 1.9 - uTime * 2.3 + sin(vWorld.x * 0.05) * 2.2);
  float foam = smoothstep(0.62, 0.95, bands) * shoreFoam;
  foam += smoothstep(45.8, 43.2, vWorld.z) * 0.85;
  foam *= 0.55 + 0.45 * vnoise(vec2(vWorld.x * 0.3, vWorld.z * 0.55 + uTime * 0.7));
  col = mix(col, uFoam, clamp(foam, 0.0, 1.0) * 0.9);

  // warm haze toward the horizon
  col = mix(col, uFar, smoothstep(180.0, 700.0, vWorld.z) * 0.5);
  float fogF = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
  col = mix(col, uFog, clamp(fogF, 0.0, 1.0));

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

/* ------------------------------------------------------------------ */
/* Sky, sun, ocean, clouds                                             */
/* ------------------------------------------------------------------ */

function buildSky(ctx) {
  const uniforms = {
    uZenith: { value: new THREE.Color(0x3f8ec4) },
    uMid: { value: new THREE.Color(0x9bdcf0) },
    uHorizon: { value: new THREE.Color(0xffe9c4) },
    uSunColor: { value: new THREE.Color(0xffd9a0) },
    uSunDir: { value: SUN_DIR.clone() },
    uFogColor: { value: new THREE.Color(0xf2d3b3) },
    uTime: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: SKY_VERT,
    fragmentShader: SKY_FRAG,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
    toneMapped: true,
  });
  mat.name = 'env.sky';
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), mat);
  mesh.name = 'env.skyDome';
  mesh.frustumCulled = false;
  mesh.renderOrder = -1000;
  ctx.group.add(mesh);
  ctx.anim.sky = mesh;
  ctx.anim.skyUniforms = uniforms;

  // warm glow sprite layered over the shader sun disc
  if (ctx.tex.glow) {
    const spriteMat = new THREE.SpriteMaterial({
      map: ctx.tex.glow,
      color: 0xffe0b0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      depthTest: false,
      transparent: true,
      opacity: 0.85,
      toneMapped: false,
      fog: false,
    });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.name = 'env.sunGlow';
    sprite.scale.setScalar(16);
    sprite.position.copy(SUN_DIR).multiplyScalar(70);
    sprite.renderOrder = 900;
    ctx.group.add(sprite);
    ctx.anim.sunSprite = sprite;
  }
}

function buildOcean(ctx) {
  const uniforms = {
    uTime: { value: 0 },
    uSunDir: { value: SUN_DIR.clone() },
    uSunColor: { value: new THREE.Color(0xffe3b8) },
    uShallow: { value: new THREE.Color(0x58e6d4) },
    uDeep: { value: new THREE.Color(0x0d7fa4) },
    uFar: { value: new THREE.Color(0x2f8fae) },
    uFoam: { value: new THREE.Color(0xfff8ec) },
    uSky: { value: new THREE.Color(0xbfe6f2) },
    uFog: { value: new THREE.Color(0xf2d3b3) },
    uFogDensity: { value: 0.0024 },
    uSparkle: { value: 1.0 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: OCEAN_VERT,
    fragmentShader: OCEAN_FRAG,
    side: THREE.FrontSide,
    fog: false,
    toneMapped: true,
  });
  mat.name = 'env.ocean';
  const geo = new THREE.PlaneGeometry(2200, 1500, 110, 56);
  geo.rotateX(-PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'env.ocean';
  mesh.position.set(0, WORLD.waterY, 45.6 + 750);
  mesh.frustumCulled = false;
  mesh.receiveShadow = false;
  mesh.matrixAutoUpdate = false;
  mesh.updateMatrix();
  ctx.group.add(mesh);
  ctx.anim.ocean = mesh;
  ctx.anim.oceanUniforms = uniforms;
}

function buildClouds(ctx) {
  if (!ctx.tex.cloud) return;
  const rng = ctx.rng;
  const count = 16;
  const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), ctx.mats.matCloud, count);
  mesh.name = 'env.clouds';
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.renderOrder = 5;
  const data = [];
  for (let i = 0; i < count; i++) {
    data.push({
      x: -700 + rng() * 1400,
      y: 78 + rng() * 90,
      z: -320 + rng() * 720,
      w: 90 + rng() * 130,
      h: 34 + rng() * 46,
      phase: rng() * TAU,
    });
  }
  mesh.count = count;
  ctx.group.add(mesh);
  ctx.anim.clouds = mesh;
  ctx.anim.cloudData = data;
  ctx.anim.cloudFull = count;
}

/* ------------------------------------------------------------------ */
/* Sea props: boats, buoys, gulls, flags                               */
/* ------------------------------------------------------------------ */

function buildSeaProps(ctx) {
  const rng = ctx.rng;
  // boats
  const boatGeo = makeBoatGeometry(777);
  const boats = new THREE.InstancedMesh(boatGeo, ctx.mats.matStatic, 8);
  boats.name = 'env.boats';
  boats.frustumCulled = false;
  boats.castShadow = false;
  boats.receiveShadow = false;
  boats.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const boatData = [
    { x: -180, z: 78, ry: 0.5, s: 1.0, phase: 0.4 },
    { x: 40, z: 112, ry: -0.8, s: 1.3, phase: 1.9 },
    { x: 240, z: 62, ry: 2.2, s: 0.9, phase: 3.1 },
    { x: 470, z: 130, ry: 1.1, s: 1.5, phase: 0.9 },
    { x: -400, z: 150, ry: 2.7, s: 1.2, phase: 2.4 },
    { x: -60, z: 200, ry: 0.2, s: 1.6, phase: 4.0 },
    { x: 620, z: 190, ry: -1.4, s: 1.4, phase: 5.2 },
    { x: -640, z: 120, ry: 1.9, s: 1.1, phase: 1.2 },
  ];
  for (let i = 0; i < boatData.length; i++) boatData[i].baseY = -0.02;
  boats.count = boatData.length;
  ctx.group.add(boats);
  ctx.anim.boats = boats;
  ctx.anim.boatData = boatData;
  ctx.anim.boatFull = boatData.length;

  // buoys
  const buoyGeo = makeBuoyGeometry();
  const buoys = new THREE.InstancedMesh(buoyGeo, ctx.mats.matStatic, 14);
  buoys.name = 'env.buoys';
  buoys.frustumCulled = false;
  buoys.castShadow = false;
  const buoyData = [];
  for (let i = 0; i < 14; i++) {
    const angle = (i / 14) * TAU;
    buoyData.push({
      x: Math.cos(angle) * (26 + rng() * 60) + WORLD.pierX,
      z: 54 + rng() * 22,
      phase: rng() * TAU,
      s: 0.85 + rng() * 0.4,
    });
  }
  buoys.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  buoys.count = buoyData.length;
  ctx.group.add(buoys);
  ctx.anim.buoys = buoys;
  ctx.anim.buoyData = buoyData;
  ctx.anim.buoyFull = buoyData.length;

  // gulls
  const gullGeo = makeGullGeometry();
  const gulls = new THREE.InstancedMesh(gullGeo, ctx.mats.matStatic, 14);
  gulls.name = 'env.gulls';
  gulls.frustumCulled = false;
  gulls.castShadow = false;
  gulls.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const gullData = [];
  const centers = [
    { cx: WORLD.pierX, cz: 62, y: 26, r: 22 },
    { cx: -220, cz: 34, y: 20, r: 26 },
    { cx: 60, cz: 46, y: 30, r: 20 },
  ];
  for (let i = 0; i < 14; i++) {
    const c = centers[i % centers.length];
    gullData.push({
      cx: c.cx + (rng() - 0.5) * 26,
      cz: c.cz + (rng() - 0.5) * 26,
      y: c.y + rng() * 8,
      r: c.r * (0.7 + rng() * 0.6),
      speed: 0.16 + rng() * 0.14,
      phase: rng() * TAU,
      s: 0.75 + rng() * 0.5,
    });
  }
  gulls.count = gullData.length;
  ctx.group.add(gulls);
  ctx.anim.gulls = gulls;
  ctx.anim.gullData = gullData;
  ctx.anim.gullFull = gullData.length;
}

function buildFlags(ctx) {
  if (ctx.flags.length === 0) return;
  const geo = makeFlagGeometry(PAL.white);
  const mesh = new THREE.InstancedMesh(geo, ctx.mats.matDouble, ctx.flags.length);
  mesh.name = 'env.flags';
  mesh.frustumCulled = false;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const c = new THREE.Color();
  for (let i = 0; i < ctx.flags.length; i++) {
    const f = ctx.flags[i];
    _e.set(0, f.ry, 0);
    _q.setFromEuler(_e);
    _v.set(f.x, f.y, f.z);
    _s.set(f.scale, f.scale, f.scale);
    mesh.setMatrixAt(i, _m4.compose(_v, _q, _s));
    c.setHex(f.color);
    mesh.setColorAt(i, c);
  }
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.count = ctx.flags.length;
  ctx.group.add(mesh);
  ctx.anim.flags = mesh;
  ctx.anim.flagData = ctx.flags;
  ctx.anim.flagFull = ctx.flags.length;
}

/* ------------------------------------------------------------------ */
/* Palms (instanced)                                                   */
/* ------------------------------------------------------------------ */

function updatePalmMesh(mesh, data, count, t) {
  for (let i = 0; i < count; i++) {
    const d = data[i];
    const swayX = Math.sin(t * 0.9 + d.phase) * d.amp * 0.6;
    const swayZ = Math.sin(t * 1.25 + d.phase * 1.4) * d.amp;
    _e.set(swayX, d.ry, swayZ, 'YXZ');
    _q.setFromEuler(_e);
    _v.set(d.x, d.y, d.z);
    _s.set(d.sx, d.sy, d.sx);
    mesh.setMatrixAt(i, _m4.compose(_v, _q, _s));
  }
  mesh.instanceMatrix.needsUpdate = true;
}

function buildPalmInstances(ctx) {
  const make = (kind, data, seed) => {
    if (data.length === 0) return null;
    const geo = makePalmGeometry(kind, seed);
    const mesh = new THREE.InstancedMesh(geo, ctx.mats.matDouble, Math.max(1, data.length));
    mesh.name = 'env.palms.' + kind;
    mesh.count = data.length;
    mesh.frustumCulled = false;
    mesh.receiveShadow = false;
    mesh.castShadow = true;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    updatePalmMesh(mesh, data, data.length, 0);
    ctx.group.add(mesh);
    return mesh;
  };
  const tall = make('tall', ctx.palmsTall, 101);
  const fan = make('fan', ctx.palmsFan, 202);
  ctx.anim.palmTall = { mesh: tall, data: ctx.palmsTall, full: ctx.palmsTall.length };
  ctx.anim.palmFan = { mesh: fan, data: ctx.palmsFan, full: ctx.palmsFan.length };
}

/* ------------------------------------------------------------------ */
/* Beacon + lights                                                     */
/* ------------------------------------------------------------------ */

function buildBeacon(ctx) {
  const b = ctx.anim.beacon;
  if (!b) return;
  const group = new THREE.Group();
  group.name = 'env.beacon';
  group.position.set(b.x, 0, b.z);

  const beamMat = new THREE.MeshBasicMaterial({
    color: PAL.aqua,
    transparent: true,
    opacity: 0.16,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
    fog: false,
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 2.1, 18, 14, 1, true), beamMat);
  beam.position.y = 9.4;
  beam.name = 'env.beaconBeam';
  group.add(beam);

  const innerMat = new THREE.MeshBasicMaterial({
    color: PAL.sun,
    transparent: true,
    opacity: 0.22,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
    fog: false,
  });
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.7, 16, 10, 1, true), innerMat);
  inner.position.y = 8.4;
  group.add(inner);

  const coreMat = new THREE.MeshBasicMaterial({
    color: PAL.sun,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
    fog: false,
  });
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), coreMat);
  core.position.y = 2.6;
  group.add(core);

  const ringMat = new THREE.MeshBasicMaterial({
    color: PAL.sun,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
    fog: false,
  });
  const ringGeo = new THREE.TorusGeometry(1.95, 0.09, 6, 40);
  ringGeo.rotateX(-PI / 2);
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.y = 0.46;
  group.add(ring);

  ctx.group.add(group);
  ctx.anim.beaconParts = { group, beam, inner, core, ring, beamMat, innerMat, coreMat, ringMat };
}

function buildLights(ctx) {
  const hemi = new THREE.HemisphereLight(0xbfe9ff, 0xf3d3a2, 1.15);
  hemi.name = 'env.hemi';
  ctx.group.add(hemi);

  const sun = new THREE.DirectionalLight(0xffe3c0, 2.7);
  sun.name = 'env.sun';
  sun.position.set(SUN_DIR.x * 130, SUN_DIR.y * 130, SUN_DIR.z * 130);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -28;
  sun.shadow.camera.right = 28;
  sun.shadow.camera.top = 28;
  sun.shadow.camera.bottom = -28;
  sun.shadow.camera.near = 10;
  sun.shadow.camera.far = 330;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.45;
  sun.shadow.camera.updateProjectionMatrix();
  sun.target.position.set(0, 0, 0);
  ctx.group.add(sun.target);
  ctx.group.add(sun);

  // cool bounce from the ocean side, no shadows
  const fill = new THREE.DirectionalLight(0x8fd8ff, 0.55);
  fill.name = 'env.fill';
  fill.position.set(-40, 24, -70);
  fill.castShadow = false;
  ctx.group.add(fill);
  ctx.group.add(fill.target);

  ctx.sun = sun;
  ctx.hemi = hemi;
}

/* ------------------------------------------------------------------ */
/* Main entry point                                                    */
/* ------------------------------------------------------------------ */

const ROAD = { xMin: -540, xMax: 540, centerZ: 0, halfWidth: 9, sidewalk: 4 };

function buildFeatherSpots() {
  return [
    new THREE.Vector3(-12, 0.13, 16.4),
    new THREE.Vector3(24, 0, 28),
    new THREE.Vector3(-150, 0, 30),
    new THREE.Vector3(-300, 0.13, 15.8),
    new THREE.Vector3(118, 0, 24.5),
    new THREE.Vector3(WORLD.pierX, 0.19, 58),
    new THREE.Vector3(WORLD.pierX, 0.19, 75),
    new THREE.Vector3(-70, 0.06, -20.6),
    new THREE.Vector3(-60, 0, -44),
    new THREE.Vector3(60, 0, -40),
    new THREE.Vector3(180, 0.13, 12.7),
    new THREE.Vector3(420, 0, -34),
  ];
}

function buildNpcSpawns(rng) {
  const spawns = [];
  const lanesEast = [-6.6, -2.4];
  const lanesWest = [2.4, 6.6];
  let i = 0;
  for (let x = -500; x <= 500; x += 38) {
    const laneE = lanesEast[i % 2];
    const laneW = lanesWest[(i + 1) % 2];
    spawns.push({ x: x + (rng() - 0.5) * 6, z: laneE, heading: PI / 2 });
    spawns.push({ x: x + 14 + (rng() - 0.5) * 6, z: laneW, heading: -PI / 2 });
    i++;
  }
  return spawns;
}

export function buildEnvironment(scene, { quality = 'high', seed = 9 } = {}) {
  const high = quality !== 'low';
  const seedNum = (seed >>> 0) || 9;
  const rand = mulberry32(seedNum);
  // callable rng with helpers attached, so builders can use rng() or rng.pick()
  const rng = (a, b) => (a === undefined ? rand() : a + (b - a) * rand());
  rng.rand = rand;
  rng.range = (a, b) => a + (b - a) * rand();
  rng.pick = (arr) => arr[(rand() * arr.length) | 0];
  rng.chance = (p) => rand() < p;
  rng.int = (a, b) => a + Math.floor(rand() * (b - a + 1));

  const group = new THREE.Group();
  group.name = 'environment';
  scene.add(group);

  // warm haze, only if root has not set its own
  if (!scene.fog) scene.fog = new THREE.FogExp2(0xf2d3b3, 0.0017);
  const fog = scene.fog;

  const tex = {
    window: makeWindowTexture(),
    signs: makeSignAtlas(),
    tile: makeTileTexture(),
    plank: makePlankTexture(),
    road: makeRoadTexture(),
    cloud: makeCloudTexture(),
    glow: makeGlowTexture(),
  };
  const mats = createMaterials(tex);

  const B = {
    city0: new Batch('cityW', mats.matStatic, { cast: true }),
    city1: new Batch('cityM', mats.matStatic, { cast: true }),
    city2: new Batch('cityE', mats.matStatic, { cast: true }),
    back: new Batch('backRow', mats.matStatic, { cast: true }),
    ground: new Batch('ground', mats.matStatic, { cast: false }),
    structure: new Batch('structure', mats.matStatic, { cast: true }),
    props: new Batch('props', mats.matStatic, { cast: true }),
    fine: new Batch('propsFine', mats.matStatic, { cast: false }),
    glow: new Batch('glow', mats.matGlow, { cast: false, receive: false }),
    skyline: new Batch('skyline', mats.matStatic, { cast: false, receive: false }),
    tile: new Batch('sidewalk', mats.matTile, { paint: false }),
    plank: new Batch('planks', mats.matPlank, { paint: false }),
  };

  const ctx = {
    scene,
    group,
    mats,
    tex,
    rng,
    high,
    B,
    colliders: [],
    circles: [],
    windows: [],
    signs: [],
    flags: [],
    palmsTall: [],
    palmsFan: [],
    anim: {},
  };

  // ------------------------------------------------------------------
  // Build everything (static geometry accumulates into batches)
  // ------------------------------------------------------------------
  buildGround(ctx);
  buildPalms(ctx);
  buildBeachProps(ctx);
  buildStreetFurniture(ctx);
  buildParkedCars(ctx);
  buildBuildings(ctx);
  buildPier(ctx);
  buildFerrisWheel(ctx);
  buildSafehouse(ctx);
  buildSkyline(ctx);
  buildPelicanStatue(ctx);
  buildFlags(ctx);

  buildWindows(ctx);
  buildSigns(ctx);

  // ------------------------------------------------------------------
  // Merge static batches into a handful of draw calls
  // ------------------------------------------------------------------
  const addMesh = (batch, name, receive) => {
    const mesh = batch.build();
    if (!mesh) return null;
    mesh.name = 'env.' + name;
    if (receive !== undefined) mesh.receiveShadow = receive;
    ctx.group.add(mesh);
    return mesh;
  };
  const meshes = {
    city0: addMesh(B.city0, 'cityW'),
    city1: addMesh(B.city1, 'cityM'),
    city2: addMesh(B.city2, 'cityE'),
    back: addMesh(B.back, 'backRow'),
    ground: addMesh(B.ground, 'ground'),
    structure: addMesh(B.structure, 'structure'),
    props: addMesh(B.props, 'props'),
    fine: addMesh(B.fine, 'propsFine'),
    glow: addMesh(B.glow, 'glow'),
    skyline: addMesh(B.skyline, 'skyline', false),
  };
  const tileMesh = addMesh(B.tile, 'sidewalk');
  if (tileMesh) {
    tileMesh.receiveShadow = true;
    tileMesh.castShadow = false;
  }
  const plankMesh = addMesh(B.plank, 'planks');
  if (plankMesh) {
    plankMesh.receiveShadow = true;
    plankMesh.castShadow = false;
  }

  // ------------------------------------------------------------------
  // Animated / instanced systems
  // ------------------------------------------------------------------
  buildLights(ctx);
  buildSky(ctx);
  buildOcean(ctx);
  buildClouds(ctx);
  buildPalmInstances(ctx);
  buildSeaProps(ctx);
  buildBeacon(ctx);
  // keep ocean fog in sync with the scene fog
  if (fog && fog.isFogExp2) {
    ctx.anim.oceanUniforms.uFogDensity.value = Math.max(fog.density * 1.35, 0.0016);
    ctx.anim.oceanUniforms.uFog.value.copy(fog.color);
    if (ctx.anim.skyUniforms) ctx.anim.skyUniforms.uFogColor.value.copy(fog.color);
  }

  // ------------------------------------------------------------------
  // Frame animation
  // ------------------------------------------------------------------
  const anim = ctx.anim;
  let time = 0;

  function updatePalmGroup(entry, t) {
    if (!entry || !entry.mesh) return;
    const n = entry.mesh.count;
    if (n <= 0) return;
    const data = entry.data;
    for (let i = 0; i < n; i++) {
      const d = data[i];
      const swayX = Math.sin(t * 0.9 + d.phase) * d.amp * 0.6;
      const swayZ = Math.sin(t * 1.25 + d.phase * 1.4) * d.amp;
      _e.set(swayX, d.ry, swayZ, 'YXZ');
      _q.setFromEuler(_e);
      _v.set(d.x, d.y, d.z);
      _s.set(d.sx, d.sy, d.sx);
      entry.mesh.setMatrixAt(i, _m4.compose(_v, _q, _s));
    }
    entry.mesh.instanceMatrix.needsUpdate = true;
  }

  function update(dt, camera, playerPos) {
    let d = dt;
    if (!(d > 0)) d = 0;
    else if (d > 0.1) d = 0.1;
    time += d;
    const t = time;

    // water
    anim.oceanUniforms.uTime.value = t;
    if (anim.skyUniforms) {
      anim.skyUniforms.uTime.value = t;
      if (fog && fog.isFogExp2) {
        anim.skyUniforms.uFogColor.value.copy(fog.color);
        anim.oceanUniforms.uFog.value.copy(fog.color);
        anim.oceanUniforms.uFogDensity.value = Math.max(fog.density * 1.35, 0.0016);
      }
    }
    if (camera) {
      anim.sky.position.copy(camera.position);
      if (anim.sunSprite) {
        anim.sunSprite.position.copy(camera.position).addScaledVector(SUN_DIR, 80);
      }
    }

    // palms
    updatePalmGroup(anim.palmTall, t);
    updatePalmGroup(anim.palmFan, t);

    // ferris wheel + upright gondolas
    const wheel = anim.wheel;
    if (wheel) {
      anim.wheelAngle = (anim.wheelAngle + d * 0.13) % TAU;
      wheel.rotation.x = anim.wheelAngle;
      const g = anim.gondolas;
      if (g) {
        const c = anim.gondolaCenter;
        const R = anim.gondolaRadius;
        const l = g.count;
        for (let i = 0; i < l; i++) {
          const a = anim.wheelAngle + (i / l) * TAU;
          const swing = Math.sin(t * 1.3 + i * 0.9) * 0.045;
          _e.set(swing, 0, 0, 'YXZ');
          _q.setFromEuler(_e);
          _v.set(c.x, c.y + Math.cos(a) * R, c.z + Math.sin(a) * R);
          _s.set(1, 1, 1);
          g.setMatrixAt(i, _m4.compose(_v, _q, _s));
        }
        g.instanceMatrix.needsUpdate = true;
      }
    }

    // clouds drift + billboard
    if (anim.clouds) {
      const mesh = anim.clouds;
      const n = mesh.count;
      const cx = camera ? camera.position.x : 0;
      const cz = camera ? camera.position.z : 0;
      const data = anim.cloudData;
      for (let i = 0; i < n; i++) {
        const cd = data[i];
        const px = cd.x + Math.sin(t * 0.035 + cd.phase) * 26;
        const yaw = Math.atan2(cx - px, cz - cd.z);
        _e.set(0, yaw, 0);
        _q.setFromEuler(_e);
        _v.set(px, cd.y, cd.z);
        _s.set(cd.w, cd.h, 1);
        mesh.setMatrixAt(i, _m4.compose(_v, _q, _s));
      }
      mesh.instanceMatrix.needsUpdate = true;
    }

    // gulls
    if (anim.gulls) {
      const mesh = anim.gulls;
      const n = mesh.count;
      const data = anim.gullData;
      for (let i = 0; i < n; i++) {
        const g = data[i];
        const ang = t * g.speed + g.phase;
        const px = g.cx + Math.cos(ang) * g.r;
        const pz = g.cz + Math.sin(ang) * g.r;
        const py = g.y + Math.sin(t * 0.8 + g.phase) * 1.5;
        _e.set(Math.sin(ang * 1.7) * 0.2, -ang, Math.sin(t * 1.1 + g.phase) * 0.3, 'YXZ');
        _q.setFromEuler(_e);
        _v.set(px, py, pz);
        const flap = 1 + Math.sin(t * 6.5 + g.phase) * 0.14;
        _s.set(g.s, g.s * flap, g.s);
        mesh.setMatrixAt(i, _m4.compose(_v, _q, _s));
      }
      mesh.instanceMatrix.needsUpdate = true;
    }

    // boats bob
    if (anim.boats) {
      const mesh = anim.boats;
      const n = mesh.count;
      const data = anim.boatData;
      for (let i = 0; i < n; i++) {
        const b = data[i];
        _e.set(Math.sin(t * 0.7 + b.phase) * 0.05, b.ry, Math.cos(t * 0.55 + b.phase) * 0.04, 'YXZ');
        _q.setFromEuler(_e);
        _v.set(b.x, b.baseY + Math.sin(t * 0.85 + b.phase) * 0.1, b.z);
        _s.set(b.s, b.s, b.s);
        mesh.setMatrixAt(i, _m4.compose(_v, _q, _s));
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
    // buoys bob harder
    if (anim.buoys) {
      const mesh = anim.buoys;
      const n = mesh.count;
      const data = anim.buoyData;
      for (let i = 0; i < n; i++) {
        const b = data[i];
        _e.set(Math.sin(t * 1.1 + b.phase) * 0.14, b.phase, Math.cos(t * 0.9 + b.phase) * 0.12, 'YXZ');
        _q.setFromEuler(_e);
        _v.set(b.x, -0.16 + Math.sin(t * 1.05 + b.phase) * 0.14, b.z);
        _s.set(b.s, b.s, b.s);
        mesh.setMatrixAt(i, _m4.compose(_v, _q, _s));
      }
      mesh.instanceMatrix.needsUpdate = true;
    }

    // flags ripple
    if (anim.flags) {
      const mesh = anim.flags;
      const n = mesh.count;
      const data = anim.flagData;
      for (let i = 0; i < n; i++) {
        const f = data[i];
        _e.set(Math.sin(t * 2.4 + f.phase) * 0.18, f.ry + Math.sin(t * 1.6 + f.phase) * 0.22, 0, 'YXZ');
        _q.setFromEuler(_e);
        _v.set(f.x, f.y + Math.sin(t * 2.1 + f.phase) * 0.06, f.z);
        _s.set(f.scale, f.scale, f.scale);
        mesh.setMatrixAt(i, _m4.compose(_v, _q, _s));
      }
      mesh.instanceMatrix.needsUpdate = true;
    }

    // The Perch beacon pulse
    const bp = anim.beaconParts;
    if (bp) {
      const pulse = 0.5 + 0.5 * Math.sin(t * 2.0);
      bp.beamMat.opacity = 0.12 + pulse * 0.08;
      bp.innerMat.opacity = 0.18 + pulse * 0.12;
      bp.coreMat.opacity = 0.7 + pulse * 0.3;
      const s = 1 + Math.sin(t * 2.0) * 0.14;
      bp.core.scale.setScalar(s);
      bp.core.position.y = 2.6 + Math.sin(t * 1.4) * 0.18;
      bp.ringMat.opacity = 0.5 + pulse * 0.4;
      bp.ring.scale.setScalar(1 + Math.sin(t * 2.0 + 0.6) * 0.09);
      bp.ring.rotation.y = t * 0.7;
    }
  }

  // ------------------------------------------------------------------
  // Quality switch
  // ------------------------------------------------------------------
  let currentQuality = high ? 'high' : 'low';
  function setQuality(q) {
    const hi = q !== 'low';
    currentQuality = hi ? 'high' : 'low';

    if (meshes.fine) meshes.fine.visible = hi;
    for (const key of ['city0', 'city1', 'city2', 'back', 'structure']) {
      if (meshes[key]) meshes[key].castShadow = hi;
    }
    if (meshes.props) meshes.props.castShadow = hi;
    if (anim.palmTall && anim.palmTall.mesh) anim.palmTall.mesh.castShadow = hi;
    if (anim.palmFan && anim.palmFan.mesh) anim.palmFan.mesh.castShadow = hi;
    if (anim.gondolas) anim.gondolas.castShadow = hi;
    if (anim.sunSprite) anim.sunSprite.visible = hi;

    if (ctx.sun) {
      ctx.sun.castShadow = hi;
      const size = hi ? 2048 : 1024;
      if (ctx.sun.shadow.mapSize.x !== size) {
        ctx.sun.shadow.mapSize.set(size, size);
        if (ctx.sun.shadow.map) {
          ctx.sun.shadow.map.dispose();
          ctx.sun.shadow.map = null;
        }
      }
    }

    // thin out instanced props on low
    const thin = (mesh, full, ratio) => {
      if (!mesh) return;
      mesh.count = hi ? full : Math.max(1, Math.floor(full * ratio));
    };
    if (anim.palmTall) anim.palmTall.mesh.count = hi ? anim.palmTall.full : Math.floor(anim.palmTall.full * 0.7);
    if (anim.palmFan) anim.palmFan.mesh.count = hi ? anim.palmFan.full : Math.floor(anim.palmFan.full * 0.7);
    thin(anim.gulls, anim.gullFull, 0.45);
    thin(anim.boats, anim.boatFull, 0.6);
    thin(anim.buoys, anim.buoyFull, 0.55);
    thin(anim.clouds, anim.cloudFull, 0.55);
    thin(anim.flags, anim.flagFull, 0.6);
    if (anim.oceanUniforms) anim.oceanUniforms.uSparkle.value = hi ? 1.0 : 0.55;
  }

  setQuality(currentQuality);

  const env = {
    group,
    colliders: ctx.colliders,
    circles: ctx.circles,
    // extra convenience (not in the original contract): playable extents
    bounds: { xMin: -540, xMax: 540, zMin: -68, zMax: 44 },
    road: ROAD,
    sideStreets: SIDE_STREETS.map((x) => ({ x, width: 14, zMin: -62, zMax: -13 })),
    start: { x: -12, z: 3.6, heading: PI / 2 },
    safehouse: { x: -70, z: -20, radius: 9 },
    pier: { x: WORLD.pierX, zMin: WORLD.pierZMin, zMax: WORLD.pierZMax },
    featherSpots: buildFeatherSpots(),
    npcSpawns: buildNpcSpawns(rng),
    sun: ctx.sun,
    hemi: ctx.hemi,
    update,
    setQuality,
  };

  return env;
}
