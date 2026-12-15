/* Cheap pooled world VFX: feathers, dust, splash, sparks, skid marks. */

import * as THREE from 'three';

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3();
const _c = new THREE.Color();

function featherTexture() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 64, 128);
  g.translate(32, 64);
  // quill
  g.strokeStyle = 'rgba(255,255,255,0.95)';
  g.lineWidth = 4;
  g.beginPath(); g.moveTo(0, 60); g.lineTo(0, -36); g.stroke();
  // vane, slightly asymmetric
  g.fillStyle = '#ffffff';
  g.beginPath();
  g.moveTo(0, -40);
  g.bezierCurveTo(26, -24, 31, 8, 8, 36);
  g.bezierCurveTo(5, 46, 3, 55, 0, 61);
  g.bezierCurveTo(-4, 50, -9, 42, -13, 34);
  g.bezierCurveTo(-32, 12, -25, -21, 0, -40);
  g.fill();
  // slits
  g.globalCompositeOperation = 'destination-out';
  g.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    const y = -26 + i * 10;
    g.beginPath(); g.moveTo(4, y); g.lineTo(20, y + 5); g.stroke();
    g.beginPath(); g.moveTo(-4, y + 3); g.lineTo(-18, y + 8); g.stroke();
  }
  g.globalCompositeOperation = 'source-over';
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function softCircle(size = 64, hard = 0.1) {
  const c = document.createElement('canvas');
  c.width = size; c.height = size;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(size / 2, size / 2, size * hard, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.55, 'rgba(255,255,255,0.55)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class Particles {
  constructor(scene, { quality = 'high' } = {}) {
    this.scene = scene;
    this.quality = quality;
    this.maxFeathers = quality === 'low' ? 70 : 150;
    this.time = 0;

    // ---- feathers (instanced planes) ----
    const geo = new THREE.PlaneGeometry(0.17, 0.44);
    geo.translate(0, 0.12, 0);
    const mat = new THREE.MeshBasicMaterial({
      map: featherTexture(), transparent: true, alphaTest: 0.28,
      side: THREE.DoubleSide, depthWrite: false,
      vertexColors: true, toneMapped: false,
    });
    this.feathers = new THREE.InstancedMesh(geo, mat, this.maxFeathers);
    this.feathers.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.feathers.frustumCulled = false;
    this.feathers.count = 0;
    this.feathers.castShadow = false;
    scene.add(this.feathers);
    this.fp = [];
    for (let i = 0; i < this.maxFeathers; i++) {
      this.fp.push({ life: 0, max: 1, pos: new THREE.Vector3(), vel: new THREE.Vector3(), rot: new THREE.Vector3(), rv: new THREE.Vector3(), scale: 1, tint: new THREE.Color() });
    }
    this.fi = 0;

    // ---- soft points (dust, splash, sparkle) ----
    this.pointTex = softCircle(64, 0.05);
    const pGeo = new THREE.BufferGeometry();
    this.pMax = quality === 'low' ? 220 : 480;
    this.ppos = new Float32Array(this.pMax * 3);
    this.pcol = new Float32Array(this.pMax * 3);
    pGeo.setAttribute('position', new THREE.BufferAttribute(this.ppos, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(this.pcol, 3));
    this.points = new THREE.Points(pGeo, new THREE.PointsMaterial({
      size: 0.32, map: this.pointTex, transparent: true, depthWrite: false,
      vertexColors: true, opacity: 0.9, sizeAttenuation: true,
      blending: THREE.NormalBlending, toneMapped: false, alphaTest: 0.02,
    }));
    this.points.frustumCulled = false;
    scene.add(this.points);
    this.pp = [];
    for (let i = 0; i < this.pMax; i++) {
      this.pp.push({ life: 0, max: 1, pos: new THREE.Vector3(), vel: new THREE.Vector3(), drag: 1, grav: 0, size: 1, kind: 0 });
    }
    this.pi = 0;
    this.pGeo = pGeo;

    // ---- skid marks ----
    this.skidMax = quality === 'low' ? 36 : 80;
    const skidGeo = new THREE.PlaneGeometry(0.24, 1.05);
    skidGeo.rotateX(-Math.PI / 2);
    const skidMat = new THREE.MeshBasicMaterial({ color: 0x1a1d26, transparent: true, opacity: 0.24, depthWrite: false });
    this.skids = new THREE.InstancedMesh(skidGeo, skidMat, this.skidMax);
    this.skids.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.skids.frustumCulled = false;
    this.skids.count = 0;
    scene.add(this.skids);
    this.ski = 0;
    this.skidLife = new Float32Array(this.skidMax);

    // ---- speed lines ----
    this.speedGeo = new THREE.BufferGeometry();
    this.speedPos = new Float32Array(30 * 6);
    this.speedGeo.setAttribute('position', new THREE.BufferAttribute(this.speedPos, 3));
    this.speedLines = new THREE.LineSegments(this.speedGeo, new THREE.LineBasicMaterial({
      color: 0xfff3dc, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending,
    }));
    this.speedLines.frustumCulled = false;
    scene.add(this.speedLines);
    this.speedPhase = new Float32Array(30 * 4);
    for (let i = 0; i < 30; i++) {
      this.speedPhase[i * 4] = (Math.random() - 0.5) * 14;
      this.speedPhase[i * 4 + 1] = Math.random() * 6;
      this.speedPhase[i * 4 + 2] = Math.random() * 2 + 0.6;
      this.speedPhase[i * 4 + 3] = Math.random();
    }

    this._skidSpawn = 0;
  }

  setQuality(q) {
    this.quality = q;
    this.points.material.size = q === 'low' ? 0.26 : 0.32;
    this.speedLines.visible = q !== 'low';
  }

  spawnFeathers(pos, count = 14, color = 0xfff3dc, power = 1) {
    const n = Math.min(this.quality === 'low' ? Math.ceil(count * 0.55) : count, this.maxFeathers);
    for (let k = 0; k < n; k++) {
      const p = this.fp[this.fi];
      this.fi = (this.fi + 1) % this.maxFeathers;
      p.life = 0;
      p.max = 1.8 + Math.random() * 2.4;
      p.pos.copy(pos);
      p.pos.x += (Math.random() - 0.5) * 0.7;
      p.pos.y += 0.35 + Math.random() * 1.5;
      p.pos.z += (Math.random() - 0.5) * 0.7;
      p.vel.set((Math.random() - 0.5) * 7 * power, 3.4 + Math.random() * 5.2 * power, (Math.random() - 0.5) * 7 * power);
      p.rot.set(Math.random() * 6.28, Math.random() * 6.28, Math.random() * 6.28);
      p.rv.set((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9, (Math.random() - 0.5) * 9);
      p.scale = 0.75 + Math.random() * 0.9;
      _c.set(color instanceof THREE.Color ? color : color);
      p.tint.copy(_c);
      if (Math.random() < 0.25) p.tint.set(0xffffff);
    }
    this.feathers.count = this.maxFeathers;
    this._syncFeatherColors();
  }

  spawnDust(pos, count = 8, color = 0xf3d3a2, power = 1) {
    const n = this.quality === 'low' ? Math.ceil(count * 0.6) : count;
    for (let k = 0; k < n; k++) {
      const p = this.pp[this.pi];
      this.pi = (this.pi + 1) % this.pMax;
      p.life = 0; p.max = 0.5 + Math.random() * 0.7;
      p.pos.copy(pos); p.pos.y += 0.1;
      p.vel.set((Math.random() - 0.5) * 3.4 * power, 0.5 + Math.random() * 1.8 * power, (Math.random() - 0.5) * 3.4 * power);
      p.drag = 2.4; p.grav = -0.4; p.size = 1; p.kind = 0;
      _c.set(color);
      this._setPoint(p, _c);
    }
  }

  spawnSplash(pos, count = 18, power = 1) {
    for (let k = 0; k < count; k++) {
      const p = this.pp[this.pi];
      this.pi = (this.pi + 1) % this.pMax;
      p.life = 0; p.max = 0.55 + Math.random() * 0.8;
      p.pos.copy(pos);
      p.vel.set((Math.random() - 0.5) * 4 * power, 2.6 + Math.random() * 4.6 * power, (Math.random() - 0.5) * 4 * power);
      p.drag = 1.1; p.grav = -10; p.size = 1.4; p.kind = 1;
      _c.set(Math.random() < 0.5 ? 0xaef4ef : 0xffffff);
      this._setPoint(p, _c);
    }
  }

  spawnSparks(pos, count = 10, color = 0xffcb6b, dir = null) {
    for (let k = 0; k < count; k++) {
      const p = this.pp[this.pi];
      this.pi = (this.pi + 1) % this.pMax;
      p.life = 0; p.max = 0.28 + Math.random() * 0.45;
      p.pos.copy(pos);
      p.vel.set((Math.random() - 0.5) * 5, Math.random() * 3.5, (Math.random() - 0.5) * 5);
      if (dir) p.vel.addScaledVector(dir, 2.5);
      p.drag = 1.8; p.grav = -6; p.size = 0.75; p.kind = 2;
      _c.set(color);
      this._setPoint(p, _c);
    }
  }

  spawnConfetti(pos, count = 18) {
    this.spawnFeathers(pos, count, 0xffcb6b, 1.1);
    this.spawnFeathers(pos, Math.ceil(count * 0.4), 0x2ed8c8, 0.9);
  }

  _setPoint(p, color) {
    const i = this.pp.indexOf(p);
    if (i < 0) return;
    p.tint = p.tint || new THREE.Color();
    p.tint.copy(color);
  }

  _syncFeatherColors() {
    if (!this.feathers.instanceColor) {
      this.feathers.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(this.maxFeathers * 3), 3);
    }
    for (let i = 0; i < this.maxFeathers; i++) {
      this.feathers.instanceColor.setXYZ(i, 1, 1, 1);
    }
    this.feathers.instanceColor.needsUpdate = true;
  }

  addSkid(x, z, heading, strength = 1) {
    const i = this.ski;
    this.ski = (this.ski + 1) % this.skidMax;
    _e.set(0, heading, 0);
    _q.setFromEuler(_e);
    _v.set(x, 0.016 + (i % 7) * 0.0007, z);
    _s.set(1, 1, 0.8 + Math.min(1.4, strength));
    _m.compose(_v, _q, _s);
    this.skids.setMatrixAt(i, _m);
    this.skids.instanceMatrix.needsUpdate = true;
    this.skids.count = Math.max(this.skids.count, Math.min(this.skidMax, this.ski + 1));
  }

  update(dt, camera, player) {
    this.time += dt;

    // feathers
    let alive = false;
    for (let i = 0; i < this.feathers.count; i++) {
      const p = this.fp[i];
      if (p.life >= p.max) { _m.makeScale(0, 0, 0); this.feathers.setMatrixAt(i, _m); continue; }
      p.life += dt;
      alive = true;
      p.vel.y -= 7.6 * dt;
      p.vel.multiplyScalar(1 - 1.55 * dt);
      if (p.pos.y < 0.04) { p.vel.y *= -0.2; p.vel.x *= 0.7; p.vel.z *= 0.7; p.pos.y = 0.04; }
      p.pos.addScaledVector(p.vel, dt);
      p.pos.x += Math.sin(this.time * 2.1 + i) * dt * 0.5;
      p.rot.addScaledVector(p.rv, dt);
      const fade = Math.min(1, (p.max - p.life) / 0.5);
      _q.setFromEuler(_e.set(p.rot.x, p.rot.y, p.rot.z));
      _s.setScalar(p.scale * Math.max(0.01, fade));
      _m.compose(p.pos, _q, _s);
      this.feathers.setMatrixAt(i, _m);
      if (this.feathers.instanceColor) {
        this.feathers.instanceColor.setXYZ(i, p.tint.r, p.tint.g, p.tint.b);
      }
    }
    if (this.feathers.instanceColor) this.feathers.instanceColor.needsUpdate = true;
    this.feathers.instanceMatrix.needsUpdate = true;
    if (!alive) this.feathers.count = 0;

    // points
    for (let i = 0; i < this.pMax; i++) {
      const p = this.pp[i];
      const j = i * 3;
      if (p.life >= p.max) { this.ppos[j + 1] = -999; continue; }
      p.life += dt;
      p.vel.y += p.grav * dt;
      p.vel.multiplyScalar(1 - p.drag * dt);
      p.pos.addScaledVector(p.vel, dt);
      if (p.kind === 1 && p.pos.y < 0) { this.ppos[j + 1] = -999; p.life = p.max; continue; }
      this.ppos[j] = p.pos.x;
      this.ppos[j + 1] = p.pos.y;
      this.ppos[j + 2] = p.pos.z;
      const f = Math.max(0, 1 - p.life / p.max) * p.size;
      this.pcol[j] = (p.tint?.r ?? 1) * f;
      this.pcol[j + 1] = (p.tint?.g ?? 1) * f;
      this.pcol[j + 2] = (p.tint?.b ?? 1) * f;
    }
    this.pGeo.attributes.position.needsUpdate = true;
    this.pGeo.attributes.color.needsUpdate = true;

    // speed lines tied to camera + player speed
    const norm = player ? Math.min(1, Math.max(0, (player.speed - 13) / 15)) : 0;
    this.speedLines.material.opacity = norm * 0.22;
    if (norm > 0.02 && camera) {
      const cam = camera.position;
      const fwd = _v.set(0, 0, -1).applyQuaternion(camera.quaternion);
      const side = new THREE.Vector3().crossVectors(fwd, camera.up).normalize();
      const up = new THREE.Vector3().crossVectors(side, fwd).normalize();
      const arr = this.speedPos;
      for (let i = 0; i < 30; i++) {
        const o = i * 6;
        const px = this.speedPhase[i * 4], py = this.speedPhase[i * 4 + 1], pz = this.speedPhase[i * 4 + 2];
        const zz = 5 + ((this.time * (12 + pz * 8) + this.speedPhase[i * 4 + 3] * 40) % 26);
        const wx = cam.x + side.x * px + up.x * py * 0.3 + fwd.x * zz;
        const wy = cam.y + side.y * px + up.y * py * 0.3 + fwd.y * zz;
        const wz = cam.z + side.z * px + up.z * py * 0.3 + fwd.z * zz;
        arr[o] = wx; arr[o + 1] = wy; arr[o + 2] = wz;
        arr[o + 3] = wx - fwd.x * (1.2 + norm * 2.8);
        arr[o + 4] = wy - fwd.y * (1.2 + norm * 2.8);
        arr[o + 5] = wz - fwd.z * (1.2 + norm * 2.8);
      }
      this.speedGeo.attributes.position.needsUpdate = true;
    }
  }
}
