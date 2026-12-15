/* Pelican Vice — the ride. Owns the run, thefts, kicks, heat, banking, busts and feedback. */

import * as THREE from 'three';
import {
  BIKES, BIKE_ORDER, BUST_LINES, COP_BARKS, KICK_LINES, STEAL_LINES, BANK_LINES, STYLES, BUST_RADIUS,
  BANK_RADIUS, GRAB_RADIUS, KICK_RADIUS, HEAT_MAX, OBJECTIVES, QUIPS_BY_STYLE, RADIO_LINES,
} from '../core/data.js';
import { clamp } from '../core/input.js';
import { queueSave } from '../core/save.js';
import { createRiderBike, animateRig } from '../world/rig.js';
import { Traffic } from './ai.js';
import { Player } from './player.js';

const _v = new THREE.Vector3();
const _p = new THREE.Vector3();
const _f = new THREE.Vector3();
const _c = new THREE.Color();

function fmtMoney(n) {
  return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function fmtTime(s) {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
}

function markerTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 128, 128);
  g.translate(64, 64);
  g.rotate(Math.PI / 4);
  g.fillStyle = '#FF4F9A';
  g.strokeStyle = '#14233D';
  g.lineWidth = 9;
  g.beginPath(); g.roundRect(-28, -28, 56, 56, 10); g.fill(); g.stroke();
  g.rotate(-Math.PI / 4);
  g.fillStyle = '#FFF3DC';
  g.beginPath(); g.moveTo(-9, -14); g.lineTo(9, 0); g.lineTo(-9, 14); g.closePath(); g.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function beamTexture() {
  const c = document.createElement('canvas');
  c.width = 32; c.height = 128;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, 'rgba(255,243,220,0)');
  grad.addColorStop(0.5, 'rgba(46,216,200,0.45)');
  grad.addColorStop(1, 'rgba(46,216,200,0.05)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 32, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class Game {
  constructor({ scene, env, input, particles, cameraRig, save, audio } = {}) {
    this.scene = scene;
    this.env = env;
    this.input = input;
    this.particles = particles;
    this.cameraRig = cameraRig;
    this.save = save;
    this.audio = audio;
    this.ui = null;

    this.screen = 'playing';
    this.mode = 'shift';
    this.time = 0;
    this.runTime = 0;
    this.slowmo = 0;
    this.paused = false;
    this.busted = false;
    this.busting = false;
    this.bustTimer = 0;
    this.bustPressure = 0;
    this.bustLine = BUST_LINES[0];
    this.hudTimer = 0;
    this.prompt = null;
    this.toastCooldown = 0;
    this.tutorial = 0;
    this.tutorialStage = 0;
    this.heat = 0;
    this.heatSight = 0;
    this.heatLostTimer = 0;
    this.haul = 0;
    this.banked = 0;
    this.combo = 1;
    this.comboTimer = 0;
    this.thefts = 0;
    this.kicks = 0;
    this.feathers = 0;
    this.featherTotal = 0;
    this.stable = ['bomber'];
    this.bikeIndex = 0;
    this.player = null;
    this.playerRig = null;
    this.traffic = null;
    this.target = null;
    this.marker = null;
    this.safeMarker = null;
    this.featherMeshes = [];
    this.collectedFeathers = new Set();
    this.bustData = null;
    this.lastQuip = '';
    this.radioTimer = 22;
    this.copBarkTimer = 5;
    this.muted = false;
    this.radioIndex = 0;
    this.copDownCount = 0;
    this.cameraPunch = 0;
    this._tmp = new THREE.Vector3();
    this._pedalCycle = 0;
    this.maxTraffic = (typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches) ? 5 : 8;

    this._buildMarkers();
    this.featherTotal = this.env.featherSpots?.length || 0;
  }

  attachUI(ui) { this.ui = ui; }

  setTrafficBudget(n) {
    this.maxTraffic = Math.max(2, n | 0);
    this.traffic?.setBudget(this.maxTraffic);
  }

  _buildMarkers() {
    const tex = markerTexture();
    this.marker = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false, toneMapped: false }));
    this.marker.scale.set(1.35, 1.35, 1);
    this.marker.visible = false;
    this.marker.renderOrder = 6;
    this.scene.add(this.marker);

    const beamMat = new THREE.MeshBasicMaterial({
      map: beamTexture(), transparent: true, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0.8,
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.7, 2.6, 17, 18, 1, true), beamMat);
    beam.position.y = 8.5;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(3.3, 4.1, 40),
      new THREE.MeshBasicMaterial({ color: 0x2ed8c8, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }),
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.03;
    this.safeMarker = new THREE.Group();
    this.safeMarker.add(beam, ring);
    const sh = this.env.safehouse || { x: -70, z: -20 };
    this.safeMarker.position.set(sh.x, 0, sh.z);
    this.scene.add(this.safeMarker);

    // golden feathers
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xffcb6b, emissive: 0xff9a2e, emissiveIntensity: 0.75, metalness: 0.5, roughness: 0.25 });
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffe6a8, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false });
    for (let i = 0; i < (this.env.featherSpots?.length || 0); i++) {
      const spot = this.env.featherSpots[i];
      const g = new THREE.Group();
      const f = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), goldMat);
      f.scale.set(0.62, 1.35, 0.62);
      f.castShadow = true;
      const r = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.035, 8, 28), ringMat);
      r.rotation.x = Math.PI / 2;
      g.add(f, r);
      g.position.set(spot.x, spot.y || 0.9, spot.z);
      g.userData = { baseY: spot.y || 0.9, index: i, spin: Math.random() * 6.28 };
      this.scene.add(g);
      this.featherMeshes.push(g);
    }
  }

  startShift(mode = 'shift') {
    this.input.clear();
    this.mode = mode;
    this.screen = 'playing';
    this.paused = false;
    this.busted = false;
    this.busting = false;
    this.bustTimer = 0;
    this.bustPressure = 0;
    this.heat = 0;
    this.heatSight = 0;
    this.haul = 0;
    this.banked = 0;
    this.combo = 1;
    this.comboTimer = 0;
    this.thefts = 0;
    this.kicks = 0;
    this.feathers = 0;
    this.runTime = 0;
    this.time = 0;
    this.stable = ['bomber'];
    this.bikeIndex = 0;
    this.collectedFeathers.clear();
    for (const f of this.featherMeshes) f.visible = true;
    this.tutorialStage = 0;
    this.radioTimer = 20;
    this._rebuildPlayer('bomber');
    this.player.pos.set(this.env.start.x, 0, this.env.start.z);
    this.player.heading = this.env.start.heading;
    this.player.speed = this.mode === 'cruise' ? 8.5 : 10.5;
    this.player.assist = 2.4;
    this.player.boost = this.player.def.boostMax;
    this.player.crashTimer = 0;
    this.player.tumble = 0;
    this.cameraRig.reset(this.player);
    this._resetTraffic();
    this.traffic.spawnInitial(this.player);
    this.ui?.showScreen('playing', { mode: this.mode });
    this.ui?.setHUD(this.hudModel(), 0);
    this.ui?.banner({
      title: this.mode === 'cruise' ? 'CORAL COAST' : 'SANTA PELICANO',
      sub: this.mode === 'cruise' ? 'NO PATROL. NO RUSH. JUST SUN.' : 'SHIFT 01 · THE COAST IS YOURS',
      tone: 'sun', ms: 3200,
    });
    this.audio?.setMode(this.mode === 'cruise' ? 'cruise' : 'cruise');
    this.audio?.startSiren?.(false);
    this.save.runs = (this.save.runs || 0) + 1;
    this._queueSave();
    this._showTutorial();
  }

  _resetTraffic() {
    if (this.traffic) {
      for (const a of this.traffic.all) a.dispose(this.scene);
      for (const b of this.traffic.loose) b.dispose(this.scene);
      this.traffic.victims.length = 0;
      this.traffic.cops.length = 0;
      this.traffic.loose.length = 0;
      this.traffic.tombstones.length = 0;
    }
    this.traffic = new Traffic({
      scene: this.scene, env: this.env, particles: this.particles, audio: this.audio, game: this,
      maxVictims: this.maxTraffic || 8,
    });
  }

  _rebuildPlayer(bikeId) {
    if (this.playerRig) {
      this.scene.remove(this.playerRig.group);
      // Rig geometries/materials may be cached and shared between riders; only
      // detach the group here. Geometry caches live for the session.
    }
    this.playerRig = createRiderBike({ bikeId, style: 'player', isPlayer: true });
    this.playerRig.group.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    this.scene.add(this.playerRig.group);
    if (!this.player) {
      this.player = new Player({ env: this.env, audio: this.audio, particles: this.particles, cameraRig: this.cameraRig });
    }
    this.player.setBike(bikeId);
    this.playerRig.group.position.set(this.player.pos.x, 0, this.player.pos.z);
    this.playerRig.group.rotation.set(0, this.player.heading, 0);
    this.stable = this.stable.includes(bikeId) ? this.stable : [...this.stable, bikeId];
    this.bikeIndex = this.stable.indexOf(bikeId);
  }

  _showTutorial() {
    const hints = this.mode === 'cruise'
      ? [
          { title: 'JUST RIDE', body: 'W / ↑ pedal · S / ↓ brake · A D steer · C changes camera' },
        ]
      : [
          { title: 'FIRST VICTIM AHEAD', body: 'Pedal with W / ↑. Pull alongside the pink fixie and press E / left click to grab.' },
        ];
    const h = hints[0];
    this.toast({ eyebrow: 'HOW TO RIDE', title: h.title, body: h.body, tone: 'info', ms: 5200 });
  }

  update(dt) {
    if (this.screen !== 'playing' || this.paused) return;
    dt = Math.min(dt, 0.05);
    this.time += dt;

    if (this.busting) {
      this.bustTimer -= dt;
      this.player.crashTimer = Math.max(this.player.crashTimer, 0.1);
      this.player.update(dt, { steer: 0, throttle: 0, brake: 1, boost: false }, { frozen: true });
      this.traffic?.update(dt * 0.3, this.player, this);
      this.cameraRig.update(dt, this.player);
      this._animatePlayerRig(dt);
      this.particles.update(dt, this.cameraRig.camera, this.player);
      if (this.bustTimer <= 0) this._finalizeBust();
      return;
    }

    this.runTime += dt;
    this.slowmo = Math.max(0, this.slowmo - dt);
    if (this.comboTimer > 0) {
      this.comboTimer = Math.max(0, this.comboTimer - dt);
      if (this.comboTimer <= 0 && this.combo > 1) {
        this.combo = 1;
        this.ui?.showToast({ eyebrow: 'COMBO DROPPED', title: 'THE CHAIN IS COLD', body: 'Steal another ride to heat it back up.', tone: 'info', ms: 2200 });
      }
    }
    const sdt = dt * (this.slowmo > 0 ? 0.34 : 1);
    this.toastCooldown = Math.max(0, this.toastCooldown - dt);

    this._handleDiscrete();

    const frozen = this.busting;
    this.player.update(sdt, this.input, { heat: this.heat, frozen });
    this._updateBikeSwitch(dt);
    this._updateHeat(dt);
    this.traffic?.update(sdt, this.player, this);
    this._updateCopBarks(dt);

    this._checkTheftPrompt();
    this._updateFeathers(dt);
    this._updateSafehouse();
    this._updateCameraAndRig(dt, sdt);
    this.particles.update(dt, this.cameraRig.camera, this.player);
    this._updateMarkers(dt);
    this._updateRadio(dt);

    this.bustPressure = Math.max(this.bustPressure - dt * 0.65, 0);
    for (const c of this.traffic?.cops || []) {
      if (c.alive) this.bustPressure = Math.max(this.bustPressure, c.bust || 0);
    }
    if (this.bustPressure >= 1 && !this.busting) this._triggerBust();

    this._updateAudio(dt);
    this._updateHud(dt);
    this.tutorialStage += dt;
  }

  _handleDiscrete() {
    if (this.input.consume('pause')) { this.pause(); return; }
    if (this.input.consume('camera')) {
      const name = this.cameraRig.cycle();
      this.toast({ eyebrow: 'CAMERA', title: name.toUpperCase(), tone: 'info', ms: 1200 });
    }
    if (this.input.consume('mute')) {
      this.muted = !this.muted;
      this.audio?.setMuted?.(this.muted);
      this.toast({ eyebrow: 'AUDIO', title: this.muted ? 'MUTED' : 'SOUND ON', tone: 'info', ms: 1200 });
    }
    if (this.input.consume('bell')) {
      this.audio?.play('bell');
      this.particles?.spawnSparks(_p.copy(this.player.pos).add(_v.set(0, 1.8, 0)), 4, 0xffcb6b);
    }
    if (this.input.consume('reset')) this._unstick();
    if (this.input.consume('swap')) this.switchBike(1);

    if (this.input.consume('kick')) this.doKick();
    if (this.input.consume('grab')) {
      if (this._canBank()) this.bankHaul();
      else this.doGrab();
    }
  }

  doGrab() {
    if (this.player.crashTimer > 0 || this.busting) return;
    const found = this.traffic?.findGrab(this.player);
    if (!found) {
      if (this.toastCooldown <= 0) {
        this.toastCooldown = 1.4;
        this.toast({ eyebrow: 'NOTHING IN REACH', title: 'GET CLOSER', body: 'Pull alongside a rider or a loose bike.', tone: 'warn', ms: 1500 });
      }
      return;
    }
    const d = found.d;
    const obj = found.obj;
    if (d > (found.kind === 'loose' ? 4.4 : GRAB_RADIUS)) {
      if (this.toastCooldown <= 0) {
        this.toastCooldown = 1.2;
        this.toast({ eyebrow: 'MISSED', title: 'TOO FAR', body: 'Ease in a little closer.', tone: 'warn', ms: 1300 });
      }
      this.audio?.play('fail');
      return;
    }
    if (found.kind === 'victim') {
      const rel = Math.abs(this.player.speed - obj.speed);
      if (rel > 8.5) {
        if (this.toastCooldown <= 0) {
          this.toastCooldown = 1.4;
          this.toast({ eyebrow: 'TOO FAST', title: 'MATCH THEIR SPEED', body: 'Ease off the pedals, then grab.', tone: 'warn', ms: 1600 });
        }
        this.audio?.play('warn');
        return;
      }
    }
    this.player.grab = 1;
    this._steal(found);
  }

  _steal(found) {
    const obj = found.obj;
    const bikeId = found.kind === 'loose' ? obj.bikeId : obj.bikeId;
    const def = BIKES[bikeId] || BIKES.bomber;

    let victimName = '';
    if (found.kind === 'victim') {
      const victim = obj;
      victimName = victim.name || STYLES[victim.style]?.label || 'A pelican';
      const dir = _v.set(victim.pos.x - this.player.pos.x, 0, victim.pos.z - this.player.pos.z).normalize();
      victim.tumble(dir.x, dir.z);
      this.lastQuip = victim.quip || QUIPS_BY_STYLE[victim.style] || '';
      this.heat += 0.9;
      this.audio?.play('feathers');
      this.particles?.spawnFeathers(_p.copy(victim.pos).add(_v.set(0, 1.2, 0)), 26, victim.style === 'pouchette' ? 0xff4f9a : 0xfff3dc, 1.3);
    } else {
      this.traffic.removeLoose(obj);
      this.heat += 0.55;
      this.particles?.spawnSparks(_p.copy(obj.pos).add(_v.set(0, 0.8, 0)), 12, 0xffcb6b);
    }

    this.stable = this.stable.includes(bikeId) ? this.stable : [...this.stable, bikeId];
    this._rebuildPlayer(bikeId);
    this.bikeIndex = this.stable.indexOf(bikeId);
    this.player.speed = Math.max(this.player.speed, 5.5);
    this.player.addBoost(0.35);

    this.thefts += 1;
    this.save.thefts = (this.save.thefts || 0) + 1;
    this.combo = Math.min(5, this.combo + 1);
    this.comboTimer = 18;
    const cash = Math.max(100, Math.round(def.value * this.combo));
    this.haul += cash;
    this.heat = Math.min(HEAT_MAX, this.heat + def.heat * 0.6 + 0.2);
    this.slowmo = 0.22;
    this.cameraRig.addTrauma(0.32);
    this.cameraRig.punchFov(7);
    this.audio?.play('theft');
    this.audio?.play('grab');
    this.audio?.duckMusic(0.45);
    this.audio?.startSiren?.(true);
    this.particles?.spawnConfetti(_p.copy(this.player.pos).add(_v.set(0, 1.5, 0)), 20);
    this.ui?.banner({
      title: STEAL_LINES[(Math.random() * STEAL_LINES.length) | 0],
      sub: `${def.name.toUpperCase()} · +${fmtMoney(cash)} · x${this.combo}`,
      tone: 'steal', ms: 2300,
    });
    this.ui?.flash('steal');
    this.toast({
      eyebrow: def.id === 'goldwing' ? 'JACKPOT' : 'NEW RIDE',
      title: def.name,
      body: `+${fmtMoney(cash)} · lifted from ${victimName || 'a very surprised pelican'} · Q to switch`,
      tone: 'steal', ms: 3200,
    });
    if (this.lastQuip) {
      setTimeout(() => {
        if (this.screen === 'playing') {
          this.ui?.showToast({ eyebrow: 'THE VICTIM', title: '“' + this.lastQuip + '”', body: '', tone: 'info', ms: 3600 });
        }
      }, 750);
    }
    if (this.tutorialStage > 10 && this.heat < 1.9 && !this.save.seenIntro) {
      this.save.seenIntro = true;
      this._queueSave();
    }
  }

  doKick() {
    if (this.player.crashTimer > 0 || this.busting) return;
    const victim = this.traffic?.findKick(this.player);
    if (!victim) {
      this.player.kick = 1;
      this.audio?.play('tire');
      this.cameraRig.addTrauma(0.08);
      return;
    }
    const isCop = victim.cop;
    this.traffic.kick(victim, this.player, this);
    this.player.kick = 1;
    this.kicks += 1;
    this.save.kicks = (this.save.kicks || 0) + 1;
    this.heat = Math.min(HEAT_MAX, this.heat + (isCop ? 1.4 : 0.4));
    this.comboTimer = Math.max(this.comboTimer, 10);
    this.slowmo = 0.1;
    this.cameraRig.addTrauma(isCop ? 0.6 : 0.4);
    this.cameraRig.punchFov(4);
    this.particles?.spawnFeathers(_p.copy(victim.pos).add(_v.set(0, 1.2, 0)), isCop ? 26 : 20, 0xfff3dc, 1.25);
    this.audio?.play('kick');
    this.ui?.banner({
      title: KICK_LINES[(Math.random() * KICK_LINES.length) | 0],
      sub: isCop ? 'THE PATROL IS NOT AMUSED' : 'FEATHERS EVERYWHERE · grab the loose bike',
      tone: 'warn', ms: 2000,
    });
    if (!isCop) {
      this.toast({
        eyebrow: 'KICKED', title: 'LOOSE BIKE!', body: 'Circle back and press E to grab the riderless bike.',
        tone: 'warn', ms: 2500,
      });
    } else {
      this.toast({ eyebrow: 'COP KICKED', title: victim.name?.toUpperCase() || 'PATROL DOWN', body: 'That’s +1 heat and +0 regrets.', tone: 'warn', ms: 2400 });
      this.copDownCount += 1;
    }
  }

  _updateBikeSwitch(dt) {
    if (this.player && this.player.kick > 0) this.player.kick = Math.max(0, this.player.kick - dt * 6.5);
    if (this.player && this.player.grab > 0) this.player.grab = Math.max(0, this.player.grab - dt * 6.5);
  }

  switchBike(dir = 1) {
    if (!this.stable.length) return;
    const next = (this.bikeIndex + (dir > 0 ? 1 : this.stable.length - 1)) % this.stable.length;
    if (next === this.bikeIndex) {
      this.toast({ eyebrow: 'STABLE', title: 'ONLY ONE RIDE', body: 'Steal another bike to build the stable.', tone: 'info', ms: 1400 });
      return;
    }
    const id = this.stable[next];
    const speed = this.player.speed;
    this._rebuildPlayer(id);
    this.bikeIndex = next;
    this.player.speed = speed;
    this.player.wheelie = 1;
    this.audio?.play('swap');
    this.cameraRig.punchFov(4);
    this.particles?.spawnSparks(_p.copy(this.player.pos).add(_v.set(0, 0.8, 0)), 10, BIKES[id].color);
    this.toast({ eyebrow: 'SWITCHED', title: BIKES[id].name, body: BIKES[id].desc, tone: 'info', ms: 2600 });
  }

  _unstick() {
    if (this.player.crashTimer > 0) return;
    let blocked = false;
    const c = this.env.colliders || [];
    for (const b of c) {
      if (this.player.pos.x > b.minX - 1 && this.player.pos.x < b.maxX + 1 &&
          this.player.pos.z > b.minZ - 1 && this.player.pos.z < b.maxZ + 1) { blocked = true; break; }
    }
    if (blocked) {
      this.player.pos.set(this.env.start.x, 0, this.env.start.z);
      this.player.heading = this.env.start.heading;
      this.player.speed = 0;
      this.cameraRig.reset(this.player);
      this.toast({ eyebrow: 'RESET', title: 'BACK ON THE BOULEVARD', tone: 'info', ms: 1500 });
    } else {
      this.player.pos.copy(this.player.lastSafe);
      this.player.heading = this.player.lastSafeHeading;
      this.player.speed = 0;
      this.toast({ eyebrow: 'RESET', title: 'BACK ON TRACK', tone: 'info', ms: 1200 });
    }
  }

  _updateHeat(dt) {
    if (this.mode === 'cruise') { this.heat = 0; return; }
    let nearest = 999;
    for (const c of this.traffic?.cops || []) {
      if (!c.alive) continue;
      nearest = Math.min(nearest, Math.hypot(c.pos.x - this.player.pos.x, c.pos.z - this.player.pos.z));
    }
    const offRoad = this.player.pos.z < -15 || this.player.pos.z > 18;
    const hidden = nearest > 45 || (offRoad && nearest > 19);
    if (this.heat >= 1) {
      if (hidden) this.heatSight = Math.min(7, this.heatSight + dt);
      else this.heatSight = Math.max(0, this.heatSight - dt * 1.6);
      if (this.heatSight > 3.2) {
        this.heat = Math.max(0, this.heat - dt * 0.42);
        if (this.heat === 0) {
          this.heatSight = 0;
          this.audio?.stopSiren?.();
          this.ui?.banner({ title: 'PATROL LOST', sub: 'HEAT CLEARED · BANK IT OR SEND IT', tone: 'good', ms: 2600 });
          this.audio?.play('success');
        }
      }
    } else {
      this.heatSight = 0;
      this.heat = Math.max(0, this.heat - dt * 0.03);
    }
    if (this.heat < 1 && this.traffic?.cops?.length) {
      for (const c of this.traffic.cops) c.alive = false;
      this.audio?.stopSiren?.();
    }
    this.audio?.setSirenLevel?.(this.heat >= 1 ? Math.min(1, 0.35 + this.heat / 5) : 0);
  }

  _canBank() {
    const safe = this.env.safehouse;
    const d = Math.hypot(this.player.pos.x - safe.x, this.player.pos.z - safe.z);
    return this.mode !== 'cruise' && d < BANK_RADIUS && this.haul > 0 && Math.abs(this.player.speed) < 6;
  }

  _checkTheftPrompt() {
    this.prompt = null;
    const safe = this.env.safehouse;
    const dbank = Math.hypot(this.player.pos.x - safe.x, this.player.pos.z - safe.z);
    const atSafe = dbank < BANK_RADIUS;
    if (atSafe && this.haul > 0 && Math.abs(this.player.speed) < 6) {
      this.prompt = {
        key: 'E', label: 'BANK THE HAUL', sub: `${fmtMoney(this.haul)} → The Perch`, kind: 'bank',
      };
      this.ui?.showPrompt(this.prompt);
      return;
    }
    const found = this.traffic?.findGrab(this.player);
    if (found && found.d < 14) {
      const obj = found.obj;
      const isLoose = found.kind === 'loose';
      const def = BIKES[obj.bikeId] || BIKES.bomber;
      const inRange = found.d < (isLoose ? 4.4 : GRAB_RADIUS);
      const rel = found.kind === 'victim' ? Math.abs(this.player.speed - obj.speed) : 0;
      const tooFast = rel > 8.5;
      this.prompt = {
        key: 'E',
        label: inRange ? (tooFast ? 'MATCH SPEED TO GRAB' : `GRAB — ${def.name}`) : `CATCH — ${def.name}`,
        sub: `${obj.name || STYLES[obj.style]?.label || 'RIDER'} · ${fmtMoney(def.value)} · ${Math.round(found.d * 10) / 10}m${tooFast ? ' · ease off' : ''}`,
        kind: 'grab',
        progress: inRange && !tooFast ? 1 : 0,
      };
      this.ui?.showPrompt(this.prompt);
      return;
    }
    this.ui?.hidePrompt();
  }

  _updateFeathers(dt) {
    for (const g of this.featherMeshes) {
      if (!g.visible) continue;
      const d = g.userData;
      g.position.y = d.baseY + Math.sin(this.time * 2 + d.spin) * 0.18;
      g.rotation.y += dt * 1.6;
      g.rotation.z = Math.sin(this.time * 1.4 + d.spin) * 0.15;
      const dx = g.position.x - this.player.pos.x;
      const dz = g.position.z - this.player.pos.z;
      if (dx * dx + dz * dz < 3.4 * 3.4) {
        this._collectFeather(g);
      }
    }
  }

  _collectFeather(g) {
    if (this.collectedFeathers.has(g.userData.index)) return;
    this.collectedFeathers.add(g.userData.index);
    g.visible = false;
    this.feathers += 1;
    this.save.totalFeathers = (this.save.totalFeathers || 0) + 1;
    this.haul += 150;
    this.player.addBoost(0.25);
    this.particles?.spawnConfetti(g.position, 14);
    this.audio?.play('pickup');
    this.cameraRig.punchFov(2);
    this.ui?.showToast({
      eyebrow: 'GOLDEN FEATHER', title: `${this.feathers} / ${this.featherTotal}`, body: '+$150 · turbo topped up', tone: 'good', ms: 2200,
    });
    if (this.feathers === this.featherTotal && this.featherTotal > 0) {
      this.ui?.banner({ title: 'FULL PLUMAGE', sub: 'ALL GOLDEN FEATHERS FOUND · +$1000', tone: 'good', ms: 3000 });
      this.haul += 1000;
      this.audio?.play('success');
    }
  }

  _updateSafehouse() {
    const safe = this.env.safehouse;
    const d = Math.hypot(this.player.pos.x - safe.x, this.player.pos.z - safe.z);
    this.atSafehouse = d < BANK_RADIUS;
    this.safeMarker.visible = true;
    this.safeMarker.children[0].material.opacity = this.haul > 0 ? 0.55 + Math.sin(this.time * 3) * 0.15 : 0.18;
    const ring = this.safeMarker.children[1];
    ring.rotation.z += 0.005;
    const s = 1 + Math.sin(this.time * 2.6) * 0.06;
    ring.scale.set(s, s, s);
  }

  bankHaul() {
    if (this.haul <= 0) {
      this.toast({ eyebrow: 'THE PERCH', title: 'NOTHING TO BANK', body: 'Go take something that isn’t yours.', tone: 'warn', ms: 2000 });
      return;
    }
    if (this.mode === 'cruise') {
      this.toast({ eyebrow: 'CRUISE MODE', title: 'NO SCORE, NO STRESS', body: 'Start a shift if you want the heat.', tone: 'info', ms: 2400 });
      return;
    }
    const amount = this.haul;
    this.banked += amount;
    this.haul = 0;
    this.combo = 1;
    this.comboTimer = 0;
    this.heat = 0;
    this.heatSight = 0;
    this.player.addBoost(this.player.def.boostMax);
    this.audio?.stopSiren?.();
    this.audio?.play('bank');
    this.audio?.duckMusic(0.55);
    this.cameraRig.punchFov(6);
    this.particles?.spawnConfetti(_p.copy(this.player.pos).add(_v.set(0, 2.2, 0)), 34);
    this.ui?.banner({
      title: BANK_LINES[(Math.random() * BANK_LINES.length) | 0],
      sub: `+${fmtMoney(amount)} SECURED · TOTAL ${fmtMoney(this.banked)}`,
      tone: 'good', ms: 3200,
    });
    this.ui?.flash('good');
    this.save.bestBanked = Math.max(this.save.bestBanked || 0, this.banked);
    this.save.bestCombo = Math.max(this.save.bestCombo || 1, this.combo);
    this._queueSave();
    this.toast({ eyebrow: 'THE PERCH', title: 'HAUL BANKED', body: `${fmtMoney(amount)} is safe. Heat cleared. Go bigger.`, tone: 'good', ms: 3200 });
  }

  _triggerBust() {
    if (this.busting || this.busted) return;
    this.busting = true;
    this.bustTimer = 1.7;
    this.player.speed = 0;
    this.player.crashTimer = 1.6;
    this.player.tumble = 0.3;
    this.bustLine = BUST_LINES[(Math.random() * BUST_LINES.length) | 0];
    this.cameraRig.addTrauma(0.9);
    this.cameraRig.punchFov(10);
    this.audio?.play('bust');
    this.audio?.stopSiren?.();
    this.particles?.spawnFeathers(_p.copy(this.player.pos).add(_v.set(0, 1.2, 0)), 42, 0xfff3dc, 1.6);
    this.ui?.banner({ title: 'BUSTED', sub: 'THE PATROL HAS YOU', tone: 'bad', ms: 1800 });
    this.ui?.flash('bad');
    this.save.busts = (this.save.busts || 0) + 1;
    this._queueSave();
  }

  _finalizeBust() {
    this.busting = false;
    this.busted = true;
    this.screen = 'busted';
    this.player.crashTimer = 0;
    this.bustData = {
      haul: this.haul,
      banked: this.banked,
      total: this.haul + this.banked,
      best: Math.max(this.save.bestBanked || 0, this.banked),
      thefts: this.thefts,
      kicks: this.kicks,
      combo: this.combo,
      time: this.runTime,
      bikeName: this.player.def.name,
      bike: this.player.def.short,
      bustLine: this.bustLine,
      line: this.bustLine,
      charge: this.thefts > 0 ? 'GRAND THEFT BICYCLE' : 'RECKLESS PELICANING',
      feathers: this.feathers,
      mode: this.mode,
    };
    this.save.bestBanked = Math.max(this.save.bestBanked || 0, this.banked);
    this.save.bestHaul = Math.max(this.save.bestHaul || 0, this.haul + this.banked);
    this.save.bestCombo = Math.max(this.save.bestCombo || 1, this.combo);
    this._queueSave();
    this.audio?.setMode('busted');
    this.ui?.showScreen('busted', this.bustData);
  }

  pause() {
    if (this.screen !== 'playing' || this.paused || this.busting) return;
    this.paused = true;
    this.input.clear();
    this.ui?.showScreen('paused', this.runSummary());
    this.audio?.setMode('paused');
  }

  resume() {
    this.input.clear();
    this.paused = false;
    this.screen = 'playing';
    this.ui?.showScreen('playing', { mode: this.mode });
    this.audio?.setMode(this.heat >= 1 ? 'chase' : 'cruise');
    this.cameraRig.snap(this.player);
  }

  restart() {
    this.ui?.hidePrompt();
    this.startShift(this.mode === 'cruise' ? 'cruise' : 'shift');
    this.audio?.setMode('cruise');
  }

  quitToTitle() {
    this.screen = 'title';
    this.paused = false;
    this.busting = false;
    this.input.clear();
    this.ui?.showScreen('title', this.titleData());
    this.audio?.setMode('title');
    this.audio?.stopSiren?.();
  }

  runSummary() {
    return {
      haul: this.haul, banked: this.banked, thefts: this.thefts, kicks: this.kicks,
      combo: this.combo, time: this.runTime, feathers: this.feathers,
      heat: this.heat, bikeName: this.player?.def?.name || 'Boardwalk Bomber',
      mode: this.mode,
    };
  }

  titleData() {
    return {
      bestBanked: this.save.bestBanked || 0,
      bestHaul: this.save.bestHaul || 0,
      bestCombo: this.save.bestCombo || 1,
      runs: this.save.runs || 0,
      thefts: this.save.thefts || 0,
      busts: this.save.busts || 0,
      feathers: this.save.totalFeathers || 0,
      lastRun: this.bustData,
    };
  }

  hudModel() {
    const p = this.player;
    const safe = this.env.safehouse;
    const dSafe = Math.hypot(p.pos.x - safe.x, p.pos.z - safe.z);
    let objective, dist = 0;
    if (this.mode === 'cruise') {
      objective = this.feathers < this.featherTotal ? 'Find golden feathers' : 'Cruise the Coral Coast';
      dist = dSafe;
    } else if (this.heat >= 1) {
      objective = OBJECTIVES.escape;
    } else if (this.haul > 0) {
      objective = OBJECTIVES.bank;
      dist = dSafe;
    } else if (this.thefts === 0) {
      objective = OBJECTIVES.steal;
      if (this.target) dist = Math.hypot(this.target.pos.x - p.pos.x, this.target.pos.z - p.pos.z);
    } else {
      objective = OBJECTIVES.stealMore;
      if (this.target) dist = Math.hypot(this.target.pos.x - p.pos.x, this.target.pos.z - p.pos.z);
    }
    return {
      mode: this.mode,
      haul: this.haul,
      banked: this.banked,
      bestBanked: this.save.bestBanked || 0,
      heat: this.heat,
      heatMax: HEAT_MAX,
      wanted: this.heat >= 1,
      combo: this.combo,
      comboTimer: this.comboTimer / 18,
      boost: p.boost / p.def.boostMax,
      boosting: p.boosting,
      bikeName: p.def.name,
      bikeColor: '#' + p.def.color.toString(16).padStart(6, '0'),
      speedKph: Math.round(Math.abs(p.speed) * 3.6),
      feathers: this.feathers,
      feathersTotal: this.featherTotal,
      thefts: this.thefts,
      time: this.runTime,
      objective,
      objectiveDist: dist,
      safehouseDist: dSafe,
      atSafehouse: this.atSafehouse,
      canBank: this.atSafehouse && this.haul > 0,
      busting: this.bustPressure,
      paused: this.paused,
      topSpeed: Math.round(p.def.maxSpeed * 3.6),
    };
  }

  _updateHud(dt) {
    this.hudTimer -= dt;
    if (this.hudTimer <= 0) {
      this.hudTimer = 0.1;
      this.ui?.setHUD(this.hudModel(), dt);
    }
  }

  _updateCameraAndRig(dt, sdt) {
    this.cameraRig.update(dt, this.player);
    if (this.cameraRig.camera.position.y < 0.6) this.cameraRig.camera.position.y = 0.6;
    this._animatePlayerRig(sdt);
  }

  _animatePlayerRig(dt) {
    if (!this.playerRig || !this.player) return;
    const p = this.player;
    this.playerRig.group.position.set(p.pos.x, p.pos.y + (p.crashTimer > 0 ? 0.15 : 0), p.pos.z);
    this.playerRig.group.rotation.set(0, p.heading, 0);
    if (p.crashTimer > 0) {
      this.playerRig.group.rotation.z = Math.sin(this.time * 9) * 0.45 * Math.min(1, p.tumble * 1.6);
      this.playerRig.group.rotation.x = 0.35 * Math.min(1, p.tumble * 1.3);
    }
    animateRig(this.playerRig, {
      t: this.time,
      speed: p.speed,
      speedNorm: Math.min(1, Math.abs(p.speed) / p.def.maxSpeed),
      steer: p.steer,
      throttle: p.throttleAnim,
      brake: Math.abs(p.speed) < 0.2 ? 0 : 0,
      boost: p.boosting ? 1 : 0,
      kick: p.kick,
      grab: p.grab,
      wheelie: p.wheelie,
      tumble: p.crashTimer > 0 ? Math.min(1, p.tumble) : 0,
      crash: p.crashTimer > 0 ? 1 : 0,
      headYaw: p.steer * 0.22,
      pedal: true,
    });
    // tail-light glow / boost flames are part of animateRig
  }

  _updateMarkers(dt) {
    let target = null, best = 999;
    if (this.mode !== 'cruise') {
      for (const v of this.traffic?.victims || []) {
        if (!v.alive || v.mode !== 'ride') continue;
        const d = Math.hypot(v.pos.x - this.player.pos.x, v.pos.z - this.player.pos.z);
        if (d < best && d < 75) { best = d; target = v; }
      }
      for (const b of this.traffic?.loose || []) {
        if (!b.alive) continue;
        const d = Math.hypot(b.pos.x - this.player.pos.x, b.pos.z - this.player.pos.z);
        if (d < best && d < 55) { best = d; target = b; }
      }
    }
    this.target = target;
    if (target) {
      this.marker.visible = true;
      const bob = Math.sin(this.time * 3.2) * 0.14;
      this.marker.position.set(target.pos.x, 2.8 + bob, target.pos.z);
      const s = best < 10 ? 1.55 : 1.15;
      this.marker.scale.setScalar(s);
      this.marker.material.opacity = 0.85;
    } else {
      this.marker.visible = false;
    }
    // safehouse marker dims in cruise unless carrying
    this.safeMarker.visible = this.haul > 0 || this.mode === 'cruise';
    if (this.haul <= 0 && this.mode !== 'cruise') this.safeMarker.visible = false;
  }

  _updateCopBarks(dt) {
    if (this.heat < 1 || this.mode === 'cruise' || this.busting) return;
    this.copBarkTimer -= dt;
    if (this.copBarkTimer > 0) return;
    this.copBarkTimer = 9 + Math.random() * 7;
    const cop = (this.traffic?.cops || []).find((c) => c.alive);
    const line = COP_BARKS[(Math.random() * COP_BARKS.length) | 0];
    this.ui?.showToast({
      eyebrow: cop?.name?.toUpperCase() || 'SPB BIKE PATROL',
      title: '“' + line + '”',
      body: '',
      tone: 'warn',
      ms: 3600,
    });
  }

  _updateRadio(dt) {
    this.radioTimer -= dt;
    if (this.radioTimer <= 0) {
      this.radioTimer = 38 + Math.random() * 30;
      const line = RADIO_LINES[this.radioIndex % RADIO_LINES.length];
      this.radioIndex += 1;
      this.ui?.showToast({ eyebrow: 'KPEL 88.8 · THE BEAK', title: line, body: '', tone: 'info', ms: 4200 });
    }
  }

  _updateAudio(dt) {
    const p = this.player;
    const speedNorm = Math.min(1, Math.abs(p.speed) / p.def.maxSpeed);
    this.audio?.setSpeed?.({
      speed: Math.abs(p.speed),
      speedNorm,
      boost: p.boosting ? 1 : 0,
      surface: p.pos.z > 16 ? 'sand' : 'road',
      airborne: 0,
    });
    if (this.heat >= 1) this.audio?.startSiren?.();
    if (this.mode !== 'cruise') {
      this.audio?.setMode?.(this.heat >= 1 ? 'chase' : 'cruise');
      this.audio?.setIntensity?.(Math.min(1, this.heat / 4));
    }
  }

  toast({ eyebrow, title, body, tone = 'info', ms = 2800 }) {
    this.ui?.showToast({ eyebrow, title, body, tone, ms });
  }

  onVictimDown(agent) { /* respawn handled by traffic */ }
  onCopDown(agent) { this.copDownCount += 1; }
  onCopKicked(agent) { /* toast already shown */ }

  _queueSave() {
    this.save.bestBanked = Math.max(this.save.bestBanked || 0, this.banked);
    this.save.bestCombo = Math.max(this.save.bestCombo || 1, this.combo);
    queueSave(this.save);
  }
}
