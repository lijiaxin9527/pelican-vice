/* Third-person chase camera: smooth follow, look-ahead, collision, speed FOV, trauma shake. */

import * as THREE from 'three';

const MODES = [
  { name: 'Chase', dist: 7.4, height: 3.2, look: 5.2, side: 0.1, fov: 62, rate: 7.5 },
  { name: 'Close', dist: 4.7, height: 2.15, look: 4.2, side: 0.05, fov: 68, rate: 10 },
  { name: 'Wide', dist: 11.5, height: 5.2, look: 8.5, side: 0.2, fov: 58, rate: 4.6 },
];

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _d = new THREE.Vector3();
const _look = new THREE.Vector3();
const _smoothLook = new THREE.Vector3();
const _pos = new THREE.Vector3();

export class ChaseCamera {
  constructor(camera, env) {
    this.camera = camera;
    this.env = env;
    this.mode = 0;
    this.trauma = 0;
    this.t = 0;
    this.fov = MODES[0].fov;
    this.punch = 0;
    this.shakeScale = 1;
    this._lookInit = false;
    this._posInit = false;
    this._colliders = env?.colliders || [];
    this._groundY = 0.9;
    this._roll = 0;
    this._lastMode = -1;
  }

  reset(player) {
    this._lookInit = false;
    this._posInit = false;
    this.trauma = 0;
    this.punch = 0;
    this.fov = MODES[this.mode].fov;
    this._roll = 0;
    this._lookInit = false;
    if (player) this.snap(player);
  }

  snap(player) {
    const m = MODES[this.mode];
    const f = _a.set(Math.sin(player.heading), 0, Math.cos(player.heading));
    _pos.copy(player.pos).addScaledVector(f, -m.dist);
    _pos.y += m.height;
    this.camera.position.copy(_pos);
    this.fov = m.fov;
    this.camera.fov = m.fov;
    this.camera.updateProjectionMatrix();
    _look.copy(player.pos).addScaledVector(f, m.look);
    _look.y += 1.35;
    this.camera.lookAt(_look);
    _smoothLook.copy(_look);
    this._lookInit = true;
    this._posInit = true;
  }

  cycle() {
    this.mode = (this.mode + 1) % MODES.length;
    return MODES[this.mode].name;
  }

  addTrauma(v) {
    this.trauma = Math.min(1, this.trauma + v);
  }

  punchFov(v) {
    this.punch = Math.max(this.punch, v);
  }

  update(dt, player) {
    const m = MODES[this.mode];
    if (this._lastMode !== this.mode) {
      this._lastMode = this.mode;
      if (this.mode === 2) this._posInit = false;
    }
    this.t += dt;

    const speedNorm = Math.min(1, Math.abs(player.speed) / 26);
    const f = _a.set(Math.sin(player.heading), 0, Math.cos(player.heading));
    const right = _b.set(-Math.cos(player.heading), 0, Math.sin(player.heading));
    const dist = m.dist + speedNorm * 0.9 + (player.boosting ? 0.7 : 0);
    const height = m.height + speedNorm * 0.25;
    const lookAhead = m.look + speedNorm * 3.4;

    // desired position, swung slightly opposite the lean
    _pos.copy(player.pos)
      .addScaledVector(f, -dist)
      .addScaledVector(right, -player.lean * m.side * 4.0);
    _pos.y = Math.max(this._groundY, player.pos.y + height);

    // desired look: rider head + ahead of travel + little drift into the turn
    _look.copy(player.pos)
      .addScaledVector(f, lookAhead)
      .addScaledVector(right, player.lean * 1.6);
    _look.y = player.pos.y + 1.35;

    // collision: keep camera out of buildings
    const safe = this._resolve(_look, _pos);
    _pos.copy(safe);

    if (!this._posInit) {
      this.camera.position.copy(_pos);
      this._posInit = true;
    } else {
      const k = 1 - Math.exp(-m.rate * dt);
      this.camera.position.lerp(_pos, k);
    }
    if (!this._lookInit) {
      _smoothLook.copy(_look);
      this._lookInit = true;
    } else {
      const k = 1 - Math.exp(-(m.rate + 3.5) * dt);
      _smoothLook.lerp(_look, k);
    }

    // speed FOV + theft punch
    this.punch = Math.max(0, this.punch - dt * 10);
    const portrait = this.camera.aspect < 0.82 ? (0.82 - this.camera.aspect) * 38 : 0;
    const targetFov = m.fov + portrait + speedNorm * 8.5 + (player.boosting ? 6 : 0) - this.punch;
    this.fov += (targetFov - this.fov) * Math.min(1, dt * 4.5);
    if (Math.abs(this.camera.fov - this.fov) > 0.01) {
      this.camera.fov = this.fov;
      this.camera.updateProjectionMatrix();
    }

    // lean roll (positive lean is left) + a whisper of camera inertia
    const targetRoll = -player.lean * (0.06 + speedNorm * 0.05);
    this._roll += (targetRoll - this._roll) * Math.min(1, dt * 6);
    this.camera.up.set(0, 1, 0);
    this.camera.lookAt(_smoothLook);
    this.camera.rotateZ(this._roll);

    // trauma shake: summed sines at unrelated rates, decayed in real time
    this.trauma = Math.max(0, this.trauma - dt * 1.5);
    if (this.trauma > 0.001 && this.shakeScale > 0) {
      const s = this.trauma * this.trauma * this.shakeScale;
      const t = this.t;
      const ox = (Math.sin(t * 41.3) * 0.55 + Math.sin(t * 27.7) * 0.45) * 0.22 * s;
      const oy = (Math.sin(t * 37.1) * 0.5 + Math.sin(t * 23.3) * 0.5) * 0.18 * s;
      this.camera.translateX(ox);
      this.camera.translateY(oy);
      this.camera.rotateZ(Math.sin(t * 29.1) * 0.012 * s);
    }
  }

  _resolve(from, to) {
    // Pull the camera toward the look point if a building block intercepts the segment.
    const dx = to.x - from.x;
    const dz = to.z - from.z;
    const dd = dx * dx + dz * dz;
    if (dd < 0.0001) return to;
    let best = 1;
    for (let i = 0; i < this._colliders.length; i++) {
      const c = this._colliders[i];
      const t = segmentAabb(from.x, from.z, to.x, to.z, c.minX - 0.35, c.maxX + 0.35, c.minZ - 0.35, c.maxZ + 0.35);
      if (t !== null && t < best) best = t;
    }
    if (best < 1) {
      _c.copy(from).lerp(to, Math.max(0.08, best - 0.06));
      _c.y = Math.max(this._groundY, from.y + (to.y - from.y) * Math.max(0.08, best - 0.06));
      return _c;
    }
    return to;
  }
}

/* Slab test for a segment vs. an AABB in XZ. Returns entry t in [0,1] or null. */
function segmentAabb(x0, z0, x1, z1, minX, maxX, minZ, maxZ) {
  const dx = x1 - x0, dz = z1 - z0;
  let tmin = 0, tmax = 1;
  if (Math.abs(dx) < 1e-6) {
    if (x0 < minX || x0 > maxX) return null;
  } else {
    let t1 = (minX - x0) / dx, t2 = (maxX - x0) / dx;
    if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; }
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;
  }
  if (Math.abs(dz) < 1e-6) {
    if (z0 < minZ || z0 > maxZ) return null;
  } else {
    let t1 = (minZ - z0) / dz, t2 = (maxZ - z0) / dz;
    if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; }
    tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2);
    if (tmin > tmax) return null;
  }
  return tmin;
}

export { MODES };
