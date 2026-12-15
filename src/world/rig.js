/**
 * PELICAN VICE — procedural pelican rider + bicycle rigs.
 *
 * One ES module, zero external assets. Everything is built from merged low-poly
 * primitives with baked vertex colours, so a full rider+bike costs a handful of
 * draw calls and every rig instance shares its geometry cache.
 *
 * Coordinate law (see docs/CONTRACT.md):
 *   - group origin = ground, between the wheels.
 *   - local forward = +Z.  Root sets group.rotation.y = heading.
 *   - units are metres. wheels r≈0.42, wheelbase≈1.35, saddle y≈0.95,
 *     rider head top ≈ 2.45 m on the cruiser (total silhouette ≈ 2.5 m).
 *
 * Public API:
 *   RIDER_STYLES, BIKE_STYLES, RIG_DIMENSIONS
 *   createRiderBike({ bikeId, style, isPlayer }) -> rig
 *   createBikeProp(bikeId) -> { group, parts }
 *   animateRig(rig, s)
 *
 * animateRig is allocation-free: all scratch vectors/quaternions are module
 * level and all per-rig animation state lives in rig._anim.
 */

import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Palette (contract values + a few authored tints)
// ---------------------------------------------------------------------------
const C = {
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
  white: 0xf8f3e7,
  ink: 0x0e1622,
  chrome: 0xdce3ea,
  gold: 0xe8b84b,
  goldDeep: 0xb98a2e,
  orange: 0xff8a3d,
  orangeDeep: 0xe8722f,
  pinkSkin: 0xffa274,
  rubber: 0x24262e,
  tireSide: 0xf4e8cf,
  lens: 0x122b33,
  straw: 0xe8cd8c,
  wood: 0xb9834f,
  woodDark: 0x8c5e35,
  pearl: 0xfff6dd,
  steel: 0x9aa7b4,
  deepTeal: 0x14766e,
};

// ---------------------------------------------------------------------------
// Cast — eight pelicans with real silhouettes and swagger.
// jacket/beak/accent are the contract fields; the rest is authored detail that
// the rig builder reads. Add fields freely, never remove the first four.
// ---------------------------------------------------------------------------
export const RIDER_STYLES = {
  player: {
    label: 'Marlon “The Beak” Vega',
    jacket: 0x1fa79b, beak: 0xff8a3d, accent: 0xffcb6b,
    head: 0xfff6e4, crest: 0xf2ddba, pouch: 0xff7e52, pants: 0x1b2942,
    cap: 0x14233d, capBrim: 0xff6b5a, band: 0xc9a7eb, lens: 0x0f2a33,
    metal: 0xe8b84b, feet: 0xffa24d,
    hat: 'capBack', glasses: 'aviator',
    chain: true, brow: 0.30,
    bulk: 1.0, belly: 1.0, neckLen: 1.0, headSize: 1.0, legLen: 1.0, armLen: 1.0,
  },
  gus: {
    label: 'Gus Gullet',
    jacket: 0xff6b5a, beak: 0xf29b4a, accent: 0x9be8c4,
    head: 0xf6e7d2, crest: 0xe8d3ae, pouch: 0xff8a5c, pants: 0xf3d3a2,
    cap: 0xe8cd8c, capBrim: 0x2ed8c8, band: 0x2ed8c8, lens: 0x3a2e4f,
    metal: 0xdce3ea, feet: 0xf29b4a,
    hat: 'sun', glasses: 'shades',
    chain: false, mustache: true, pattern: true, brow: 0.15,
    bulk: 1.16, belly: 1.22, neckLen: 0.88, headSize: 1.04, legLen: 1.0, armLen: 1.0,
  },
  pouchette: {
    label: 'Pouchette La Rue',
    jacket: 0xc9a7eb, beak: 0xff9e6b, accent: 0xff4f9a,
    head: 0xfff1e2, crest: 0xf3d9c4, pouch: 0xff7e8f, pants: 0x4b3560,
    cap: 0xc9a7eb, capBrim: 0xff4f9a, band: 0xff4f9a, lens: 0x5a2340,
    metal: 0xe8b84b, feet: 0xffb08a,
    hat: 'none', glasses: 'shades',
    fanny: true, earrings: true, lashes: true, brow: 0.10,
    bulk: 0.92, belly: 0.94, neckLen: 1.02, headSize: 0.95, legLen: 1.0, armLen: 0.98,
  },
  steve: {
    label: 'Steve Skimmer',
    jacket: 0x9be8c4, beak: 0xffa24d, accent: 0x2ed8c8,
    head: 0xf2ead9, crest: 0xd8c8a8, pouch: 0xff8a5f, pants: 0x4a5568,
    cap: 0x9be8c4, capBrim: 0x2ed8c8, band: 0x2ed8c8, lens: 0x1c3b45,
    metal: 0xdce3ea, feet: 0xffa24d,
    hat: 'headband', glasses: 'round',
    chain: false, brow: 0.25, crestSpike: true,
    bulk: 1.0, belly: 0.95, neckLen: 1.12, headSize: 0.98, legLen: 1.02, armLen: 1.04,
  },
  mimi: {
    label: 'Mimi Marlin',
    jacket: 0xff4f9a, beak: 0xffb07a, accent: 0xffcb6b,
    head: 0xfff1e6, crest: 0xf6d9be, pouch: 0xff8fa0, pants: 0xc9a7eb,
    cap: 0xe8cd8c, capBrim: 0xff4f9a, band: 0xff4f9a, lens: 0x5a2340,
    metal: 0xe8b84b, feet: 0xffb08a,
    hat: 'sun', glasses: 'none',
    pearls: true, earrings: true, lashes: true, brow: 0.05,
    bulk: 0.90, belly: 0.90, neckLen: 1.06, headSize: 0.94, legLen: 0.99, armLen: 0.97,
  },
  cop: {
    label: 'Officer Beakley',
    jacket: 0x14233d, beak: 0xf0a050, accent: 0x2ed8c8,
    head: 0xf6e7d2, crest: 0xe4d0b0, pouch: 0xe08a5a, pants: 0x14233d,
    cap: 0x14233d, capBrim: 0x0e1622, band: 0x2ed8c8, lens: 0x0f2a33,
    metal: 0xe8b84b, feet: 0xf0a050,
    hat: 'patrol', glasses: 'aviator',
    badge: true, radio: true, mustache: true, brow: 0.50,
    bulk: 1.08, belly: 1.04, neckLen: 0.96, headSize: 1.0, legLen: 1.0, armLen: 1.0,
  },
  racer: {
    label: 'Rico Velo',
    jacket: 0x2ed8c8, beak: 0xffb347, accent: 0xff6b5a,
    head: 0xfaf0dc, crest: 0xffd9a0, pouch: 0xffa56b, pants: 0x14233d,
    cap: 0xff6b5a, capBrim: 0xff6b5a, band: 0xff6b5a, lens: 0x1a2e38,
    metal: 0xdce3ea, feet: 0xffb347,
    hat: 'headband', glasses: 'sport',
    chain: false, stripe: true, numberPlate: true, brow: 0.55,
    bulk: 0.88, belly: 0.90, neckLen: 1.12, headSize: 0.96, legLen: 1.04, armLen: 1.02,
  },
  tourist: {
    label: 'Brenda Sunhat',
    jacket: 0xffcb6b, beak: 0xff9a4d, accent: 0xff4f9a,
    head: 0xf6ebd8, crest: 0xead4b4, pouch: 0xff8a6b, pants: 0x9be8c4,
    cap: 0xe8cd8c, capBrim: 0x2ed8c8, band: 0x2ed8c8, lens: 0x4a2e5c,
    metal: 0xdce3ea, feet: 0xff9a4d,
    hat: 'sun', glasses: 'shades',
    camera: true, fanny: true, socks: true, mustache: true, brow: 0.20,
    bulk: 1.06, belly: 1.12, neckLen: 0.94, headSize: 1.0, legLen: 1.0, armLen: 1.0,
  },
};

// ---------------------------------------------------------------------------
// Bicycles — six genuinely different silhouettes.
// BIKES holds geometry dimensions; BIKE_STYLES is the tiny public HUD table.
// ---------------------------------------------------------------------------
export const BIKE_STYLES = {
  bomber: { label: 'Sunset Cruiser', color: 0xff6b5a },
  fixie: { label: 'Track Rat', color: 0x2ed8c8 },
  tank: { label: 'Cargo Brute', color: 0x9be8c4 },
  tandem: { label: 'Double Trouble', color: 0xff4f9a },
  goldwing: { label: 'Goldwing', color: 0xe8b84b },
  cop: { label: 'Pelican Patrol', color: 0xf8f3e7 },
};

const BIKES = {
  bomber: {
    id: 'bomber', wheelR: 0.42, rearR: 0.42, wb: 1.38,
    bb: { y: 0.35, z: -0.04 }, crankR: 0.16,
    saddle: { y: 0.96, z: -0.40 },
    bar: { y: 1.19, z: 0.42, w: 0.74, type: 'swept' },
    head: { y: 0.58, z: 0.46 }, headTube: 0.34,
    torsoLean: 0.18, tireTube: 0.058, spokes: 10,
    col: { frame: C.coral, frame2: C.cream, accent: C.aqua, rim: C.chrome, tire: C.rubber, tireAccent: C.cream, seat: C.cream, grip: C.navy, fender: C.chrome },
    fenders: true, whitewall: true, chainguard: true, tailLight: true,
  },
  fixie: {
    id: 'fixie', wheelR: 0.42, rearR: 0.42, wb: 1.24,
    bb: { y: 0.36, z: -0.02 }, crankR: 0.15,
    saddle: { y: 0.98, z: -0.36 },
    bar: { y: 1.02, z: 0.48, w: 0.44, type: 'drop' },
    head: { y: 0.58, z: 0.44 }, headTube: 0.30,
    torsoLean: 0.42, tireTube: 0.045, spokes: 8,
    col: { frame: C.mint, frame2: C.cream, accent: C.aqua, rim: C.aqua, tire: C.rubber, tireAccent: C.aqua, seat: C.navy, grip: C.navy, fender: C.aqua },
    fenders: false, whitewall: false, chainguard: false, discRear: true, track: true, tailLight: true,
  },
  tank: {
    id: 'tank', wheelR: 0.44, rearR: 0.44, wb: 1.55,
    bb: { y: 0.36, z: -0.12 }, crankR: 0.17,
    saddle: { y: 0.92, z: -0.44 },
    bar: { y: 1.22, z: 0.40, w: 0.88, type: 'wide' },
    head: { y: 0.62, z: 0.50 }, headTube: 0.32,
    torsoLean: 0.10, tireTube: 0.085, spokes: 12,
    col: { frame: C.mint, frame2: C.sand, accent: C.coral, rim: C.chrome, tire: C.rubber, tireAccent: C.cream, seat: C.wood, grip: C.coral, fender: C.sand },
    fenders: true, whitewall: true, chainguard: true, tread: true, frontBasket: true, rearCrate: true, tailLight: true,
  },
  tandem: {
    id: 'tandem', wheelR: 0.42, rearR: 0.42, wb: 1.95,
    bb: { y: 0.36, z: 0.04 }, crank2: { y: 0.36, z: -0.58 }, crankR: 0.16,
    saddle: { y: 0.97, z: 0.10 }, saddle2: { y: 0.97, z: -0.50 },
    bar: { y: 1.20, z: 0.64, w: 0.70, type: 'upright' },
    head: { y: 0.60, z: 0.70 }, headTube: 0.32,
    torsoLean: 0.20, tireTube: 0.05, spokes: 10,
    col: { frame: C.flamingo, frame2: C.cream, accent: C.sun, rim: C.chrome, tire: C.rubber, tireAccent: C.cream, seat: C.navy, grip: C.navy, fender: C.cream },
    fenders: true, whitewall: true, chainguard: false, tandem: true, tailLight: true,
  },
  goldwing: {
    id: 'goldwing', wheelR: 0.34, rearR: 0.46, wb: 1.62,
    bb: { y: 0.32, z: -0.14 }, crankR: 0.15,
    saddle: { y: 0.84, z: -0.56 },
    bar: { y: 1.46, z: 0.10, w: 0.76, type: 'ape' },
    head: { y: 0.56, z: 0.42 }, headTube: 0.46,
    torsoLean: -0.10, tireTube: 0.06, rearTube: 0.075, spokes: 8,
    col: { frame: C.gold, frame2: C.goldDeep, accent: C.cream, rim: C.gold, tire: C.rubber, tireAccent: C.cream, seat: C.cream, grip: C.cream, fender: C.gold },
    fenders: true, whitewall: true, chainguard: true, rakeFork: true, sissyBar: true, tailLight: true,
  },
  cop: {
    id: 'cop', wheelR: 0.42, rearR: 0.42, wb: 1.34,
    bb: { y: 0.36, z: -0.05 }, crankR: 0.16,
    saddle: { y: 1.0, z: -0.38 },
    bar: { y: 1.22, z: 0.40, w: 0.70, type: 'upright' },
    head: { y: 0.62, z: 0.44 }, headTube: 0.32,
    torsoLean: 0.14, tireTube: 0.055, spokes: 10,
    col: { frame: C.white, frame2: C.navy, accent: C.aqua, rim: C.navy, tire: C.rubber, tireAccent: C.cream, seat: C.navy, grip: C.navy, fender: C.white },
    fenders: true, whitewall: true, chainguard: true, lightbar: true, panniers: true, radioBox: true, tailLight: true,
  },
};

// ---------------------------------------------------------------------------
// Scratch — module level, reused by every rig. Never allocate in animateRig.
// ---------------------------------------------------------------------------
const UP = new THREE.Vector3(0, 1, 0);
const DOWN = new THREE.Vector3(0, -1, 0);
const AXIS_X = new THREE.Vector3(1, 0, 0);
const AXIS_Y = new THREE.Vector3(0, 1, 0);
const AXIS_Z = new THREE.Vector3(0, 0, 1);
const IDENTITY = new THREE.Matrix4();
const _v1 = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _v3 = new THREE.Vector3();
const _v4 = new THREE.Vector3();
const _v5 = new THREE.Vector3();
const _v6 = new THREE.Vector3();
const _q1 = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _q3 = new THREE.Quaternion();
const _qInv = new THREE.Quaternion();

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => {
  t = clamp(t, 0, 1);
  return t * t * (3 - 2 * t);
};
const num = (v, d) => (typeof v === 'number' && Number.isFinite(v) ? v : d);

// ---------------------------------------------------------------------------
// Geometry cache. Every primitive is created once and shared by all rigs.
// ---------------------------------------------------------------------------
const _geoCache = new Map();
function geoFor(key, make) {
  let g = _geoCache.get(key);
  if (!g) {
    g = make();
    _geoCache.set(key, g);
  }
  return g;
}
const gBox = (w, h, d) => geoFor('b:' + w + ':' + h + ':' + d, () => new THREE.BoxGeometry(w, h, d));
const gCyl = (rt, rb, h, seg, open) =>
  geoFor('c:' + rt + ':' + rb + ':' + h + ':' + seg + ':' + !!open, () =>
    new THREE.CylinderGeometry(rt, rb, h, seg || 8, 1, !!open));
const gSph = (r, w, h, phiLen, thetaLen) =>
  geoFor('s:' + r + ':' + w + ':' + h + ':' + (phiLen || 6.283) + ':' + (thetaLen || 3.1416), () =>
    new THREE.SphereGeometry(r, w || 12, h || 8, 0, phiLen === undefined ? Math.PI * 2 : phiLen, 0, thetaLen === undefined ? Math.PI : thetaLen));
const gHalf = (r, w, h) => geoFor('h:' + r + ':' + w + ':' + h, () => new THREE.SphereGeometry(r, w || 12, h || 5, 0, Math.PI * 2, 0, Math.PI * 0.5));
const gTor = (r, tube, rad, tub, arc) =>
  geoFor('t:' + r + ':' + tube + ':' + rad + ':' + tub + ':' + (arc === undefined ? 6.2832 : arc), () =>
    new THREE.TorusGeometry(r, tube, rad || 6, tub || 16, arc === undefined ? Math.PI * 2 : arc));
const gCone = (r, h, seg) => geoFor('n:' + r + ':' + h + ':' + seg, () => new THREE.ConeGeometry(r, h, seg || 6));
const gUnitCyl = (rad) => geoFor('uc:' + rad, () => new THREE.CylinderGeometry(1, 1, 1, rad || 6, 1, false));

// A generalised sweep: rings follow a polyline with per-section elliptical radii.
// Used for torso / neck / beak / pouch / fenders / chains / custom beaks.
function buildSweep(pts, radial, cacheKey) {
  return geoFor('sw:' + cacheKey, () => {
    const n = pts.length;
    const R = radial || 8;
    const positions = new Float32Array(n * R * 3);
    const t = new THREE.Vector3();
    const ref = new THREE.Vector3();
    const right = new THREE.Vector3();
    const up = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const p = pts[i];
      const p0 = pts[i === 0 ? 0 : i - 1];
      const p1 = pts[i === n - 1 ? n - 1 : i + 1];
      t.set(p1.x - p0.x, p1.y - p0.y, p1.z - p0.z);
      if (t.lengthSq() < 1e-9) t.set(0, 1, 0);
      t.normalize();
      if (Math.abs(t.y) > 0.9) ref.set(0, 0, 1);
      else ref.set(0, 1, 0);
      right.crossVectors(ref, t).normalize();
      up.crossVectors(t, right).normalize();
      for (let j = 0; j < R; j++) {
        const a = (j / R) * Math.PI * 2;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const vi = (i * R + j) * 3;
        positions[vi] = p.x + right.x * ca * p.rx + up.x * sa * p.ry;
        positions[vi + 1] = p.y + right.y * ca * p.rx + up.y * sa * p.ry;
        positions[vi + 2] = p.z + right.z * ca * p.rx + up.z * sa * p.ry;
      }
    }
    const index = [];
    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < R; j++) {
        const j2 = (j + 1) % R;
        const a = i * R + j;
        const b = i * R + j2;
        const c = (i + 1) * R + j;
        const d = (i + 1) * R + j2;
        index.push(a, b, c, b, d, c);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setIndex(index);
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    return geo;
  });
}

// ---------------------------------------------------------------------------
// Vertex-colour merging: the core of the low draw-call budget.
// parts: [BufferGeometry, colorHex, Matrix4|null]
// ---------------------------------------------------------------------------
const _nm = new THREE.Matrix3();
const _mc = new THREE.Color();
const _mp = new THREE.Vector3();
const _mn = new THREE.Vector3();

function mergeColored(parts) {
  let vcount = 0;
  let icount = 0;
  for (let i = 0; i < parts.length; i++) {
    const geo = parts[i][0];
    const pos = geo.attributes.position;
    vcount += pos.count;
    const idx = geo.index;
    icount += idx ? idx.count : pos.count;
  }
  const positions = new Float32Array(vcount * 3);
  const normals = new Float32Array(vcount * 3);
  const colors = new Float32Array(vcount * 3);
  const indices = vcount > 65535 ? new Uint32Array(icount) : new Uint16Array(icount);
  let vo = 0;
  let io = 0;
  for (let i = 0; i < parts.length; i++) {
    const geo = parts[i][0];
    const colorHex = parts[i][1];
    const mat = parts[i][2] || IDENTITY;
    const pos = geo.attributes.position;
    const nor = geo.attributes.normal;
    _nm.getNormalMatrix(mat);
    _mc.setHex(colorHex);
    const cr = _mc.r;
    const cg = _mc.g;
    const cb = _mc.b;
    for (let v = 0; v < pos.count; v++) {
      _mp.fromBufferAttribute(pos, v).applyMatrix4(mat);
      const o = (vo + v) * 3;
      positions[o] = _mp.x;
      positions[o + 1] = _mp.y;
      positions[o + 2] = _mp.z;
      if (nor) {
        _mn.fromBufferAttribute(nor, v).applyMatrix3(_nm).normalize();
        normals[o] = _mn.x;
        normals[o + 1] = _mn.y;
        normals[o + 2] = _mn.z;
      } else {
        normals[o] = 0;
        normals[o + 1] = 1;
        normals[o + 2] = 0;
      }
      colors[o] = cr;
      colors[o + 1] = cg;
      colors[o + 2] = cb;
    }
    const flip = mat.determinant() < 0;
    if (geo.index) {
      const arr = geo.index.array;
      for (let t = 0; t < arr.length; t += 3) {
        const a = arr[t] + vo;
        const b = arr[t + 1] + vo;
        const c = arr[t + 2] + vo;
        if (flip) {
          indices[io++] = a;
          indices[io++] = c;
          indices[io++] = b;
        } else {
          indices[io++] = a;
          indices[io++] = b;
          indices[io++] = c;
        }
      }
    } else {
      for (let v = 0; v < pos.count; v += 3) {
        const a = v + vo;
        if (flip) {
          indices[io++] = a;
          indices[io++] = a + 2;
          indices[io++] = a + 1;
        } else {
          indices[io++] = a;
          indices[io++] = a + 1;
          indices[io++] = a + 2;
        }
      }
    }
    vo += pos.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  out.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  out.setIndex(new THREE.BufferAttribute(indices, 1));
  out.computeBoundingSphere();
  return out;
}

// Cache merged geometry by a string key so all rig instances share buffers.
const _mergedCache = new Map();
function cachedMerged(key, build) {
  let g = _mergedCache.get(key);
  if (!g) {
    g = mergeColored(build());
    _mergedCache.set(key, g);
  }
  return g;
}

// ---------------------------------------------------------------------------
// Materials. Two vertex-coloured standards cover most of the art; rubber and
// glass are specials, emissive bits are cheap MeshStandardMaterial glows.
// ---------------------------------------------------------------------------
const MAT = {
  matte: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0.04 }),
  shiny: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.30, metalness: 0.42 }),
  rubber: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0.02 }),
  glass: new THREE.MeshStandardMaterial({ color: C.lens, roughness: 0.12, metalness: 0.30, emissive: 0x123c44, emissiveIntensity: 0.35 }),
};

const _emissiveCache = new Map();
function emissiveMat(color, intensity) {
  const key = color + ':' + intensity;
  let m = _emissiveCache.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color: 0x101010,
      roughness: 0.4,
      metalness: 0.0,
      emissive: color,
      emissiveIntensity: intensity,
    });
    _emissiveCache.set(key, m);
  }
  return m;
}

// meshes created for a rig — castShadow everywhere, no receiveShadow cost.
function addMesh(parent, geo, mat, name) {
  const m = new THREE.Mesh(geo, mat);
  if (name) m.name = name;
  m.castShadow = true;
  m.receiveShadow = false;
  parent.add(m);
  return m;
}

// A little transform helper for build-time piece placement only.
function M(x, y, z, rx, ry, rz, sx, sy, sz) {
  const m = new THREE.Matrix4();
  _q1.setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0, 'XYZ'));
  m.compose(
    _v1.set(x || 0, y || 0, z || 0),
    _q1,
    _v2.set(sx === undefined ? 1 : sx, sy === undefined ? 1 : sy, sz === undefined ? 1 : sz)
  );
  return m;
}

// Push a piece into a vertex-colour part list.
function P(list, geo, color, x, y, z, rx, ry, rz, sx, sy, sz) {
  list.push([geo, color, M(x, y, z, rx, ry, rz, sx, sy, sz)]);
}

// Straight tube (frame tubes, chains, straps) between two points.
const _tubeA = new THREE.Vector3();
const _tubeB = new THREE.Vector3();
const _tubeQ = new THREE.Quaternion();
const _tubeM = new THREE.Matrix4();
function tube(list, color, ax, ay, az, bx, by, bz, r, radial) {
  _tubeA.set(bx - ax, by - ay, bz - az);
  const len = _tubeA.length() || 0.001;
  _tubeA.multiplyScalar(1 / len);
  _tubeQ.setFromUnitVectors(AXIS_Y, _tubeA);
  _tubeB.set((ax + bx) * 0.5, (ay + by) * 0.5, (az + bz) * 0.5);
  _tubeM.compose(_tubeB, _tubeQ, _v1.set(r, len, r));
  list.push([gUnitCyl(radial || 6), color, _tubeM.clone()]);
}

// ---------------------------------------------------------------------------
// Small authored shape helpers (feather, webbed foot) + colour shade utility
// ---------------------------------------------------------------------------
const _shadeColor = new THREE.Color();
function shade(hex, k) {
  _shadeColor.setHex(hex).multiplyScalar(k);
  return _shadeColor.getHex();
}

// A tapered low-poly feather pointing along +Y from its base.
function gFeather(len, w, key) {
  return buildSweep(
    [
      { x: 0, y: 0, z: 0, rx: w, ry: w * 0.30 },
      { x: 0, y: len * 0.35, z: 0, rx: w * 0.92, ry: w * 0.27 },
      { x: 0, y: len * 0.72, z: 0, rx: w * 0.60, ry: w * 0.18 },
      { x: 0, y: len, z: 0, rx: w * 0.10, ry: w * 0.06 },
    ],
    6,
    'feather:' + key
  );
}

// Webbed pelican foot: three toes, webbing between, flat sole pointing +Z.
function gFoot() {
  return geoFor('foot:v1', () => {
    const s = new THREE.Shape();
    s.moveTo(-0.058, -0.05);
    s.lineTo(-0.095, 0.05);
    s.quadraticCurveTo(-0.108, 0.16, -0.088, 0.215);
    s.quadraticCurveTo(-0.055, 0.19, -0.045, 0.15);
    s.quadraticCurveTo(-0.035, 0.20, 0, 0.25);
    s.quadraticCurveTo(0.035, 0.20, 0.045, 0.15);
    s.quadraticCurveTo(0.055, 0.19, 0.088, 0.215);
    s.quadraticCurveTo(0.108, 0.16, 0.095, 0.05);
    s.lineTo(0.058, -0.05);
    s.quadraticCurveTo(0, -0.078, -0.058, -0.05);
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.032, bevelEnabled: false, curveSegments: 3, steps: 1 });
    geo.rotateX(Math.PI / 2);
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
    return geo;
  });
}

// ---------------------------------------------------------------------------
// Rider geometry set — built once per style and shared by every instance.
// Pieces are authored in parent-local space (torso origin = hip, head origin =
// neck top, limbs extend along -Y, foot origin = ankle).
// ---------------------------------------------------------------------------
function riderGeoSet(S, key, isPlayer) {
  const h = S.headSize;
  const bulk = S.bulk;
  const belly = S.belly;
  const browCol = shade(S.crest, 0.55);
  const beakGeoKey = key + ':beak';
  const pouchGeoKey = key + ':pouch';

  // --- head: skull, crest, eyes, brows, glasses, hats, earrings ----------
  const hMatte = [];
  const hShiny = [];
  const hLens = [];
  const hPupil = [];

  P(hMatte, gSph(0.22 * h, 14, 10), S.head, 0, 0.10 * h, 0.03 * h, 0, 0, 0, 0.98, 1.0, 1.06);
  P(hMatte, gSph(0.15 * h, 10, 7), S.head, 0, 0.0, 0.10 * h, 0, 0, 0, 1.0, 0.72, 0.92);
  P(hMatte, gSph(0.10 * h, 10, 6), shade(S.head, 1.04), 0, 0.21 * h, -0.03 * h, 0, 0, 0, 1.0, 0.7, 0.95);

  const crestN = S.crestSpike ? 4 : 3;
  for (let i = 0; i < crestN; i++) {
    const sp = i - (crestN - 1) * 0.5;
    P(
      hMatte, gFeather(0.20 * h, 0.034 * h, 'crest' + crestN), S.crest,
      sp * 0.058 * h, 0.24 * h, -0.10 * h,
      -0.92 - Math.abs(sp) * 0.10, 0, sp * 0.30, 1, 1, 1
    );
  }
  // eye whites
  P(hMatte, gSph(0.062 * h, 10, 8), C.white, 0.135 * h, 0.155 * h, 0.185 * h, 0, 0, 0, 1, 1.06, 0.9);
  P(hMatte, gSph(0.062 * h, 10, 8), C.white, -0.135 * h, 0.155 * h, 0.185 * h, 0, 0, 0, 1, 1.06, 0.9);
  // pupils + highlights (separate mesh so they can dart around)
  P(hPupil, gSph(0.027 * h, 8, 6), C.ink, 0.142 * h, 0.152 * h, 0.238 * h, 0, 0, 0, 1, 1, 0.7);
  P(hPupil, gSph(0.027 * h, 8, 6), C.ink, -0.142 * h, 0.152 * h, 0.238 * h, 0, 0, 0, 1, 1, 0.7);
  P(hPupil, gSph(0.0085 * h, 6, 4), C.white, 0.151 * h, 0.166 * h, 0.259 * h, 0, 0, 0, 1, 1, 1);
  P(hPupil, gSph(0.0085 * h, 6, 4), C.white, -0.151 * h, 0.166 * h, 0.259 * h, 0, 0, 0, 1, 1, 1);
  // expressive brows
  P(hMatte, gBox(0.115 * h, 0.026 * h, 0.05 * h), browCol, 0.135 * h, 0.218 * h, 0.185 * h, 0.14, 0, S.brow);
  P(hMatte, gBox(0.115 * h, 0.026 * h, 0.05 * h), browCol, -0.135 * h, 0.218 * h, 0.185 * h, 0.14, 0, -S.brow);

  if (S.lashes) {
    for (let i = 0; i < 3; i++) {
      P(hMatte, gBox(0.036 * h, 0.008 * h, 0.008 * h), C.ink, (0.185 + i * 0.012) * h, (0.192 - i * 0.014) * h, 0.19 * h, 0, 0, 0.5 + i * 0.12);
      P(hMatte, gBox(0.036 * h, 0.008 * h, 0.008 * h), C.ink, (-0.185 - i * 0.012) * h, (0.192 - i * 0.014) * h, 0.19 * h, 0, 0, -0.5 - i * 0.12);
    }
  }
  if (S.mustache) {
    P(hMatte, gBox(0.095 * h, 0.022 * h, 0.03 * h), C.ink, 0.062 * h, -0.02 * h, 0.20 * h, 0, -0.22, 0.34);
    P(hMatte, gBox(0.095 * h, 0.022 * h, 0.03 * h), C.ink, -0.062 * h, -0.02 * h, 0.20 * h, 0, 0.22, -0.34);
  }

  // glasses
  const glasses = S.glasses;
  if (glasses === 'aviator' || glasses === 'round' || glasses === 'shades') {
    const big = glasses === 'shades' ? 1.18 : glasses === 'round' ? 0.9 : 1.05;
    const lr = 0.062 * h * big;
    const lx = 0.136 * h;
    const ly = 0.153 * h;
    const lz = 0.225 * h;
    P(hLens, gSph(lr, 10, 7), S.lens, lx, ly, lz, 0, 0, 0, 1.16, 0.88, 0.42);
    P(hLens, gSph(lr, 10, 7), S.lens, -lx, ly, lz, 0, 0, 0, 1.16, 0.88, 0.42);
    P(hShiny, gTor(lr * 0.98, 0.008 * h, 5, 14), S.metal, lx, ly, lz + 0.004, 0, 0, 0, 1.14, 0.86, 1);
    P(hShiny, gTor(lr * 0.98, 0.008 * h, 5, 14), S.metal, -lx, ly, lz + 0.004, 0, 0, 0, 1.14, 0.86, 1);
    P(hShiny, gBox(0.05 * h, 0.010 * h, 0.012 * h), S.metal, 0, ly + 0.03 * h, lz + 0.002);
    tube(hShiny, S.metal, 0.195 * h, ly + 0.04 * h, lz - 0.02, 0.205 * h, ly + 0.07 * h, 0.08 * h, 0.006 * h, 5);
    tube(hShiny, S.metal, -0.195 * h, ly + 0.04 * h, lz - 0.02, -0.205 * h, ly + 0.07 * h, 0.08 * h, 0.006 * h, 5);
  } else if (glasses === 'sport') {
    P(hLens, gSph(0.11 * h, 12, 7), S.lens, 0, 0.150 * h, 0.212 * h, 0, 0, 0, 1.86, 0.62, 0.38);
    P(hShiny, gBox(0.38 * h, 0.014 * h, 0.02 * h), S.metal, 0, 0.196 * h, 0.216 * h);
    tube(hShiny, S.metal, 0.20 * h, 0.19 * h, 0.20 * h, 0.205 * h, 0.22 * h, 0.06 * h, 0.008 * h, 5);
    tube(hShiny, S.metal, -0.20 * h, 0.19 * h, 0.20 * h, -0.205 * h, 0.22 * h, 0.06 * h, 0.008 * h, 5);
  }

  // head wear
  if (S.hat === 'capBack') {
    P(hMatte, gHalf(0.226 * h, 14, 6), S.cap, 0, 0.158 * h, -0.005 * h, -0.12, 0, 0, 1.04, 0.96, 1.06);
    P(hMatte, gBox(0.265 * h, 0.024 * h, 0.20 * h), S.capBrim, 0, 0.185 * h, -0.205 * h, 0.34, 0, 0);
    P(hMatte, gBox(0.13 * h, 0.018 * h, 0.022 * h), C.cream, 0, 0.168 * h, 0.198 * h, 0.16, 0, 0);
    P(hShiny, gSph(0.014 * h, 6, 4), C.gold, 0, 0.34 * h, -0.01 * h);
  } else if (S.hat === 'sun') {
    P(hMatte, gCyl(0.35 * h, 0.35 * h, 0.022 * h, 16), S.cap, 0, 0.24 * h, 0.0);
    P(hMatte, gHalf(0.185 * h, 14, 6), S.cap, 0, 0.235 * h, 0.0, 0, 0, 0, 1.0, 1.0, 1.0);
    P(hMatte, gCyl(0.194 * h, 0.198 * h, 0.048 * h, 14), S.capBrim, 0, 0.258 * h, 0.0);
    P(hMatte, gSph(0.038 * h, 8, 5), S.band, 0.15 * h, 0.29 * h, 0.06 * h, 0, 0, 0, 1, 0.5, 1);
    P(hMatte, gSph(0.02 * h, 6, 4), S.accent, 0.15 * h, 0.30 * h, 0.06 * h);
  } else if (S.hat === 'patrol') {
    P(hMatte, gCyl(0.198 * h, 0.206 * h, 0.10 * h, 14), S.cap, 0, 0.215 * h, 0.0);
    P(hMatte, gSph(0.202 * h, 12, 6), S.cap, 0, 0.255 * h, 0.0, 0, 0, 0, 1.0, 0.34, 1.0);
    P(hMatte, gBox(0.27 * h, 0.022 * h, 0.15 * h), S.capBrim, 0, 0.182 * h, 0.20 * h, -0.10, 0, 0);
    P(hMatte, gCyl(0.205 * h, 0.205 * h, 0.026 * h, 14), S.band, 0, 0.19 * h, 0.0);
    P(hShiny, gCyl(0.034 * h, 0.034 * h, 0.01 * h, 7), S.metal, 0, 0.205 * h, 0.203 * h, Math.PI / 2, 0, 0);
  } else if (S.hat === 'headband') {
    P(hMatte, gTor(0.206 * h, 0.022 * h, 5, 16), S.band, 0, 0.16 * h, 0.0, Math.PI / 2, 0, 0, 1, 1, 1.04);
    P(hMatte, gBox(0.06 * h, 0.026 * h, 0.03 * h), shade(S.band, 0.8), 0, 0.16 * h, -0.215 * h);
  }
  if (S.earrings) {
    P(hShiny, gTor(0.034 * h, 0.008 * h, 4, 10), S.metal, 0.205 * h, 0.03 * h, 0.04 * h, 0, Math.PI / 2, 0);
    P(hShiny, gTor(0.034 * h, 0.008 * h, 4, 10), S.metal, -0.205 * h, 0.03 * h, 0.04 * h, 0, Math.PI / 2, 0);
  }

  // --- beak + pouch ------------------------------------------------------
  const beakMatte = [];
  const upperPts = [
    { x: 0, y: 0.005, z: 0.0, rx: 0.105, ry: 0.052 },
    { x: 0, y: 0.014, z: 0.09, rx: 0.112, ry: 0.055 },
    { x: 0, y: 0.006, z: 0.24, rx: 0.096, ry: 0.048 },
    { x: 0, y: -0.006, z: 0.38, rx: 0.079, ry: 0.040 },
    { x: 0, y: -0.02, z: 0.50, rx: 0.058, ry: 0.032 },
    { x: 0, y: -0.042, z: 0.60, rx: 0.040, ry: 0.024 },
    { x: 0, y: -0.078, z: 0.66, rx: 0.028, ry: 0.018 },
    { x: 0, y: -0.112, z: 0.67, rx: 0.014, ry: 0.012 },
  ];
  beakMatte.push([buildSweep(upperPts, 10, beakGeoKey + ':upper'), S.beak, M(0, 0, 0, 0, 0, 0, h, h, h)]);
  P(beakMatte, gBox(0.024, 0.016, 0.36), shade(S.beak, 0.82), 0, 0.053, 0.24, -0.05, 0, 0);
  P(beakMatte, gSph(0.013, 6, 4), C.ink, 0.036, 0.045, 0.13);
  P(beakMatte, gSph(0.013, 6, 4), C.ink, -0.036, 0.045, 0.13);
  P(beakMatte, gBox(0.012, 0.016, 0.44), shade(S.beak, 0.65), 0.089, -0.028, 0.25, 0.01, 0, 0);
  P(beakMatte, gBox(0.012, 0.016, 0.44), shade(S.beak, 0.65), -0.089, -0.028, 0.25, 0.01, 0, 0);

  const pouchPts = [
    { x: 0, y: -0.02, z: 0.00, rx: 0.10, ry: 0.075 },
    { x: 0, y: -0.095, z: 0.10, rx: 0.106, ry: 0.115 },
    { x: 0, y: -0.12, z: 0.22, rx: 0.100, ry: 0.130 },
    { x: 0, y: -0.11, z: 0.34, rx: 0.084, ry: 0.112 },
    { x: 0, y: -0.082, z: 0.46, rx: 0.060, ry: 0.082 },
    { x: 0, y: -0.058, z: 0.56, rx: 0.036, ry: 0.048 },
    { x: 0, y: -0.05, z: 0.62, rx: 0.015, ry: 0.02 },
  ];

  // --- torso / jacket ----------------------------------------------------
  const tMatte = [];
  const tShiny = [];
  const jacketPts = [
    { x: 0, y: -0.16, z: 0.0, rx: 0.145, ry: 0.135 },
    { x: 0, y: -0.02, z: 0.01, rx: 0.185, ry: 0.16 },
    { x: 0, y: 0.12, z: 0.02, rx: 0.235 * bulk * belly, ry: 0.20 * bulk * belly },
    { x: 0, y: 0.28, z: 0.01, rx: 0.215 * bulk, ry: 0.185 * bulk },
    { x: 0, y: 0.40, z: 0.0, rx: 0.235 * bulk, ry: 0.17 * bulk },
    { x: 0, y: 0.48, z: 0.0, rx: 0.185 * bulk, ry: 0.145 },
    { x: 0, y: 0.54, z: 0.0, rx: 0.115, ry: 0.105 },
  ];
  tMatte.push([buildSweep(jacketPts, 10, key + ':jacket'), S.jacket, null]);
  // cream chest / open shirt
  P(tMatte, gSph(0.16, 12, 8), S.head, 0, 0.24, 0.105, 0, 0, 0, 0.82 * bulk, 1.12, 0.5);
  // collar + lapels
  P(tMatte, gCyl(0.13, 0.14, 0.055, 10), shade(S.jacket, 1.12), 0, 0.51, 0.01, 0.06, 0, 0);
  P(tMatte, gBox(0.075, 0.20, 0.022), S.accent, 0.088, 0.345, 0.152, -0.12, 0.1, 0.26);
  P(tMatte, gBox(0.075, 0.20, 0.022), S.accent, -0.088, 0.345, 0.152, -0.12, -0.1, -0.26);
  // hip / shorts
  const pantsPts = [
    { x: 0, y: -0.27, z: 0.0, rx: 0.17, ry: 0.145 },
    { x: 0, y: -0.14, z: 0.0, rx: 0.185, ry: 0.155 },
    { x: 0, y: -0.04, z: 0.0, rx: 0.175, ry: 0.15 },
  ];
  tMatte.push([buildSweep(pantsPts, 10, key + ':pants'), S.pants, null]);
  P(tMatte, gTor(0.182 * bulk, 0.022, 4, 16), shade(S.pants, 0.7), 0, -0.055, 0.0, Math.PI / 2, 0, 0, 1, 1, 0.88);
  P(tShiny, gBox(0.06, 0.045, 0.016), C.gold, 0, -0.055, 0.165, 0, 0, 0);
  // shoulder caps
  P(tMatte, gSph(0.088 * bulk, 10, 7), S.jacket, 0.205 * bulk, 0.42, 0.01, 0, 0, 0, 1, 0.9, 1);
  P(tMatte, gSph(0.088 * bulk, 10, 7), S.jacket, -0.205 * bulk, 0.42, 0.01, 0, 0, 0, 1, 0.9, 1);

  // floral shirt pattern
  if (S.pattern) {
    const spots = [
      [0.13, 0.14, 0.15, S.accent], [-0.15, 0.22, 0.13, C.lilac], [0.17, 0.31, 0.11, C.cream],
      [-0.12, 0.34, 0.13, C.flamingo], [0.06, 0.41, 0.115, C.aqua], [-0.19, 0.10, 0.09, C.sun],
    ];
    for (let i = 0; i < spots.length; i++) {
      P(tMatte, gSph(0.032, 6, 4), spots[i][3], spots[i][0], spots[i][1], spots[i][2], 0, 0, i, 1, 1, 0.4);
    }
  }
  if (S.stripe) {
    P(tMatte, gBox(0.31, 0.05, 0.02), C.cream, 0, 0.30, 0.168, 0, 0, 0.45);
    P(tMatte, gBox(0.31, 0.022, 0.02), C.coral, 0.01, 0.24, 0.178, 0, 0, 0.45);
  }
  if (S.numberPlate) {
    P(tMatte, gBox(0.20, 0.15, 0.02), C.navy, 0, 0.31, -0.185, 0.08, 0, 0);
    P(tMatte, gBox(0.17, 0.12, 0.014), C.cream, 0, 0.31, -0.198, 0.08, 0, 0);
    P(tMatte, gBox(0.03, 0.075, 0.008), C.navy, 0.01, 0.31, -0.207);
    P(tMatte, gBox(0.055, 0.022, 0.008), C.navy, 0.015, 0.345, -0.207, 0, 0, -0.6);
  }
  if (S.badge) {
    P(tShiny, gCyl(0.045, 0.045, 0.012, 7), S.metal, 0.12, 0.36, 0.158, Math.PI / 2, 0, 0.2);
    P(tMatte, gSph(0.016, 6, 4), C.aqua, 0.12, 0.36, 0.168);
  }
  if (S.radio) {
    P(tMatte, gBox(0.075, 0.13, 0.05), C.ink, -0.175, 0.40, 0.02, 0, 0, 0.08);
    tube(tMatte, C.ink, -0.175, 0.46, 0.02, -0.20, 0.70, 0.0, 0.007, 5);
    P(tMatte, gSph(0.012, 5, 4), C.coral, -0.20, 0.70, 0.0);
  }
  if (S.badge) {
    // reflective stripe across the chest
    P(tMatte, gTor(0.225 * bulk, 0.016, 4, 18), C.cream, 0, 0.32, 0.01, Math.PI / 2, 0, 0, 1, 1, 0.78);
  }
  if (S.fanny) {
    P(tMatte, gBox(0.18, 0.10, 0.085), S.accent, 0, 0.0, 0.185, 0.12, 0, 0, 1, 0.85, 1);
    P(tMatte, gBox(0.16, 0.015, 0.02), shade(S.accent, 0.75), 0, 0.03, 0.225, 0.12, 0, 0);
    P(tShiny, gBox(0.03, 0.025, 0.012), C.gold, 0, 0.012, 0.228, 0.12, 0, 0);
    P(tMatte, gTor(0.21 * bulk, 0.018, 4, 16), S.accent, 0, 0.0, 0.0, Math.PI / 2, 0, 0, 1, 1, 0.86);
  }
  if (S.camera) {
    P(tMatte, gBox(0.115, 0.075, 0.055), C.ink, 0.03, 0.20, 0.225, 0.1, -0.12, 0);
    P(tMatte, gCyl(0.03, 0.032, 0.035, 10), C.steel, 0.03, 0.20, 0.26, Math.PI / 2, -0.12, 0);
    P(tMatte, gSph(0.016, 6, 4), C.aqua, 0.03, 0.20, 0.28);
    tube(tMatte, C.cream, 0.10, 0.47, 0.02, 0.05, 0.23, 0.22, 0.008, 5);
    tube(tMatte, C.cream, -0.10, 0.47, 0.02, 0.0, 0.23, 0.22, 0.008, 5);
  }
  if (S.chain || S.pearls) {
    const chainPts = [
      { x: -0.10, y: 0.45, z: 0.06, rx: 0.012, ry: 0.012 },
      { x: -0.075, y: 0.33, z: 0.145, rx: 0.012, ry: 0.012 },
      { x: -0.035, y: 0.22, z: 0.19, rx: 0.012, ry: 0.012 },
      { x: 0.0, y: 0.18, z: 0.20, rx: 0.012, ry: 0.012 },
      { x: 0.035, y: 0.22, z: 0.19, rx: 0.012, ry: 0.012 },
      { x: 0.075, y: 0.33, z: 0.145, rx: 0.012, ry: 0.012 },
      { x: 0.10, y: 0.45, z: 0.06, rx: 0.012, ry: 0.012 },
    ];
    if (S.pearls) {
      for (let i = 0; i < chainPts.length - 1; i++) {
        const a = chainPts[i];
        const b = chainPts[i + 1];
        for (let k = 0; k < 3; k++) {
          const t = k / 3;
          P(tMatte, gSph(0.021, 7, 5), C.pearl, lerp(a.x, b.x, t), lerp(a.y, b.y, t), lerp(a.z, b.z, t));
        }
      }
    } else {
      tShiny.push([buildSweep(chainPts, 5, key + ':chain'), C.gold, null]);
      P(tShiny, gCyl(0.042, 0.042, 0.014, 10), C.gold, 0, 0.135, 0.212, Math.PI / 2, 0, 0);
      P(tShiny, gSph(0.018, 6, 4), C.aqua, 0, 0.132, 0.222);
      if (isPlayer) {
        P(tShiny, gBox(0.014, 0.05, 0.012), C.gold, -0.017, 0.098, 0.216, 0, 0, 0.35);
        P(tShiny, gBox(0.014, 0.05, 0.012), C.gold, 0.017, 0.098, 0.216, 0, 0, -0.35);
      }
    }
  }

  // --- tail feathers -----------------------------------------------------
  const tailMatte = [];
  const tailN = 4;
  for (let i = 0; i < tailN; i++) {
    const t = i - (tailN - 1) * 0.5;
    P(
      tailMatte, gFeather(0.30 - Math.abs(t) * 0.035, 0.055, 'tail'),
      i % 2 === 0 ? S.head : shade(S.head, 0.93),
      t * 0.035, 0.01, -0.02,
      -1.28, 0, t * 0.30, 1, 1, 1
    );
    P(
      tailMatte, gFeather(0.09, 0.028, 'tailtip'),
      shade(S.crest, 0.75),
      t * 0.035, 0.01, -0.02,
      -1.28, 0, t * 0.30, 1, 1, 1
    );
  }

  // --- wings -------------------------------------------------------------
  const armA = 0.40 * S.armLen;
  const armB = 0.46 * S.armLen;
  function armPieces(sg) {
    const up = [];
    const lo = [];
    P(up, gSph(0.085 * bulk, 10, 7), S.jacket, 0, 0, 0, 0, 0, 0, 1, 0.92, 0.95);
    P(up, gCyl(0.075, 0.054, armA, 8), S.jacket, 0, -armA * 0.5, 0, 0, 0, 0, 1, 1, 0.82);
    P(up, gCyl(0.058, 0.058, 0.038, 8), S.accent, 0, -armA + 0.02, 0, 0, 0, 0, 1, 1, 0.85);
    // forearm = feather paddle
    P(lo, gCyl(0.058, 0.034, armB, 7), shade(S.head, 1.01), 0, -armB * 0.5, 0, 0, 0, 0, 1, 1, 0.60);
    P(lo, gSph(0.05, 8, 6), S.head, 0, -armB, 0, 0, 0, 0, 1, 0.8, 0.65);
    // feather tips fanning past the wrist
    for (let i = 0; i < 3; i++) {
      const fan = (i - 1) * 0.30 * sg;
      P(
        lo, gFeather(0.20, 0.038, 'wing' + i), shade(S.head, 1 - i * 0.03),
        sg * (i - 1) * 0.012, -armB + 0.01, 0.005,
        Math.PI - 0.14, 0, fan, 1, 1, 1
      );
      P(
        lo, gFeather(0.075, 0.022, 'wingtip' + i), shade(S.crest, 0.8),
        sg * (i - 1) * 0.012, -armB + 0.01, 0.005,
        Math.PI - 0.14, 0, fan, 1, 1, 1
      );
    }
    return { up, lo };
  }
  const armL = armPieces(1);
  const armR = armPieces(-1);

  // --- legs --------------------------------------------------------------
  const thighLen = 0.44 * S.legLen;
  const shinLen = 0.46 * S.legLen;
  function legPieces(sg) {
    const thigh = [];
    const shin = [];
    const foot = [];
    P(thigh, gCyl(0.088, 0.08, 0.20, 8), S.pants, 0, -0.10, 0, 0, 0, 0, 1, 1, 0.92);
    P(thigh, gCyl(0.078, 0.06, 0.25, 8), S.head, 0, -0.315, 0, 0, 0, 0, 1, 1, 0.86);
    P(thigh, gSph(0.072, 9, 6), shade(S.head, 0.96), 0, -thighLen, 0, 0, 0, 0, 1, 0.85, 0.9);
    P(thigh, gCyl(0.09, 0.09, 0.03, 8), shade(S.pants, 1.18), 0, -0.205, 0, 0, 0, 0, 1, 1, 0.92);
    P(shin, gCyl(0.055, 0.045, shinLen, 8), S.beak, 0, -shinLen * 0.5, 0, 0, 0, 0, 1, 1, 1);
    P(shin, gSph(0.05, 8, 6), shade(S.beak, 1.05), 0, -shinLen, 0, 0, 0, 0, 1, 1, 1);
    for (let i = 0; i < 3; i++) {
      P(shin, gBox(0.045, 0.022, 0.02), shade(S.beak, 0.82), 0, -0.15 - i * 0.10, 0.045 - i * 0.004, 0.25, 0, 0);
    }
    if (S.socks) {
      P(shin, gCyl(0.058, 0.052, 0.16, 8), C.cream, 0, -shinLen * 0.5 - 0.10, 0, 0, 0, 0, 1, 1, 1);
      P(shin, gCyl(0.059, 0.059, 0.022, 8), S.accent, 0, -shinLen * 0.5 - 0.03, 0, 0, 0, 0, 1, 1, 1);
    }
    foot.push([gFoot(), S.feet, null]);
    for (let i = 0; i < 3; i++) {
      const tx = [0, -0.085, 0.085][i];
      const tz = [0.235, 0.205, 0.205][i];
      P(foot, gCone(0.013, 0.045, 5), C.ink, tx, 0.006, tz, Math.PI / 2, 0, 0);
    }
    return { thigh, shin, foot };
  }
  const legL = legPieces(1);
  const legR = legPieces(-1);

  return {
    head: {
      matte: cachedMerged('rh:' + key, () => hMatte),
      shiny: cachedMerged('rhs:' + key, () => hShiny),
      lens: cachedMerged('rhl:' + key, () => hLens),
      pupil: cachedMerged('rhp:' + key, () => hPupil),
    },
    beak: cachedMerged('rb:' + key, () => beakMatte),
    pouch: cachedMerged(
      'rp:' + key,
      () => [[buildSweep(pouchPts, 10, pouchGeoKey), S.pouch, M(0, 0, 0, 0, 0, 0, h, h, h)]]
    ),
    neck: cachedMerged(
      'rn:' + key,
      () => [
        [gCyl(0.075, 0.085, 0.24 * S.neckLen, 8), S.head, M(0, (0.24 * S.neckLen) * 0.5, 0)],
      ]
    ),
    neckLen: 0.24 * S.neckLen,
    torso: {
      matte: cachedMerged('rt:' + key, () => tMatte),
      shiny: cachedMerged('rts:' + key, () => tShiny),
    },
    armL: {
      upper: cachedMerged('rauL:' + key, () => armL.up),
      lower: cachedMerged('ralL:' + key, () => armL.lo),
    },
    armR: {
      upper: cachedMerged('rauR:' + key, () => armR.up),
      lower: cachedMerged('ralR:' + key, () => armR.lo),
    },
    armA,
    armB,
    legL: {
      thigh: cachedMerged('rltL:' + key, () => legL.thigh),
      shin: cachedMerged('rlsL:' + key, () => legL.shin),
      foot: cachedMerged('rlfL:' + key, () => legL.foot),
    },
    legR: {
      thigh: cachedMerged('rltR:' + key, () => legR.thigh),
      shin: cachedMerged('rlsR:' + key, () => legR.shin),
      foot: cachedMerged('rlfR:' + key, () => legR.foot),
    },
    thighLen,
    shinLen,
    tail: cachedMerged('rtail:' + key, () => tailMatte),
  };
}

// ---------------------------------------------------------------------------
// Bike geometry set — built once per bike id, shared by every instance.
// ---------------------------------------------------------------------------
const _partCache = new Map();
function cachedPart(key, build) {
  let p = _partCache.get(key);
  if (!p) {
    p = build();
    for (const k in p) {
      if (Array.isArray(p[k])) p[k] = p[k].length ? mergeColored(p[k]) : null;
    }
    _partCache.set(key, p);
  }
  return p;
}
function attach(parent, part, mats) {
  for (const k in part) {
    const geo = part[k];
    if (!geo || !geo.isBufferGeometry) continue;
    addMesh(parent, geo, mats[k] || MAT.matte, k);
  }
}

// Arc of fender above a wheel axle (world coords in the bike frame).
function fenderArc(axleY, axleZ, r, width) {
  const pts = [];
  const n = 7;
  for (let i = 0; i <= n; i++) {
    const a = -0.80 + (1.60 * i) / n;
    pts.push({ x: 0, y: axleY + Math.cos(a) * r, z: axleZ + Math.sin(a) * r, rx: width || 0.062, ry: 0.012 });
  }
  return pts;
}

function wheelGeoSet(cfg, which, r, tube) {
  return cachedPart('bk:' + cfg.id + ':wheel:' + which, () => {
    const rubber = [];
    const metal = [];
    const c = cfg.col;
    const rc = r - tube;
    const rotY = M(0, 0, 0, 0, Math.PI / 2, 0);
    rubber.push([gTor(rc, tube, 8, 22), c.tire, rotY]);
    // painted stripe on the tread
    rubber.push([gTor(rc + tube * 0.72, 0.014, 5, 22), c.tireAccent, M(0, 0, 0, 0, Math.PI / 2, 0)]);
    if (cfg.whitewall) {
      rubber.push([gTor(rc, 0.028, 5, 20), C.tireSide, M(tube * 0.55, 0, 0, 0, Math.PI / 2, 0, 1, 1, 0.30)]);
      rubber.push([gTor(rc, 0.028, 5, 20), C.tireSide, M(-tube * 0.55, 0, 0, 0, Math.PI / 2, 0, 1, 1, 0.30)]);
    }
    if (cfg.tread) {
      const n = 14;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        P(rubber, gBox(tube * 2.0, 0.022, 0.05), c.tire, 0, Math.cos(a) * (rc + tube * 0.8), Math.sin(a) * (rc + tube * 0.8), a, 0, 0);
      }
    }
    // rim + spokes + hub
    metal.push([gTor(rc - tube * 1.2, 0.017, 5, 22), c.rim, rotY]);
    if (which === 'R' && cfg.discRear) {
      metal.push([gCyl(rc - tube * 1.2, rc - tube * 1.2, 0.016, 20), c.rim, M(0, 0, 0, 0, 0, Math.PI / 2)]);
      metal.push([gCyl(0.05, 0.05, 0.06, 8), C.steel, M(0, 0, 0, 0, 0, Math.PI / 2)]);
    } else {
      const spokes = cfg.spokes || 10;
      const len = rc - tube * 1.6;
      for (let i = 0; i < spokes; i++) {
        const a = (i / spokes) * Math.PI * 2;
        const xoff = i % 2 === 0 ? 0.026 : -0.026;
        P(metal, gBox(0.006, len, 0.006), C.steel, xoff, Math.cos(a) * len * 0.5, Math.sin(a) * len * 0.5, a, 0, 0);
      }
      P(metal, gCyl(0.035, 0.035, 0.11, 8), c.rim, 0, 0, 0, 0, 0, Math.PI / 2);
      P(metal, gCyl(0.012, 0.012, 0.15, 6), C.steel, 0, 0, 0, 0, 0, Math.PI / 2);
    }
    return { rubber, metal };
  });
}

// --- frame (everything static that isn't the steering assembly) ------------
function framePieces(cfg) {
  const matte = [];
  const shiny = [];
  const c = cfg.col;
  const wb2 = cfg.wb * 0.5;
  const bb = cfg.bb;
  const sd = cfg.saddle;
  const seatTop = { y: sd.y - 0.075, z: sd.z + 0.02 };
  const headBot = { y: cfg.head.y, z: cfg.head.z };
  const headTop = { y: cfg.head.y + cfg.headTube * 0.82, z: cfg.head.z - cfg.headTube * 0.22 };
  const rear = { y: cfg.rearR, z: -wb2 };
  const tubeR = 0.027;

  // main triangle
  tube(shiny, c.frame, 0, bb.y, bb.z, 0, seatTop.y, seatTop.z, 0.029);
  tube(shiny, c.frame, 0, bb.y, bb.z, 0, headBot.y + 0.03, headBot.z - 0.03, 0.031);
  tube(shiny, c.frame, 0, seatTop.y, seatTop.z, 0, headTop.y, headTop.z, 0.026);
  tube(shiny, c.frame, 0, headBot.y, headBot.z, 0, headTop.y, headTop.z, 0.033);
  tube(shiny, C.steel, -0.045, bb.y, bb.z, 0.045, bb.y, bb.z, 0.048, 8); // BB shell
  // stays
  for (let sg = -1; sg <= 1; sg += 2) {
    tube(shiny, c.frame, sg * 0.04, bb.y, bb.z, sg * 0.055, rear.y, rear.z, 0.020);
    tube(shiny, c.frame, sg * 0.035, seatTop.y - 0.01, seatTop.z, sg * 0.055, rear.y + 0.02, rear.z, 0.018);
    P(shiny, gBox(0.035, 0.10, 0.045), C.steel, sg * 0.06, rear.y, rear.z);
  }
  // seat post
  tube(shiny, C.steel, 0, seatTop.y, seatTop.z, 0, sd.y - 0.02, sd.z, 0.021);

  // chain + rear cog (drivetrain reads from behind)
  tube(matte, C.steel, -0.075, bb.y + 0.11, bb.z, -0.075, rear.y + 0.055, rear.z + 0.01, 0.008, 5);
  tube(matte, C.steel, -0.075, bb.y - 0.11, bb.z, -0.075, rear.y - 0.055, rear.z + 0.01, 0.008, 5);
  P(shiny, gCyl(0.085, 0.085, 0.012, 14), C.steel, -0.075, rear.y, rear.z, 0, 0, Math.PI / 2);

  if (cfg.fenders) {
    matte.push([buildSweep(fenderArc(rear.y, rear.z, cfg.rearR + 0.035, 0.065), 6, cfg.id + ':rfender'), c.fender, null]);
  }

  if (cfg.chainguard && !cfg.tandem) {
    P(matte, gBox(0.055, 0.12, 0.46), c.frame2, 0.075, bb.y + 0.07, (bb.z + rear.z) * 0.5 + 0.02, 0.08, 0, 0);
  }

  if (cfg.id === 'bomber') {
    // chrome rear rack + rolled beach towel
    P(shiny, gBox(0.24, 0.018, 0.30), C.chrome, 0, rear.y + 0.30, rear.z + 0.16);
    tube(shiny, C.chrome, 0.09, rear.y + 0.30, rear.z + 0.02, 0.09, rear.y + 0.02, rear.z, 0.012, 5);
    tube(shiny, C.chrome, -0.09, rear.y + 0.30, rear.z + 0.02, -0.09, rear.y + 0.02, rear.z, 0.012, 5);
    P(matte, gCyl(0.062, 0.062, 0.36, 8), C.flamingo, 0.02, rear.y + 0.37, rear.z + 0.16, 0, 0, Math.PI / 2);
    P(matte, gCyl(0.063, 0.063, 0.03, 8), C.cream, 0.02, rear.y + 0.37, rear.z - 0.02, 0, 0, Math.PI / 2);
  }

  if (cfg.id === 'tank') {
    // double top tube, rear crate with bottles, front rack feel
    tube(shiny, c.frame, 0.038, seatTop.y - 0.01, seatTop.z, 0.038, headTop.y + 0.02, headTop.z, 0.018);
    tube(shiny, c.frame, -0.038, seatTop.y - 0.01, seatTop.z, -0.038, headTop.y + 0.02, headTop.z, 0.018);
    tube(shiny, c.frame, 0, seatTop.y, seatTop.z, 0, headTop.y, headTop.z, 0.030);
    // heavy rear rack
    const rackY = rear.y + 0.34;
    P(shiny, gBox(0.32, 0.02, 0.36), C.steel, 0, rackY, rear.z + 0.13);
    for (let sg = -1; sg <= 1; sg += 2) {
      tube(shiny, C.steel, sg * 0.14, rackY, rear.z + 0.28, sg * 0.055, rear.y + 0.02, rear.z, 0.014, 5);
      tube(shiny, C.steel, sg * 0.14, rackY, rear.z + 0.02, sg * 0.055, rear.y + 0.02, rear.z, 0.014, 5);
    }
    // wooden crate with three bottles
    const cy = rackY + 0.16;
    const cz = rear.z + 0.14;
    P(matte, gBox(0.34, 0.02, 0.30), C.woodDark, 0, cy - 0.15, cz);
    P(matte, gBox(0.34, 0.22, 0.02), C.wood, 0, cy - 0.035, cz + 0.15);
    P(matte, gBox(0.34, 0.22, 0.02), C.wood, 0, cy - 0.035, cz - 0.15);
    P(matte, gBox(0.02, 0.22, 0.30), C.wood, 0.17, cy - 0.035, cz);
    P(matte, gBox(0.02, 0.22, 0.30), C.wood, -0.17, cy - 0.035, cz);
    P(matte, gBox(0.022, 0.026, 0.31), C.woodDark, 0.08, cy - 0.11, cz);
    P(matte, gBox(0.022, 0.026, 0.31), C.woodDark, -0.09, cy - 0.11, cz);
    P(matte, gCyl(0.035, 0.035, 0.20, 7), C.mint, 0.07, cy + 0.02, cz + 0.02);
    P(matte, gCyl(0.012, 0.012, 0.06, 6), C.woodDark, 0.07, cy + 0.14, cz + 0.02);
    P(matte, gCyl(0.035, 0.035, 0.16, 7), C.coral, -0.03, cy, cz - 0.05);
    P(matte, gCyl(0.012, 0.012, 0.06, 6), C.woodDark, -0.03, cy + 0.10, cz - 0.05);
    P(matte, gCyl(0.035, 0.035, 0.22, 7), C.aqua, -0.10, cy + 0.02, cz + 0.04);
    P(matte, gCyl(0.012, 0.012, 0.06, 6), C.woodDark, -0.10, cy + 0.15, cz + 0.04);
    // rope straps
    tube(matte, C.straw, -0.19, cy - 0.02, cz, 0.19, cy + 0.06, cz, 0.012, 5);
  }

  if (cfg.id === 'tandem') {
    const bb2 = cfg.crank2;
    const sd2 = cfg.saddle2;
    tube(shiny, c.frame, 0, bb2.y, bb2.z, 0, sd2.y - 0.075, sd2.z + 0.02, 0.027);
    tube(shiny, c.frame, 0, bb2.y, bb2.z, 0, bb.y, bb.z, 0.026);
    tube(shiny, c.frame, 0, sd2.y - 0.075, sd2.z + 0.02, 0, seatTop.y, seatTop.z, 0.024);
    for (let sg = -1; sg <= 1; sg += 2) {
      tube(shiny, c.frame, sg * 0.04, bb2.y, bb2.z, sg * 0.055, rear.y, rear.z, 0.019);
      tube(shiny, c.frame, sg * 0.035, sd2.y - 0.075, sd2.z + 0.02, sg * 0.055, rear.y + 0.02, rear.z, 0.018);
    }
    // stoker handlebars
    const sy = sd2.y + 0.18;
    tube(shiny, C.chrome, 0, sy - 0.06, sd2.z + 0.10, 0, sy, sd2.z + 0.16, 0.02);
    P(shiny, gBox(0.44, 0.022, 0.022), C.chrome, 0, sy, sd2.z + 0.16);
    P(shiny, gBox(0.12, 0.03, 0.03), C.chrome, 0, sy, sd2.z + 0.16);
    for (let sg = -1; sg <= 1; sg += 2) {
      P(matte, gCyl(0.032, 0.032, 0.11, 8), c.grip, sg * 0.19, sy, sd2.z + 0.16, 0, 0, Math.PI / 2);
    }
    // rear crank support / extra chain
    tube(matte, C.steel, 0.075, bb.y + 0.11, bb.z, 0.075, bb2.y + 0.11, bb2.z, 0.008, 5);
    tube(matte, C.steel, -0.075, bb2.y + 0.11, bb2.z, -0.075, rear.y + 0.055, rear.z + 0.01, 0.008, 5);
  }
  if (cfg.id === 'goldwing') {
    // gold tank console + tall sissy bar + twin zorst
    const topMid = { y: (seatTop.y + headTop.y) * 0.5 + 0.06, z: (seatTop.z + headTop.z) * 0.5 };
    P(shiny, gSph(0.09, 10, 8), C.gold, 0, (seatTop.y + headTop.y) * 0.5 + 0.02, (seatTop.z + headTop.z) * 0.5, 0, 0, 0, 1.0, 1.5, 2.6);
    P(shiny, gSph(0.045, 8, 6), C.cream, topMid.x, topMid.y + 0.03, topMid.z, 0, 0, 0, 0.6, 0.4, 1.6);
    const sissyZ = rear.z - 0.02;
    tube(shiny, C.chrome, 0.10, sd.y - 0.06, sd.z - 0.14, 0.09, sd.y + 0.42, sd.z - 0.30, 0.018);
    tube(shiny, C.chrome, -0.10, sd.y - 0.06, sd.z - 0.14, -0.09, sd.y + 0.42, sd.z - 0.30, 0.018);
    tube(shiny, C.chrome, -0.09, sd.y + 0.42, sd.z - 0.30, 0.09, sd.y + 0.42, sd.z - 0.30, 0.018);
    P(matte, gBox(0.22, 0.08, 0.07), C.coral, 0, sd.y + 0.44, sd.z - 0.30, 0.1, 0, 0);
    tube(shiny, C.chrome, 0.09, sd.y + 0.42, sd.z - 0.30, 0.07, rear.y + 0.06, sissyZ, 0.014);
    tube(shiny, C.chrome, -0.09, sd.y + 0.42, sd.z - 0.30, -0.07, rear.y + 0.06, sissyZ, 0.014);
    // gold chainguard
    P(shiny, gBox(0.06, 0.13, 0.48), C.gold, -0.078, bb.y + 0.07, (bb.z + rear.z) * 0.5 + 0.02, 0.08, 0, 0);
    // chrome rear rack
    P(shiny, gBox(0.26, 0.02, 0.24), C.chrome, 0, rear.y + 0.28, rear.z + 0.13);
  }
  if (cfg.id === 'cop') {
    const rackY = rear.y + 0.33;
    P(shiny, gBox(0.30, 0.02, 0.32), C.chrome, 0, rackY, rear.z + 0.12);
    for (let sg = -1; sg <= 1; sg += 2) {
      tube(shiny, C.chrome, sg * 0.12, rackY, rear.z + 0.26, sg * 0.055, rear.y + 0.02, rear.z, 0.013, 5);
      // panniers
      P(matte, gBox(0.10, 0.26, 0.34), C.navy, sg * 0.22, rear.y + 0.22, rear.z + 0.10, 0, 0, 0);
      P(matte, gBox(0.012, 0.05, 0.30), C.cream, sg * 0.272, rear.y + 0.22, rear.z + 0.10);
    }
    // radio box + antenna
    P(matte, gBox(0.16, 0.18, 0.16), C.navy, 0, rackY + 0.12, rear.z + 0.10);
    P(matte, gBox(0.02, 0.05, 0.10), C.aqua, 0, rackY + 0.20, rear.z + 0.10);
    tube(matte, C.ink, 0.07, rackY + 0.20, rear.z + 0.06, 0.11, rackY + 0.52, rear.z + 0.01, 0.006, 5);
    // livery stripes
    P(matte, gBox(0.02, 0.10, 0.52), c.accent, 0.0, seatTop.y - 0.03, (seatTop.z + headBot.z) * 0.5, 0, 0, 0);
  }

  return { matte, shiny };
}

// --- steering assembly (fork, bar, front wheel mounts, basket) -------------
function buildBars(cfg) {
  const matte = [];
  const shiny = [];
  const c = cfg.col;
  const b = cfg.bar;
  const pivot = cfg.head;
  const by = b.y - pivot.y;
  const bz = b.z - pivot.z;
  const half = b.w * 0.5;
  let handL = null;
  let handR = null;
  const chrome = C.chrome;
  const gripR = 0.034;
  tube(shiny, chrome, -0.07, by, bz, 0.07, by, bz, 0.022, 6);
  for (let sg = -1; sg <= 1; sg += 2) {
    let end;
    if (b.type === 'swept') {
      const p1 = [sg * 0.08, by + 0.01, bz - 0.01];
      const p2 = [sg * 0.27, by + 0.035, bz - 0.05];
      end = [sg * half, by + 0.075, bz - 0.17];
      tube(shiny, chrome, p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], 0.021, 5);
      tube(shiny, chrome, p2[0], p2[1], p2[2], end[0], end[1], end[2], 0.021, 5);
      const gd = [sg * 0.985, 0.03, -0.17];
      tube(matte, c.grip, end[0] - gd[0] * 0.10, end[1] - gd[1] * 0.10, end[2] - gd[2] * 0.10, end[0] + gd[0] * 0.02, end[1] + gd[1] * 0.02, end[2] + gd[2] * 0.02, gripR, 7);
    } else if (b.type === 'drop') {
      const p1 = [sg * 0.10, by, bz + 0.01];
      const p2 = [sg * 0.20, by - 0.01, bz + 0.08];
      const p3 = [sg * 0.205, by - 0.07, bz + 0.14];
      const p4 = [sg * 0.205, by - 0.135, bz + 0.09];
      tube(shiny, chrome, p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], 0.020, 5);
      tube(shiny, chrome, p2[0], p2[1], p2[2], p3[0], p3[1], p3[2], 0.020, 5);
      tube(shiny, chrome, p3[0], p3[1], p3[2], p4[0], p4[1], p4[2], 0.019, 5);
      end = [sg * 0.205, by - 0.012, bz + 0.10];
      tube(matte, c.grip, p3[0], p3[1], p3[2], p4[0], p4[1], p4[2], 0.026, 6);
      // brake lever
      P(shiny, gBox(0.08, 0.014, 0.02), C.steel, sg * 0.20, by - 0.03, bz + 0.155, 0.4, 0, 0);
    } else if (b.type === 'wide') {
      const p1 = [sg * 0.12, by + 0.01, bz - 0.005];
      const p2 = [sg * 0.32, by + 0.03, bz - 0.03];
      end = [sg * half, by + 0.045, bz - 0.09];
      tube(shiny, chrome, p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], 0.023, 5);
      tube(shiny, chrome, p2[0], p2[1], p2[2], end[0], end[1], end[2], 0.023, 5);
      tube(matte, c.grip, sg * (half - 0.10), end[1] - 0.004, end[2] + 0.02, sg * (half + 0.02), end[1], end[2] - 0.01, gripR, 7);
      P(shiny, gSph(0.032, 8, 5), C.chrome, sg * 0.20, by + 0.06, bz + 0.0, 0, 0, 0, 1, 0.6, 1);
    } else if (b.type === 'ape') {
      const p1 = [sg * 0.09, by + 0.02, bz + 0.02];
      const p2 = [sg * 0.24, by + 0.12, bz - 0.02];
      end = [sg * half, by + 0.08, bz - 0.16];
      tube(shiny, chrome, p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], 0.019, 5);
      tube(shiny, chrome, p2[0], p2[1], p2[2], end[0], end[1], end[2], 0.019, 5);
      tube(matte, c.grip, sg * (half - 0.11), end[1] - 0.01, end[2] + 0.03, sg * (half + 0.02), end[1], end[2] - 0.01, 0.036, 7);
      // gold tassels
      P(matte, gCone(0.022, 0.10, 5), C.gold, sg * (half + 0.01), end[1] - 0.08, end[2] + 0.0, 0, 0, Math.PI);
    } else {
      // upright
      const p1 = [sg * 0.11, by + 0.01, bz - 0.005];
      const p2 = [sg * 0.22, by + 0.045, bz - 0.03];
      end = [sg * half, by + 0.06, bz - 0.12];
      tube(shiny, chrome, p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], 0.022, 5);
      tube(shiny, chrome, p2[0], p2[1], p2[2], end[0], end[1], end[2], 0.022, 5);
      tube(matte, c.grip, sg * (half - 0.11), end[1] - 0.005, end[2] + 0.03, sg * (half + 0.02), end[1], end[2] - 0.01, gripR, 7);
    }
    if (sg > 0) handL = { x: end[0], y: end[1], z: end[2] };
    else handR = { x: end[0], y: end[1], z: end[2] };
  }
  // bell on the left
  P(shiny, gSph(0.036, 8, 5), C.gold, -half * 0.72, by + 0.075, bz - 0.02, 0, 0, 0, 1, 0.75, 1);
  P(shiny, gCyl(0.007, 0.007, 0.03, 5), C.steel, -half * 0.72, by + 0.05, bz - 0.02);
  return { matte, shiny, handL, handR };
}

function steerPieces(cfg) {
  const matte = [];
  const shiny = [];
  const c = cfg.col;
  const pivot = cfg.head;
  const wb2 = cfg.wb * 0.5;
  const axle = { y: cfg.wheelR - pivot.y, z: wb2 - pivot.z };
  const headTop = { y: cfg.headTube * 0.82, z: -cfg.headTube * 0.22 };
  // fork legs
  for (let sg = -1; sg <= 1; sg += 2) {
    tube(shiny, C.chrome, sg * 0.055, 0.0, 0.0, sg * 0.055, axle.y, axle.z, 0.023, 6);
    P(shiny, gSph(0.032, 8, 5), C.chrome, sg * 0.055, axle.y, axle.z);
  }
  // crown + steerer + stem
  P(shiny, gBox(0.17, 0.045, 0.07), C.chrome, 0, 0.015, 0.015);
  P(shiny, gCyl(0.032, 0.032, 0.16, 7), C.chrome, 0, headTop.y * 0.55, headTop.z * 0.55);
  const bar = cfg.bar;
  const by = bar.y - pivot.y;
  const bz = bar.z - pivot.z;
  tube(shiny, C.chrome, 0, headTop.y, headTop.z, 0, by - 0.02, bz, 0.024, 6);
  if (bar.type === 'ape') {
    tube(shiny, C.chrome, 0, headTop.y * 0.6, headTop.z, 0, by - 0.10, bz + 0.01, 0.022, 5);
  }
  // front fender
  if (cfg.fenders) {
    matte.push([buildSweep(fenderArc(axle.y, axle.z, cfg.wheelR + 0.035, 0.06), 6, cfg.id + ':ffender'), c.fender, null]);
  }
  // front basket (tank) with a baguette
  if (cfg.frontBasket) {
    const byy = axle.y + 0.40;
    const bzz = axle.z + 0.02;
    P(matte, gBox(0.34, 0.02, 0.26), C.woodDark, 0, byy - 0.16, bzz);
    P(matte, gBox(0.34, 0.20, 0.02), C.wood, 0, byy - 0.06, bzz + 0.13);
    P(matte, gBox(0.34, 0.20, 0.02), C.wood, 0, byy - 0.06, bzz - 0.13);
    P(matte, gBox(0.02, 0.20, 0.26), C.wood, 0.17, byy - 0.06, bzz);
    P(matte, gBox(0.02, 0.20, 0.26), C.wood, -0.17, byy - 0.06, bzz);
    P(matte, gBox(0.30, 0.018, 0.24), C.straw, 0, byy + 0.02, bzz);
    tube(shiny, C.chrome, 0, headTop.y, headTop.z, 0.15, byy - 0.14, bzz, 0.012, 5);
    tube(shiny, C.chrome, 0, headTop.y, headTop.z, -0.15, byy - 0.14, bzz, 0.012, 5);
    P(matte, gCyl(0.032, 0.032, 0.44, 7), C.sun, 0.07, byy + 0.16, bzz + 0.04, 0.25, 0.18, 0.35);
    P(matte, gCyl(0.026, 0.026, 0.10, 7), C.coral, 0.02, byy + 0.24, bzz + 0.10, 0.2, 0.3, -0.2);
    P(matte, gSph(0.045, 7, 5), C.mint, -0.09, byy + 0.06, bzz + 0.02);
  }
  const bars = buildBars(cfg);
  return { matte, shiny, barMatte: bars.matte, barShiny: bars.shiny, handL: bars.handL, handR: bars.handR };
}

function seatPieces(cfg) {
  const matte = [];
  const shiny = [];
  const c = cfg.col;
  const post = cfg.saddle;
  const seatTop = { y: post.y - 0.075, z: post.z + 0.02 };
  if (cfg.id === 'fixie') {
    P(matte, gBox(0.11, 0.05, 0.26), c.seat, 0, 0.03, 0.0, 0.06, 0, 0);
    P(matte, gBox(0.08, 0.02, 0.10), c.seat, 0, 0.065, -0.10, 0.2, 0, 0);
  } else if (cfg.id === 'tank' || cfg.id === 'cop') {
    P(matte, gBox(0.18, 0.07, 0.30), c.seat, 0, 0.035, 0.0);
    P(matte, gBox(0.16, 0.02, 0.08), c.seat, 0, 0.08, -0.10, 0.15, 0, 0);
    P(shiny, gTor(0.06, 0.012, 4, 10), C.steel, 0.16, -0.02, -0.10, 0, 0, Math.PI / 2);
    P(shiny, gTor(0.06, 0.012, 4, 10), C.steel, -0.16, -0.02, -0.10, 0, 0, Math.PI / 2);
  } else if (cfg.id === 'goldwing') {
    // long gold-trimmed la-z-boy banana seat
    P(matte, gBox(0.18, 0.08, 0.46), c.seat, 0, 0.05, 0.02);
    P(matte, gSph(0.09, 10, 6), c.seat, 0, 0.09, 0.22, 0, 0, 0, 1, 0.6, 1);
    P(shiny, gBox(0.19, 0.02, 0.44), C.gold, 0, -0.005, 0.02);
    P(matte, gBox(0.02, 0.02, 0.40), C.coral, 0.0, 0.10, 0.02);
  } else {
    // cruiser banana seat
    P(matte, gBox(0.20, 0.075, 0.42), c.seat, 0, 0.04, 0.03);
    P(matte, gSph(0.095, 10, 6), c.seat, 0, 0.075, 0.24, 0, 0, 0, 1.0, 0.55, 1.0);
    P(shiny, gBox(0.21, 0.02, 0.44), C.chrome, 0, -0.005, 0.02);
    P(shiny, gTor(0.055, 0.011, 4, 10), C.chrome, 0.15, -0.03, -0.12, 0, 0, Math.PI / 2);
    P(shiny, gTor(0.055, 0.011, 4, 10), C.chrome, -0.15, -0.03, -0.12, 0, 0, Math.PI / 2);
  }
  tube(shiny, C.steel, 0, 0, 0, 0, seatTop.y - post.y - 0.01, seatTop.z - post.z, 0.02, 6);
  if (cfg.tandem) {
    const dz = cfg.saddle2.z - post.z;
    const dy = cfg.saddle2.y - post.y;
    P(matte, gBox(0.18, 0.07, 0.28), c.seat, 0, dy + 0.02, dz);
    P(matte, gBox(0.15, 0.02, 0.07), c.seat, 0, dy + 0.065, dz - 0.09, 0.18, 0, 0);
    tube(shiny, C.steel, 0, dy, dz, 0, dy - 0.18, dz, 0.02, 6);
  }
  return { matte, shiny };
}

function crankPieces(cfg) {
  const matte = [];
  const shiny = [];
  const c = cfg.col;
  const cr = cfg.crankR;
  P(shiny, gCyl(0.118, 0.118, 0.014, 16), c.accent, -0.078, 0, 0, 0, 0, Math.PI / 2);
  P(shiny, gTor(0.118, 0.012, 4, 16), c.accent, -0.078, 0, 0, 0, Math.PI / 2, 0);
  P(shiny, gCyl(0.035, 0.035, 0.14, 7), C.steel, -0.078, 0, 0, 0, 0, Math.PI / 2);
  P(shiny, gBox(0.028, cr, 0.032), C.chrome, 0.148, cr * 0.5, 0);
  P(shiny, gBox(0.028, cr, 0.032), C.chrome, -0.148, -cr * 0.5, 0);
  P(shiny, gCyl(0.018, 0.018, 0.06, 6), C.steel, 0.148, cr, 0, 0, 0, Math.PI / 2);
  P(shiny, gCyl(0.018, 0.018, 0.06, 6), C.steel, -0.148, -cr, 0, 0, 0, Math.PI / 2);
  return { matte, shiny };
}

function pedalPieces(cfg) {
  const matte = [];
  const shiny = [];
  P(matte, gBox(0.11, 0.024, 0.08), cfg.col.grip, 0, 0, 0);
  P(shiny, gCyl(0.01, 0.01, 0.15, 6), C.steel, 0, 0, 0, 0, 0, Math.PI / 2);
  return { matte, shiny };
}

// ---------------------------------------------------------------------------
// Bike assembly
// ---------------------------------------------------------------------------
function buildBikeInto(chassis, cfg, parts) {
  const bike = new THREE.Group();
  bike.name = 'bike';
  chassis.add(bike);

  const frame = cachedPart('bk:' + cfg.id + ':frame', () => framePieces(cfg));
  attach(bike, frame, { matte: MAT.matte, shiny: MAT.shiny });

  const wb2 = cfg.wb * 0.5;
  const wheelF = cachedPart('bk:' + cfg.id + ':wheelF', () => wheelGeoSet(cfg, 'F', cfg.wheelR, cfg.tireTube));
  const wheelR = cachedPart('bk:' + cfg.id + ':wheelR', () => wheelGeoSet(cfg, 'R', cfg.rearR, cfg.rearTube || cfg.tireTube));

  const rearWheel = new THREE.Group();
  rearWheel.name = 'rearWheel';
  rearWheel.position.set(0, cfg.rearR, -wb2);
  bike.add(rearWheel);
  attach(rearWheel, wheelR, { rubber: MAT.rubber, metal: MAT.shiny });

  // steering pivot at the bottom of the head tube
  const steer = new THREE.Group();
  steer.name = 'steer';
  steer.position.set(0, cfg.head.y, cfg.head.z);
  bike.add(steer);

  const steerGeo = cachedPart('bk:' + cfg.id + ':steer', () => steerPieces(cfg));
  attach(steer, { matte: steerGeo.matte, shiny: steerGeo.shiny }, { matte: MAT.matte, shiny: MAT.shiny });

  const frontWheel = new THREE.Group();
  frontWheel.name = 'frontWheel';
  frontWheel.position.set(0, cfg.wheelR - cfg.head.y, wb2 - cfg.head.z);
  steer.add(frontWheel);
  attach(frontWheel, wheelF, { rubber: MAT.rubber, metal: MAT.shiny });

  const barGroup = new THREE.Group();
  barGroup.name = 'handlebar';
  steer.add(barGroup);
  attach(barGroup, { matte: steerGeo.barMatte, shiny: steerGeo.barShiny }, { matte: MAT.matte, shiny: MAT.shiny });

  // grips → hands (chassis coords before steering)
  const grips = {};
  const hL = steerGeo.handL;
  const hR = steerGeo.handR;
  grips.l = new THREE.Vector3(hL.x, cfg.head.y + hL.y, cfg.head.z + hL.z);
  grips.r = new THREE.Vector3(hR.x, cfg.head.y + hR.y, cfg.head.z + hR.z);

  // crank + pedals
  const crank = new THREE.Group();
  crank.name = 'crank';
  crank.position.set(0, cfg.bb.y, cfg.bb.z);
  bike.add(crank);
  attach(crank, cachedPart('bk:' + cfg.id + ':crank', () => crankPieces(cfg)), { matte: MAT.matte, shiny: MAT.shiny });
  const pedalGeo = cachedPart('bk:' + cfg.id + ':pedal', () => pedalPieces(cfg));
  const pedalL = new THREE.Group();
  pedalL.position.set(0.148, cfg.crankR, 0);
  crank.add(pedalL);
  attach(pedalL, pedalGeo, { matte: MAT.matte, shiny: MAT.shiny });
  const pedalR = new THREE.Group();
  pedalR.position.set(-0.148, -cfg.crankR, 0);
  crank.add(pedalR);
  attach(pedalR, pedalGeo, { matte: MAT.matte, shiny: MAT.shiny });

  let crank2 = null;
  let pedal2L = null;
  let pedal2R = null;
  if (cfg.crank2) {
    crank2 = new THREE.Group();
    crank2.name = 'crank2';
    crank2.position.set(0, cfg.crank2.y, cfg.crank2.z);
    bike.add(crank2);
    attach(crank2, cachedPart('bk:' + cfg.id + ':crank', () => crankPieces(cfg)), { matte: MAT.matte, shiny: MAT.shiny });
    pedal2L = new THREE.Group();
    pedal2L.position.set(0.148, cfg.crankR, 0);
    crank2.add(pedal2L);
    attach(pedal2L, pedalGeo, { matte: MAT.matte, shiny: MAT.shiny });
    pedal2R = new THREE.Group();
    pedal2R.position.set(-0.148, -cfg.crankR, 0);
    crank2.add(pedal2R);
    attach(pedal2R, pedalGeo, { matte: MAT.matte, shiny: MAT.shiny });
  }

  // seat
  const seat = new THREE.Group();
  seat.name = 'seat';
  seat.position.set(0, cfg.saddle.y, cfg.saddle.z);
  bike.add(seat);
  attach(seat, cachedPart('bk:' + cfg.id + ':seat', () => seatPieces(cfg)), { matte: MAT.matte, shiny: MAT.shiny });

  // headlight (warm emissive lens + chrome housing merged in steer)
  const lampY = cfg.bar.y - cfg.head.y - 0.06;
  const lampZ = cfg.bar.z - cfg.head.z + 0.13;
  const headlight = addMesh(steer, gCyl(0.065, 0.07, 0.06, 10), emissiveMat(C.sun, 1.5), 'headlight');
  headlight.position.set(0, lampY, lampZ);
  headlight.rotation.x = Math.PI / 2;
  addMesh(steer, gCyl(0.078, 0.078, 0.03, 10), plainMat(C.chrome, 0.3, 0.45), 'lampRim').position.set(0, lampY, lampZ - 0.01);

  // tail reflector (shared emissive material)
  const tailLight = addMesh(bike, gBox(0.075, 0.04, 0.02), emissiveMat(0xff2d3a, 1.6), 'tailLight');
  tailLight.position.set(0, cfg.saddle.y - 0.14, cfg.saddle.z - 0.20);

  let copRed = null;
  let copBlue = null;
  let spot = null;
  if (cfg.lightbar) {
    const barY = cfg.bar.y - cfg.head.y + 0.10;
    const barZ = cfg.bar.z - cfg.head.z;
    addMesh(steer, gBox(0.30, 0.035, 0.09), plainMat(C.white, 0.4, 0.2), 'lightbarBase').position.set(0, barY, barZ);
    const redMat = new THREE.MeshStandardMaterial({ color: 0x1a0508, emissive: 0xff2030, emissiveIntensity: 2.2, roughness: 0.3 });
    const blueMat = new THREE.MeshStandardMaterial({ color: 0x050a1a, emissive: 0x2f7dff, emissiveIntensity: 2.2, roughness: 0.3 });
    copRed = addMesh(steer, gBox(0.10, 0.07, 0.075), redMat, 'copRed');
    copRed.position.set(0.10, barY + 0.05, barZ);
    copBlue = addMesh(steer, gBox(0.10, 0.07, 0.075), blueMat, 'copBlue');
    copBlue.position.set(-0.10, barY + 0.05, barZ);
    // spotlight on the fork
    spot = addMesh(steer, gCyl(0.05, 0.055, 0.09, 10), emissiveMat(C.sun, 1.2), 'spotlight');
    spot.position.set(0.12, 0.02, 0.16);
    spot.rotation.x = Math.PI / 2;
    // siren disc
    addMesh(steer, gCyl(0.055, 0.055, 0.02, 10), plainMat(C.chrome, 0.3, 0.45), 'siren').position.set(0, barY + 0.10, barZ - 0.02);
  }

  parts.bike = bike;
  parts.frontWheel = frontWheel;
  parts.rearWheel = rearWheel;
  parts.steer = steer;
  parts.handlebar = barGroup;
  parts.crank = crank;
  parts.pedalL = pedalL;
  parts.pedalR = pedalR;
  parts.crank2 = crank2;
  parts.pedal2L = pedal2L;
  parts.pedal2R = pedal2R;
  parts.seat = seat;
  parts.headlight = headlight;
  parts.tailLight = tailLight;
  parts.copRed = copRed;
  parts.copBlue = copBlue;
  parts.spotlight = spot;
  parts.grips = grips;
  return bike;
}

// ---------------------------------------------------------------------------
// Rider assembly
// ---------------------------------------------------------------------------
function nonEmpty(geo) {
  return geo && geo.attributes && geo.attributes.position && geo.attributes.position.count > 0;
}

function buildRiderInto(chassis, cfg, styleKey, isPlayer, parts) {
  const S = RIDER_STYLES[styleKey];
  const G = riderGeoSet(S, styleKey, isPlayer);
  const rider = new THREE.Group();
  rider.name = 'rider';
  chassis.add(rider);

  const hipY = cfg.saddle.y + 0.12;
  const hipZ = cfg.saddle.z + 0.045;

  const torso = new THREE.Group();
  torso.name = 'torso';
  torso.position.set(0, hipY, hipZ);
  rider.add(torso);
  addMesh(torso, G.torso.matte, MAT.matte, 'jacket');
  if (nonEmpty(G.torso.shiny)) addMesh(torso, G.torso.shiny, MAT.shiny, 'torsoChrome');

  const neck = new THREE.Group();
  neck.name = 'neck';
  neck.position.set(0, 0.50, 0.02);
  torso.add(neck);
  addMesh(neck, G.neck, MAT.matte, 'neckLower');

  const neckMid = new THREE.Group();
  neckMid.position.set(0, G.neckLen, 0);
  neck.add(neckMid);
  addMesh(neckMid, G.neck, MAT.matte, 'neckUpper');

  const head = new THREE.Group();
  head.name = 'head';
  head.position.set(0, G.neckLen, 0);
  neckMid.add(head);
  addMesh(head, G.head.matte, MAT.matte, 'skull');
  if (nonEmpty(G.head.shiny)) addMesh(head, G.head.shiny, MAT.shiny, 'headChrome');
  if (nonEmpty(G.head.lens)) addMesh(head, G.head.lens, MAT.glass, 'sunglasses');
  const eyes = addMesh(head, G.head.pupil, MAT.matte, 'eyes');

  const beak = new THREE.Group();
  beak.name = 'beak';
  beak.position.set(0, 0.06 * S.headSize, 0.16 * S.headSize);
  head.add(beak);
  addMesh(beak, G.beak, MAT.matte, 'beakMesh');

  const pouch = new THREE.Group();
  pouch.name = 'pouch';
  pouch.position.set(0, 0.06 * S.headSize, 0.16 * S.headSize);
  head.add(pouch);
  addMesh(pouch, G.pouch, MAT.matte, 'pouchMesh');

  const shoulderX = 0.205 * S.bulk;
  const shoulderY = 0.42;
  const wingL = new THREE.Group();
  wingL.name = 'wingL';
  wingL.position.set(shoulderX, shoulderY, 0.01);
  torso.add(wingL);
  addMesh(wingL, G.armL.upper, MAT.matte, 'wingUpperL');
  const forearmL = new THREE.Group();
  forearmL.name = 'forearmL';
  forearmL.position.set(0, -G.armA, 0);
  wingL.add(forearmL);
  addMesh(forearmL, G.armL.lower, MAT.matte, 'wingLowerL');

  const wingR = new THREE.Group();
  wingR.name = 'wingR';
  wingR.position.set(-shoulderX, shoulderY, 0.01);
  torso.add(wingR);
  addMesh(wingR, G.armR.upper, MAT.matte, 'wingUpperR');
  const forearmR = new THREE.Group();
  forearmR.name = 'forearmR';
  forearmR.position.set(0, -G.armA, 0);
  wingR.add(forearmR);
  addMesh(forearmR, G.armR.lower, MAT.matte, 'wingLowerR');

  const hipX = 0.115 * S.bulk;
  const legL = new THREE.Group();
  legL.name = 'legL';
  legL.position.set(hipX, hipY - 0.015, hipZ + 0.02);
  chassis.add(legL);
  addMesh(legL, G.legL.thigh, MAT.matte, 'thighL');
  const shinL = new THREE.Group();
  shinL.position.set(0, -G.thighLen, 0);
  legL.add(shinL);
  addMesh(shinL, G.legL.shin, MAT.matte, 'shinL');
  const footL = new THREE.Group();
  footL.position.set(0, -G.shinLen, 0);
  shinL.add(footL);
  addMesh(footL, G.legL.foot, MAT.matte, 'footL');

  const legR = new THREE.Group();
  legR.name = 'legR';
  legR.position.set(-hipX, hipY - 0.015, hipZ + 0.02);
  chassis.add(legR);
  addMesh(legR, G.legR.thigh, MAT.matte, 'thighR');
  const shinR = new THREE.Group();
  shinR.position.set(0, -G.thighLen, 0);
  legR.add(shinR);
  addMesh(shinR, G.legR.shin, MAT.matte, 'shinR');
  const footR = new THREE.Group();
  footR.position.set(0, -G.shinLen, 0);
  shinR.add(footR);
  addMesh(footR, G.legR.foot, MAT.matte, 'footR');

  const tail = new THREE.Group();
  tail.name = 'tail';
  tail.position.set(0, -0.02, -0.13);
  torso.add(tail);
  addMesh(tail, G.tail, MAT.matte, 'tailFeathers');

  parts.rider = rider;
  parts.torso = torso;
  parts.neck = neck;
  parts.neckMid = neckMid;
  parts.head = head;
  parts.beak = beak;
  parts.pouch = pouch;
  parts.eyes = eyes;
  parts.wingL = wingL;
  parts.wingR = wingR;
  parts.forearmL = forearmL;
  parts.forearmR = forearmR;
  parts.legL = legL;
  parts.legR = legR;
  parts.shinL = shinL;
  parts.shinR = shinR;
  parts.footL = footL;
  parts.footR = footR;
  parts.tail = tail;

  return {
    torsoRestY: hipY,
    torsoRestZ: hipZ,
    shoulderL: new THREE.Vector3(shoulderX, shoulderY, 0.01),
    shoulderR: new THREE.Vector3(-shoulderX, shoulderY, 0.01),
    hipL: new THREE.Vector3(hipX, hipY - 0.015, hipZ + 0.02),
    hipR: new THREE.Vector3(-hipX, hipY - 0.015, hipZ + 0.02),
    armA: G.armA,
    armB: G.armB,
    legA: G.thighLen,
    legB: G.shinLen,
  };
}

// ---------------------------------------------------------------------------
// Assembly + public creators
// ---------------------------------------------------------------------------
export const RIG_DIMENSIONS = {
  riderHeight: 1.9, // contract value: nominal rider mass height for camera/collision
  bikeLength: 1.85,
  bikeWidth: 0.55,
  // authored extras (safe for root to ignore)
  totalHeight: 2.52,
  wheelRadius: 0.42,
  wheelbase: 1.38,
};

const _plainMats = new Map();
function plainMat(hex, rough, metal) {
  const key = hex + ':' + rough + ':' + metal;
  let m = _plainMats.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: metal });
    _plainMats.set(key, m);
  }
  return m;
}

function makeAnimState(cfg, parts, rd) {
  return {
    t: 0,
    started: false,
    wheelAngle: 0,
    crankAngle: 0,
    crank2Angle: 0,
    lean: 0,
    wheelie: 0,
    tumble: 0,
    bobPhase: 0,
    pouchAngle: 0,
    pouchVel: 0,
    speedPrev: 0,
    accel: 0,
    yaw: 0,
    wheelR: cfg.rearR,
    crankR: cfg.crankR,
    bbY: cfg.bb.y,
    bbZ: cfg.bb.z,
    steerY: cfg.head.y,
    steerZ: cfg.head.z,
    torsoRestY: rd ? rd.torsoRestY : 0,
    torsoRestZ: rd ? rd.torsoRestZ : 0,
    torsoLean: cfg.torsoLean,
    hipL: rd ? rd.hipL : null,
    hipR: rd ? rd.hipR : null,
    shoulderL: rd ? rd.shoulderL : null,
    shoulderR: rd ? rd.shoulderR : null,
    armA: rd ? rd.armA : 0,
    armB: rd ? rd.armB : 0,
    legA: rd ? rd.legA : 0,
    legB: rd ? rd.legB : 0,
    gripL: parts.grips ? parts.grips.l : null,
    gripR: parts.grips ? parts.grips.r : null,
  };
}

function createRigCore(bikeId, styleKey, isPlayer) {
  const cfg = BIKES[bikeId] || BIKES.bomber;
  bikeId = cfg.id;
  if (!RIDER_STYLES[styleKey]) styleKey = 'player';
  const group = new THREE.Group();
  group.name = 'rig:' + bikeId + ':' + styleKey;

  const lean = new THREE.Group();
  lean.name = 'lean';
  group.add(lean);
  const wheelie = new THREE.Group();
  wheelie.name = 'wheelie';
  wheelie.position.set(0, cfg.rearR, -cfg.wb * 0.5);
  lean.add(wheelie);
  const chassis = new THREE.Group();
  chassis.name = 'chassis';
  chassis.position.set(0, -cfg.rearR, cfg.wb * 0.5);
  wheelie.add(chassis);

  const parts = {};
  const bike = buildBikeInto(chassis, cfg, parts);
  let rd = null;
  if (styleKey) rd = buildRiderInto(chassis, cfg, styleKey, isPlayer, parts);
  parts.group = group;

  const rig = {
    group,
    bike,
    rider: rd ? parts.rider : null,
    parts,
    style: styleKey,
    bikeId,
    isPlayer: !!isPlayer,
    cfg,
    _lean: lean,
    _wheelie: wheelie,
    _chassis: chassis,
    _anim: makeAnimState(cfg, parts, rd),
  };
  return rig;
}

export function createRiderBike(opts = {}) {
  const bikeId = opts && opts.bikeId !== undefined ? opts.bikeId : 'bomber';
  const style = opts && opts.style !== undefined ? opts.style : 'player';
  return createRigCore(BIKES[bikeId] ? bikeId : 'bomber', RIDER_STYLES[style] ? style : 'player', !!(opts && opts.isPlayer));
}

export function createBikeProp(bikeId = 'bomber') {
  const cfg = BIKES[bikeId] ? BIKES[bikeId] : BIKES.bomber;
  const group = new THREE.Group();
  group.name = 'bikeprop:' + cfg.id;
  const lean = new THREE.Group();
  lean.name = 'lean';
  group.add(lean);
  const wheelie = new THREE.Group();
  wheelie.position.set(0, cfg.rearR, -cfg.wb * 0.5);
  lean.add(wheelie);
  const chassis = new THREE.Group();
  chassis.position.set(0, -cfg.rearR, cfg.wb * 0.5);
  wheelie.add(chassis);
  const parts = {};
  const bike = buildBikeInto(chassis, cfg, parts);
  // parked bikes need a stand
  const stand = new THREE.Mesh(gUnitCyl(5), plainMat(C.steel, 0.4, 0.6));
  stand.name = 'kickstand';
  stand.castShadow = true;
  stand.position.set(-0.14, -0.18, 0.02);
  stand.scale.set(0.012, 0.36, 0.012);
  stand.rotation.z = 0.42;
  chassis.add(stand);
  parts.kickstand = stand;
  parts.group = group;
  return { group, parts, bike, bikeId: cfg.id, style: null, rider: null, cfg, _anim: makeAnimState(cfg, parts, null), _lean: lean, _wheelie: wheelie, _chassis: chassis };
}

// ---------------------------------------------------------------------------
// Two-bone IK + animation (allocation-free hot path)
// ---------------------------------------------------------------------------
const _v7 = new THREE.Vector3();
const _v8 = new THREE.Vector3();

function solveIK(upper, lower, rx, ry, rz, tx, ty, tz, a, b, hx, hy, hz) {
  _v2.set(tx - rx, ty - ry, tz - rz);
  let d = _v2.length();
  if (d < 1e-4) {
    upper.quaternion.identity();
    lower.quaternion.identity();
    return;
  }
  const maxD = a + b - 0.004;
  const minD = Math.abs(a - b) + 0.01;
  if (d > maxD) d = maxD;
  else if (d < minD) d = minD;
  _v2.multiplyScalar(1 / _v2.length());
  const dot = hx * _v2.x + hy * _v2.y + hz * _v2.z;
  _v3.set(hx - _v2.x * dot, hy - _v2.y * dot, hz - _v2.z * dot);
  if (_v3.lengthSq() < 1e-6) {
    _v3.set(0, 0, 1);
    _v3.addScaledVector(_v2, -_v2.z);
    if (_v3.lengthSq() < 1e-6) _v3.set(0, 1, 0);
  }
  _v3.normalize();
  const cosA = clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1);
  const sinA = Math.sqrt(Math.max(0, 1 - cosA * cosA));
  _v4.copy(_v2).multiplyScalar(cosA).addScaledVector(_v3, sinA).normalize();
  upper.quaternion.setFromUnitVectors(DOWN, _v4);
  _v5.set(rx + _v4.x * a, ry + _v4.y * a, rz + _v4.z * a);
  _v6.set(tx - _v5.x, ty - _v5.y, tz - _v5.z);
  if (_v6.lengthSq() < 1e-9) _v6.copy(_v4);
  _v6.normalize();
  _q1.copy(upper.quaternion).invert();
  _v6.applyQuaternion(_q1).normalize();
  lower.quaternion.setFromUnitVectors(DOWN, _v6);
}

function chassisToTorso(out, tx, ty, tz, pitch, roll, torsoY, torsoZ) {
  const px = tx;
  const py = ty - torsoY;
  const pz = tz - torsoZ;
  const cr = Math.cos(roll);
  const sr = Math.sin(roll);
  const x1 = px * cr + py * sr;
  const y1 = -px * sr + py * cr;
  const z1 = pz;
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  out.set(x1, y1 * cp + z1 * sp, -y1 * sp + z1 * cp);
  return out;
}

function orientFoot(foot, upper, lower, kick, sg) {
  _q1.copy(upper.quaternion).multiply(lower.quaternion).invert();
  if (kick > 0.001) {
    _q2.setFromAxisAngle(AXIS_Y, -sg * 0.7 * kick);
    _q3.setFromAxisAngle(AXIS_X, 0.45 * kick);
    _q2.multiply(_q3);
    foot.quaternion.copy(_q1).multiply(_q2);
  } else {
    foot.quaternion.copy(_q1);
  }
}

export function animateRig(rig, s) {
  if (!rig || !rig._anim) return;
  const st = rig._anim;
  const p = rig.parts;

  if (!s) s = EMPTY_STATE;
  const tNow = num(s.t, st.t + 0.016);
  let dt = tNow - st.t;
  if (!st.started) {
    dt = 0.016;
    st.started = true;
  } else if (!(dt > 0) || dt > 0.12) {
    dt = 0.016;
  }
  st.t = tNow;

  const speed = clamp(num(s.speed, 0), -40, 60);
  const speedNorm = clamp(num(s.speedNorm, Math.abs(speed) * 0.1), 0, 1);
  const steer = clamp(num(s.steer, 0), -1, 1);
  const brake = clamp(num(s.brake, 0), 0, 1);
  const boost = clamp(num(s.boost, 0), 0, 1);
  const kick = clamp(num(s.kick, 0), 0, 1);
  const grab = clamp(num(s.grab, 0), 0, 1);
  const wheelieT = clamp(num(s.wheelie, 0), 0, 1);
  const tumbleT = clamp(Math.max(num(s.tumble, 0), s.crash ? 1 : 0), 0, 1);
  const headYawRaw = num(s.headYaw, 0);
  const yawT = Math.abs(headYawRaw) > 1.05 ? clamp(headYawRaw, -0.9, 0.9) : headYawRaw * 0.55;
  const pedal = s.pedal === undefined ? true : !!s.pedal;

  const easeLean = 1 - Math.exp(-dt * 7);
  const easePitch = 1 - Math.exp(-dt * 8);
  const easeTumble = 1 - Math.exp(-dt * 5);
  const easeYaw = 1 - Math.exp(-dt * 10);
  st.lean += (steer * (0.07 + 0.40 * speedNorm) - st.lean) * easeLean;
  st.wheelie += (wheelieT - st.wheelie) * easePitch;
  st.tumble += (tumbleT - st.tumble) * easeTumble;
  st.yaw += (yawT - st.yaw) * easeYaw;
  st.accel = clamp((speed - st.speedPrev) / Math.max(dt, 0.001), -40, 40);
  st.speedPrev = speed;

  // ---- wheels / drivetrain ------------------------------------------------
  const wheelSpin = (speed / st.wheelR) * dt;
  st.wheelAngle = (st.wheelAngle + wheelSpin) % (Math.PI * 2);
  if (p.frontWheel) p.frontWheel.rotation.x = st.wheelAngle;
  if (p.rearWheel) p.rearWheel.rotation.x = st.wheelAngle;
  if (pedal) st.crankAngle = (st.crankAngle + wheelSpin * 0.55) % (Math.PI * 2);
  if (p.crank) p.crank.rotation.x = st.crankAngle;
  if (p.pedalL) p.pedalL.rotation.x = -st.crankAngle;
  if (p.pedalR) p.pedalR.rotation.x = -st.crankAngle;
  if (p.crank2) {
    st.crank2Angle = (st.crank2Angle + wheelSpin * 0.55) % (Math.PI * 2);
    p.crank2.rotation.x = st.crank2Angle;
    if (p.pedal2L) p.pedal2L.rotation.x = -st.crank2Angle;
    if (p.pedal2R) p.pedal2R.rotation.x = -st.crank2Angle;
  }

  // ---- chassis attitude ---------------------------------------------------
  const steerAngle = -steer * (0.42 - 0.18 * speedNorm);
  if (p.steer) p.steer.rotation.y = steerAngle;
  rig._lean.rotation.z = st.lean + st.tumble * 1.35;
  rig._lean.rotation.x = st.tumble * 0.30;
  rig._wheelie.rotation.x = -st.wheelie * 0.55;

  // cop strobe
  if (p.copRed && p.copBlue) {
    const phase = (tNow * 2.4) % 1;
    const on = phase < 0.5;
    p.copRed.material.emissiveIntensity = on ? 3.0 : 0.15;
    p.copBlue.material.emissiveIntensity = on ? 0.15 : 3.0;
  }

  if (!rig.rider) return;

  // ---- body ---------------------------------------------------------------
  st.bobPhase += dt * (3.2 + 6.0 * speedNorm);
  const bob = Math.sin(st.bobPhase) * 0.013 * (0.3 + speedNorm);
  const bobPitch = Math.cos(st.bobPhase) * 0.022 * (0.3 + speedNorm);
  const tumble = st.tumble;
  const lean = st.lean;
  const pitch =
    st.torsoLean +
    clamp(st.accel * 0.006, -0.14, 0.14) -
    kick * 0.18 +
    brake * 0.05 -
    st.wheelie * 0.10 +
    tumble * 0.35 +
    bobPitch;
  const roll = -lean * 0.55 - steer * 0.05 * speedNorm + tumble * 0.4;

  const torso = p.torso;
  torso.position.y = st.torsoRestY + bob + tumble * 0.05;
  torso.position.z = st.torsoRestZ - tumble * 0.10;
  _q2.setFromAxisAngle(AXIS_Z, roll);
  _q3.setFromAxisAngle(AXIS_X, pitch);
  torso.quaternion.copy(_q2).multiply(_q3);

  // neck + head counter-lean
  if (p.neck) {
    p.neck.rotation.x = -pitch * 0.55 + 0.02 + st.wheelie * 0.12;
    p.neck.rotation.y = st.yaw * 0.30;
    p.neck.rotation.z = -roll * 0.55;
  }
  if (p.neckMid) {
    p.neckMid.rotation.x = -0.10 - bobPitch * 0.5;
    p.neckMid.rotation.y = st.yaw * 0.25;
    p.neckMid.rotation.z = -roll * 0.25;
  }
  if (p.head) {
    p.head.rotation.x = 0.08 + pitch * 0.25 + Math.sin(st.bobPhase * 0.5) * 0.01;
    p.head.rotation.y = st.yaw * 0.55;
    p.head.rotation.z = roll * 0.55 + steer * 0.04;
  }
  if (p.tail) {
    p.tail.rotation.x = 0.10 + Math.sin(st.bobPhase * 0.7) * 0.06 + speedNorm * 0.10;
    p.tail.rotation.y = -steer * 0.25 + Math.sin(st.bobPhase * 0.5) * 0.05;
  }

  // beak + pouch secondary motion
  const open =
    boost * 0.30 +
    kick * 0.28 +
    brake * 0.05 +
    tumble * 0.35 +
    Math.max(st.accel, 0) * 0.004;
  const pouchTarget = open + Math.sin(st.bobPhase * 1.3) * 0.015 * (0.4 + speedNorm);
  st.pouchVel += ((pouchTarget - st.pouchAngle) * 140 - st.pouchVel * 16) * dt;
  st.pouchAngle += st.pouchVel * dt;
  st.pouchAngle = clamp(st.pouchAngle, -0.6, 0.9);
  if (p.pouch) {
    p.pouch.rotation.x = st.pouchAngle + 0.04;
    p.pouch.rotation.z = Math.sin(st.bobPhase * 1.7) * 0.02;
    p.pouch.scale.set(1 + st.pouchAngle * 0.04, 1 + st.pouchAngle * 0.10, 1);
  }
  if (p.beak) p.beak.rotation.x = -st.pouchAngle * 0.25 + Math.sin(st.bobPhase * 1.1) * 0.012;
  if (p.eyes) {
    p.eyes.position.x = steer * 0.010;
    p.eyes.position.z = 0.006 + speedNorm * 0.004;
  }

  // ---- legs: real pedalling IK -------------------------------------------
  const ca = Math.cos(st.crankAngle);
  const sa = Math.sin(st.crankAngle);
  const cr = st.crankR;
  const kickS = smooth(kick);
  const flail = tumble;
  const flailT = Math.sin(st.bobPhase * 2.1);

  for (let side = 0; side < 2; side++) {
    const sg = side === 0 ? 1 : -1; // +1 = rider's left (+X)
    const hip = side === 0 ? st.hipL : st.hipR;
    const leg = side === 0 ? p.legL : p.legR;
    const shin = side === 0 ? p.shinL : p.shinR;
    const foot = side === 0 ? p.footL : p.footR;
    if (!hip || !leg || !shin || !foot) continue;
    const pedalX = sg * 0.148;
    const pedalY = st.bbY + (side === 0 ? ca : -ca) * cr;
    const pedalZ = st.bbZ + (side === 0 ? sa : -sa) * cr;
    let tx = pedalX;
    let ty = pedalY + 0.065;
    let tz = pedalZ - 0.01;
    let kickAmt = 0;
    if (side === 1 && kickS > 0.001) {
      // right leg swings out for a street kick
      const kx = hip.x - 0.44;
      const ky = hip.y - 0.16 + flailT * 0.02;
      const kz = hip.z + 0.52;
      tx = lerp(tx, kx, kickS);
      ty = lerp(ty, ky, kickS);
      tz = lerp(tz, kz, kickS);
      kickAmt = kickS;
    }
    if (flail > 0.001) {
      const fx = hip.x + sg * (0.34 + Math.abs(flailT) * 0.14);
      const fy = hip.y - 0.34 + flailT * 0.20;
      const fz = hip.z + 0.30 + Math.sin(st.bobPhase * 1.7 + side) * 0.20;
      tx = lerp(tx, fx, flail);
      ty = lerp(ty, fy, flail);
      tz = lerp(tz, fz, flail);
      kickAmt = Math.max(kickAmt, flail * 0.7);
    }
    solveIK(leg, shin, hip.x, hip.y, hip.z, tx, ty, tz, st.legA, st.legB, sg * 0.25, 0, 1);
    orientFoot(foot, leg, shin, kickAmt, sg);
  }

  // ---- wing-arms: hold the bars, reach, grab, flail -----------------------
  if (!p.wingL || !p.wingR) return;
  const caS = Math.cos(steerAngle);
  const saS = Math.sin(steerAngle);
  const torsoY = torso.position.y;
  const torsoZ = torso.position.z;

  for (let side = 0; side < 2; side++) {
    const sg = side === 0 ? 1 : -1;
    const wing = side === 0 ? p.wingL : p.wingR;
    const fore = side === 0 ? p.forearmL : p.forearmR;
    const shoulder = side === 0 ? st.shoulderL : st.shoulderR;
    const gripBase = side === 0 ? st.gripL : st.gripR;
    if (!wing || !fore || !shoulder || !gripBase) continue;
    // bar grip in chassis space, rotated by steering
    const relX = gripBase.x;
    const relZ = gripBase.z - st.steerZ;
    const gx = relX * caS + relZ * saS;
    const gz = st.steerZ + (-relX * saS + relZ * caS);
    let tx = gx;
    let ty = gripBase.y + Math.sin(st.bobPhase * 1.4 + side) * 0.004 * speedNorm;
    let tz = gz;
    if (side === 1) {
      // right wing reach / grab
      if (grab > 0.001) {
        const g = smooth(grab);
        tx = lerp(tx, shoulder.x - 0.58, g);
        ty = lerp(ty, shoulder.y - 0.24 - tumble * 0.10, g);
        tz = lerp(tz, shoulder.z + 0.52, g);
      }
      if (flail > 0.001) {
        tx = lerp(tx, shoulder.x - 0.42 + flailT * 0.18, flail);
        ty = lerp(ty, shoulder.y + 0.18 + flailT * 0.22, flail);
        tz = lerp(tz, shoulder.z + 0.16, flail);
      }
    } else if (flail > 0.001) {
      tx = lerp(tx, shoulder.x + 0.46 + flailT * 0.16, flail);
      ty = lerp(ty, shoulder.y + 0.16 - flailT * 0.20, flail);
      tz = lerp(tz, shoulder.z + 0.20, flail);
    }
    // convert chassis-space target into torso-local space
    chassisToTorso(_v1, tx, ty, tz, pitch, roll, torsoY, torsoZ);
    solveIK(
      wing, fore,
      shoulder.x, shoulder.y, shoulder.z,
      _v1.x, _v1.y, _v1.z,
      st.armA, st.armB,
      sg * 0.9, -0.25, -0.35
    );
  }
}

const EMPTY_STATE = { t: 0 };
