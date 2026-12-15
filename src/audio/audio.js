/**
 * PELICAN VICE — src/audio/audio.js
 * ---------------------------------------------------------------------------
 * Everything you hear is synthesized at runtime with the Web Audio API.
 * No samples, no network requests, no audio files.
 *
 * Public interface (CONTRACT §3):
 *   new AudioEngine() / createAudio()
 *   await unlock()                 -> boolean, creates + resumes AudioContext
 *   ready                          -> boolean getter (context running)
 *   setMode('title'|'cruise'|'chase'|'paused'|'busted')
 *   setIntensity(0..1)             -> chase layer intensity
 *   setMusicVolume(0..1) / setSfxVolume(0..1) / setMuted(bool)
 *   setSpeed({ speed, speedNorm, boost, surface, airborne })
 *   play(name, opts = { volume, rate })   -> boolean (true when a known cue fired)
 *   startSiren() / stopSiren() / setSirenLevel(0..1)
 *   duckMusic(0..1)                -> brief music dip that restores itself
 *   update(dt)                     -> call every frame
 *   dispose()                      -> extra: tear everything down
 *
 * Architecture
 *   master chain: buses -> masterGain -> compressor -> limiter -> destination
 *   buses: musicIn -> [lowpass muffle] -> [pause gain] -> [duck gain] -> master
 *          sfxIn -> master ; bikeBus -> [speed lowpass] -> master
 *          ambience -> master ; siren -> sfxIn
 *   music: one Song per cue. Songs own their layer gains, per-song room send,
 *          lead delay, and a 16th-note lookahead sequencer (25 ms timer,
 *          ~160 ms horizon). Mode changes crossfade over 0.8 s; pause muffs.
 *
 * Timing notes: every scheduled note is scheduled ahead of time and every
 * source gets an explicit stop() + onended disconnect. A voice budget keeps
 * node count bounded on weak devices.
 * ---------------------------------------------------------------------------
 */

// ---------------------------------------------------------------------------
// small helpers / music theory
// ---------------------------------------------------------------------------

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

const LETTER_SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const _midiCache = new Map();

/** Note name ("A2", "F#3", "Bb4") -> MIDI number. C4 = 60, A4 = 69. */
function nm(name) {
  let v = _midiCache.get(name);
  if (v !== undefined) return v;
  const letter = LETTER_SEMI[name[0].toUpperCase()];
  let i = 1;
  let acc = 0;
  if (name[1] === '#') { acc = 1; i = 2; } else if (name[1] === 'b') { acc = -1; i = 2; }
  const oct = parseInt(name.slice(i), 10) || 0;
  v = letter + acc + (oct + 1) * 12;
  _midiCache.set(name, v);
  return v;
}

/** MIDI number -> Hz. */
function hz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/** Chord helper: ch('A3','C4','E4') -> [57, 60, 64]. Module-init only. */
const ch = (...names) => names.map(nm);

/**
 * 16-step drum pattern. Characters:
 *   X loud(1)  x normal(0.78)  o soft(0.45)  + ghost(0.28)  . rest(0)
 */
function pat(str) {
  const a = new Float32Array(16);
  for (let i = 0; i < 16; i++) {
    const c = str[i] || '.';
    a[i] = c === 'X' ? 1 : c === 'x' ? 0.78 : c === 'o' ? 0.45 : c === '+' ? 0.28 : 0;
  }
  return a;
}

/**
 * Bass/melody line helper. Input rows: [step, 'A2', velocity, durationInSteps].
 * Returns rows with midi numbers, so the sequencer never parses strings.
 */
function line(rows) {
  const out = [];
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    out.push([r[0], nm(r[1]), r[2] === undefined ? 0.8 : r[2], r[3] === undefined ? 1 : r[3]]);
  }
  return out;
}

/** Deterministic tiny PRNG for musical variation (no Math.random in music). */
function lcg(seed) {
  let s = seed | 0;
  return function () {
    s = (s * 1664525 + 1013904223) | 0;
    return ((s >>> 8) & 0xffffff) / 0x1000000;
  };
}

const MODES = new Set(['title', 'cruise', 'chase', 'paused', 'busted']);
const MUSIC_MODES = new Set(['title', 'cruise', 'chase']);

// Extra gain stages keep the summed mix well below clipping before the
// master compressor even engages.
const MIX_HEADROOM = 0.9;

// ---------------------------------------------------------------------------
// AudioEngine
// ---------------------------------------------------------------------------

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this._destroyed = false;

    this._mode = 'title';
    this._pendingMode = 'title';
    this._appliedMode = null;

    this._musicVol = 0.8;
    this._sfxVol = 0.85;
    this._muted = false;
    this._intensity = 0;

    this._song = null;
    this._fadingSongs = new Set();
    this._schedTimer = 0;
    this._timers = new Set();
    this._voices = 0;
    this._voiceCap = 240;

    this._noiseBuf = null;

    // continuous bike / ambience state
    this._contSources = [];
    this._contNodes = [];
    this._tSpeedNorm = 0;
    this._sSpeedNorm = 0;
    this._appliedSn = -1;
    this._tBoost = 0;
    this._sBoost = 0;
    this._appliedBoost = -1;
    this._tAir = 0;
    this._sAir = 0;
    this._surface = 'road';
    this._surfaceDirty = true;

    this._siren = null;
    this._sirenLevel = 0.7;
    this._lastBust = -99;
    this._lastBank = -99;

    this._gestureFn = null;
    this._bindGesture();
  }

  // -- lifecycle -----------------------------------------------------------

  /** True once the AudioContext exists and is running. */
  get ready() {
    return !!this.ctx && this.ctx.state === 'running';
  }

  /** Raw context state for diagnostics: 'uninitialized'|'suspended'|'running'|'closed'. */
  get contextState() {
    return this.ctx ? this.ctx.state : 'uninitialized';
  }

  get mode() {
    return this._mode;
  }

  _bindGesture() {
    if (typeof globalThis.addEventListener !== 'function' || this._gestureFn) return;
    const fn = () => {
      if (this._destroyed) return;
      if (!this.ctx || this.ctx.state !== 'running') void this.unlock();
    };
    this._gestureFn = fn;
    const opts = { passive: true };
    globalThis.addEventListener('pointerdown', fn, opts);
    globalThis.addEventListener('keydown', fn, opts);
    globalThis.addEventListener('touchend', fn, opts);
  }

  _unbindGesture() {
    const fn = this._gestureFn;
    if (!fn) return;
    this._gestureFn = null;
    if (typeof globalThis.removeEventListener !== 'function') return;
    globalThis.removeEventListener('pointerdown', fn);
    globalThis.removeEventListener('keydown', fn);
    globalThis.removeEventListener('touchend', fn);
  }

  /**
   * Create + resume the AudioContext. Safe to call repeatedly (every user
   * gesture should call it on browsers that auto-suspend). Resolves true when
   * the context is actually running.
   */
  async unlock() {
    if (this._destroyed) return false;
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AC) return false;

    if (!this.ctx) {
      try {
        this.ctx = new AC({ latencyHint: 'interactive' });
      } catch (err) {
        try { this.ctx = new AC(); } catch (err2) { this.ctx = null; return false; }
      }
      this._build();
    }

    const ctx = this.ctx;
    if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
      try { await ctx.resume(); } catch (err) { /* blocked; stay pending */ }
    }
    if (ctx.state !== 'running') return false;

    if (!this._schedTimer) {
      this._schedTimer = setInterval(() => this._tick(), 25);
    }
    if (this._pendingMode) {
      const m = this._pendingMode;
      this._pendingMode = null;
      this._applyMode(m);
    }
    return true;
  }

  dispose() {
    if (this._destroyed) return;
    this._destroyed = true;
    if (this._schedTimer) {
      clearInterval(this._schedTimer);
      this._schedTimer = 0;
    }
    for (const id of this._timers) clearTimeout(id);
    this._timers.clear();

    if (this._song) {
      try { this._song.teardown(); } catch (err) { /* ignore */ }
      this._song = null;
    }
    // Cues still in a crossfade-out are only referenced by their teardown timer;
    // dispose must release them too (or they would leak when the timer is cleared).
    for (const fading of this._fadingSongs) {
      try { fading.teardown(); } catch (err) { /* ignore */ }
    }
    this._fadingSongs.clear();
    const siren = this._siren;
    this._siren = null;
    if (siren) {
      for (const n of siren.nodes) { try { if (n.stop) n.stop(); } catch (err) { /* ignore */ } }
      for (const n of siren.nodes) { try { n.disconnect(); } catch (err) { /* ignore */ } }
    }
    for (const src of this._contSources) { try { src.stop(); } catch (err) { /* ignore */ } }
    this._contSources.length = 0;
    for (const n of this._contNodes) { try { n.disconnect(); } catch (err) { /* ignore */ } }
    this._contNodes.length = 0;

    this._unbindGesture();

    const ctx = this.ctx;
    this.ctx = null;
    this._master = null;
    this._comp = null;
    this._limiter = null;
    this._shaper = null;
    this._musicIn = null;
    this._muffle = null;
    this._pauseGain = null;
    this._duckGain = null;
    this._sfxIn = null;
    this._sfxRoom = null;
    this._bikeBus = null;
    this._bikeLP = null;
    this._ambBus = null;
    this._sirenBus = null;
    this._noiseBuf = null;
    if (ctx && ctx.state !== 'closed') {
      try {
        const p = ctx.close();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } catch (err) { /* ignore */ }
    }
  }

  // -- graph ---------------------------------------------------------------

  _build() {
    const ctx = this.ctx;

    // Master chain: gentle glue compressor then a hard-ish limiter.
    this._master = ctx.createGain();
    this._master.gain.value = this._muted ? 0 : MIX_HEADROOM;

    this._comp = ctx.createDynamicsCompressor();
    this._comp.threshold.value = -18;
    this._comp.knee.value = 14;
    this._comp.ratio.value = 3.5;
    this._comp.attack.value = 0.006;
    this._comp.release.value = 0.25;

    this._limiter = ctx.createDynamicsCompressor();
    this._limiter.threshold.value = -5;
    this._limiter.knee.value = 0;
    this._limiter.ratio.value = 18;
    this._limiter.attack.value = 0.0015;
    this._limiter.release.value = 0.09;

    // Safety soft-clipper: linear below 0.7, tanh knee above, hard ceiling ~0.93
    // at the curve edge so no combination of cues can clip the destination.
    let tail = this._limiter;
    if (typeof ctx.createWaveShaper === 'function') {
      const N = 2048;
      const curve = new Float32Array(N);
      const knee = 0.7;
      for (let i = 0; i < N; i++) {
        const x = (i / (N - 1)) * 2 - 1;
        const a = Math.abs(x);
        const y = a <= knee ? a : knee + (1 - knee) * Math.tanh((a - knee) / (1 - knee));
        curve[i] = x < 0 ? -y : y;
      }
      this._shaper = ctx.createWaveShaper();
      this._shaper.curve = curve;
      this._shaper.oversample = '2x';
      this._limiter.connect(this._shaper);
      tail = this._shaper;
    }
    this._master.connect(this._comp);
    this._comp.connect(this._limiter);
    tail.connect(ctx.destination);

    // Music bus: volume -> pause muffle -> duck -> master.
    this._musicIn = ctx.createGain();
    this._musicIn.gain.value = this._musicVol;
    this._muffle = ctx.createBiquadFilter();
    this._muffle.type = 'lowpass';
    this._muffle.frequency.value = 19000;
    this._muffle.Q.value = 0.4;
    this._pauseGain = ctx.createGain();
    this._pauseGain.gain.value = 1;
    this._duckGain = ctx.createGain();
    this._duckGain.gain.value = 1;
    this._musicIn.connect(this._muffle);
    this._muffle.connect(this._pauseGain);
    this._pauseGain.connect(this._duckGain);
    this._duckGain.connect(this._master);

    // SFX bus (and its little shared room, used by crash/bank/bust).
    this._sfxIn = ctx.createGain();
    this._sfxIn.gain.value = this._sfxVol;
    this._sfxIn.connect(this._master);
    this._sfxRoom = this._buildRoom(this._sfxIn);

    // Bike bus: its lowpass cutoff tracks speed for a "more air" feel.
    this._bikeBus = ctx.createGain();
    this._bikeBus.gain.value = MIX_HEADROOM;
    this._bikeLP = ctx.createBiquadFilter();
    this._bikeLP.type = 'lowpass';
    this._bikeLP.frequency.value = 6000;
    this._bikeLP.Q.value = 0.5;
    this._bikeBus.connect(this._bikeLP);
    this._bikeLP.connect(this._master);

    // Ambience (ocean / air) — world sound, not user music.
    this._ambBus = ctx.createGain();
    this._ambBus.gain.value = 0.62;
    this._ambBus.connect(this._master);

    // Siren (gameplay signal) sits on the SFX bus.
    this._sirenBus = ctx.createGain();
    this._sirenBus.gain.value = 1;
    this._sirenBus.connect(this._sfxIn);

    // 2 s white-noise buffer, reused by every noise voice (buffer pooling).
    const len = Math.max(1024, Math.floor(ctx.sampleRate * 2));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    this._noiseBuf = buf;

    this._buildContinuous();

    if (this._mode === 'paused') this._setMuffle(true);
  }

  /**
   * Small, stable room: two INDEPENDENT damped feedback delays (no cross
   * coupling, loop gain < 0.55, highpass in the loop so low end cannot build
   * up). Cheap on a tablet and it keeps all of an effect inside the fade
   * envelope. A cross-coupled version measured a slow low-end runaway on a
   * real AudioContext, hence the strict topology.
   */
  _buildRoom(dest) {
    const ctx = this.ctx;
    const inp = ctx.createGain();
    inp.gain.value = 0.6;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 160;
    hp.Q.value = 0.5;
    const out = ctx.createGain();
    out.gain.value = 0.5;
    inp.connect(hp);

    const nodes = [inp, hp, out];
    const taps = [[0.117, 0.52, 2900], [0.191, 0.44, 2400]];
    for (let i = 0; i < taps.length; i++) {
      const d = ctx.createDelay(0.6);
      d.delayTime.value = taps[i][0];
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = taps[i][2];
      const fb = ctx.createGain();
      fb.gain.value = taps[i][1];
      hp.connect(d);
      d.connect(lp);
      lp.connect(fb);
      fb.connect(d);
      lp.connect(out);
      nodes.push(d, lp, fb);
    }
    out.connect(dest);
    return { inp, out, nodes };
  }

  _loopNoise() {
    const s = this.ctx.createBufferSource();
    s.buffer = this._noiseBuf;
    s.loop = true;
    s.start(0);
    s.__pvStarted = true;
    this._contSources.push(s);
    return s;
  }

  _gain(v) {
    const g = this.ctx.createGain();
    g.gain.value = v;
    this._contNodes.push(g);
    return g;
  }

  _filter(type, freq, q) {
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    this._contNodes.push(f);
    return f;
  }

  /**
   * Continuous bike layer: tire hiss, chain whirr, road rumble, wind, boost
   * whoosh, plus ocean ambience. Built once; gains/filters are automated by
   * update()/setSpeed().
   */
  _buildContinuous() {
    const ctx = this.ctx;

    // tire hiss
    this._tireFilter = this._filter('bandpass', 1500, 0.8);
    this._tireG = this._gain(0.006);
    this._loopNoise().connect(this._tireFilter);
    this._tireFilter.connect(this._tireG);
    this._tireG.connect(this._bikeBus);

    // road rumble
    this._rumbleFilter = this._filter('lowpass', 200, 0.7);
    this._rumbleG = this._gain(0.01);
    this._loopNoise().connect(this._rumbleFilter);
    this._rumbleFilter.connect(this._rumbleG);
    this._rumbleG.connect(this._bikeBus);

    // chain whirr (tonal core + noise edge)
    this._chainFilter = this._filter('bandpass', 900, 6);
    this._chainG = this._gain(0.002);
    this._loopNoise().connect(this._chainFilter);
    this._chainFilter.connect(this._chainG);
    this._chainG.connect(this._bikeBus);
    this._chainOsc = ctx.createOscillator();
    this._chainOsc.type = 'sawtooth';
    this._chainOsc.frequency.value = 20;
    const chainTone = this._filter('lowpass', 1200, 2);
    this._chainToneG = this._gain(0.0015);
    this._chainOsc.connect(chainTone);
    chainTone.connect(this._chainToneG);
    this._chainToneG.connect(this._bikeBus);
    this._chainOsc.start(0);
    this._contSources.push(this._chainOsc);

    // wind / airborne air
    this._windFilter = this._filter('highpass', 900, 0.5);
    this._windG = this._gain(0.006);
    this._loopNoise().connect(this._windFilter);
    this._windFilter.connect(this._windG);
    this._windG.connect(this._bikeBus);

    // boost whoosh (swept band)
    this._boostFilter = this._filter('bandpass', 900, 0.6);
    this._boostG = this._gain(0);
    this._loopNoise().connect(this._boostFilter);
    this._boostFilter.connect(this._boostG);
    this._boostG.connect(this._bikeBus);

    // ocean: slow-swelling lowpassed surf + a brighter foam layer
    this._oceanG = this._gain(0.058);
    const oceanIn = this._filter('lowpass', 420, 0.6);
    this._loopNoise().connect(oceanIn);
    oceanIn.connect(this._oceanG);
    this._oceanG.connect(this._ambBus);

    this._foamG = this._gain(0.013);
    const foamIn = this._filter('bandpass', 1300, 1.4);
    this._loopNoise().connect(foamIn);
    foamIn.connect(this._foamG);
    this._foamG.connect(this._ambBus);

    // two slow LFOs shape the surf so it never sits still
    this._surfLfo = ctx.createOscillator();
    this._surfLfo.type = 'sine';
    this._surfLfo.frequency.value = 0.073;
    const surfDepth = this._gain(0.031);
    this._surfLfo.connect(surfDepth);
    surfDepth.connect(this._oceanG.gain);
    this._surfLfo.start(0);
    this._contSources.push(this._surfLfo);

    this._foamLfo = ctx.createOscillator();
    this._foamLfo.type = 'sine';
    this._foamLfo.frequency.value = 0.047;
    const foamDepth = this._gain(0.008);
    this._foamLfo.connect(foamDepth);
    foamDepth.connect(this._foamG.gain);
    this._foamLfo.start(0);
    this._contSources.push(this._foamLfo);

    this._applySpeedParams(true);
  }

  // -- scheduling helpers --------------------------------------------------

  _later(sec, fn) {
    const s = Math.max(0, sec);
    const id = setTimeout(() => {
      this._timers.delete(id);
      if (!this._destroyed) fn();
    }, s * 1000);
    this._timers.add(id);
    return id;
  }

  // -- public mixing API ---------------------------------------------------

  setMusicVolume(v) {
    this._musicVol = clamp01(typeof v === 'number' ? v : this._musicVol);
    if (this._musicIn) this._rampGain(this._musicIn.gain, this._musicVol, 0.08);
  }

  setSfxVolume(v) {
    this._sfxVol = clamp01(typeof v === 'number' ? v : this._sfxVol);
    if (this._sfxIn) this._rampGain(this._sfxIn.gain, this._sfxVol, 0.08);
  }

  setMuted(b) {
    this._muted = !!b;
    if (this._master) this._rampGain(this._master.gain, this._muted ? 0 : MIX_HEADROOM, 0.1);
  }

  duckMusic(amount) {
    if (!this.ctx || !this._duckGain) return;
    const a = clamp01(typeof amount === 'number' ? amount : 0);
    if (a <= 0.001) return;
    const t = this.ctx.currentTime + 0.005;
    const g = this._duckGain.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(Math.max(0.0001, g.value), t);
    g.linearRampToValueAtTime(Math.max(0.08, 1 - a * 0.78), t + 0.07);
    g.linearRampToValueAtTime(1, t + 0.07 + 0.5 + a * 0.55);
  }

  _rampGain(param, target, seconds) {
    const t = this.ctx.currentTime;
    param.cancelScheduledValues(t);
    param.setValueAtTime(param.value, t);
    param.linearRampToValueAtTime(Math.max(0, target), t + Math.max(0.01, seconds));
  }

  setIntensity(v) {
    const val = clamp01(typeof v === 'number' ? v : 0);
    if (Math.abs(val - this._intensity) < 0.001) return;
    this._intensity = val;
    if (this._song) this._song.applyIntensity(val);
  }

  // -- modes / crossfades --------------------------------------------------

  setMode(mode) {
    if (!MODES.has(mode)) return;
    if (mode === this._mode) {
      if (this.ready && mode !== this._appliedMode) this._applyMode(mode);
      return;
    }
    this._mode = mode;
    if (!this.ready) {
      this._pendingMode = mode;
      return;
    }
    this._applyMode(mode);
  }

  _applyMode(mode) {
    if (this._destroyed || !this.ctx) return;
    if (mode === this._appliedMode) {
      if (mode === 'paused') this._setMuffle(true);
      return;
    }
    this._appliedMode = mode;

    if (mode === 'paused') {
      // Keep the cue playing, just muffle + duck it. Never an abrupt kill.
      this._setMuffle(true);
      return;
    }
    this._setMuffle(false);

    if (mode === 'busted') {
      // Music steps aside for the sting, then stays out until a new mode.
      this._stopSong(0.7);
      this._later(0.12, () => { if (!this._destroyed) this.play('bust'); });
      return;
    }
    if (MUSIC_MODES.has(mode)) {
      const song = this._song;
      // Already playing this cue (e.g. resuming from pause): just unmuffled.
      if (song && song.mode === mode) return;
      this._switchSong(mode);
    }
  }

  _switchSong(mode) {
    if (this._song) {
      this._fadingSongs.add(this._song);
      this._song.fadeOut(0.8);
      this._song = null;
    }
    const builder = SONG_BUILDERS[mode];
    if (!builder) return;
    const def = builder();
    const startBar = def.startBar | 0;
    const song = new Song(this, def, startBar);
    this._song = song;
    song.fadeIn(0.8);
  }

  _stopSong(fade) {
    if (!this._song) return;
    this._fadingSongs.add(this._song);
    this._song.fadeOut(fade);
    this._song = null;
  }

  _setMuffle(paused) {
    if (!this.ctx || !this._muffle) return;
    const t = this.ctx.currentTime;
    this._muffle.frequency.setTargetAtTime(paused ? 480 : 19000, t, 0.12);
    this._pauseGain.gain.setTargetAtTime(paused ? 0.55 : 1, t, 0.12);
  }

  // -- continuous bike / speed --------------------------------------------

  setSpeed(s) {
    if (!s || typeof s !== 'object') return;
    const sn = typeof s.speedNorm === 'number'
      ? s.speedNorm
      : (typeof s.speed === 'number' ? s.speed / 28 : this._tSpeedNorm);
    this._tSpeedNorm = clamp01(sn);
    this._tBoost = typeof s.boost === 'number'
      ? clamp01(s.boost)
      : (s.boost ? 1 : 0);
    this._tAir = s.airborne ? 1 : 0;
    if (typeof s.surface === 'string' && s.surface !== this._surface) {
      this._surface = s.surface;
      this._surfaceDirty = true;
    }
  }

  _applySpeedParams(force) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const sn = this._sSpeedNorm;
    const boost = this._sBoost;
    const air = this._sAir;
    const surf = this._surface;

    const set = (param, value, tc) => {
      if (force) { param.cancelScheduledValues(t); param.setValueAtTime(value, t); }
      else param.setTargetAtTime(value, t, tc || 0.1);
    };

    // surface character
    let tireFreq = 1500;
    let tireQ = 0.8;
    let tireMul = 1;
    let rumbleMul = 1;
    if (surf === 'sand') { tireFreq = 900; tireQ = 0.5; tireMul = 0.65; rumbleMul = 1.25; }
    else if (surf === 'wood') { tireFreq = 1100; tireQ = 2.4; tireMul = 0.9; rumbleMul = 0.85; }
    else if (surf === 'dirt' || surf === 'gravel') { tireFreq = 1900; tireQ = 0.6; tireMul = 0.85; rumbleMul = 1.4; }
    else if (surf === 'water') { tireFreq = 700; tireQ = 0.4; tireMul = 0.5; rumbleMul = 0.6; }

    set(this._tireG.gain, (0.004 + sn * 0.075 * (1 - air * 0.75)) * tireMul);
    set(this._tireFilter.frequency, tireFreq + sn * 1400);
    set(this._tireFilter.Q, tireQ);
    set(this._rumbleG.gain, (0.008 + sn * 0.085 * (1 - air * 0.9)) * rumbleMul);
    set(this._rumbleFilter.frequency, 150 + sn * 180);
    set(this._chainG.gain, 0.0025 + sn * 0.03);
    set(this._chainToneG.gain, 0.001 + sn * 0.022);
    set(this._chainOsc.frequency, 11 + sn * 86);
    set(this._chainFilter.frequency, 620 + sn * 900);
    set(this._windG.gain, 0.004 + sn * 0.05 + air * 0.09 + boost * 0.015);
    set(this._windFilter.frequency, 700 + sn * 700 + air * 600);
    set(this._boostG.gain, boost * 0.11);
    set(this._boostFilter.frequency, 700 + boost * 2400 + sn * 800);
    set(this._bikeLP.frequency, 700 + sn * 5600 + boost * 1800);
    set(this._bikeLP.Q, 0.5 + sn * 0.4);

    this._appliedSn = sn;
    this._appliedBoost = boost;
    this._surfaceDirty = false;
  }

  // -- siren ---------------------------------------------------------------

  startSiren() {
    if (!this.ctx || this._siren || this._destroyed) return;
    const ctx = this.ctx;
    const g = ctx.createGain();
    g.gain.value = 0.0001;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2800;
    lp.Q.value = 0.9;

    const o1 = ctx.createOscillator();
    o1.type = 'sawtooth';
    o1.frequency.value = 690;
    const o2 = ctx.createOscillator();
    o2.type = 'sawtooth';
    o2.frequency.value = 697;

    // slow "wee-woo" wail
    const wail = ctx.createOscillator();
    wail.type = 'sine';
    wail.frequency.value = 0.43;
    const wailDepth = ctx.createGain();
    wailDepth.gain.value = 215;
    wail.connect(wailDepth);
    wailDepth.connect(o1.frequency);
    wailDepth.connect(o2.frequency);

    // fast rotary shimmer
    const rotor = ctx.createOscillator();
    rotor.type = 'sine';
    rotor.frequency.value = 6.1;
    const rotorDepth = ctx.createGain();
    rotorDepth.gain.value = 9;
    rotor.connect(rotorDepth);
    rotorDepth.connect(o1.frequency);
    rotorDepth.connect(o2.frequency);

    o1.connect(lp);
    o2.connect(lp);
    lp.connect(g);
    g.connect(this._sirenBus);

    const t = ctx.currentTime;
    o1.start(t); o2.start(t); wail.start(t); rotor.start(t);
    o1.__pvStarted = true; o2.__pvStarted = true;
    wail.__pvStarted = true; rotor.__pvStarted = true;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(Math.max(0.001, this._sirenLevel * 0.4), t + 0.25);

    this._siren = { g, nodes: [g, lp, o1, o2, wail, wailDepth, rotor, rotorDepth] };
  }

  stopSiren() {
    const s = this._siren;
    if (!s || !this.ctx) return;
    this._siren = null;
    const t = this.ctx.currentTime;
    s.g.gain.cancelScheduledValues(t);
    s.g.gain.setValueAtTime(Math.max(0.0001, s.g.gain.value), t);
    s.g.gain.linearRampToValueAtTime(0.0001, t + 0.25);
    const sources = [s.nodes[2], s.nodes[3], s.nodes[4], s.nodes[6]];
    this._finishMulti(sources, s.nodes, t + 0.4, t);
  }

  setSirenLevel(v) {
    const level = clamp01(typeof v === 'number' ? v : 0);
    this._sirenLevel = level;
    if (this._siren && this.ctx) {
      this._siren.g.gain.setTargetAtTime(Math.max(0.0001, level * 0.4), this.ctx.currentTime, 0.08);
    }
  }

  // -- one-shots -----------------------------------------------------------

  /**
   * Fire a one-shot. Unknown names are harmless no-ops.
   * opts.volume multiplies the cue's internal level (0..1).
   */
  play(name, opts) {
    if (!this.ctx || this.ctx.state !== 'running' || this._destroyed) return false;
    const fn = SFX[name];
    if (!fn) return false;
    // The busted sting / bank jingle can arrive both from setMode/root calls and
    // from play(); drop an accidental double-trigger instead of stacking it.
    const now = this.ctx.currentTime;
    if (name === 'bust') {
      if (now - this._lastBust < 0.7) return true;
      this._lastBust = now;
    } else if (name === 'bank') {
      if (now - this._lastBank < 0.6) return true;
      this._lastBank = now;
    }
    let vol = 1;
    if (opts && typeof opts === 'object' && typeof opts.volume === 'number') {
      vol = clamp01(opts.volume);
    }
    if (vol <= 0.001) return true;
    fn(this, this.ctx.currentTime + 0.004, this._sfxIn, vol);
    return true;
  }

  // -- per-frame -----------------------------------------------------------

  update(dt) {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || this._destroyed) return;

    // Safety: keep the sequencer fed even if the interval is throttled.
    this._tick();

    const d = typeof dt === 'number' && dt > 0 && dt < 0.25 ? dt : 0.016;
    this._sSpeedNorm += (this._tSpeedNorm - this._sSpeedNorm) * (1 - Math.exp(-d * 6.5));
    this._sBoost += (this._tBoost - this._sBoost) * (1 - Math.exp(-d * 11));
    this._sAir += (this._tAir - this._sAir) * (1 - Math.exp(-d * 5));

    if (
      this._surfaceDirty ||
      Math.abs(this._sSpeedNorm - this._appliedSn) > 0.005 ||
      Math.abs(this._sBoost - this._appliedBoost) > 0.01
    ) {
      this._applySpeedParams(false);
    }
  }

  _tick() {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const horizon = ctx.currentTime + 0.16;
    const song = this._song;
    if (song) song.scheduleUntil(horizon);
  }

  // -- voice bookkeeping ---------------------------------------------------

  _can() {
    return this._voices < this._voiceCap;
  }

  _finishMulti(sources, nodes, end, startAt) {
    const n = sources.length;
    if (!n) return;
    const self = this;
    let left = n;
    const startT = typeof startAt === 'number' ? startAt : this.ctx.currentTime;
    this._voices += n;
    const onEnd = function () {
      self._voices--;
      if (--left === 0) {
        for (let i = 0; i < nodes.length; i++) {
          try { nodes[i].disconnect(); } catch (err) { /* already gone */ }
        }
      }
    };
    const stopAt = Math.max(end, this.ctx.currentTime + 0.002);
    for (let i = 0; i < n; i++) {
      const s = sources[i];
      if (!s.__pvStarted) {
        s.__pvStarted = true;
        try { s.start(startT); } catch (err) { /* already running */ }
      }
      s.onended = onEnd;
      try { s.stop(stopAt); } catch (err) { /* some mocks throw */ }
    }
  }

  _finish(source, nodes, end, startAt) {
    this._finishMulti([source], nodes, end, startAt);
  }

  // -- low level synthesis helpers ----------------------------------------

  _noiseSrc(t, dur) {
    const s = this.ctx.createBufferSource();
    s.buffer = this._noiseBuf;
    s.loop = true;
    const maxOff = Math.max(0.001, this._noiseBuf.duration - dur - 0.02);
    s.start(t, Math.random() * maxOff, dur);
    s.__pvStarted = true;
    return s;
  }

  _noiseHit(t, dur, type, freq, q, amp, dest, rate) {
    if (!this._can()) return;
    const ctx = this.ctx;
    const src = this._noiseSrc(t, dur);
    if (rate && rate !== 1) src.playbackRate.value = rate;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(Math.max(0.0002, amp), t + Math.min(0.003, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f);
    f.connect(g);
    g.connect(dest);
    this._finish(src, [src, f, g], t + dur + 0.02, t);
  }

  /**
   * Shared ADSR gain. peak > 0, all ramps linear except the final release
   * (exponential, from a positive value) so nothing clicks.
   */
  _adsr(t, peak, atk, dec, hold, rel) {
    const g = this.ctx.createGain();
    const p = g.gain;
    const a = Math.max(0.002, atk);
    const d = Math.max(0.003, dec);
    const h = Math.max(0, hold);
    const r = Math.max(0.01, rel);
    p.setValueAtTime(0.0001, t);
    p.linearRampToValueAtTime(peak, t + a);
    p.linearRampToValueAtTime(Math.max(0.0002, peak * 0.62), t + a + d);
    p.setValueAtTime(Math.max(0.0002, peak * 0.62), t + a + d + h);
    p.exponentialRampToValueAtTime(0.0001, t + a + d + h + r);
    return { g, end: t + a + d + h + r + 0.01 };
  }

  // =========================================================================
  // Instruments (all procedural, all voices budgeted + auto-disconnected)
  // =========================================================================

  /** Add a reverb send for a voice; returns nothing, pushes the send gain. */
  _sendRoom(node, amount, nodes) {
    if (!this._sfxRoom || !(amount > 0)) return;
    const g = this.ctx.createGain();
    g.gain.value = amount;
    node.connect(g);
    g.connect(this._sfxRoom.inp);
    nodes.push(g);
  }

  /** Inharmonic struck/plucked metal (bells, chimes, cymbals, gavel). */
  _struck(t, freqs, amps, dur, dest, v, room) {
    if (!this._can()) return;
    const ctx = this.ctx;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(Math.max(0.0002, v), t + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    env.connect(dest);
    const nodes = [env];
    const sources = [];
    for (let i = 0; i < freqs.length; i++) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = freqs[i];
      const g = ctx.createGain();
      g.gain.value = amps[i] === undefined ? 1 : amps[i];
      o.connect(g);
      g.connect(env);
      nodes.push(o, g);
      sources.push(o);
    }
    if (room) this._sendRoom(env, room, nodes);
    this._finishMulti(sources, nodes, t + dur + 0.03, t);
  }

  // -- drums / percussion --------------------------------------------------

  _kick(t, vel, dest, tune) {
    if (!this._can()) return;
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = 'sine';
    const f0 = tune || 148;
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(36, f0 * 0.3), t + 0.08);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.7 * vel, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    o.connect(g);
    g.connect(dest);
    this._finish(o, [o, g], t + 0.44, t);
    this._noiseHit(t, 0.008, 'highpass', 2800, 0.7, 0.14 * vel, dest);
  }

  _snare(t, vel, dest) {
    this._noiseHit(t, 0.155, 'bandpass', 1850, 0.9, 0.3 * vel, dest);
    if (!this._can()) return;
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(190, t);
    o.frequency.exponentialRampToValueAtTime(150, t + 0.07);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.16 * vel, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    o.connect(g);
    g.connect(dest);
    this._finish(o, [o, g], t + 0.13, t);
  }

  _clap(t, vel, dest) {
    this._noiseHit(t, 0.05, 'bandpass', 1150, 1.3, 0.22 * vel, dest);
    this._noiseHit(t + 0.011, 0.05, 'bandpass', 1350, 1.3, 0.2 * vel, dest);
    this._noiseHit(t + 0.022, 0.18, 'bandpass', 1250, 0.9, 0.16 * vel, dest);
  }

  _hat(t, vel, dest, open) {
    this._noiseHit(t, open ? 0.26 : 0.048, 'highpass', open ? 7200 : 8400, 0.7,
      (open ? 0.1 : 0.085) * vel, dest);
  }

  _shaker(t, vel, dest) {
    this._noiseHit(t, 0.055, 'bandpass', 5900, 1.7, 0.075 * vel, dest);
    this._noiseHit(t + 0.013, 0.035, 'bandpass', 7400, 2.2, 0.04 * vel, dest);
  }

  _tamb(t, vel, dest) {
    this._noiseHit(t, 0.09, 'bandpass', 8200, 1.2, 0.055 * vel, dest);
    this._noiseHit(t + 0.006, 0.14, 'highpass', 11000, 0.6, 0.03 * vel, dest);
  }

  _rim(t, vel, dest) {
    this._noiseHit(t, 0.035, 'bandpass', 2500, 3, 0.13 * vel, dest);
    if (!this._can()) return;
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = 'square';
    o.frequency.value = 540;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.05 * vel, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
    o.connect(g);
    g.connect(dest);
    this._finish(o, [o, g], t + 0.06, t);
  }

  _crash(t, vel, dest) {
    this._noiseHit(t, 1.5, 'highpass', 4600, 0.5, 0.16 * vel, dest);
    this._noiseHit(t, 0.5, 'bandpass', 1100, 0.6, 0.07 * vel, dest);
    this._struck(t, [317, 486, 613, 1289], [0.3, 0.22, 0.16, 0.1], 1.3, dest, 0.09 * vel, 0.18);
  }

  _tom(t, vel, dest, midi) {
    if (!this._can()) return;
    const ctx = this.ctx;
    const f = hz(midi || nm('A2'));
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(f * 1.6, t);
    o.frequency.exponentialRampToValueAtTime(f, t + 0.06);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.3 * vel, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    o.connect(g);
    g.connect(dest);
    this._finish(o, [o, g], t + 0.32, t);
    this._noiseHit(t, 0.02, 'bandpass', 1800, 1.2, 0.05 * vel, dest);
  }

  _conga(t, vel, dest, midi) {
    if (!this._can()) return;
    const ctx = this.ctx;
    const f = hz(midi || nm('D3'));
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(f * 1.35, t);
    o.frequency.exponentialRampToValueAtTime(f, t + 0.04);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.24 * vel, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.17);
    o.connect(g);
    g.connect(dest);
    this._finish(o, [o, g], t + 0.2, t);
    this._noiseHit(t, 0.012, 'bandpass', 2100, 1.6, 0.045 * vel, dest);
  }

  _woodblock(t, vel, dest, midi) {
    if (!this._can()) return;
    const ctx = this.ctx;
    const f = hz(midi || nm('A5'));
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(f * 1.08, t);
    o.frequency.exponentialRampToValueAtTime(f, t + 0.012);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.12 * vel, t + 0.002);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
    o.connect(g);
    g.connect(dest);
    this._finish(o, [o, g], t + 0.1, t);
    this._noiseHit(t, 0.012, 'bandpass', 3400, 2.5, 0.05 * vel, dest);
  }

  // -- pitched instruments -------------------------------------------------

  /** Slap/finger bass: triangle body + sine weight + slap click + pop edge. */
  _bass(t, midi, durSteps, stepDur, vel, dest) {
    if (!this._can()) return;
    const ctx = this.ctx;
    const f = hz(midi);
    const dur = Math.max(0.07, durSteps * stepDur);
    const bright = clamp01((midi - 40) / 26);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 650 + bright * 1900 + vel * 350;
    lp.Q.value = 1.2;
    const g = this.ctx.createGain();
    const peak = 0.18 * vel;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.006);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak * 0.55), t + 0.12);
    g.gain.linearRampToValueAtTime(Math.max(0.0002, peak * 0.5), t + 0.13 + Math.max(0.02, dur * 0.55));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.07);
    lp.connect(g);
    g.connect(dest);

    const o1 = ctx.createOscillator();
    o1.type = 'triangle';
    o1.frequency.setValueAtTime(f * 1.55, t);
    o1.frequency.exponentialRampToValueAtTime(f, t + 0.032);
    o1.connect(lp);
    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = f;
    o2.connect(lp);
    const nodes = [o1, o2, lp, g];
    // slap attack click + finger pop on higher/bright notes
    this._noiseHit(t, 0.012, 'bandpass', 2500, 1.2, 0.07 * vel, dest);
    if (bright > 0.28) this._noiseHit(t, 0.02, 'highpass', 3200, 0.7, 0.035 * vel, dest);
    this._finishMulti([o1, o2], nodes, t + dur + 0.1, t);
  }

  /** Rhodes-ish electric piano: sine fundamental + 2nd partial, soft attack. */
  _rhodes(t, notes, dur, vel, dest) {
    if (!this._can()) return;
    const ctx = this.ctx;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 3300;
    lp.Q.value = 0.5;
    const env = this._adsr(t, 0.05 * vel, 0.014, 0.2,
      Math.max(0.02, dur - 0.24), 0.4);
    env.g.connect(lp);
    lp.connect(dest);
    const nodes = [env.g, lp];
    const sources = [];
    for (let i = 0; i < notes.length; i++) {
      const f = hz(notes[i]);
      const o1 = ctx.createOscillator();
      o1.type = 'sine';
      o1.frequency.value = f;
      o1.detune.value = (i & 1) ? 3 : -3;
      const o2 = ctx.createOscillator();
      o2.type = 'sine';
      o2.frequency.value = f * 2;
      const p2 = ctx.createGain();
      p2.gain.value = 0.14;
      o1.connect(env.g);
      o2.connect(p2);
      p2.connect(env.g);
      nodes.push(o1, o2, p2);
      sources.push(o1, o2);
    }
    this._finishMulti(sources, nodes, env.end, t);
  }

  /** Warm detuned-saw pad chord. */
  _pad(t, notes, dur, vel, dest) {
    if (!this._can()) return;
    const ctx = this.ctx;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 0.6;
    lp.frequency.setValueAtTime(700, t);
    lp.frequency.linearRampToValueAtTime(1500, t + dur * 0.45);
    lp.frequency.linearRampToValueAtTime(950, t + dur);
    const env = this._adsr(t, 0.03 * vel, 0.4, 0.5, dur * 0.5, 0.9);
    env.g.connect(lp);
    lp.connect(dest);
    const nodes = [env.g, lp];
    const sources = [];
    for (let i = 0; i < notes.length; i++) {
      const f = hz(notes[i]);
      for (let d = 0; d < 2; d++) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = f;
        o.detune.value = d === 0 ? -8 : 8;
        o.connect(env.g);
        nodes.push(o);
        sources.push(o);
      }
    }
    this._finishMulti(sources, nodes, env.end, t);
  }

  /** Funk guitar chop: short filtered saws + optional pick scratch noise. */
  _guitar(t, notes, dur, vel, dest, scratch) {
    if (!this._can()) return;
    const ctx = this.ctx;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 300;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2500;
    lp.Q.value = 0.9;
    const env = this._adsr(t, 0.036 * vel, 0.003, 0.055,
      Math.max(0.005, dur - 0.08), 0.06);
    env.g.connect(hp);
    hp.connect(lp);
    lp.connect(dest);
    const nodes = [env.g, hp, lp];
    const sources = [];
    for (let i = 0; i < notes.length; i++) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = hz(notes[i]);
      o.detune.value = (i & 1) ? 5 : -5;
      o.connect(env.g);
      nodes.push(o);
      sources.push(o);
    }
    if (scratch) this._noiseHit(t, 0.035, 'bandpass', 3300, 1.5, 0.035 * vel, dest);
    this._finishMulti(sources, nodes, env.end, t);
  }

  /** Dreamy lead for title/cruise: triangle + sine octave, gentle filter. */
  _leadDream(t, midi, dur, vel, dest) {
    if (!this._can()) return;
    const ctx = this.ctx;
    const f = hz(midi);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 0.9;
    lp.frequency.setValueAtTime(800, t);
    lp.frequency.linearRampToValueAtTime(2600, t + 0.09);
    lp.frequency.linearRampToValueAtTime(1300, t + Math.max(0.2, dur));
    const env = this._adsr(t, 0.095 * vel, 0.026, 0.18, Math.max(0.03, dur - 0.24), 0.55);
    env.g.connect(lp);
    lp.connect(dest);
    const o1 = ctx.createOscillator();
    o1.type = 'triangle';
    o1.frequency.value = f;
    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = f * 2;
    const p2 = ctx.createGain();
    p2.gain.value = 0.2;
    o1.connect(env.g);
    o2.connect(p2);
    p2.connect(env.g);
    this._finishMulti([o1, o2], [o1, o2, p2, env.g, lp], env.end, t);
  }

  /**
   * Siren-ish synth lead for chase: two detuned saws, pitch scoop, filter
   * sweep. vibNode (a depth gain fed by the song's LFO) is wired to the
   * oscillator frequencies when supplied.
   */
  _leadSiren(t, midi, dur, vel, dest, vibNode, glideFromMidi) {
    if (!this._can()) return;
    const ctx = this.ctx;
    const f = hz(midi);
    const from = glideFromMidi ? hz(glideFromMidi) * 0.99 : f * 0.94;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 3.2;
    lp.frequency.setValueAtTime(900, t);
    lp.frequency.linearRampToValueAtTime(4600, t + 0.055);
    lp.frequency.exponentialRampToValueAtTime(1500, t + Math.max(0.16, dur * 0.9));
    const env = this._adsr(t, 0.078 * vel, 0.008, 0.12, Math.max(0.03, dur - 0.2), 0.24);
    env.g.connect(lp);
    lp.connect(dest);
    const sources = [];
    const nodes = [env.g, lp];
    for (let i = 0; i < 2; i++) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.detune.value = i === 0 ? -7 : 7;
      o.frequency.setValueAtTime(Math.max(30, from), t);
      o.frequency.exponentialRampToValueAtTime(Math.max(30, f), t + 0.04);
      if (vibNode) vibNode.connect(o.frequency);
      o.connect(env.g);
      nodes.push(o);
      sources.push(o);
    }
    this._finishMulti(sources, nodes, env.end, t);
  }

  _bell(t, midi, dur, vel, dest) {
    const f = hz(midi);
    this._struck(t, [f, f * 2.76, f * 5.4], [1, 0.26, 0.09],
      dur || 1.2, dest, 0.1 * vel, 0.22);
  }

  /** Synth pluck arpeggio (chase). */
  _arp(t, midi, dur, vel, dest) {
    if (!this._can()) return;
    const ctx = this.ctx;
    const f = hz(midi);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 5;
    lp.frequency.setValueAtTime(5200, t);
    lp.frequency.exponentialRampToValueAtTime(1100, t + Math.max(0.08, dur));
    const env = this._adsr(t, 0.058 * vel, 0.004, 0.05, Math.max(0.02, dur - 0.06), 0.05);
    env.g.connect(lp);
    lp.connect(dest);
    const o = ctx.createOscillator();
    o.type = 'square';
    o.frequency.value = f;
    o.connect(env.g);
    this._finishMulti([o], [o, env.g, lp], env.end, t);
  }
}

// ---------------------------------------------------------------------------
// One-shot SFX synthesis. Signature: (engine, time, destination, level).
// ---------------------------------------------------------------------------

/** Simple pitched blip helper (module scope so SFX stay compact). */
function tone(eng, t, f0, f1, dur, amp, dest, type, room) {
  if (!eng._can()) return;
  const ctx = eng.ctx;
  const o = ctx.createOscillator();
  o.type = type || 'sine';
  o.frequency.setValueAtTime(Math.max(20, f0), t);
  if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(Math.max(0.0002, amp), t + Math.min(0.01, dur * 0.12));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g);
  g.connect(dest);
  const nodes = [o, g];
  if (room) eng._sendRoom(g, room, nodes);
  eng._finishMulti([o], nodes, t + dur + 0.02, t);
}

/** Filtered noise sweep helper. */
function sweep(eng, t, dur, type, f0, f1, q, amp, dest, room) {
  if (!eng._can()) return;
  const ctx = eng.ctx;
  const src = eng._noiseSrc(t, dur);
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.Q.value = q;
  f.frequency.setValueAtTime(Math.max(40, f0), t);
  f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(Math.max(0.0002, amp), t + Math.min(0.006, dur * 0.2));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f);
  f.connect(g);
  g.connect(dest);
  const nodes = [src, f, g];
  if (room) eng._sendRoom(g, room, nodes);
  eng._finishMulti([src], nodes, t + dur + 0.02, t);
}

const SFX = {
  /** Bike bell (H key): two bright metallic pings. */
  bell(eng, t, dest, v) {
    eng._struck(t, [2093, 5640, 8580], [1, 0.3, 0.1], 0.6, dest, 0.16 * v, 0.16);
    eng._struck(t + 0.105, [2637, 7110, 9750], [1, 0.28, 0.09], 0.5, dest, 0.13 * v, 0.16);
  },

  /** Kick action: pedal whoosh + body thump. */
  kick(eng, t, dest, v) {
    sweep(eng, t, 0.14, 'bandpass', 500, 2200, 1.1, 0.22 * v, dest);
    tone(eng, t + 0.005, 180, 70, 0.14, 0.2 * v, dest, 'triangle');
    eng._noiseHit(t + 0.03, 0.07, 'bandpass', 1600, 1.4, 0.12 * v, dest);
  },

  /** Grab: upward chirp + cloth rustle. */
  grab(eng, t, dest, v) {
    tone(eng, t, 420, 980, 0.13, 0.14 * v, dest, 'sine');
    tone(eng, t, 630, 1470, 0.13, 0.05 * v, dest, 'triangle');
    eng._noiseHit(t + 0.02, 0.09, 'bandpass', 2400, 1.1, 0.07 * v, dest);
  },

  /** Feather burst: a flutter of tiny noise grains + soft poof. */
  feathers(eng, t, dest, v) {
    const grains = 6;
    for (let i = 0; i < grains; i++) {
      const dd = i * 0.028 + (i % 2) * 0.01;
      const amp = (0.075 - i * 0.008) * v;
      eng._noiseHit(t + dd, 0.035, 'bandpass', 2800 + i * 700, 2.4, amp, dest);
    }
    eng._noiseHit(t, 0.26, 'lowpass', 700, 0.6, 0.07 * v, dest);
  },

  /** Crash: body impact + metal clatter + short rubber screech. */
  crash(eng, t, dest, v) {
    eng._noiseHit(t, 0.5, 'lowpass', 900, 0.7, 0.18 * v, dest);
    eng._struck(t, [241, 367, 512, 774, 1187], [0.34, 0.24, 0.18, 0.13, 0.08],
      0.9, dest, 0.1 * v, 0.2);
    sweep(eng, t + 0.02, 0.3, 'bandpass', 1500, 900, 3.5, 0.09 * v, dest);
    tone(eng, t, 120, 55, 0.18, 0.22 * v, dest, 'sine');
  },

  /** Theft: whoosh + cop-siren teaser + cash ching. */
  theft(eng, t, dest, v) {
    sweep(eng, t, 0.3, 'bandpass', 400, 2800, 0.8, 0.14 * v, dest, 0.1);
    tone(eng, t + 0.06, 720, 1080, 0.22, 0.1 * v, dest, 'sawtooth');
    tone(eng, t + 0.24, 1080, 820, 0.22, 0.09 * v, dest, 'sawtooth');
    eng._struck(t + 0.1, [2350, 3120, 4700], [1, 0.5, 0.2], 0.4, dest, 0.07 * v, 0.15);
    tone(eng, t + 0.16, 130, 70, 0.2, 0.14 * v, dest, 'triangle');
  },

  /**
   * BUSTED sting: deadpan four-note trombone-ish descend into a low
   * minor stab. Ab-G-Gb-F over a low F, with a gavel knock.
   */
  bust(eng, t, dest, v) {
    const notes = [nm('Ab4'), nm('G4'), nm('Gb4'), nm('F4')];
    for (let i = 0; i < notes.length; i++) {
      const st = t + i * 0.21;
      const dur = i === 3 ? 0.85 : 0.2;
      tone(eng, st, hz(notes[i]) * 0.985, hz(notes[i]), dur, 0.14 * v, dest, 'sawtooth', 0.22);
      tone(eng, st, hz(notes[i]) * 0.5, hz(notes[i]) * 0.5, dur, 0.07 * v, dest, 'square');
    }
    // low F minor stab under the last note
    eng._struck(t + 0.62, [174.6, 207.7, 261.6, 329.6], [1, 0.7, 0.55, 0.35],
      1.4, dest, 0.11 * v, 0.2);
    eng._struck(t + 0.02, [720, 1130, 1710], [1, 0.6, 0.3], 0.5, dest, 0.09 * v, 0.2);
    tone(eng, t, 90, 48, 0.3, 0.2 * v, dest, 'sine');
    // gavel
    eng._noiseHit(t + 0.6, 0.09, 'bandpass', 1700, 2.2, 0.13 * v, dest);
    tone(eng, t + 0.6, 300, 130, 0.16, 0.13 * v, dest, 'triangle');
  },

  /**
   * BANK jingle = the KPEL 88.8 "The Beak" ident: tuning blip, a rising
   * four-note bell signature in F, then a warm Fmaj9 swell + cash ching.
   */
  bank(eng, t, dest, v) {
    // radio tuning blip
    sweep(eng, t, 0.09, 'bandpass', 900, 2600, 1.2, 0.05 * v, dest);
    // ident: F5 A5 C6 F6
    const notes = [nm('F5'), nm('A5'), nm('C6'), nm('F6')];
    for (let i = 0; i < notes.length; i++) {
      eng._struck(t + 0.1 + i * 0.085, [hz(notes[i]), hz(notes[i]) * 2.76],
        [1, 0.28], i === 3 ? 1.3 : 0.7, dest, 0.085 * v, 0.25);
    }
    // cash ching
    eng._struck(t + 0.38, [3120, 4180, 5630, 7400], [1, 0.6, 0.35, 0.2],
      0.55, dest, 0.07 * v, 0.2);
    // warm Fmaj9 landing
    const chord = [nm('F2'), nm('C3'), nm('E3'), nm('A3'), nm('G4')];
    for (let i = 0; i < chord.length; i++) {
      tone(eng, t + 0.44, hz(chord[i]), hz(chord[i]), 1.5, 0.045 * v, dest, 'triangle', 0.25);
    }
    tone(eng, t + 0.44, 87, 87, 1.6, 0.1 * v, dest, 'sine');
    eng._noiseHit(t + 0.44, 0.5, 'lowpass', 700, 0.6, 0.04 * v, dest);
  },

  /** Pickup: bright coin double-bell. */
  pickup(eng, t, dest, v) {
    eng._struck(t, [2637, 3950, 5260], [1, 0.4, 0.16], 0.32, dest, 0.09 * v, 0.12);
    eng._struck(t + 0.075, [3520, 5270, 7040], [1, 0.36, 0.14], 0.45, dest, 0.075 * v, 0.12);
    tone(eng, t + 0.02, 1760, 1760, 0.2, 0.03 * v, dest, 'sine');
  },

  /** Boost: rising air whoosh + engine swell + launch thump. */
  boost(eng, t, dest, v) {
    sweep(eng, t, 0.5, 'bandpass', 300, 3400, 0.7, 0.19 * v, dest, 0.1);
    sweep(eng, t + 0.02, 0.45, 'highpass', 500, 5200, 0.5, 0.1 * v, dest);
    tone(eng, t, 110, 330, 0.4, 0.1 * v, dest, 'sawtooth');
    tone(eng, t + 0.3, 80, 55, 0.25, 0.14 * v, dest, 'sine');
  },

  /** UI tick: quiet, short, rounded. */
  ui(eng, t, dest, v) {
    tone(eng, t, 1180, 880, 0.055, 0.075 * v, dest, 'sine');
    tone(eng, t, 2360, 1760, 0.04, 0.018 * v, dest, 'triangle');
  },

  /** Warning: two short urgent beeps. */
  warn(eng, t, dest, v) {
    tone(eng, t, 760, 760, 0.09, 0.13 * v, dest, 'square');
    tone(eng, t + 0.135, 1010, 1010, 0.1, 0.13 * v, dest, 'square');
    eng._noiseHit(t, 0.02, 'highpass', 3000, 0.7, 0.03 * v, dest);
  },

  /** Tire screech: wobbling saw + squeal noise. */
  tire(eng, t, dest, v) {
    const ctx = eng.ctx;
    if (eng._can()) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(920, t);
      o.frequency.linearRampToValueAtTime(840, t + 0.35);
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 17;
      const ld = ctx.createGain();
      ld.gain.value = 42;
      lfo.connect(ld);
      ld.connect(o.frequency);
      const lp = ctx.createBiquadFilter();
      lp.type = 'bandpass';
      lp.frequency.value = 1500;
      lp.Q.value = 2;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.055 * v, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
      o.connect(lp);
      lp.connect(g);
      g.connect(dest);
      lfo.start(t);
      o.start(t);
      o.__pvStarted = true;
      lfo.__pvStarted = true;
      eng._finishMulti([o, lfo], [o, lfo, ld, lp, g], t + 0.42, t);
    }
    sweep(eng, t, 0.4, 'bandpass', 2300, 1500, 5, 0.07 * v, dest);
  },

  /** Splash: water slap + droplets. */
  splash(eng, t, dest, v) {
    eng._noiseHit(t, 0.5, 'lowpass', 1800, 0.8, 0.2 * v, dest, 0.7);
    eng._noiseHit(t + 0.01, 0.3, 'bandpass', 900, 0.7, 0.12 * v, dest);
    for (let i = 0; i < 3; i++) {
      tone(eng, t + 0.12 + i * 0.07, 1500 - i * 300, 700 - i * 120, 0.09, 0.05 * v, dest, 'sine');
    }
    tone(eng, t, 140, 60, 0.22, 0.12 * v, dest, 'sine');
  },

  /** Car horn: two-tone, slightly detuned. */
  horn(eng, t, dest, v) {
    const ctx = eng.ctx;
    if (!eng._can()) return;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.1 * v, t + 0.012);
    g.gain.setValueAtTime(0.1 * v, t + 0.26);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2400;
    lp.Q.value = 1;
    lp.connect(g);
    g.connect(dest);
    const freqs = [392, 494, 784];
    const nodes = [g, lp];
    const sources = [];
    for (let i = 0; i < freqs.length; i++) {
      const o = ctx.createOscillator();
      o.type = 'square';
      o.frequency.value = freqs[i];
      o.detune.value = i === 2 ? 6 : -4;
      o.connect(lp);
      nodes.push(o);
      sources.push(o);
    }
    eng._finishMulti(sources, nodes, t + 0.42, t);
  },

  /** Swap bike: mechanical clunk + little rising chirp. */
  swap(eng, t, dest, v) {
    eng._noiseHit(t, 0.03, 'bandpass', 3200, 3, 0.1 * v, dest);
    eng._noiseHit(t + 0.07, 0.035, 'bandpass', 2200, 2.5, 0.09 * v, dest);
    tone(eng, t + 0.02, 480, 760, 0.1, 0.06 * v, dest, 'triangle');
  },

  /** Countdown beep. */
  countdown(eng, t, dest, v) {
    tone(eng, t, 880, 920, 0.12, 0.1 * v, dest, 'sine');
    tone(eng, t, 1760, 1840, 0.07, 0.02 * v, dest, 'sine');
  },

  /** Success: bright rising bell arp. */
  success(eng, t, dest, v) {
    const notes = [nm('C5'), nm('E5'), nm('G5'), nm('C6')];
    for (let i = 0; i < notes.length; i++) {
      eng._struck(t + i * 0.075, [hz(notes[i]), hz(notes[i]) * 2.76],
        [1, 0.25], 0.7, dest, 0.085 * v, 0.2);
    }
    tone(eng, t + 0.24, 262, 262, 0.9, 0.06 * v, dest, 'triangle', 0.2);
  },

  /** Fail: two falling buzzes. */
  fail(eng, t, dest, v) {
    tone(eng, t, 330, 300, 0.18, 0.11 * v, dest, 'sawtooth');
    tone(eng, t + 0.19, 262, 196, 0.32, 0.11 * v, dest, 'sawtooth');
    tone(eng, t + 0.19, 98, 82, 0.34, 0.08 * v, dest, 'sine');
  },

  /** Siren test: 1.1 s wail, quieter than gameplay siren. */
  sirenTest(eng, t, dest, v) {
    const ctx = eng.ctx;
    if (!eng._can()) return;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.07 * v, t + 0.12);
    g.gain.setValueAtTime(0.07 * v, t + 0.85);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 2600;
    lp.Q.value = 0.8;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = 700;
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.95;
    const ld = ctx.createGain();
    ld.gain.value = 260;
    lfo.connect(ld);
    ld.connect(o.frequency);
    o.connect(lp);
    lp.connect(g);
    g.connect(dest);
    o.start(t);
    lfo.start(t);
    o.__pvStarted = true;
    lfo.__pvStarted = true;
    const nodes = [o, lfo, ld, lp, g];
    eng._sendRoom(g, 0.12, nodes);
    eng._finishMulti([o, lfo], nodes, t + 1.2, t);
  },
};

// ---------------------------------------------------------------------------
// Song: one looping cue. Owns its mix layers, room send, lead delay and the
// 16th-note lookahead sequencer. Arrangement lives in the per-cue step
// functions below; nothing is allocated in the per-frame path.
// ---------------------------------------------------------------------------

const LAYERS = ['drums', 'bass', 'chords', 'guitar', 'lead', 'pad', 'perc', 'arp'];
const LAYER_PAN = {
  drums: 0, bass: 0, chords: -0.12, guitar: 0.3, lead: 0.05, pad: -0.05, perc: 0.24, arp: -0.3,
};
const LAYER_DEFAULT = {
  drums: 1, bass: 1, chords: 1, guitar: 0.9, lead: 1, pad: 0.9, perc: 1, arp: 0.9,
};

class Song {
  constructor(engine, def, startBar) {
    this.engine = engine;
    this.def = def;
    this.mode = def.mode;
    this.bpm = def.bpm;
    this.stepDur = 60 / def.bpm / 4;
    this.step = Math.max(0, startBar | 0) * 16;
    this.nextTime = engine.ctx.currentTime + 0.08;
    this.scheduling = true;
    this.dead = false;
    this._nodes = [];
    this._sources = [];
    this.layers = {};
    this.vibGain = null;
    this._build();
    this.applyIntensity(engine._intensity);
  }

  _build() {
    const ctx = this.engine.ctx;

    this.gain = ctx.createGain();
    this.gain.gain.value = 0.0001;
    this.gain.connect(this.engine._musicIn);
    this._nodes.push(this.gain);

    this.room = this.engine._buildRoom(this.gain);
    for (let i = 0; i < this.room.nodes.length; i++) this._nodes.push(this.room.nodes[i]);

    for (let li = 0; li < LAYERS.length; li++) {
      const name = LAYERS[li];
      const g = ctx.createGain();
      const lv = (this.def.levels && this.def.levels[name] !== undefined)
        ? this.def.levels[name] : LAYER_DEFAULT[name];
      g.gain.value = lv;
      let out = g;
      if (typeof ctx.createStereoPanner === 'function') {
        const p = ctx.createStereoPanner();
        p.pan.value = LAYER_PAN[name];
        g.connect(p);
        p.connect(this.gain);
        out = p;
        this._nodes.push(p);
      } else {
        g.connect(this.gain);
      }
      this._nodes.push(g);
      this.layers[name] = { gain: g, out, level: lv };

      // per-layer reverb send (keeps the room inside the song fade)
      if (name !== 'bass' && name !== 'arp') {
        const send = ctx.createGain();
        const amt = name === 'lead' ? 0.24 : name === 'pad' ? 0.2
          : name === 'guitar' ? 0.13 : name === 'drums' ? 0.1 : 0.16;
        send.gain.value = amt;
        out.connect(send);
        send.connect(this.room.inp);
        this._nodes.push(send);
      }
    }

    // lead delay: one dotted-eighth tap with a damped feedback loop
    this._delay = ctx.createDelay(1.0);
    this._delay.delayTime.value = Math.min(0.72, (60 / this.bpm) * 0.75);
    const dfb = ctx.createGain();
    dfb.gain.value = 0.3;
    const dlp = ctx.createBiquadFilter();
    dlp.type = 'lowpass';
    dlp.frequency.value = 2600;
    this._delay.connect(dlp);
    dlp.connect(dfb);
    dfb.connect(this._delay);
    const dOut = ctx.createGain();
    dOut.gain.value = 0.55;
    dlp.connect(dOut);
    dOut.connect(this.gain);
    const dSend = ctx.createGain();
    dSend.gain.value = 0.3;
    this.layers.lead.out.connect(dSend);
    dSend.connect(this._delay);
    this._nodes.push(this._delay, dfb, dlp, dOut, dSend);

    // optional vibrato LFO (siren lead)
    if (this.def.vibrato) {
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = this.def.vibratoRate || 5.6;
      this.vibGain = ctx.createGain();
      this.vibGain.gain.value = this.def.vibrato;
      lfo.connect(this.vibGain);
      lfo.start(ctx.currentTime);
      this._sources.push(lfo);
      this._nodes.push(lfo, this.vibGain);
    }

    // Rhodes tremolo (title/cruise)
    if (this.def.tremolo) {
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = this.def.tremolo;
      const depth = ctx.createGain();
      depth.gain.value = this.def.tremDepth || 0.05;
      lfo.connect(depth);
      depth.connect(this.layers.chords.gain.gain);
      lfo.start(ctx.currentTime);
      this._sources.push(lfo);
      this._nodes.push(lfo, depth);
    }
  }

  /** Set a mix layer with a short smoothing ramp; no-op when unchanged. */
  setLevel(name, v) {
    const L = this.layers[name];
    if (!L) return;
    const target = clamp(v, 0, 1.4);
    if (Math.abs(L.level - target) < 0.004) return;
    L.level = target;
    L.gain.gain.setTargetAtTime(target, this.engine.ctx.currentTime, 0.07);
  }

  applyIntensity(v) {
    const map = this.def.intensity;
    if (!map) return;
    const t = clamp01(v);
    for (const name in map) {
      const r = map[name];
      this.setLevel(name, r[0] + (r[1] - r[0]) * t);
    }
  }

  fadeIn(seconds) {
    if (this.dead || !this.gain) return;
    const ctx = this.engine.ctx;
    const t = ctx.currentTime;
    const g = this.gain.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(0.0001, t);
    g.linearRampToValueAtTime(1, t + Math.max(0.05, seconds));
  }

  fadeOut(seconds) {
    if (this.dead || !this.gain) return;
    this.scheduling = false;
    this.engine._fadingSongs.add(this);
    const ctx = this.engine.ctx;
    const t = ctx.currentTime;
    const g = this.gain.gain;
    g.cancelScheduledValues(t);
    g.setValueAtTime(Math.max(0.0001, g.value), t);
    g.linearRampToValueAtTime(0.0001, t + Math.max(0.05, seconds));
    this.engine._later(seconds + 0.15, () => this.teardown());
  }

  teardown() {
    if (this.dead) return;
    this.dead = true;
    this.scheduling = false;
    if (this.engine && this.engine._fadingSongs) this.engine._fadingSongs.delete(this);
    const ctx = this.engine.ctx;
    const now = ctx ? ctx.currentTime : 0;
    for (let i = 0; i < this._sources.length; i++) {
      try { this._sources[i].stop(now + 0.01); } catch (err) { /* already stopped */ }
    }
    this._sources.length = 0;
    for (let i = 0; i < this._nodes.length; i++) {
      try { this._nodes[i].disconnect(); } catch (err) { /* already gone */ }
    }
    this._nodes.length = 0;
    this.layers = {};
    this.room = null;
    this.gain = null;
  }

  scheduleUntil(horizon) {
    if (!this.scheduling || this.dead) return;
    const ctx = this.engine.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    // If the tab was throttled/suspended, re-align to the 16th grid instead of
    // firing a burst of overdue notes.
    if (this.nextTime < now - 0.05) {
      const missed = Math.ceil((now - this.nextTime) / this.stepDur);
      this.step += missed;
      this.nextTime += missed * this.stepDur;
    }
    let guard = 0;
    while (this.scheduling && this.nextTime < horizon && guard < 256) {
      this.def.step(this, Math.floor(this.step / 16), this.step & 15, this.nextTime);
      this.nextTime += this.stepDur;
      this.step++;
      guard++;
    }
  }
}

// ---------------------------------------------------------------------------
// CUE 1 — TITLE: 92 BPM dreamy sunset funk in F major.
//   Fmaj9 | Dm9 | Bbmaj7 | C13sus4  (I vi IV Vsus) with a 16-bar melody that
//   rises to Bb5 on the last phrase. Rhodes + pad + soft brush kit + ocean.
// ---------------------------------------------------------------------------

const T_PAT_KICK = pat('x.......x.......');
const T_PAT_KICK_B = pat('x.......x...x...');
const T_PAT_RIM = pat('....o.......o...');
const T_PAT_HAT = pat('o.o.o.o.o.o.o.o.');

function buildTitle() {
  const C = {
    Fmaj9: { rh: ch('F3', 'A3', 'C4', 'E4', 'G4'), pad: ch('F2', 'C3', 'A3', 'E4') },
    Dm9: { rh: ch('D3', 'F3', 'A3', 'C4', 'E4'), pad: ch('D2', 'A2', 'F3', 'C4') },
    Bbmaj7: { rh: ch('Bb2', 'D3', 'F3', 'A3'), pad: ch('Bb1', 'F2', 'D3', 'A3') },
    C13sus4: { rh: ch('C3', 'F3', 'G3', 'Bb3', 'D4'), pad: ch('C2', 'G2', 'F3', 'Bb3') },
    Gm9: { rh: ch('G3', 'Bb3', 'D4', 'F4', 'A4'), pad: ch('G2', 'D3', 'Bb3', 'F4') },
    C13: { rh: ch('C3', 'E3', 'G3', 'Bb3', 'D4'), pad: ch('C2', 'G2', 'E3', 'Bb3') },
    Bbmaj9: { rh: ch('Bb2', 'D3', 'F3', 'A3', 'C4'), pad: ch('Bb1', 'F2', 'D3', 'A3') },
    Am7: { rh: ch('A2', 'C3', 'E3', 'G3'), pad: ch('A1', 'E2', 'C3', 'G3') },
  };
  const PROG = [
    'Fmaj9', 'Dm9', 'Bbmaj7', 'C13sus4',
    'Fmaj9', 'Dm9', 'Gm9', 'C13',
    'Bbmaj9', 'Am7', 'Dm9', 'C13sus4',
    'Bbmaj7', 'Am7', 'Gm9', 'C13sus4',
  ];
  const CHORDS = PROG.map((k) => C[k]);

  const B = {
    Fmaj9: line([[0, 'F2', 0.85, 6], [8, 'A2', 0.6, 3], [12, 'C3', 0.55, 3]]),
    Dm9: line([[0, 'D2', 0.85, 6], [8, 'F2', 0.6, 3], [12, 'A2', 0.55, 3]]),
    Bbmaj7: line([[0, 'Bb2', 0.85, 6], [8, 'D3', 0.58, 3], [12, 'F2', 0.52, 3]]),
    C13sus4: line([[0, 'C2', 0.85, 6], [8, 'G2', 0.6, 3], [12, 'Bb2', 0.52, 3]]),
    Gm9: line([[0, 'G2', 0.85, 6], [8, 'Bb2', 0.6, 3], [12, 'D3', 0.52, 3]]),
    C13: line([[0, 'C2', 0.85, 6], [8, 'G2', 0.6, 3], [12, 'E2', 0.52, 3]]),
    Bbmaj9: line([[0, 'Bb2', 0.85, 6], [8, 'F2', 0.6, 3], [12, 'D2', 0.52, 3]]),
    Am7: line([[0, 'A2', 0.85, 6], [8, 'E2', 0.6, 3], [12, 'C3', 0.52, 3]]),
  };
  const BASS = PROG.map((k) => B[k]);

  const MEL = [
    line([[0, 'C5', 0.7, 6], [6, 'A4', 0.55, 3], [10, 'G4', 0.45, 2], [13, 'A4', 0.5, 2]]),
    line([[0, 'D5', 0.68, 4], [4, 'F5', 0.6, 3], [8, 'E5', 0.58, 4], [13, 'C5', 0.45, 2]]),
    line([[0, 'Bb4', 0.66, 4], [4, 'D5', 0.6, 4], [8, 'F5', 0.62, 6], [14, 'A4', 0.42, 2]]),
    line([[0, 'G5', 0.66, 4], [4, 'F5', 0.58, 4], [8, 'E5', 0.6, 6], [14, 'D5', 0.45, 2]]),
    line([[0, 'F5', 0.68, 6], [7, 'A5', 0.56, 3], [11, 'G5', 0.5, 2], [13, 'F5', 0.46, 2]]),
    line([[0, 'E5', 0.64, 4], [4, 'D5', 0.56, 4], [8, 'C5', 0.58, 6], [14, 'A4', 0.42, 2]]),
    line([[0, 'Bb4', 0.62, 4], [4, 'D5', 0.56, 4], [8, 'F5', 0.58, 4], [12, 'A4', 0.5, 4]]),
    line([[0, 'G4', 0.6, 4], [4, 'Bb4', 0.52, 4], [8, 'D5', 0.56, 4], [12, 'E5', 0.5, 4]]),
    line([[0, 'F5', 0.7, 8], [8, 'D5', 0.56, 4], [12, 'C5', 0.5, 4]]),
    line([[0, 'E5', 0.66, 6], [6, 'C5', 0.5, 4], [10, 'A4', 0.48, 4], [14, 'G4', 0.4, 2]]),
    line([[0, 'F5', 0.68, 4], [4, 'A5', 0.62, 6], [10, 'G5', 0.46, 2], [12, 'F5', 0.44, 2], [14, 'E5', 0.42, 2]]),
    line([[0, 'D5', 0.62, 4], [4, 'F5', 0.56, 4], [8, 'E5', 0.54, 8]]),
    line([[0, 'D5', 0.64, 4], [4, 'F5', 0.58, 4], [8, 'A5', 0.6, 4], [12, 'F5', 0.46, 4]]),
    line([[0, 'E5', 0.6, 4], [4, 'G5', 0.56, 4], [8, 'A5', 0.6, 8]]),
    line([[0, 'Bb5', 0.58, 4], [4, 'A5', 0.54, 4], [8, 'G5', 0.52, 4], [12, 'F5', 0.48, 4]]),
    line([[0, 'E5', 0.56, 8], [8, 'D5', 0.5, 8]]),
  ];

  return {
    mode: 'title',
    bpm: 92,
    startBar: 0,
    tremolo: 4.8,
    tremDepth: 0.035,
    levels: { drums: 0.85, bass: 0.95, chords: 0.9, guitar: 0, lead: 1, pad: 0.9, perc: 0.75, arp: 0 },
    step(song, bar, s, t) {
      const inst = song.engine;
      const sd = song.stepDur;
      const L = song.layers;
      const i = bar & 15;
      const chord = CHORDS[i];

      if (s === 0) inst._pad(t, chord.pad, sd * 15.5, 0.5, L.pad.out);

      if (s === 0) inst._rhodes(t, chord.rh, sd * 6, 0.5, L.chords.out);
      else if (s === 6) inst._rhodes(t, chord.rh, sd * 3.5, 0.34, L.chords.out);
      else if (s === 10) inst._rhodes(t, chord.rh, sd * 4, 0.3, L.chords.out);
      else if (s === 14) inst._rhodes(t, chord.rh, sd * 2, 0.24, L.chords.out);

      const bl = BASS[i];
      for (let k = 0; k < bl.length; k++) {
        const e = bl[k];
        if (e[0] === s) inst._bass(t, e[1], e[3], sd, e[2] * 0.92, L.bass.out);
      }

      if (i >= 4) {
        const kick = i >= 12 ? T_PAT_KICK_B : T_PAT_KICK;
        if (kick[s]) inst._kick(t, kick[s] * 0.4, L.drums.out, 118);
        if (T_PAT_RIM[s]) inst._rim(t, T_PAT_RIM[s] * 0.3, L.drums.out);
        if (T_PAT_HAT[s]) inst._hat(t, T_PAT_HAT[s] * 0.24, L.drums.out, false);
      }
      if ((s & 1) === 0) inst._shaker(t, (s & 3) === 0 ? 0.32 : 0.18, L.perc.out);

      const mel = MEL[i];
      for (let k = 0; k < mel.length; k++) {
        const e = mel[k];
        if (e[0] === s) inst._leadDream(t, e[1], e[3] * sd, e[2], L.lead.out);
      }

      if (i >= 8 && (s === 0 || s === 8)) {
        inst._bell(t, chord.rh[chord.rh.length - 1] + 12, sd * 6, 0.15, L.lead.out);
      }
      if (i === 0 && s === 0 && bar > 0) inst._crash(t, 0.16, L.drums.out);
    },
  };
}

// ---------------------------------------------------------------------------
// CUE 2 — CRUISE: 104 BPM warm sunset funk in A minor.
//   Am9 | Dm9 | Fmaj9 | E7#9 | Am9 | Dm9 | Bbmaj9 | E7#9
//   64-bar arrangement (intro / A / B / breakdown / A' / outro) so it can
//   loop for 5+ minutes without getting stale. Slap bass, Rhodes comp,
//   chicken-scratch guitar, 16th shaker, memorable 16-bar lead hook.
// ---------------------------------------------------------------------------

const C_KICK_A = pat('x......x..x.....');
const C_KICK_B = pat('x..x...x..x.....');
const C_SNARE = pat('....x.......x...');
const C_HAT8 = pat('o.o.o.o.o.o.o.o.');
const C_CHOP_A = pat('..xo..xo..xo..xo');
const C_CHOP_B = pat('..Xo..Xo..Xo..Xo');
const C_CHOP_BREAK = pat('...........o..o.');

function buildCruise() {
  const C = {
    Am9: { rh: ch('A3', 'C4', 'E4', 'G4', 'B4'), pad: ch('A2', 'E3', 'C4', 'G4'), gtr: ch('C4', 'E4', 'G4', 'B4') },
    Dm9: { rh: ch('D3', 'F3', 'A3', 'C4', 'E4'), pad: ch('D2', 'A2', 'F3', 'C4'), gtr: ch('F3', 'A3', 'C4', 'E4') },
    Fmaj9: { rh: ch('F3', 'A3', 'C4', 'E4', 'G4'), pad: ch('F2', 'C3', 'A3', 'E4'), gtr: ch('A3', 'C4', 'E4', 'G4') },
    E7s9: { rh: ch('E3', 'G#3', 'B3', 'D4', 'G4'), pad: ch('E2', 'B2', 'D3', 'G3'), gtr: ch('G#3', 'B3', 'D4', 'G4') },
    Bbmaj9: { rh: ch('Bb2', 'D3', 'F3', 'A3', 'C4'), pad: ch('Bb1', 'F2', 'D3', 'A3'), gtr: ch('D3', 'F3', 'A3', 'C4') },
  };
  const PROG8 = [C.Am9, C.Dm9, C.Fmaj9, C.E7s9, C.Am9, C.Dm9, C.Bbmaj9, C.E7s9];

  const BASS = [
    line([[0, 'A2', 1, 2], [2, 'A2', 0.5, 1], [3, 'A2', 0.4, 1], [5, 'C3', 0.9, 1], [6, 'A2', 0.6, 1], [8, 'G2', 0.85, 1], [10, 'A2', 0.9, 1], [11, 'B2', 0.65, 1], [13, 'C3', 0.85, 1], [14, 'B2', 0.55, 1], [15, 'G2', 0.45, 1]]),
    line([[0, 'D2', 1, 2], [2, 'D3', 0.8, 1], [3, 'D2', 0.45, 1], [5, 'F3', 0.9, 1], [6, 'D2', 0.6, 1], [8, 'C3', 0.85, 1], [10, 'A2', 0.9, 1], [11, 'D2', 0.55, 1], [13, 'F3', 0.85, 1], [14, 'E3', 0.55, 1], [15, 'D2', 0.45, 1]]),
    line([[0, 'F2', 1, 2], [2, 'F2', 0.5, 1], [3, 'A2', 0.5, 1], [5, 'C3', 0.9, 1], [6, 'F2', 0.6, 1], [8, 'E3', 0.85, 1], [10, 'C3', 0.9, 1], [11, 'A2', 0.65, 1], [13, 'F3', 0.85, 1], [14, 'E3', 0.55, 1], [15, 'C3', 0.45, 1]]),
    line([[0, 'E2', 1, 2], [2, 'E2', 0.5, 1], [3, 'G#2', 0.6, 1], [5, 'B2', 0.9, 1], [6, 'D3', 0.75, 1], [8, 'E2', 0.85, 1], [10, 'B2', 0.9, 1], [11, 'D3', 0.7, 1], [13, 'G#2', 0.85, 1], [14, 'B2', 0.55, 1], [15, 'E3', 0.5, 1]]),
    line([[0, 'A2', 1, 2], [2, 'C3', 0.7, 1], [4, 'E3', 0.85, 1], [6, 'A2', 0.55, 1], [7, 'G2', 0.4, 1], [8, 'A2', 0.85, 1], [10, 'C3', 0.8, 1], [12, 'B2', 0.65, 1], [14, 'A2', 0.6, 1], [15, 'G2', 0.45, 1]]),
    line([[0, 'D2', 1, 2], [2, 'F2', 0.7, 1], [4, 'A2', 0.85, 1], [6, 'D3', 0.6, 1], [8, 'C3', 0.85, 1], [10, 'A2', 0.8, 1], [12, 'F2', 0.7, 1], [14, 'E2', 0.55, 1], [15, 'D2', 0.5, 1]]),
    line([[0, 'Bb2', 1, 2], [2, 'Bb2', 0.55, 1], [3, 'D3', 0.6, 1], [5, 'F3', 0.9, 1], [6, 'D3', 0.65, 1], [8, 'Bb2', 0.85, 1], [10, 'A2', 0.85, 1], [11, 'F2', 0.65, 1], [13, 'D3', 0.85, 1], [14, 'C3', 0.55, 1], [15, 'Bb2', 0.5, 1]]),
    line([[0, 'E2', 1, 2], [2, 'G#2', 0.6, 1], [3, 'B2', 0.65, 1], [5, 'D3', 0.85, 1], [6, 'B2', 0.6, 1], [8, 'E2', 0.85, 1], [10, 'G#2', 0.8, 1], [12, 'B2', 0.85, 1], [13, 'D3', 0.7, 1], [14, 'C3', 0.55, 1], [15, 'B2', 0.5, 1]]),
  ];

  // half-time bass for the breakdown
  const BASS_BREAK = [
    line([[0, 'A2', 0.9, 9], [10, 'E3', 0.55, 5]]),
    line([[0, 'D2', 0.9, 9], [10, 'A2', 0.55, 5]]),
    line([[0, 'F2', 0.9, 9], [10, 'C3', 0.55, 5]]),
    line([[0, 'E2', 0.9, 9], [10, 'B2', 0.55, 5]]),
    line([[0, 'A2', 0.9, 9], [10, 'C3', 0.55, 5]]),
    line([[0, 'D2', 0.9, 9], [10, 'F2', 0.55, 5]]),
    line([[0, 'Bb2', 0.9, 9], [10, 'F2', 0.55, 5]]),
    line([[0, 'E2', 0.9, 9], [10, 'D3', 0.55, 5]]),
  ];

  // 16-bar lead hook over two chord cycles
  const MEL = [
    line([[0, 'E5', 0.8, 2], [3, 'G5', 0.6, 1], [4, 'A5', 0.85, 6], [10, 'G5', 0.55, 2], [12, 'E5', 0.6, 2], [14, 'D5', 0.5, 2]]),
    line([[0, 'E5', 0.75, 4], [4, 'D5', 0.6, 4], [8, 'C5', 0.55, 2], [10, 'D5', 0.55, 2], [12, 'E5', 0.7, 3]]),
    line([[0, 'F5', 0.75, 2], [3, 'A5', 0.6, 1], [4, 'C6', 0.8, 6], [10, 'A5', 0.55, 2], [12, 'G5', 0.55, 2], [14, 'F5', 0.5, 2]]),
    line([[0, 'E5', 0.75, 4], [4, 'G#5', 0.65, 4], [8, 'B5', 0.75, 4], [12, 'D6', 0.6, 2], [14, 'B5', 0.5, 2]]),
    line([[0, 'G5', 0.75, 2], [3, 'A5', 0.6, 1], [4, 'C6', 0.8, 6], [10, 'B5', 0.55, 2], [12, 'A5', 0.6, 2], [14, 'G5', 0.5, 2]]),
    line([[0, 'E5', 0.72, 4], [4, 'D5', 0.58, 4], [8, 'C5', 0.55, 2], [10, 'D5', 0.55, 2], [12, 'E5', 0.7, 3]]),
    line([[0, 'F5', 0.7, 2], [3, 'A5', 0.58, 1], [4, 'C6', 0.75, 4], [8, 'D6', 0.65, 4], [12, 'C6', 0.55, 2], [14, 'A5', 0.5, 2]]),
    line([[0, 'B5', 0.72, 4], [4, 'G#5', 0.62, 4], [8, 'E5', 0.7, 4], [12, 'D5', 0.5, 2], [14, 'B4', 0.45, 2]]),
    line([[0, 'C6', 0.75, 3], [3, 'D6', 0.6, 1], [4, 'E6', 0.8, 6], [10, 'C6', 0.55, 2], [12, 'A5', 0.55, 2], [14, 'G5', 0.5, 2]]),
    line([[0, 'A5', 0.75, 4], [4, 'G5', 0.6, 4], [8, 'F5', 0.6, 2], [10, 'G5', 0.55, 2], [12, 'A5', 0.7, 3]]),
    line([[0, 'C6', 0.75, 4], [4, 'A5', 0.6, 4], [8, 'F5', 0.55, 2], [10, 'A5', 0.55, 2], [12, 'C6', 0.65, 3]]),
    line([[0, 'B5', 0.75, 4], [4, 'D6', 0.6, 4], [8, 'C6', 0.6, 2], [10, 'B5', 0.55, 2], [12, 'G#5', 0.65, 3]]),
    line([[0, 'A5', 0.72, 4], [4, 'C6', 0.62, 4], [8, 'B5', 0.6, 2], [10, 'A5', 0.55, 2], [12, 'G5', 0.6, 3]]),
    line([[0, 'E5', 0.7, 2], [3, 'G5', 0.55, 1], [4, 'A5', 0.72, 4], [8, 'C6', 0.6, 4], [12, 'A5', 0.5, 2], [14, 'G5', 0.45, 2]]),
    line([[0, 'F5', 0.7, 4], [4, 'A5', 0.62, 4], [8, 'D6', 0.65, 4], [12, 'C6', 0.55, 2], [14, 'A5', 0.5, 2]]),
    line([[0, 'G#5', 0.7, 4], [4, 'B5', 0.65, 4], [8, 'D6', 0.6, 3], [12, 'B5', 0.55, 2], [14, 'E5', 0.45, 2]]),
  ];

  const FILL_B = nm('B2');
  const TOM_NOTE = nm('A2');

  return {
    mode: 'cruise',
    bpm: 104,
    startBar: 8,
    tremolo: 5.1,
    tremDepth: 0.04,
    levels: { drums: 1, bass: 1, chords: 0.95, guitar: 0.85, lead: 0.95, pad: 0.85, perc: 1, arp: 0 },
    step(song, bar, s, t) {
      const inst = song.engine;
      const sd = song.stepDur;
      const L = song.layers;
      const ci = bar & 7;
      const chord = PROG8[ci];
      const cyc = bar % 64;
      let sec;
      if (cyc < 8) sec = 0;
      else if (cyc < 24) sec = 1;
      else if (cyc < 32) sec = 2;
      else if (cyc < 40) sec = 3;
      else if (cyc < 56) sec = 4;
      else sec = 5;
      const breakSec = sec === 3;
      const outro = sec === 5 && cyc >= 60;

      // pad
      if (s === 0) inst._pad(t, chord.pad, sd * 15.6, breakSec ? 0.75 : 0.5, L.pad.out);

      // Rhodes comp
      if (s === 0) inst._rhodes(t, chord.rh, sd * (breakSec ? 9 : 4), breakSec ? 0.55 : 0.5, L.chords.out);
      else if (s === 6) inst._rhodes(t, chord.rh, sd * 2.5, 0.3, L.chords.out);
      else if (s === 10) inst._rhodes(t, chord.rh, sd * 3, breakSec ? 0.42 : 0.3, L.chords.out);
      else if (s === 14) inst._rhodes(t, chord.rh, sd * 2, 0.24, L.chords.out);

      // bass
      const bl = breakSec ? BASS_BREAK[ci] : BASS[ci];
      for (let k = 0; k < bl.length; k++) {
        const e = bl[k];
        if (e[0] === s) inst._bass(t, e[1], e[3], sd, e[2] * (sec === 0 ? 0.72 : 0.95), L.bass.out);
      }
      if (sec === 2 && ci === 7 && (s === 7 || s === 15)) inst._bass(t, FILL_B, 1, sd, 0.5, L.bass.out);

      // guitar chops
      if (sec !== 0 && !outro) {
        const cp = breakSec ? C_CHOP_BREAK : (sec === 2 ? C_CHOP_B : C_CHOP_A);
        if (cp[s]) {
          inst._guitar(t, chord.gtr, 0.07, cp[s] * 0.75, L.guitar.out,
            s === 3 || s === 7 || s === 11 || s === 15);
        }
      }

      // lead hook
      if (breakSec) {
        if (s === 0 && ((bar - 32) & 1) === 0) {
          inst._leadDream(t, chord.rh[chord.rh.length - 1] + 12, sd * 12, 0.4, L.lead.out);
        }
      } else if (sec === 1 || sec === 2 || sec === 4 || (sec === 5 && !outro)) {
        const phrase = sec === 4 ? ((bar + 8) & 15) : (bar & 15);
        const mel = MEL[phrase];
        for (let k = 0; k < mel.length; k++) {
          const e = mel[k];
          if (e[0] === s) inst._leadDream(t, e[1], e[3] * sd, e[2], L.lead.out);
        }
        if (sec === 4 && bar >= 48 && (s === 0 || s === 8)) {
          inst._bell(t, chord.rh[chord.rh.length - 1] + 12, sd * 5, 0.12, L.lead.out);
        }
      }

      // drums
      if (sec === 0) {
        if (s === 0 || s === 8) inst._kick(t, 0.16, L.drums.out, 116);
        if (s === 4 || s === 12) inst._rim(t, 0.22, L.drums.out);
      } else if (breakSec) {
        if (s === 0 || s === 8) inst._kick(t, 0.2, L.drums.out, 108);
        if (s === 4 || s === 12) inst._rim(t, 0.34, L.drums.out);
      } else if (!outro) {
        const kick = sec === 2 ? C_KICK_B : C_KICK_A;
        if (kick[s]) inst._kick(t, kick[s] * 0.5, L.drums.out, 142);
        if (C_SNARE[s]) inst._snare(t, C_SNARE[s] * 0.55, L.drums.out);
        if ((s & 1) === 0) inst._hat(t, ((s & 3) === 0 ? 0.42 : 0.6) * 0.5, L.drums.out, false);
        if (s === 14 && (bar & 3) === 3) inst._hat(t, 0.25, L.drums.out, true);
        if (ci === 3 && s === 15) inst._rim(t, 0.45, L.drums.out);
        if ((cyc === 22 || cyc === 23) && s >= 12) inst._tom(t, 0.3, L.drums.out, TOM_NOTE);
      } else {
        if (s === 0 || s === 8) inst._kick(t, 0.2, L.drums.out, 116);
        if (s === 12) inst._rim(t, 0.3, L.drums.out);
      }

      // percussion
      if ((s & 1) === 0) inst._shaker(t, ((s & 3) === 0 ? 0.46 : 0.28) * (breakSec ? 0.75 : 1), L.perc.out);
      if (sec === 4 && (s === 2 || s === 6 || s === 10 || s === 14)) inst._tamb(t, 0.4, L.perc.out);
      if (sec === 2 && (s === 7 || s === 11)) inst._woodblock(t, 0.32, L.perc.out);
      if (s === 0 && (cyc === 8 || cyc === 24 || cyc === 40 || cyc === 56)) {
        inst._crash(t, 0.24, L.drums.out);
      }
    },
  };
}

// ---------------------------------------------------------------------------
// CUE 3 — CHASE: 124 BPM urgent synthwave-funk in F# minor.
//   F#m9 | Dmaj9 | Aadd9 | E6/9   (i VI III VII)
//   16th arpeggio, four-on-the-floor kick with offbeat bass, clap/snare,
//   siren-style lead with portamento + vibrato. setIntensity(0..1) brings
//   arp / lead / percussion layers in with heat.
// ---------------------------------------------------------------------------

const X_KICK4 = pat('x...x...x...x...');
const X_KICK4X = pat('x...x...x...x..x');
const X_SNARE = pat('....x.......x...');
const X_GHOST = pat('.......o.......o');

function arp16(tones) {
  const seq = [0, 1, 2, 3, 4, 3, 2, 1, 0, 1, 2, 3, 4, 3, 2, 1];
  const out = new Array(16);
  for (let s = 0; s < 16; s++) out[s] = tones[seq[s]] + (s >= 8 ? 12 : 0);
  return out;
}

function buildChase() {
  const C = {
    Fm9: { arp: ch('F#3', 'A3', 'C#4', 'E4', 'G#4'), pad: ch('F#2', 'C#3', 'A3', 'E4') },
    Dmaj9: { arp: ch('D3', 'F#3', 'A3', 'C#4', 'E4'), pad: ch('D2', 'A2', 'F#3', 'C#4') },
    Aadd9: { arp: ch('A3', 'C#4', 'E4', 'B4', 'C#5'), pad: ch('A2', 'E3', 'C#4', 'B3') },
    E69: { arp: ch('E3', 'G#3', 'B3', 'C#4', 'F#4'), pad: ch('E2', 'B2', 'G#3', 'C#4') },
  };
  const PROG4 = [C.Fm9, C.Dmaj9, C.Aadd9, C.E69];
  const ARP = [arp16(C.Fm9.arp), arp16(C.Dmaj9.arp), arp16(C.Aadd9.arp), arp16(C.E69.arp)];

  const BASS = [
    line([[0, 'F#2', 1, 2], [1, 'F#2', 0.7, 1], [3, 'F#2', 0.85, 1], [5, 'C#3', 0.75, 1], [7, 'F#2', 0.85, 1], [9, 'F#2', 0.7, 1], [11, 'A2', 0.8, 1], [13, 'F#2', 0.85, 1], [14, 'C#3', 0.6, 1], [15, 'F#2', 0.5, 1]]),
    line([[0, 'D2', 1, 2], [1, 'D2', 0.7, 1], [3, 'D2', 0.85, 1], [5, 'A2', 0.75, 1], [7, 'D2', 0.85, 1], [9, 'D2', 0.7, 1], [11, 'F#2', 0.8, 1], [13, 'D2', 0.85, 1], [14, 'A2', 0.6, 1], [15, 'D2', 0.5, 1]]),
    line([[0, 'A2', 1, 2], [1, 'A2', 0.7, 1], [3, 'A2', 0.85, 1], [5, 'E3', 0.75, 1], [7, 'A2', 0.85, 1], [9, 'A2', 0.7, 1], [11, 'C#3', 0.8, 1], [13, 'A2', 0.85, 1], [14, 'E3', 0.6, 1], [15, 'A2', 0.5, 1]]),
    line([[0, 'E2', 1, 2], [1, 'E2', 0.7, 1], [3, 'E2', 0.85, 1], [5, 'B2', 0.75, 1], [7, 'E2', 0.85, 1], [9, 'E2', 0.7, 1], [11, 'G#2', 0.8, 1], [13, 'E2', 0.85, 1], [14, 'B2', 0.6, 1], [15, 'E2', 0.5, 1]]),
    line([[0, 'F#2', 1, 2], [1, 'F#2', 0.7, 1], [3, 'F#2', 0.85, 1], [5, 'C#3', 0.75, 1], [7, 'F#2', 0.85, 1], [9, 'A2', 0.7, 1], [11, 'C#3', 0.8, 1], [13, 'E3', 0.75, 1], [14, 'C#3', 0.6, 1], [15, 'A2', 0.5, 1]]),
    line([[0, 'D2', 1, 2], [1, 'D2', 0.7, 1], [3, 'D2', 0.85, 1], [5, 'A2', 0.75, 1], [7, 'D2', 0.85, 1], [9, 'F#2', 0.7, 1], [11, 'A2', 0.8, 1], [13, 'D3', 0.75, 1], [14, 'A2', 0.6, 1], [15, 'F#2', 0.5, 1]]),
    line([[0, 'A2', 1, 2], [1, 'A2', 0.7, 1], [3, 'A2', 0.85, 1], [5, 'E3', 0.75, 1], [7, 'A2', 0.85, 1], [9, 'C#3', 0.7, 1], [11, 'E3', 0.8, 1], [13, 'A2', 0.8, 1], [14, 'B2', 0.6, 1], [15, 'C#3', 0.55, 1]]),
    line([[0, 'E2', 1, 2], [1, 'E2', 0.7, 1], [3, 'E2', 0.85, 1], [5, 'B2', 0.75, 1], [7, 'E2', 0.85, 1], [9, 'G#2', 0.7, 1], [11, 'B2', 0.8, 1], [13, 'D3', 0.8, 1], [14, 'B2', 0.6, 1], [15, 'G#2', 0.55, 1]]),
  ];

  const MEL = [
    line([[0, 'F#5', 0.85, 6], [6, 'A5', 0.66, 3], [9, 'G#5', 0.6, 2], [11, 'F#5', 0.6, 2], [13, 'E5', 0.7, 3]]),
    line([[0, 'D5', 0.8, 4], [4, 'F#5', 0.68, 4], [8, 'E5', 0.6, 2], [10, 'D5', 0.6, 2], [12, 'C#5', 0.7, 4]]),
    line([[0, 'E5', 0.8, 6], [6, 'C#5', 0.6, 2], [8, 'E5', 0.62, 2], [10, 'F#5', 0.7, 4], [14, 'A5', 0.6, 2]]),
    line([[0, 'G#5', 0.8, 4], [4, 'E5', 0.65, 4], [8, 'C#5', 0.6, 4], [12, 'B4', 0.55, 2], [13, 'C#5', 0.55, 2], [14, 'D5', 0.6, 2], [15, 'E5', 0.62, 2]]),
    line([[0, 'C#6', 0.78, 4], [4, 'A5', 0.6, 2], [6, 'F#5', 0.58, 2], [8, 'A5', 0.68, 4], [12, 'C#6', 0.7, 4]]),
    line([[0, 'D6', 0.78, 4], [4, 'C#6', 0.62, 2], [6, 'A5', 0.58, 2], [8, 'F#5', 0.66, 4], [12, 'A5', 0.62, 4]]),
    line([[0, 'B5', 0.75, 4], [4, 'A5', 0.6, 2], [6, 'F#5', 0.58, 2], [8, 'E5', 0.65, 4], [12, 'C#5', 0.6, 4]]),
    line([[0, 'E5', 0.66, 2], [2, 'F#5', 0.62, 2], [4, 'G#5', 0.64, 2], [6, 'A5', 0.68, 2], [8, 'B5', 0.72, 4], [12, 'C#6', 0.7, 4]]),
  ];

  const BLOCK = nm('C#6');
  const SUB = nm('F#2');

  return {
    mode: 'chase',
    bpm: 124,
    startBar: 0,
    vibrato: 8,
    vibratoRate: 6.4,
    levels: { drums: 1, bass: 1, chords: 0, guitar: 0, lead: 0.85, pad: 0.85, perc: 0.9, arp: 0.8 },
    intensity: { arp: [0.32, 1.0], lead: [0.3, 1.15], perc: [0.5, 1.05], pad: [0.7, 1.0] },
    step(song, bar, s, t) {
      const inst = song.engine;
      const sd = song.stepDur;
      const L = song.layers;
      const ci = bar & 3;
      const chord = PROG4[ci];
      const cyc = bar % 32;
      let sec;
      if (cyc < 4) sec = 0;
      else if (cyc < 16) sec = 1;
      else if (cyc < 20) sec = 2;
      else if (cyc < 24) sec = 3;
      else sec = 4;
      const breakdown = sec === 2;
      const build = sec === 3;

      if (s === 0) inst._pad(t, chord.pad, sd * 15.7, 0.55, L.pad.out);

      // arpeggio
      if (breakdown) {
        if ((s & 3) === 0) {
          inst._arp(t, chord.arp[(s >> 2) % chord.arp.length] + 12, sd * 2, 0.5, L.arp.out);
        }
      } else {
        inst._arp(t, ARP[ci][s], sd * 0.85, (s & 3) === 0 ? 0.9 : 0.58, L.arp.out);
      }

      // bass
      const bl = BASS[bar & 7];
      for (let k = 0; k < bl.length; k++) {
        const e = bl[k];
        if (e[0] === s) inst._bass(t, e[1], e[3], sd, e[2] * 0.92, L.bass.out);
      }

      // drums
      if (breakdown) {
        if (s === 0) inst._kick(t, 0.24, L.drums.out, 120);
      } else {
        const kp = build || sec === 4 ? X_KICK4X : X_KICK4;
        if (kp[s]) inst._kick(t, kp[s] * 0.62, L.drums.out, 152);
        if (X_SNARE[s]) {
          inst._snare(t, 0.58, L.drums.out);
          if (sec !== 0) inst._clap(t, 0.48, L.drums.out);
        }
        if (X_GHOST[s] && sec !== 0) inst._snare(t, 0.13, L.drums.out);
        if ((s & 1) === 0) {
          if (s === 2 || s === 6 || s === 10 || s === 14) inst._hat(t, 0.26, L.drums.out, true);
          else inst._hat(t, (s & 3) === 0 ? 0.26 : 0.16, L.drums.out, false);
        }
        if (build && ((s & 1) === 0 || cyc >= 22)) {
          const rv = Math.min(0.55, 0.18 + (cyc - 20) * 0.09 + (s / 16) * 0.12);
          inst._snare(t, rv, L.drums.out);
        }
        if (sec !== 0 && (s === 0 || s === 8)) inst._tamb(t, 0.38, L.perc.out);
        if (sec === 4 && (s === 7 || s === 11 || s === 15)) inst._woodblock(t, 0.26, L.perc.out, BLOCK);
        if (sec === 4 && s === 0 && (bar & 1) === 1) inst._conga(t, 0.4, L.perc.out, SUB);
      }
      if (s === 0 && (cyc === 4 || cyc === 16 || cyc === 24)) inst._crash(t, 0.28, L.drums.out);

      // siren lead (portamento from the previous lead note)
      if (breakdown) {
        if (s === 0 && (bar & 3) === 0) {
          inst._leadSiren(t, chord.arp[4] + 12, sd * 14, 0.5, L.lead.out,
            song.vibGain, song._lastLead);
          song._lastLead = chord.arp[4] + 12;
        }
      } else if (!build) {
        const mel = MEL[bar & 7];
        for (let k = 0; k < mel.length; k++) {
          const e = mel[k];
          if (e[0] === s) {
            inst._leadSiren(t, e[1], e[3] * sd, e[2], L.lead.out, song.vibGain, song._lastLead);
            song._lastLead = e[1];
          }
        }
      } else if (s === 0) {
        inst._leadSiren(t, chord.arp[4] + 12, sd * 14, 0.45, L.lead.out, song.vibGain, song._lastLead);
        song._lastLead = chord.arp[4] + 12;
      }
    },
  };
}

const SONG_BUILDERS = {
  title: buildTitle,
  cruise: buildCruise,
  chase: buildChase,
};

/**
 * Human-readable cue metadata (documentation + used by the offline test).
 * Original compositions; no quoted material.
 */
export const CUES = {
  title: {
    bpm: 92,
    key: 'F major',
    bars: 16,
    progression: ['Fmaj9', 'Dm9', 'Bbmaj7', 'C13sus4', 'Fmaj9', 'Dm9', 'Gm9', 'C13',
      'Bbmaj9', 'Am7', 'Dm9', 'C13sus4', 'Bbmaj7', 'Am7', 'Gm9', 'C13sus4'],
    feel: 'dreamy sunset funk: Rhodes + pad, soft brush kit, ocean, bell sparkle',
  },
  cruise: {
    bpm: 104,
    key: 'A minor (dorian colour)',
    bars: 64,
    progression: ['Am9', 'Dm9', 'Fmaj9', 'E7#9', 'Am9', 'Dm9', 'Bbmaj9', 'E7#9'],
    feel: 'warm slap bass, Rhodes comp, chicken-scratch guitar, shaker, 16-bar lead hook',
  },
  chase: {
    bpm: 124,
    key: 'F# minor',
    bars: 32,
    progression: ['F#m9', 'Dmaj9', 'Aadd9', 'E6/9'],
    feel: 'synthwave-funk: 16th arp, four-on-floor, offbeat bass, siren lead, intensity layers',
  },
};

export function createAudio() {
  return new AudioEngine();
}
