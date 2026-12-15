/* Input: keyboard + mouse + touch merged into intents.
   Steering is always relative to the rider's heading; this module only reports -1..1. */

const KEYMAP = {
  KeyW: 'throttle', ArrowUp: 'throttle',
  KeyS: 'brake', ArrowDown: 'brake',
  KeyA: 'left', ArrowLeft: 'left',
  KeyD: 'right', ArrowRight: 'right',
  ShiftLeft: 'boost', ShiftRight: 'boost',
  Space: 'kick',
  KeyE: 'grab',
  KeyQ: 'swap',
  KeyP: 'pause', Escape: 'pause',
  KeyC: 'camera',
  KeyH: 'bell',
  KeyR: 'reset',
  KeyM: 'mute',
  Enter: 'enter',
};

export class Input {
  constructor({ onEvent } = {}) {
    this.held = new Set();
    this.pressed = new Set();
    this.released = new Set();
    this.onEvent = onEvent || (() => {});
    this.enabled = true;
    this.touch = { steer: 0, throttle: 0, brake: 0, boost: false, active: false };
    this.lastDevice = 'keyboard';
    this._bind();
  }

  _bind() {
    window.addEventListener('keydown', (e) => {
      const action = KEYMAP[e.code];
      if (!action) return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      if (e.repeat) return;
      this.lastDevice = 'keyboard';
      this.held.add(action);
      this.pressed.add(action);
      this.onEvent(action, true);
    });
    window.addEventListener('keyup', (e) => {
      const action = KEYMAP[e.code];
      if (!action) return;
      this.held.delete(action);
      this.released.add(action);
      this.onEvent(action, false);
    });
    window.addEventListener('blur', () => this.clear());

    const canvas = document.getElementById('game');
    if (canvas) {
      canvas.addEventListener('mousedown', (e) => {
        this.lastDevice = 'mouse';
        if (e.button === 0) { this.pressed.add('grab'); this.held.add('grab'); }
        if (e.button === 2) { this.pressed.add('kick'); this.held.add('kick'); }
      });
      window.addEventListener('mouseup', (e) => {
        if (e.button === 0) this.held.delete('grab');
        if (e.button === 2) this.held.delete('kick');
      });
      canvas.addEventListener('contextmenu', (e) => e.preventDefault());
      canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        this.pressed.add('swap');
      }, { passive: false });
    }
  }

  setTouchState(next) {
    if (!next) return;
    this.touch.steer = clamp(next.steer || 0, -1, 1);
    this.touch.throttle = clamp(next.throttle || 0, 0, 1);
    this.touch.brake = clamp(next.brake || 0, 0, 1);
    this.touch.active = Boolean(next.active);
  }

  setTouchBoost(v) { this.touch.boost = Boolean(v); }

  get steer() {
    return clamp((this.held.has('left') ? -1 : 0) + (this.held.has('right') ? 1 : 0) + this.touch.steer, -1, 1);
  }
  get throttle() {
    return clamp((this.held.has('throttle') ? 1 : 0) + this.touch.throttle, 0, 1);
  }
  get brake() {
    return clamp((this.held.has('brake') ? 1 : 0) + this.touch.brake, 0, 1);
  }
  get boost() { return this.held.has('boost') || this.touch.boost; }
  get kickHeld() { return this.held.has('kick'); }
  get grabHeld() { return this.held.has('grab'); }

  consume(action) {
    if (this.pressed.has(action)) {
      this.pressed.delete(action);
      return true;
    }
    return false;
  }
  wasReleased(action) { return this.released.has(action); }

  endFrame() {
    this.pressed.clear();
    this.released.clear();
  }

  clear() {
    this.held.clear();
    this.pressed.clear();
    this.released.clear();
    this.touch.steer = 0;
    this.touch.throttle = 0;
    this.touch.brake = 0;
    this.touch.boost = false;
  }
}

export function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
