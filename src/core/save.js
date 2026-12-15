/* Tiny, corruption-safe local save. No backend. */

const KEY = 'pelican-vice.save.v1';

export const DEFAULT_SAVE = {
  bestBanked: 0,
  bestHaul: 0,
  bestCombo: 1,
  runs: 0,
  busts: 0,
  thefts: 0,
  kicks: 0,
  totalFeathers: 0,
  feathers: [],
  settings: {
    music: 0.7,
    sfx: 0.85,
    quality: 'auto',
    shake: 1,
    reduceMotion: false,
    touchControls: false,
  },
  seenIntro: false,
};

function merge(base, value) {
  if (!value || typeof value !== 'object') return base;
  const out = Array.isArray(base) ? base.slice() : { ...base };
  for (const key of Object.keys(base)) {
    const b = base[key];
    const v = value[key];
    if (Array.isArray(b)) {
      out[key] = Array.isArray(v) ? v.slice(0, 64) : b;
    } else if (b && typeof b === 'object') {
      out[key] = merge(b, v);
    } else if (typeof v === typeof b && (typeof v !== 'number' || Number.isFinite(v))) {
      out[key] = v;
    }
  }
  return out;
}

export function loadSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULT_SAVE);
    return merge(DEFAULT_SAVE, JSON.parse(raw));
  } catch {
    return structuredClone(DEFAULT_SAVE);
  }
}

let pending = null;
let timer = 0;

export function queueSave(save) {
  pending = save;
  if (timer) return;
  timer = setTimeout(() => {
    timer = 0;
    if (!pending) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(pending));
    } catch {
      /* private mode / full storage: game still playable */
    }
    pending = null;
  }, 350);
}

export function saveNow(save) {
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
  } catch {
    /* ignore */
  }
}
