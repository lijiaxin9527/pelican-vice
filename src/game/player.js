/* Arcade bicycle rider: weighty acceleration, speed-sensitive steering, drift, bumps. */

import * as THREE from 'three';
import { BIKES } from '../core/data.js';
import { clamp } from '../core/input.js';

const _f = new THREE.Vector3();
const _p = new THREE.Vector3();
const _n = new THREE.Vector3();

export class Player {
  constructor({ env, audio, particles, cameraRig } = {}) {
    this.env = env;
    this.audio = audio;
    this.particles = particles;
    this.cameraRig = cameraRig;
    this.pos = new THREE.Vector3(env?.start?.x ?? -12, 0, env?.start?.z ?? 3.6);
    this.heading = env?.start?.heading ?? Math.PI / 2;
    this.speed = 6.2;
    this.steer = 0;
    this.lean = 0;
    this.wheelie = 0;
    this.kick = 0;
    this.grab = 0;
    this.tumble = 0;
    this.crashTimer = 0;
    this.drift = 0;
    this.boost = 1;
    this.boosting = false;
    this.boostLock = 0;
    this.bikeId = 'bomber';
    this.def = BIKES.bomber;
    this.radius = 0.62;
    this.bumpCooldown = 0;
    this.dustTimer = 0;
    this.skidTimer = 0;
    this.squealTimer = 0;
    this.lastSafe = new THREE.Vector3(this.pos.x, 0, this.pos.z);
    this.lastSafeHeading = this.heading;
    this.throttleAnim = 0;
    this.assist = 0;
    this.odo = 0;
  }

  setBike(bikeId) {
    if (!BIKES[bikeId]) return false;
    this.bikeId = bikeId;
    this.def = BIKES[bikeId];
    this.boost = clamp(this.boost, 0, this.def.boostMax);
    return true;
  }

  respawn() {
    this.pos.copy(this.lastSafe);
    this.heading = this.lastSafeHeading;
    this.speed = 0;
    this.steer = 0;
    this.lean = 0;
    this.tumble = 0;
    this.crashTimer = 0;
    this.boost = this.def.boostMax;
  }

  get forward() {
    return _f.set(Math.sin(this.heading), 0, Math.cos(this.heading));
  }

  update(dt, input, { heat = 0, frozen = false } = {}) {
    if (frozen) {
      this.speed *= Math.max(0, 1 - dt * 6);
      return;
    }
    const def = this.def;
    this.bumpCooldown = Math.max(0, this.bumpCooldown - dt);
    this.boostLock = Math.max(0, this.boostLock - dt);

    if (this.crashTimer > 0) {
      this.crashTimer = Math.max(0, this.crashTimer - dt);
      this.tumble = Math.min(1, this.tumble + dt * 2.4);
      this.speed *= Math.max(0, 1 - dt * 5);
      this.pos.addScaledVector(this.forward, this.speed * dt);
      this.steer *= 1 - dt * 4;
      this.lean *= 1 - dt * 4;
      this._collide(dt, true);
      this.boost = Math.min(def.boostMax, this.boost + dt * 0.08);
      return;
    }
    this.tumble = Math.max(0, this.tumble - dt * 4);

    // ---- steering ----
    const targetSteer = clamp(input.steer || 0, -1, 1);
    const steerRate = 9.5 - Math.min(3.5, Math.abs(this.speed) * 0.16);
    this.steer += (targetSteer - this.steer) * Math.min(1, dt * steerRate);
    if (Math.abs(this.steer) < 0.015) this.steer = 0;

    const speedNorm = Math.min(1, Math.abs(this.speed) / def.maxSpeed);
    const direction = this.speed >= -0.05 ? 1 : -1;
    const lowSpeedGrip = Math.min(1, Math.abs(this.speed) / 5.5);
    const turnRate = def.handling * (0.22 + lowSpeedGrip * 0.78) * (1 - speedNorm * 0.42);
    // Screen-relative steering: D/right must turn toward the rider's right.
    this.heading -= this.steer * turnRate * dt * direction;

    // ---- throttle / brake ----
    let throttle = clamp(input.throttle || 0, 0, 1);
    const brake = clamp(input.brake || 0, 0, 1);
    // A short rolling-start assist so the opening seconds are alive even before
    // the player touches a key. Any real input cancels it immediately.
    if (this.assist > 0) {
      if (throttle > 0.2 || brake > 0.15) this.assist = 0;
      else { throttle = Math.max(throttle, 0.62); this.assist -= dt; }
    }
    this.throttleAnim += (throttle - this.throttleAnim) * Math.min(1, dt * 8);

    const maxSpeed = def.maxSpeed + (this.boosting ? 3.5 : 0);
    if (throttle > 0.01 && this.speed >= -0.4) {
      const power = def.accel * (1 - Math.min(1, Math.max(0, this.speed) / maxSpeed) * 0.72);
      this.speed += power * throttle * dt;
    }
    if (brake > 0.01) {
      if (this.speed > 0.35) {
        this.speed -= def.brake * brake * dt;
        if (brake > 0.55 && this.speed > 0) this.speed -= 2.4 * dt;
      } else if (this.crashTimer <= 0) {
        this.speed -= 4.6 * brake * dt;
      }
    }
    if (throttle < 0.02 && brake < 0.02) {
      this.speed -= this.speed * 0.28 * dt;
      this.speed -= Math.sign(this.speed) * 0.55 * dt;
      if (Math.abs(this.speed) < 0.12) this.speed = 0;
    }

    // ---- boost ----
    const wantsBoost = Boolean(input.boost) && this.boost > 0.03 && this.speed > 2;
    if (wantsBoost) {
      this.boosting = true;
      this.boost = Math.max(0, this.boost - dt * (0.24 + speedNorm * 0.06));
      this.speed += def.boostForce * dt * (0.65 + 0.35 * (1 - speedNorm));
      if (this.boost <= 0.0) this.boosting = false;
      this.wheelie = Math.min(1, this.wheelie + dt * 3.5);
      this.particles?.spawnSparks(
        _p.copy(this.pos).addScaledVector(this.forward, -0.8).add(_n.set(0, 0.35, 0)),
        1, 0xffcb6b, this.forward,
      );
    } else {
      this.boosting = false;
      const regen = 0.055 + (throttle > 0.2 ? 0.035 : 0.015) + (this.drift > 0.4 ? 0.06 : 0);
      this.boost = Math.min(def.boostMax, this.boost + regen * dt);
    }
    this.wheelie = Math.max(0, this.wheelie - dt * (wantsBoost ? 0.5 : 2.4));

    // ---- drift ----
    const driftTarget = brake > 0.5 && Math.abs(this.steer) > 0.35 && Math.abs(this.speed) > 8 ? 1 : 0;
    this.drift += (driftTarget - this.drift) * Math.min(1, dt * 5);
    if (this.drift > 0.15) {
      this.speed -= this.drift * 1.8 * dt;
      this.heading -= this.steer * this.drift * 0.7 * dt * direction;
    }

    // ---- integrate ----
    this.speed = clamp(this.speed, -5.2, def.maxSpeed + 6);
    this.pos.addScaledVector(this.forward, this.speed * dt);
    this.odo += Math.abs(this.speed) * dt;

    // lean
    const leanTarget = this.steer * Math.min(1, Math.abs(this.speed) / 12) * 0.62;
    this.lean += (leanTarget - this.lean) * Math.min(1, dt * 7);

    this._collide(dt, false);
    this._ground(dt);
    this._effects(dt, speedNorm, brake);

    if (this.bumpCooldown <= 0) {
      this.lastSafe.copy(this.pos);
      this.lastSafeHeading = this.heading;
    }
  }

  _ground(dt) {
    // Curbs, boardwalk and the pier deck are a few centimetres above the sand.
    const x = this.pos.x, z = this.pos.z;
    let y = 0;
    if (Math.abs(x - 310) < 4.6 && z >= 18) y = 0.19;
    else if (z > 13 && z < 18) y = 0.13;
    else if ((z >= 9 && z <= 13) || (z >= -13 && z <= -9)) y = 0.12;
    this.pos.y += (y - this.pos.y) * Math.min(1, dt * 12);
    if (Math.abs(this.pos.y - y) < 0.002) this.pos.y = y;
  }

  _effects(dt, speedNorm, brake) {
    this.dustTimer -= dt;
    this.skidTimer -= dt;
    this.squealTimer -= dt;
    if (this.dustTimer <= 0 && Math.abs(this.speed) > 2 && this.crashTimer <= 0) {
      this.dustTimer = 0.12;
      if (this.drift > 0.3) {
        _p.copy(this.pos).addScaledVector(this.forward, -0.65);
        this.particles?.spawnDust(_p, 2, 0xf3d3a2, 0.7);
      }
    }
    if (this.squealTimer <= 0 && brake > 0.7 && this.speed > 6) {
      this.squealTimer = 0.55;
      this.audio?.play('tire', { volume: 0.55 });
    }
    if (this.skidTimer <= 0 && (this.drift > 0.35 || (brake > 0.7 && this.speed > 11))) {
      this.skidTimer = 0.055;
      _p.copy(this.pos).addScaledVector(this.forward, -0.62);
      this.particles?.addSkid(_p.x, _p.z, this.heading, speedNorm);
      if (this.drift > 0.4) this.particles?.spawnDust(_p, 2, 0xcfc4ae, 0.9);
    }
  }

  _collide(dt, duringCrash) {
    const bounds = this.env?.bounds || { xMin: -536, xMax: 536, zMin: -66, zMax: 43 };
    let hit = false;
    if (this.pos.x < bounds.xMin + this.radius) { this.pos.x = bounds.xMin + this.radius; hit = true; }
    if (this.pos.x > bounds.xMax - this.radius) { this.pos.x = bounds.xMax - this.radius; hit = true; }
    if (this.pos.z < bounds.zMin + this.radius) { this.pos.z = bounds.zMin + this.radius; hit = true; }
    if (this.pos.z > bounds.zMax - this.radius) {
      this.pos.z = bounds.zMax - this.radius; hit = true;
      if (this.speed > 6) {
        this.particles?.spawnSplash(_p.copy(this.pos).add(_n.set(0, 0.2, 0)), 14, 0.9);
        this.audio?.play('splash');
      }
    }

    for (let i = 0; i < (this.env?.colliders?.length || 0); i++) {
      const c = this.env.colliders[i];
      if (this.pos.x + this.radius < c.minX || this.pos.x - this.radius > c.maxX ||
          this.pos.z + this.radius < c.minZ || this.pos.z - this.radius > c.maxZ) continue;
      const cx = clamp(this.pos.x, c.minX, c.maxX);
      const cz = clamp(this.pos.z, c.minZ, c.maxZ);
      let dx = this.pos.x - cx, dz = this.pos.z - cz;
      let d2 = dx * dx + dz * dz;
      if (d2 > this.radius * this.radius) continue;
      const d = Math.sqrt(Math.max(1e-5, d2));
      if (d < 0.0001) {
        // inside: push out the shortest side
        const to = [
          [c.minX - this.radius - this.pos.x, 0], [c.maxX + this.radius - this.pos.x, 0],
          [0, c.minZ - this.radius - this.pos.z], [0, c.maxZ + this.radius - this.pos.z],
        ].sort((a, b) => Math.abs(a[0] + a[1]) - Math.abs(b[0] + b[1]))[0];
        this.pos.x += to[0]; this.pos.z += to[1];
        hit = true;
      } else {
        const push = (this.radius - d) + 0.01;
        this.pos.x += (dx / d) * push;
        this.pos.z += (dz / d) * push;
        const nx = dx / d, nz = dz / d;
        const dot = this.forward.x * nx + this.forward.z * nz;
        if (Math.abs(this.speed) > 1) {
          this.speed *= Math.max(-0.1, 1 - Math.abs(dot) * 0.9) * 0.55;
        }
        hit = true;
      }
    }
    for (let i = 0; i < (this.env?.circles?.length || 0); i++) {
      const c = this.env.circles[i];
      let dx = this.pos.x - c.x, dz = this.pos.z - c.z;
      const rr = c.r + this.radius;
      const d2 = dx * dx + dz * dz;
      if (d2 > rr * rr) continue;
      const d = Math.sqrt(Math.max(1e-5, d2));
      const push = rr - d + 0.02;
      this.pos.x += (dx / d) * push;
      this.pos.z += (dz / d) * push;
      this.speed *= 0.6;
      hit = true;
    }

    if (hit) {
      if (this.bumpCooldown <= 0 && !duringCrash) {
        this.bumpCooldown = 0.45;
        const hard = Math.abs(this.speed) > 13;
        this.audio?.play(hard ? 'crash' : 'bump', { intensity: hard ? 1 : 0.5 });
        this.cameraRig?.addTrauma(hard ? 0.55 : 0.22);
        _p.copy(this.pos).add(_n.set(0, 0.4, 0));
        this.particles?.spawnDust(_p, hard ? 14 : 5, 0xf3d3a2, hard ? 1.4 : 0.8);
        if (hard && this.speed > 14 && this.crashTimer <= 0) {
          this.bumpCooldown = 0.8;
          this.crashTimer = 1.05;
          this.tumble = 0.2;
          this.audio?.play('feathers');
          this.particles?.spawnFeathers(_p, 16, 0xfff3dc, 1.2);
          this.cameraRig?.addTrauma(0.75);
        }
      }
    }
  }

  addBoost(amount) {
    this.boost = clamp(this.boost + amount, 0, this.def.boostMax);
  }
}
