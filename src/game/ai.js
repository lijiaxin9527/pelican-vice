/* Traffic, victims, patrol cops and loose bikes. Rideable cast on the Coral Coast. */

import * as THREE from 'three';
import { BIKES, COP_NAMES, VICTIM_TEMPLATES, QUIPS_BY_STYLE } from '../core/data.js';
import { createRiderBike, animateRig } from '../world/rig.js';
import { clamp } from '../core/input.js';

const _v = new THREE.Vector3();
const _f = new THREE.Vector3();
const _p = new THREE.Vector3();

let agentSeq = 0;

function teamColor(style) { return style === 'cop' ? 0xff4f9a : 0xffffff; }

function makeRig(scene, bikeId, style) {
  const rig = createRiderBike({ bikeId, style });
  rig.group.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
  scene.add(rig.group);
  return rig;
}

class RoadAgent {
  constructor({ scene, env, particles, audio, kind = 'victim', template = null }) {
    this.id = ++agentSeq;
    this.kind = kind;
    this.env = env;
    this.particles = particles;
    this.audio = audio;
    this.template = template || VICTIM_TEMPLATES[0];
    this.style = this.template.style;
    this.bikeId = this.template.bikeId;
    this.def = BIKES[this.bikeId] || BIKES.bomber;
    this.rig = makeRig(scene, this.bikeId, this.style);
    this.pos = new THREE.Vector3(0, 0, 0);
    this.heading = Math.PI / 2;
    this.speed = 7;
    this.baseSpeed = this.template.speed || 8;
    this.lane = 4.3;
    this.dir = 1;
    this.mode = 'ride';
    this.tumbleT = 0;
    this.hitCooldown = 0;
    this.wobble = Math.random() * 6.28;
    this.turnCooldown = 0;
    this.sideReturn = 0;
    this.name = this.template.name || COP_NAMES[this.id % COP_NAMES.length];
    this.quip = this.template.quip || '';
    this.alive = true;
    this.visible = true;
    this.headingOffset = (Math.random() - 0.5) * 0.06;
    this.laneTarget = this.lane;
    this.cop = kind === 'cop';
    this.bust = 0;
    this.chaseTime = 0;
    this.reaction = 0;
    this.rig.group.visible = false;
  }

  place(x, lane, dir = 1) {
    this.dir = dir;
    this.lane = lane;
    this.laneTarget = lane;
    this.pos.set(x, 0, lane);
    this.heading = dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    this.rig.group.position.copy(this.pos);
    this.rig.group.rotation.set(0, this.heading, 0);
    this.rig.group.visible = true;
    this.alive = true;
    this.mode = 'ride';
    this.speed = this.baseSpeed * (0.8 + Math.random() * 0.4);
    this.tumbleT = 0;
    this.bust = 0;
  }

  tumble(dirX = 0, dirZ = 0) {
    if (this.mode === 'tumble') return false;
    this.mode = 'tumble';
    this.tumbleT = 0;
    this.speed *= 0.55;
    this.tumbleDir = new THREE.Vector3(dirX, 0, dirZ).normalize();
    this.audio?.play('feathers');
    this.particles?.spawnFeathers(_p.copy(this.pos).add(_v.set(0, 1.1, 0)), this.cop ? 22 : 18, this.style === 'pouchette' ? 0xff4f9a : 0xfff3dc, 1.15);
    this.cameraShake = 0.25;
    return true;
  }

  update(dt, player, game, all) {
    if (!this.alive) return;
    this.hitCooldown = Math.max(0, this.hitCooldown - dt);
    this.wobble += dt * (3 + this.speed * 0.3);

    if (this.mode === 'tumble') {
      this.tumbleT += dt;
      this.speed *= Math.max(0, 1 - dt * 3.4);
      this.pos.x += (this.tumbleDir?.x || 0) * dt * 2.4;
      this.pos.z += (this.tumbleDir?.z || 0) * dt * 2.4;
      const t = this.tumbleT;
      this.rig.group.position.set(this.pos.x, 0.25 + Math.sin(Math.min(1, t) * Math.PI) * 0.7, this.pos.z);
      this.rig.group.rotation.set(
        Math.sin(t * 7.2) * 0.45 * Math.max(0, 1 - t * 0.45),
        this.heading + t * 2.4,
        Math.sin(t * 9.1) * 0.55 * Math.max(0, 1 - t * 0.35),
      );
      this.rig.rider.visible = true;
      this.rig.bike.visible = false;
      animateRig(this.rig, {
        t: game.time, speed: 0, speedNorm: 0, steer: 0, throttle: 0, brake: 0,
        boost: 0, kick: 0, grab: 0, wheelie: 0, tumble: Math.min(1, t * 1.5), crash: 0, headYaw: 0, pedal: false,
      });
      if (t > 0.9 && Math.random() < dt * 3) {
        this.particles?.spawnFeathers(_p.copy(this.rig.group.position).add(_v.set(0, 0.8, 0)), 2, 0xfff3dc, 0.5);
      }
      if (t > 2.6) this.finishTumble(game);
      return;
    }

    if (this.cop) this._updateCop(dt, player, game, all);
    else this._updateVictim(dt, player, game);
    this._applyRig(dt, player, game);
  }

  _updateVictim(dt, player, game) {
    const bounds = this.env.road;
    const xMin = bounds.xMin + 8, xMax = bounds.xMax - 8;

    // panic if the player buzzes close
    const dx = player.pos.x - this.pos.x;
    const dz = player.pos.z - this.pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist < 9 && this.mode === 'ride') {
      this.laneTarget = this.lane + (Math.sin(this.wobble * 0.7) > 0 ? 1.6 : -1.6) * (this.lane > 0 ? -1 : 1);
      this.speed += (this.baseSpeed * 1.1 - this.speed) * dt * 0.8;
    } else {
      this.laneTarget += (this.lane - this.laneTarget) * Math.min(1, dt * 0.8);
    }
    this.rig.bike.visible = true;
    this.rig.rider.visible = true;

    // rare side-street detour, telegraphed by a lean
    this.turnCooldown -= dt;
    if (this.mode === 'ride' && this.turnCooldown <= 0 && Math.random() < dt * 0.035) {
      const near = (this.env.sideStreets || []).find((s) => Math.abs(s.x - this.pos.x) < 3.2);
      if (near && Math.abs(this.pos.z) < 10) {
        this.mode = 'toSide';
        this.turnCooldown = 20;
        this.side = near;
      }
    }

    if (this.mode === 'toSide') {
      const s = this.side;
      this.pos.x += (s.x - this.pos.x) * Math.min(1, dt * 2.4);
      this.pos.z += (-48 - this.pos.z) * Math.min(1, dt * 1.5);
      if (this.pos.z < -43) {
        this.mode = 'fromSide';
        this.speed = this.baseSpeed * 0.8;
      }
    } else if (this.mode === 'fromSide') {
      this.pos.z += (this.lane - this.pos.z) * Math.min(1, dt * 1.6);
      this.pos.x += (this.side?.x - this.pos.x) * Math.min(1, dt * 2.4);
      if (this.pos.z > this.lane - 2) {
        this.mode = 'ride';
        this.turnCooldown = 25;
      }
    } else {
      this.pos.x += this.dir * this.speed * dt;
      this.pos.z += (this.laneTarget - this.pos.z) * Math.min(1, dt * 1.9);
      if (this.pos.x > xMax) { this.dir = -1; this.heading = -Math.PI / 2; }
      if (this.pos.x < xMin) { this.dir = 1; this.heading = Math.PI / 2; }
    }

    // heading follows actual motion, with a little wobble
    const targetHeading = this._desiredHeading(dt);
    this.heading = angleLerp(this.heading, targetHeading, Math.min(1, dt * 3.2));

    // avoid the player's lane very slightly
    if (dist < 2.2) {
      this.pos.x -= dx * 0.5 * dt;
      this.pos.z -= dz * 0.5 * dt;
    }
  }

  _desiredHeading(dt) {
    if (this.mode === 'toSide') return Math.atan2(this.side.x - this.pos.x, -48 - this.pos.z);
    if (this.mode === 'fromSide') return Math.atan2(0, this.lane - this.pos.z);
    return this.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
  }

  _updateCop(dt, player, game, all) {
    const dx = player.pos.x - this.pos.x;
    const dz = player.pos.z - this.pos.z;
    const dist = Math.hypot(dx, dz);
    this.reaction = Math.min(1, this.reaction + dt * 1.4);

    // desired heading toward a point slightly ahead of the player
    const lead = Math.min(1, dist / 20) * 0.35;
    const tx = player.pos.x + Math.sin(player.heading) * player.speed * lead;
    const tz = player.pos.z + Math.cos(player.heading) * player.speed * lead;
    const want = Math.atan2(tx - this.pos.x, tz - this.pos.z);
    const diff = angleDiff(want, this.heading);
    const turn = (2.1 + Math.min(1.4, dist * 0.03)) * this.reaction;
    this.heading += Math.max(-turn * dt, Math.min(turn * dt, diff));

    // rubber-band toward a fair-but-pressing speed
    const playerSpeedAbs = Math.abs(player.speed);
    let target = Math.min(this.def.maxSpeed - 1, Math.max(11, playerSpeedAbs + (dist > 18 ? 4.2 : -1.5)));
    if (game.heat < 1) target = Math.max(10, playerSpeedAbs * 0.75);
    if (player.pos.z < -15 || player.pos.z > 18) target *= 0.74; // narrow alleys and soft sand
    this.speed += (target - this.speed) * Math.min(1, dt * 1.1);
    if (game.player.crashTimer > 0) this.speed += dt * 5;
    this.pos.x += Math.sin(this.heading) * this.speed * dt;
    this.pos.z += Math.cos(this.heading) * this.speed * dt;

    // clamp cops to the playable strip
    const b = this.env.bounds || { xMin: -534, xMax: 534, zMin: -64, zMax: 43 };
    this.pos.x = Math.max(b.xMin + 1, Math.min(b.xMax - 1, this.pos.x));
    this.pos.z = Math.max(b.zMin + 1, Math.min(b.zMax - 1, this.pos.z));

    // bust pressure when they are on top of you and you are slow / down
    const slow = Math.abs(player.speed) < 5.5 || player.crashTimer > 0;
    if (dist < 4.2 && slow && game.heat > 0 && !game.busted) {
      this.bust = Math.min(1.4, this.bust + dt * (dist < 3.0 ? 1.15 : 0.55));
      game.bustPressure = Math.max(game.bustPressure || 0, this.bust);
    } else {
      this.bust = Math.max(0, this.bust - dt * 1.2);
    }

    // cops nudge apart
    for (const o of all) {
      if (o === this || o.kind !== 'cop' || o.mode !== 'ride') continue;
      const ddx = this.pos.x - o.pos.x, ddz = this.pos.z - o.pos.z;
      const dd = Math.hypot(ddx, ddz);
      if (dd < 3 && dd > 0.001) {
        this.pos.x += (ddx / dd) * dt * 2.2;
        this.pos.z += (ddz / dd) * dt * 2.2;
      }
    }
  }

  _applyRig(dt, player, game) {
    this.rig.group.position.set(this.pos.x, 0, this.pos.z);
    this.rig.group.rotation.set(0, this.heading, 0);
    const speedNorm = Math.min(1, this.speed / (this.def.maxSpeed || 24));
    const steer = this.cop ? clamp(angleDiff(this.heading, this._desiredHeading(dt)) * 1.6, -1, 1) : 0.12 * Math.sin(this.wobble * 0.6);
    animateRig(this.rig, {
      t: game.time + this.id, speed: this.speed, speedNorm, steer,
      throttle: 1, brake: 0, boost: this.cop && game.heat > 2 ? 0.5 : 0,
      kick: 0, grab: 0, wheelie: 0, tumble: 0, crash: 0,
      headYaw: this.cop ? 0 : Math.sin(this.wobble * 0.5) * 0.15,
      pedal: true,
    });
  }

  finishTumble(game) {
    this.alive = false;
    this.rig.group.visible = false;
    if (this.cop) {
      game.onCopDown?.(this);
    } else {
      game.onVictimDown?.(this);
    }
  }

  dispose(scene) {
    scene.remove(this.rig.group);
  }
}

class LooseBike {
  constructor({ scene, env, particles }) {
    this.env = env;
    this.particles = particles;
    this.rig = makeRig(scene, 'bomber', 'tourist');
    this.rig.rider.visible = false;
    this.rig.group.visible = false;
    this.pos = new THREE.Vector3();
    this.heading = 0;
    this.speed = 0;
    this.alive = false;
    this.bikeId = 'bomber';
    this.def = BIKES.bomber;
    this.wobble = 0;
    this.time = 0;
    this.fade = 1;
  }

  spawn(bikeId, pos, heading, speed) {
    this.bikeId = bikeId;
    this.def = BIKES[bikeId] || BIKES.bomber;
    this.pos.copy(pos);
    this.heading = heading;
    this.speed = speed * 0.85;
    this.alive = true;
    this.fade = 1;
    this.time = 0;
    this.rig.group.visible = true;
    this.rig.rider.visible = false;
    this.rig.bike.visible = true;
    this.rig.group.position.copy(this.pos);
    this.rig.group.rotation.set(0, heading, 0);
  }

  update(dt, game) {
    if (!this.alive) return;
    this.time += dt;
    this.speed = Math.max(0, this.speed - dt * 4.2);
    this.pos.x += Math.sin(this.heading) * this.speed * dt;
    this.pos.z += Math.cos(this.heading) * this.speed * dt;
    this.heading += Math.sin(this.time * 8) * dt * 0.35 * Math.min(1, this.speed / 4);
    this.wobble = Math.min(1, this.wobble + dt * (this.speed > 3 ? 2 : 4));
    this.rig.group.position.copy(this.pos);
    this.rig.group.rotation.set(
      this.speed > 2 ? 0 : Math.sin(this.time * 5) * 0.08,
      this.heading,
      this.speed > 2 ? Math.sin(this.time * 7) * 0.12 * Math.min(1, this.speed / 6) : Math.sign(this.heading) * 1.35,
    );
    animateRig(this.rig, {
      t: game.time, speed: this.speed, speedNorm: Math.min(1, this.speed / 20), steer: 0,
      throttle: 0, brake: 0, boost: 0, kick: 0, grab: 0, wheelie: 0, tumble: 0, crash: 0,
      headYaw: 0, pedal: false,
    });
    this.fade = Math.max(0, 1 - Math.max(0, this.time - 24) / 2);
    if (this.fade <= 0) this.alive = false;
    this.rig.group.visible = this.alive;
  }

  dispose(scene) { scene.remove(this.rig.group); }
}

export class Traffic {
  constructor({ scene, env, particles, audio, game, maxVictims = 8 }) {
    this.scene = scene;
    this.env = env;
    this.particles = particles;
    this.audio = audio;
    this.game = game;
    this.victims = [];
    this.cops = [];
    this.loose = [];
    this.tombstones = [];
    this.spawnTimer = 0;
    this.copSpawnTimer = 0;
    this.initial = true;
    this.maxVictims = Math.max(2, maxVictims | 0);
  }

  spawnInitial(player) {
    const spots = this.env.npcSpawns || [];
    const first = VICTIM_TEMPLATES.find((t) => t.bikeId === 'fixie') || VICTIM_TEMPLATES[0];
    const v0 = new RoadAgent({ scene: this.scene, env: this.env, particles: this.particles, audio: this.audio, template: first });
    v0.place(18, 4.1, 1);
    v0.baseSpeed = 5.6;
    v0.speed = 5.4;
    v0.name = 'Skeevy Steve';
    v0.quip = 'I found that bike! In a dumpster! A very expensive dumpster!';
    this.victims.push(v0);

    // nearby visible traffic so the first seconds feel alive
    const presets = [
      ['gus', 'tank', 8.0, 58, -4.2, -1],
      ['pouchette', 'goldwing', 9.8, 86, 4.4, 1],
      ['mimi', 'tandem', 8.4, -34, -4.0, -1],
      ['tourist', 'bomber', 6.2, -62, 4.6, 1],
      ['racer', 'fixie', 12.4, 120, 4.2, 1],
    ];
    for (const [style, bikeId, speed, x, lane, dir] of presets.slice(0, Math.max(0, this.maxVictims - 1))) {
      const template = VICTIM_TEMPLATES.find((t) => t.style === style) || VICTIM_TEMPLATES[0];
      const a = new RoadAgent({ scene: this.scene, env: this.env, particles: this.particles, audio: this.audio, template });
      a.place(x, lane, dir);
      a.baseSpeed = speed;
      this.victims.push(a);
    }
    this.initial = false;
  }

  get all() { return this.victims.concat(this.cops); }

  setBudget(n) {
    this.maxVictims = Math.max(2, n | 0);
    while (this.victims.length > this.maxVictims) {
      const v = this.victims.pop();
      if (v) v.dispose(this.scene);
    }
  }

  update(dt, player, game) {
    this.spawnTimer -= dt;
    const all = this.all;
    for (const a of this.victims) a.update(dt, player, game, all);
    for (const a of this.cops) a.update(dt, player, game, all);
    for (const b of this.loose) b.update(dt, game);
    this._playerContact(player, game);

    // cull far / dead victims
    for (let i = this.victims.length - 1; i >= 0; i--) {
      const a = this.victims[i];
      if (!a.alive) {
        const dead = this.tombstones.find((t) => t.agent === a);
        if (dead) dead.life -= dt;
        if (!dead) this.tombstones.push({ agent: a, life: 0.2 });
        if (this.tombstones.find((t) => t.agent === a)?.life <= 0) {
          a.dispose(this.scene);
          this.victims.splice(i, 1);
        }
        continue;
      }
      if (Math.abs(a.pos.x - player.pos.x) > 220) {
        a.dispose(this.scene);
        this.victims.splice(i, 1);
      }
    }
    this.tombstones = this.tombstones.filter((t) => t.life > 0);

    // keep traffic populated ahead
    if (this.spawnTimer <= 0 && this.victims.length < this.maxVictims) {
      this.spawnTimer = 1.6 + Math.random() * 1.8;
      this.spawnAhead(player);
    }

    // cops: spawn while wanted, retire when cold
    if (game.heat >= 1 && !game.busted) {
      this.copSpawnTimer -= dt;
      const wantCops = Math.min(3, 1 + Math.floor(game.heat / 1.45));
      if (this.cops.filter((c) => c.alive).length < wantCops && this.copSpawnTimer <= 0) {
        this.copSpawnTimer = 2.4;
        this.spawnCop(player, game);
      }
    } else if (game.heat < 0.35) {
      for (const c of this.cops) c.alive = false;
    }
    for (let i = this.cops.length - 1; i >= 0; i--) {
      if (!this.cops[i].alive) {
        this.cops[i].dispose(this.scene);
        this.cops.splice(i, 1);
      }
    }

    // loose-bike cull
    for (let i = this.loose.length - 1; i >= 0; i--) {
      if (!this.loose[i].alive || Math.abs(this.loose[i].pos.x - player.pos.x) > 200) {
        this.loose[i].dispose(this.scene);
        this.loose.splice(i, 1);
      }
    }
  }

  _playerContact(player, game) {
    const px = player.pos.x, pz = player.pos.z;
    for (const v of this.all) {
      if (!v.alive || v.mode !== 'ride') continue;
      const dx = v.pos.x - px, dz = v.pos.z - pz;
      const d2 = dx * dx + dz * dz;
      if (d2 > 2.2 * 2.2) continue;
      const d = Math.sqrt(Math.max(0.0001, d2));
      if (v.hitCooldown > 0) continue;
      const closing = player.speed - Math.abs(v.speed) * (v.dir > 0 ? 1 : 1);
      if (closing > 8.5 && player.speed > 10) {
        v.hitCooldown = 2.5;
        this.kick(v, player, game);
        game.kicks = (game.kicks || 0) + 1;
        game.heat = Math.min(5, (game.heat || 0) + 0.35);
        player.speed *= 0.82;
        game.cameraRig?.addTrauma(0.55);
        game.ui?.banner({ title: 'SHOULDER CHECK!', sub: 'THE COAST IS A CONTACT SPORT', tone: 'warn', ms: 1700 });
      } else {
        const push = (1.7 - d) * 0.4;
        v.pos.x += (dx / d) * push;
        v.pos.z += (dz / d) * push;
        player.speed *= 0.996;
      }
    }
  }

  spawnAhead(player) {
    const templates = VICTIM_TEMPLATES;
    const t = templates[Math.floor(Math.random() * templates.length)];
    const dir = Math.random() < 0.5 ? 1 : -1;
    const ahead = 55 + Math.random() * 110;
    let x = player.pos.x + dir * ahead;
    const b = this.env.road;
    if (x < b.xMin + 25 || x > b.xMax - 25) x = player.pos.x - dir * (55 + Math.random() * 60);
    if (x < b.xMin + 25 || x > b.xMax - 25) return;
    const lane = dir > 0 ? 4.3 : -4.3;
    const a = new RoadAgent({ scene: this.scene, env: this.env, particles: this.particles, audio: this.audio, template: t });
    a.place(x, lane + (Math.random() - 0.5) * 1.4, dir);
    a.baseSpeed = t.speed * (0.85 + Math.random() * 0.35);
    this.victims.push(a);
  }

  spawnCop(player, game) {
    const dir = Math.random() < 0.7 ? 1 : -1;
    const x = player.pos.x - dir * (30 + Math.random() * 30);
    const a = new RoadAgent({
      scene: this.scene, env: this.env, particles: this.particles, audio: this.audio,
      kind: 'cop', template: { style: 'cop', bikeId: 'cop', speed: 20, quip: 'Pull over!' },
    });
    a.place(Math.max(this.env.road.xMin + 10, Math.min(this.env.road.xMax - 10, x)), dir > 0 ? 4.1 : -4.1, dir);
    a.baseSpeed = 21;
    a.name = COP_NAMES[this.cops.length % COP_NAMES.length];
    a.reaction = 0.1;
    this.cops.push(a);
    this.audio?.play('warn');
  }

  findGrab(player) {
    let best = null, bestD = Infinity;
    const px = player.pos.x, pz = player.pos.z;
    const fx = Math.sin(player.heading), fz = Math.cos(player.heading);
    const check = (obj, kind) => {
      if (!obj.alive) return;
      const dx = obj.pos.x - px, dz = obj.pos.z - pz;
      const d = Math.hypot(dx, dz);
      if (d > 6.2) return;
      // never grab something directly behind your tail
      const fwd = (dx * fx + dz * fz) / Math.max(0.001, d);
      if (fwd < -0.35) return;
      if (d < bestD) { bestD = d; best = { obj, kind, d, fwd }; }
    };
    for (const v of this.victims) if (v.mode === 'ride') check(v, 'victim');
    for (const b of this.loose) check(b, 'loose');
    return best;
  }

  findKick(player) {
    let best = null, bestD = Infinity;
    const px = player.pos.x, pz = player.pos.z;
    const fx = Math.sin(player.heading), fz = Math.cos(player.heading);
    for (const v of this.all) {
      if (!v.alive || v.mode !== 'ride') continue;
      const dx = v.pos.x - px, dz = v.pos.z - pz;
      const d = Math.hypot(dx, dz);
      if (d > 4.0) continue;
      const fwd = (dx * fx + dz * fz) / Math.max(0.001, d);
      if (fwd < -0.2) continue;
      if (d < bestD) { bestD = d; best = v; }
    }
    return best;
  }

  kick(agent, player, game) {
    if (!agent || !agent.alive || agent.mode !== 'ride') return false;
    const dir = _v.set(agent.pos.x - player.pos.x, 0, agent.pos.z - player.pos.z).normalize();
    // send the rider flying; the bike skids loose and can be grabbed
    const bikeId = agent.bikeId;
    const heading = agent.heading;
    const speed = agent.speed;
    const pos = agent.pos.clone();
    agent.tumble(dir.x, dir.z);
    const lb = this.looseBike(bikeId);
    lb.spawn(bikeId, pos, heading, speed);
    this.audio?.play('crash');
    if (agent.cop) {
      this.particles?.spawnSparks(pos, 12, 0xffcb6b);
      game.onCopKicked?.(agent);
    }
    this.audio?.play('kick');
    this.particles?.spawnDust(pos, 8, 0xf3d3a2, 1);
    return true;
  }

  looseBike(bikeId) {
    let lb = this.loose.find((b) => !b.alive) || null;
    if (!lb) {
      lb = new LooseBike({ scene: this.scene, env: this.env, particles: this.particles });
      this.loose.push(lb);
    }
    if (lb.bikeId !== bikeId) {
      // rebuild a rig for the right silhouette
      lb.dispose(this.scene);
      const idx = this.loose.indexOf(lb);
      lb = new LooseBike({ scene: this.scene, env: this.env, particles: this.particles });
      this.loose[idx] = lb;
    }
    return lb;
  }

  removeLoose(lb) {
    lb.alive = false;
    lb.rig.group.visible = false;
  }

  removeAgent(agent) {
    agent.alive = false;
    agent.rig.group.visible = false;
  }
}

function angleDiff(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function angleLerp(a, b, t) {
  return a + angleDiff(b, a) * t;
}

export { angleDiff, angleLerp };
