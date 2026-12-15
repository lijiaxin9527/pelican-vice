// PELICAN VICE — UI overlay
// "Miami Vice 1986 crime poster meets cartoon sticker sheet."
//
// createUI(callbacks) builds every pixel over the three.js canvas and returns the
// exact interface described in docs/CONTRACT.md §4.

import './ui.css';

/* ------------------------------------------------------------------ utils */

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const num = (v, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);

function fmtMoney(v) {
  const n = Math.max(0, Math.round(num(v, 0)));
  return '$' + n.toLocaleString('en-US');
}
function fmtTime(v) {
  const total = Math.max(0, Math.floor(num(v, 0)));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}
function cssColor(v, fallback = '#FF6B5A') {
  if (typeof v === 'string' && v.trim()) return v;
  if (typeof v === 'number' && Number.isFinite(v)) {
    return '#' + (v >>> 0).toString(16).padStart(6, '0').slice(-6);
  }
  return fallback;
}
const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC_MAP[c]);

function detectTouch() {
  try {
    return (
      (navigator.maxTouchPoints || 0) > 0 ||
      window.matchMedia('(pointer: coarse)').matches ||
      'ontouchstart' in window
    );
  } catch {
    return false;
  }
}

const icon = (id, cls = 'i') =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#${id}"></use></svg>`;

/* --------------------------------------------------------------- svg art */

const DEFS = `
<defs>
  <!-- icons: 24x24 cartoon strokes -->
  <symbol id="i-play" viewBox="0 0 24 24"><path d="M8 4.8 19 12 8 19.2Z" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-pause" viewBox="0 0 24 24"><path d="M7 4.5h3.4v15H7zM13.6 4.5H17v15h-3.4z" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.4v3M12 18.6v3M2.4 12h3M18.6 12h3M5.2 5.2l2.1 2.1M16.7 16.7l2.1 2.1M18.8 5.2l-2.1 2.1M7.3 16.7l-2.1 2.1"/></symbol>
  <symbol id="i-dpad" viewBox="0 0 24 24"><path d="M12 3.4v17.2M3.4 12h17.2"/><path d="M9.2 6.2 12 3.4l2.8 2.8M9.2 17.8 12 20.6l2.8-2.8M6.2 9.2 3.4 12l2.8 2.8M17.8 9.2 20.6 12l-2.8 2.8"/></symbol>
  <symbol id="i-sliders" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="12" r="2.2" fill="currentColor" stroke="none"/><circle cx="7.5" cy="17" r="2.2" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-exit" viewBox="0 0 24 24"><path d="M14 4.5H6.5v15H14"/><path d="M11.5 12h9M17.5 8.5 21 12l-3.5 3.5"/></symbol>
  <symbol id="i-restart" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20.6 3.4v4.8h-4.8"/></symbol>
  <symbol id="i-back" viewBox="0 0 24 24"><path d="M20 12H4.4M10 5.6 3.6 12l6.4 6.4"/></symbol>
  <symbol id="i-bolt" viewBox="0 0 24 24"><path d="M13.6 2.6 5.4 13.4h5.2l-1 8 8.2-10.8h-5.2z" fill="currentColor"/></symbol>
  <symbol id="i-kick" viewBox="0 0 24 24"><path d="M4 17.4c0-1.6.7-2.7 2-3.4l4.6-2.4V7.9c0-1.5 1-2.4 2.3-2.4 1.2 0 2.2.8 2.2 2.2v2l5.1.9c1.7.3 2.7 1.4 2.7 3v3.8c0 1.4-1 2.4-2.5 2.4H6.3C4.9 19.8 4 18.9 4 17.4Z"/><path d="M10.6 11.6v8.4"/></symbol>
  <symbol id="i-grab" viewBox="0 0 24 24"><path d="M8 12.6V6.4c0-1.1.7-1.9 1.6-1.9s1.6.8 1.6 1.9v5.1"/><path d="M11.2 11.4V4.9c0-1.1.7-1.9 1.6-1.9s1.6.8 1.6 1.9v6.2"/><path d="M14.4 11.2V6c0-1.1.7-1.9 1.6-1.9s1.6.8 1.6 1.9v7.4"/><path d="M17.6 13.3v-2.1c0-1.1.7-1.9 1.6-1.9s1.5.9 1.5 2v3.9c0 2.1-.9 3.6-2.4 4.4-1.3.7-2.7 1-4.3 1-2.5 0-4.4-.8-5.8-2.5l-3.4-4.1c-.7-.9-.5-2 .4-2.6.8-.5 1.8-.3 2.5.5l1.2 1.4"/></symbol>
  <symbol id="i-brake" viewBox="0 0 24 24"><path d="M6.6 10.4V8.6c0-1 .6-1.8 1.5-1.8s1.5.8 1.5 1.8v1.6"/><path d="M9.6 9.4V5.2c0-1 .6-1.8 1.5-1.8s1.5.8 1.5 1.8v4.4"/><path d="M12.6 9.2V6.4c0-1 .6-1.8 1.5-1.8s1.5.8 1.5 1.8v3"/><path d="M15.6 11.2V7.6c0-1 .6-1.8 1.5-1.8s1.5.8 1.5 1.8v3.6c0 2.4-.5 4.2-1.8 5.6-1.4 1.6-3.4 2.3-6.1 2.3H8.8c-2.2 0-3.8-1.2-4.4-3.2L3.2 12c-.3-1 .2-1.9 1.2-2.2.9-.2 1.7.3 2.1 1.2l.7 1.5"/></symbol>
  <symbol id="i-swap" viewBox="0 0 24 24"><path d="M4 8.2h13.4M14 4.6l3.6 3.6-3.6 3.6"/><path d="M20 15.8H6.6M10 12.2l-3.6 3.6L10 19.4"/></symbol>
  <symbol id="i-coin" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.2"/><path d="M14.6 8.6c-.6-.7-1.5-1-2.6-1-1.6 0-2.7.8-2.7 2s1.1 1.8 2.7 2.1c1.6.3 2.7.8 2.7 2.1s-1.2 2-2.7 2c-1.1 0-2-.4-2.6-1.1M12 5.6v12.8"/></symbol>
  <symbol id="i-feather" viewBox="0 0 24 24"><path d="M19.8 4.2C13.4 4.4 8.2 7.4 6.2 12.4c-.5 1.3-.7 3-.4 4.5l2.4-.1C9.9 16.4 13.5 14 16 11"/><path d="M5.4 19.4c.6-3.1 2-6 4.3-8.5"/><path d="m9.3 12.6 4.4.3M11.7 9.9l4 .4"/></symbol>
  <symbol id="i-flame" viewBox="0 0 24 24"><path d="M12 2.6c.6 3 2.2 4.2 3.7 5.9 1.5 1.7 2.5 3.3 2.5 5.4A6.2 6.2 0 0 1 12 20.1a6.2 6.2 0 0 1-6.2-6.2c0-2.5 1.3-4.1 2.8-5.4.6.9 1.2 1.4 2 1.7-.2-2.9.3-5.4 1.4-7.6Z" fill="currentColor"/></symbol>
  <symbol id="i-bike" viewBox="0 0 24 24"><circle cx="5.6" cy="16.4" r="3.5"/><circle cx="18.4" cy="16.4" r="3.5"/><path d="M5.6 16.4 9 8.6h4.6l4.8 7.8M9 8.6l3.4 7.8H5.6M13.6 8.6l-1.2-2.2h2.4M12 6.4h3.2"/></symbol>
  <symbol id="i-perch" viewBox="0 0 24 24"><path d="M3.6 11 12 4l8.4 7"/><path d="M5.6 9.8v9.9h12.8V9.8"/><path d="M10 19.7v-5.2h4v5.2"/></symbol>
  <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.2"/><path d="M12 7.4V12l3.2 2"/></symbol>
  <symbol id="i-camera" viewBox="0 0 24 24"><path d="M3.4 8.6h3.2l1.6-2.4h6.6l1.6 2.4h3.2v9.8H3.4z"/><circle cx="12" cy="13" r="3.2"/></symbol>
  <symbol id="i-bell" viewBox="0 0 24 24"><path d="M6.2 16.4V11a5.8 5.8 0 0 1 11.6 0v5.4l1.6 2H4.6z"/><path d="M10 20.4a2.4 2.4 0 0 0 4 0"/><path d="M12 3.2V5"/></symbol>
  <symbol id="i-sack" viewBox="0 0 24 24"><path d="M9.4 5.4 8 3.2h8l-1.4 2.2"/><path d="M9.4 5.4C5.8 7 3.4 10.2 3.4 14c0 4 3 6.8 8.6 6.8s8.6-2.8 8.6-6.8c0-3.8-2.4-7-6-8.6"/><path d="M14.6 12.4c-.5-.7-1.3-1-2.4-1-1.4 0-2.4.7-2.4 1.7s1 1.5 2.4 1.8c1.4.3 2.4.7 2.4 1.8s-1.1 1.7-2.4 1.7c-1.1 0-1.9-.4-2.4-1M12 9.8v8.4"/></symbol>
  <symbol id="i-star" viewBox="0 0 24 24"><path d="m12 2.4 2.3 7.3 7.3 2.3-7.3 2.3L12 21.6l-2.3-7.3L2.4 12l7.3-2.3z" fill="currentColor"/></symbol>
  <symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 3.6 21.4 20H2.6z"/><path d="M12 9.4v4.8"/><circle cx="12" cy="17.2" r=".9" fill="currentColor" stroke="none"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="m4.4 12.6 4.8 4.8L19.6 7"/></symbol>
  <symbol id="i-x" viewBox="0 0 24 24"><path d="m5.6 5.6 12.8 12.8M18.4 5.6 5.6 18.4"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M3.6 12h16.8M14.8 5.6 21.2 12l-6.4 6.4"/></symbol>

  <!-- wordmark: Bungee, outlined by hand, hard navy offset -->
  <symbol id="logo-word" viewBox="0 0 660 330">
    <g font-family="Bungee, 'Arial Black', Impact, sans-serif" font-weight="400"
       letter-spacing="1" transform="translate(9,11)" fill="#14233D">
      <text x="6" y="140" font-size="118" textLength="628" lengthAdjust="spacingAndGlyphs">PELICAN</text>
      <text x="30" y="306" font-size="150" textLength="470" lengthAdjust="spacingAndGlyphs">VICE</text>
    </g>
    <g font-family="Bungee, 'Arial Black', Impact, sans-serif" font-weight="400"
       letter-spacing="1" stroke="#14233D" stroke-width="9" paint-order="stroke" stroke-linejoin="round">
      <text x="6" y="140" font-size="118" textLength="628" lengthAdjust="spacingAndGlyphs" fill="#FF4F9A">PELICAN</text>
      <text x="30" y="306" font-size="150" textLength="470" lengthAdjust="spacingAndGlyphs" fill="#2ED8C8">VICE</text>
    </g>
    <path d="m640 18 7 21 21 7-21 7-7 21-7-21-21-7 21-7z" fill="#FFCB6B" stroke="#14233D" stroke-width="4" stroke-linejoin="round"/>
  </symbol>

  <!-- hero: pelican on a stolen bike -->
  <symbol id="pv-pelican-bike" viewBox="0 0 420 320">
    <g stroke="#14233D" stroke-linejoin="round" stroke-linecap="round">
      <!-- rear wheel -->
      <circle cx="108" cy="250" r="53" fill="#FFF3DC" stroke-width="9"/>
      <path d="M108 197v106M55 250h106M71 213l74 74M145 213l-74 74" stroke-width="3.4" opacity=".65"/>
      <circle cx="108" cy="250" r="8" fill="#FF6B5A" stroke-width="5"/>
      <!-- front wheel -->
      <circle cx="308" cy="250" r="53" fill="#FFF3DC" stroke-width="9"/>
      <path d="M308 197v106M255 250h106M271 213l74 74M345 213l-74 74" stroke-width="3.4" opacity=".65"/>
      <circle cx="308" cy="250" r="8" fill="#FFCB6B" stroke-width="5"/>
      <!-- frame -->
      <path d="M108 250 168 152h96l44 58M308 250l-44-40M168 152l-28 66M236 250h72M236 250 196 172"
            fill="none" stroke="#14233D" stroke-width="16"/>
      <path d="M108 250 168 152h96l44 58M308 250l-44-40M168 152l-28 66M236 250h72M236 250 196 172"
            fill="none" stroke="#2ED8C8" stroke-width="8"/>
      <circle cx="236" cy="250" r="15" fill="#FFCB6B" stroke-width="6"/>
      <!-- seat + bars -->
      <path d="M158 147h34" stroke-width="9"/>
      <path d="M164 140c8-10 26-10 34 0-8 6-26 6-34 0Z" fill="#FF4F9A" stroke-width="5"/>
      <path d="M292 152v-22M278 128h30" fill="none" stroke-width="9"/>
      <path d="M278 128h30" fill="none" stroke="#FF6B5A" stroke-width="7"/>
      <!-- pedals -->
      <path d="M236 250 212 272M236 250 258 230" stroke-width="7"/>
      <path d="M204 270h20M250 226h20" stroke-width="7"/>
      <g fill="none" stroke-width="4" opacity=".9">
        <path d="M108 250 236 250M108 250 168 152"/>
        <path d="M236 250c20 2 40 2 72 0"/>
      </g>
      <!-- pelican -->
      <path d="M176 160c-14-38 8-80 46-84 42-5 66 26 62 62-3 30-22 50-48 54-18 3-44-1-60-32Z"
            fill="#FFF3DC" stroke-width="8"/>
      <!-- tail feathers -->
      <path d="M176 158c-16-2-28-12-32-24 12 2 26 8 34 16M178 170c-14 4-28 0-36-10 12-1 26 2 36 8"
            fill="#2ED8C8" stroke-width="6"/>
      <!-- neck + head -->
      <path d="M214 96c4-22 24-34 44-28 18 5 26 22 20 38-5 14-20 22-36 18-16-3-30-14-28-28Z"
            fill="#FFF3DC" stroke-width="8"/>
      <!-- upper mandible -->
      <path d="M272 78c32-4 66 4 84 18 5 4 6 9 1 12-24 10-58 8-82-2Z"
            fill="#FFCB6B" stroke-width="7"/>
      <path d="M352 96c5 3 8 8 6 12" fill="none" stroke-width="6"/>
      <!-- pouch -->
      <path d="M270 96c22 10 54 12 78 4-4 24-26 40-52 36-18-3-28-18-26-40Z"
            fill="#FF6B5A" stroke-width="7"/>
      <!-- eye + brow -->
      <circle cx="262" cy="72" r="6.4" fill="#14233D" stroke="none"/>
      <circle cx="264" cy="70" r="2" fill="#FFF3DC" stroke="none"/>
      <path d="M252 62c8-6 18-6 24 0" fill="none" stroke-width="5"/>
      <!-- cap -->
      <path d="M226 52c10-14 40-18 56-6 6 5 8 11 6 16-22 4-42 2-56-4Z"
            fill="#FF4F9A" stroke-width="6"/>
      <path d="M220 58c16 8 42 10 66 4" fill="none" stroke-width="6"/>
      <!-- aviators + chain -->
      <path d="M248 68h12m-6 0c0 4 8 4 12 0" fill="none" stroke-width="4"/>
      <path d="M208 128c16 16 44 22 66 14" fill="none" stroke="#FFCB6B" stroke-width="5" stroke-dasharray="1 8"/>
      <circle cx="232" cy="150" r="5" fill="#FFCB6B" stroke-width="3"/>
      <!-- wing on the bars -->
      <path d="M210 116c30-8 56 6 76 28l14 18c-22 8-50 0-68-14-14-11-24-22-22-32Z"
            fill="#9BE8C4" stroke-width="7"/>
      <path d="M268 138c8 4 16 10 22 18M254 132c7 4 13 9 18 16" fill="none" stroke-width="4"/>
      <!-- legs -->
      <path d="M210 164c-8 18-8 38 0 54 6 12 10 24 8 32" fill="none" stroke="#14233D" stroke-width="17"/>
      <path d="M210 164c-8 18-8 38 0 54 6 12 10 24 8 32" fill="none" stroke="#FFF3DC" stroke-width="9"/>
      <path d="M198 250c10-2 22 0 28 6-8 8-22 8-30 2Z" fill="#FFCB6B" stroke-width="5"/>
      <path d="M232 172c8 16 6 32-2 44" fill="none" stroke="#14233D" stroke-width="15"/>
      <path d="M232 172c8 16 6 32-2 44" fill="none" stroke="#F3D3A2" stroke-width="8"/>
      <!-- kickstand flourish -->
      <path d="M168 266c14 8 34 10 52 4" fill="none" stroke="#14233D" stroke-width="4" opacity=".4"/>
    </g>
  </symbol>

  <!-- mugshot: pelican patrol booking photo -->
  <symbol id="pv-mugshot" viewBox="0 0 240 300">
    <g stroke="#14233D" stroke-linejoin="round" stroke-linecap="round">
      <g stroke="#FFF3DC" stroke-width="1.6" opacity=".28">
        <path d="M0 44h240M0 84h240M0 124h240M0 164h240M0 204h240M0 244h240"/>
      </g>
      <g fill="#FFF3DC" opacity=".5" font-family="'Space Grotesk', sans-serif" font-size="11" font-weight="700">
        <text x="8" y="40">6'2"</text><text x="8" y="80">5'8"</text><text x="8" y="120">5'2"</text>
        <text x="8" y="160">4'8"</text><text x="8" y="200">4'2"</text><text x="8" y="240">3'8"</text>
      </g>
      <!-- shoulders -->
      <path d="M26 300c0-52 38-84 94-84s94 32 94 84Z" fill="#2ED8C8" stroke-width="7"/>
      <path d="M118 216v84" stroke-width="2.5" opacity=".5"/>
      <!-- neck + head -->
      <path d="M136 214c-4-24 2-40 18-44" fill="none" stroke="#FFF3DC" stroke-width="30"/>
      <path d="M136 214c-4-24 2-40 18-44" fill="none" stroke="#14233D" stroke-width="4" opacity=".25"/>
      <ellipse cx="120" cy="128" rx="56" ry="58" fill="#FFF3DC" stroke-width="8"/>
      <!-- beak -->
      <path d="M150 118c36-2 72 8 84 22 4 5 2 10-4 11-28 6-62 2-82-8Z"
            fill="#FFCB6B" stroke-width="7"/>
      <path d="M166 128c30 8 54 12 72 10" fill="none" stroke="#14233D" stroke-width="2.5" opacity=".35"/>
      <path d="M152 134c20 18 48 24 74 18-4 22-26 34-50 28-16-4-26-18-24-46Z"
            fill="#FF6B5A" stroke-width="7"/>
      <!-- eye: aviators -->
      <path d="M78 106h28c8 0 12 5 12 12v4c0 8-5 13-13 13h-4c-9 0-14-6-14-13v-5c0-6-2-9-9-11Z"
            fill="#14233D" stroke-width="4"/>
      <path d="M120 116h16" fill="none" stroke-width="5"/>
      <path d="M64 104c-6 4-10 10-10 18" fill="none" stroke-width="5"/>
      <path d="M84 116c4 5 12 5 16 0" fill="none" stroke="#2ED8C8" stroke-width="3"/>
      <!-- brow -->
      <path d="M72 94c14-6 28-4 38 3" fill="none" stroke-width="7"/>
      <!-- cap -->
      <path d="M62 76c8-24 44-36 76-22 14 6 22 16 24 26-32 8-72 6-100-4Z"
            fill="#FF4F9A" stroke-width="7"/>
      <path d="M54 80c34 12 78 14 108 4" fill="none" stroke-width="7"/>
      <circle cx="122" cy="58" r="6" fill="#FFCB6B" stroke-width="4"/>
      <!-- collar + chain -->
      <path d="M78 226c12 10 26 16 42 16s30-6 42-16" fill="none" stroke="#FFF3DC" stroke-width="10"/>
      <path d="M76 236c14 12 30 18 44 18s32-6 44-18" fill="none" stroke="#FFCB6B" stroke-width="5" stroke-dasharray="1 8"/>
      <!-- booking placard -->
      <rect x="30" y="258" width="180" height="34" rx="2" fill="#FFF3DC" stroke-width="6"/>
      <path d="M42 266h156M42 284h156" stroke-width="1.5" opacity=".35"/>
      <path d="M86 261v28" stroke-width="1.5" opacity=".35"/>
      <path d="M154 261v28" stroke-width="1.5" opacity=".35"/>
      <text x="70" y="281" text-anchor="middle" font-family="'Space Grotesk', sans-serif" font-size="15" font-weight="700" stroke="none" fill="#14233D">BEAK VEGA</text>
      <text x="176" y="281" text-anchor="middle" font-family="'Space Grotesk', sans-serif" font-size="15" font-weight="700" stroke="none" fill="#FF4F9A">0867</text>
    </g>
  </symbol>

  <!-- title background silhouettes -->
  <symbol id="bg-skyline" viewBox="0 0 1440 220" preserveAspectRatio="none">
    <g fill="#14233D" opacity=".92">
      <path d="M0 220V150h44v-26h34v96Zm92 0V120h30v-30h26v130Zm70 0V158h56v-20h30v82Zm100 0V96h34v-24h30v24h22v124Zm100 0V130h48v-18h36v108Zm98 0V110h26v-26h40v26h18v110Zm100 0V154h62v-16h26v82Zm104 0V88h30v-26h36v26h24v132Zm104 0V140h58v-24h30v104Zm104 0V116h34v-28h26v132Zm76 0V150h60v-18h30v88Zm110 0V102h30v-26h30v26h20v118Zm96 0V132h44v-20h36v108Zm100 0V160h58v-14h28v74Z"/>
      <path d="M232 70v-24M498 46V22M906 60V36M1232 50V24" stroke="#14233D" stroke-width="4"/>
      <circle cx="232" cy="42" r="4" fill="#FF4F9A" stroke="none"/>
      <circle cx="906" cy="32" r="4" fill="#FFCB6B" stroke="none"/>
      <circle cx="1232" cy="20" r="4" fill="#2ED8C8" stroke="none"/>
    </g>
  </symbol>

  <symbol id="bg-waves" viewBox="0 0 1440 260" preserveAspectRatio="none">
    <path d="M0 42c80-18 160-18 240 0s160 18 240 0 160-18 240 0 160 18 240 0 160-18 240 0 160 18 240 0v218H0Z" fill="#2ED8C8"/>
    <path d="M0 42c80-18 160-18 240 0s160 18 240 0 160-18 240 0 160 18 240 0 160-18 240 0 160 18 240 0" fill="none" stroke="#14233D" stroke-width="5"/>
    <path d="M0 104c80-16 160-16 240 0s160 16 240 0 160-16 240 0 160 16 240 0 160-16 240 0 160 16 240 0v156H0Z" fill="#9BE8C4" opacity=".55"/>
    <path d="M0 104c80-16 160-16 240 0s160 16 240 0 160-16 240 0 160 16 240 0 160-16 240 0 160 16 240 0" fill="none" stroke="#FFF3DC" stroke-width="4" opacity=".8"/>
    <path d="M0 170c80-14 160-14 240 0s160 14 240 0 160-14 240 0 160 14 240 0 160-14 240 0 160 14 240 0v90H0Z" fill="#2ED8C8" opacity=".5"/>
    <g stroke="#FFF3DC" stroke-width="4" opacity=".85">
      <path d="M120 208h56M300 226h40M620 202h64M880 232h44M1180 210h58"/>
    </g>
  </symbol>

  <symbol id="bg-palms" viewBox="0 0 700 420" preserveAspectRatio="xMidYMax meet">
    <g fill="#14233D">
      <path d="M120 420c8-70 24-128 48-178l18 4c-22 52-32 112-34 174Z"/>
      <path d="M168 242c-30-30-64-40-96-36 22 20 44 34 70 44Zm2 12c-22 26-30 56-26 84 20-22 32-48 38-74Zm14-12c26-34 58-50 92-50-20 24-44 42-70 56Zm-10-18c-8-38 2-72 24-98 2 30 0 62-8 92Zm22 22c34-14 68-10 98 10-28 10-56 12-82 8Z"/>
      <path d="M470 420c10-64 26-116 50-160l18 4c-24 48-36 102-38 156Z"/>
      <path d="M520 260c-28-30-60-44-92-44 20 22 42 38 68 50Zm2 12c-18 28-24 58-18 86 18-24 28-50 32-76Zm16-12c28-30 60-42 92-38-22 20-46 34-72 44Zm-12-18c-4-38 8-70 32-92-2 30-8 60-16 88Zm22 24c36-10 70-2 98 20-30 6-58 6-84 0Z"/>
      <path d="M40 420c6-42 18-76 34-104l14 4c-16 30-26 64-30 100Z"/>
      <path d="M82 312c-20-20-42-28-62-26 14 16 30 26 48 32Zm2 10c-12 18-16 38-12 56 12-16 18-34 20-50Zm12-10c18-20 40-28 60-24-14 14-30 22-48 28Z"/>
    </g>
  </symbol>

  <!-- stickers -->
  <symbol id="stk-star" viewBox="0 0 100 100">
    <path d="m50 8 11 29 30 2-24 19 8 30-25-17-25 17 8-30L9 39l30-2z" fill="#FFCB6B" stroke="#14233D" stroke-width="5" stroke-linejoin="round"/>
  </symbol>
</defs>`;

/* ----------------------------------------------------------- hud defaults */

const HEAT_WORDS = ['COOL', 'NOSY', 'WARM', 'HOT', 'TOASTY', 'MELTING'];
const BUST_LINES = [
  '"Riding suspiciously well." — Patrol Pelican #12',
  '"Suspect claimed the bike was \'borrowed\'. It was not."',
  '"Fled the scene at a leisurely 42 km/h."',
  '"Wings were up. Paperwork was not."',
  '"No pelicans were harmed. Several were kicked."',
  '"The beach will remember this."',
  '"He was not wearing a helmet. He was wearing charm."',
];
const CHARGES = [
  'GRAND THEFT BICYCLE',
  'RECKLESS PELICANRY',
  'UNAUTHORISED BORROWING',
  'FLYING WITHOUT A PERMIT',
  'EXCESSIVE COASTAL CHARM',
];

/* --------------------------------------------------------------- template */

function buildTemplate() {
  return `
<div class="pv" data-screen="boot">
  <svg class="pv-defs" aria-hidden="true" focusable="false">${DEFS}</svg>

  <!-- ============================================================ HUD -->
  <div class="hud" data-hud-root aria-label="Ride status">
    <div class="hud__corner hud__corner--tl">
      <div class="haul panel">
        <div class="haul__head">
          <span class="tag"><span class="tag__dot"></span>HAUL</span>
          <span class="combo" data-combo>${icon('i-feather')}<b data-hud="combo">&times;1</b></span>
        </div>
        <div class="haul__value" data-hud="haul">$0</div>
        <div class="haul__combo-bar" data-combo-bar><i data-hud="comboBar"></i></div>
        <div class="haul__rows">
          <span class="haul__row"><span>BANKED</span><b data-hud="banked">$0</b></span>
        </div>
        <div class="haul__foot">
          <span class="haul__stat">${icon('i-feather')}<b data-hud="feathers">0</b><span>/</span><span data-hud="feathersTotal">12</span></span>
          <span class="haul__stat">${icon('i-bike')}<b data-hud="thefts">0</b></span>
        </div>
      </div>
    </div>

    <div class="hud__corner hud__corner--tc">
      <div class="objective panel" data-objective>
        <span class="objective__k">NEXT</span>
        <span class="objective__label" data-hud="objective">GET MOVING</span>
        <span class="objective__dist" data-hud="objectiveDist"></span>
        <span class="objective__perch" data-perch>${icon('i-perch')}<span data-hud="safehouseDist">THE PERCH</span></span>
      </div>
    </div>

    <div class="hud__corner hud__corner--tr">
      <div class="hud__tools">
        <button class="iconbtn iconbtn--paper" type="button" data-cb="pause" aria-label="Pause game">
          ${icon('i-pause')}
        </button>
        <button class="iconbtn iconbtn--paper touch-only" type="button" data-act="camera" aria-label="Change camera">
          ${icon('i-camera')}
        </button>
        <button class="iconbtn iconbtn--paper touch-only" type="button" data-act="bell" aria-label="Ring the bell">
          ${icon('i-bell')}
        </button>
      </div>
      <div class="heat panel" data-heat-panel>
        <div class="heat__head"><span>HEAT</span><b class="heat__word" data-hud="heatWord">COOL</b></div>
        <div class="heat__pips" data-heat-pips>
          <i class="pip">${icon('i-flame')}</i>
          <i class="pip">${icon('i-flame')}</i>
          <i class="pip">${icon('i-flame')}</i>
          <i class="pip">${icon('i-flame')}</i>
          <i class="pip">${icon('i-flame')}</i>
        </div>
        <div class="heat__best"><span>BEST</span><b data-hud="best">$0</b></div>
      </div>
    </div>

    <div class="hud__corner hud__corner--bl">
      <div class="dash panel">
        <div class="dash__top">
          <span class="dash__dot" data-hud="bikeColor"></span>
          <span class="dash__bike"><span>RIDING</span><b data-hud="bikeName">BOMBER</b></span>
          <span class="dash__speed"><b data-hud="speed">0</b><span>KPH</span></span>
        </div>
        <div class="boost">
          <div class="boost__head"><span>BOOST</span><b data-hud="boostPct">100%</b></div>
          <div class="boost__segs" data-boost-segs>
            <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
          </div>
        </div>
        <div class="dash__foot">
          <span>${icon('i-feather')}<b data-hud="feathers">0</b>/<span data-hud="feathersTotal">12</span></span>
          <span>${icon('i-clock')}<b data-hud="time">0:00</b></span>
        </div>
      </div>
    </div>

    <div class="hud__corner hud__corner--bc">
      <div class="prompt" data-prompt role="status">
        <span class="prompt__key" data-prompt-key>E</span>
        <span class="prompt__text"><b data-prompt-label>BANK THE HAUL</b><span data-prompt-sub></span></span>
        <span class="prompt__progress" data-prompt-progress><i data-prompt-bar></i></span>
      </div>
    </div>

    <div class="toasts" data-toasts aria-live="polite" aria-relevant="additions"></div>
    <div class="banner" data-banner role="status" aria-live="polite">
      <span class="banner__tag" data-banner-tag></span>
      <b class="banner__title" data-banner-title></b>
      <span class="banner__sub" data-banner-sub></span>
    </div>
  </div>

  <div class="flash" data-flash aria-hidden="true"></div>

  <!-- ========================================================== TITLE -->
  <section class="screen screen--title" data-screen-el="title" aria-label="Pelican Vice — title">
    <div class="title-bg" aria-hidden="true">
      <div class="title-rays"></div>
      <div class="title-sun"></div>
      <div class="title-halftone title-halftone--a"></div>
      <div class="title-halftone title-halftone--b"></div>
      <svg class="title-skyline" viewBox="0 0 1440 220" preserveAspectRatio="none"><use href="#bg-skyline"></use></svg>
      <svg class="title-waves" viewBox="0 0 1440 260" preserveAspectRatio="none"><use href="#bg-waves"></use></svg>
      <svg class="title-palms" viewBox="0 0 700 420"><use href="#bg-palms"></use></svg>
      <div class="title-art">
        <div class="badge">
          <span class="badge__ring" aria-hidden="true"></span>
          <svg class="badge__art" viewBox="0 0 420 320" role="img" aria-label="A pelican riding a stolen bicycle">
            <use href="#pv-pelican-bike"></use>
          </svg>
          <span class="badge__label">VICE&nbsp;APPROVED</span>
        </div>
        <span class="sticker sticker--cert">CERTIFIED<br /><b>VICE</b></span>
        <span class="sticker sticker--kick">KICK<br />PELICANS</span>
        <span class="sticker sticker--refund">NO REFUNDS</span>
        <span class="price-tag">EST.<b>1986</b></span>
      </div>
    </div>

    <div class="title-content">
      <div class="title-kicker"><span class="kicker-chip">SANTA PELICANO · FLORIDA</span><span class="kicker-line"></span></div>
      <h1 class="logo-wrap">
        <svg class="logo" viewBox="0 0 660 330" role="img" aria-label="Pelican Vice">
          <use href="#logo-word"></use>
        </svg>
      </h1>
      <p class="tagline">STEAL BIKES. KICK PELICANS.<br /><b>OWN THE COAST.</b></p>
      <div class="title-actions">
        <button class="btn btn--coral btn--xl" type="button" data-cb="start-shift">
          ${icon('i-play', 'i btn__icon')}
          <span class="btn__stack"><b>START A SHIFT</b><small>THE FULL VICE · HEAT ON</small></span>
        </button>
        <button class="btn btn--aqua btn--xl" type="button" data-cb="start-cruise">
          ${icon('i-sun', 'i btn__icon')}
          <span class="btn__stack"><b>CRUISE</b><small>NO HEAT · NO RUSH</small></span>
        </button>
        <button class="btn btn--ghost btn--sm" type="button" data-cb="open-help">
          ${icon('i-dpad', 'i btn__icon')}HOW TO PLAY
        </button>
      </div>
      <div class="best-ticket">
        <span class="best-ticket__eyebrow">YOUR RECORD</span>
        <span class="best-ticket__row"><span>BEST BANKED</span><b data-best="banked">$0</b></span>
        <span class="best-ticket__row"><span>BEST COMBO</span><b data-best="combo">&times;1</b></span>
        <span class="best-ticket__row"><span>RUNS</span><b data-best="runs">0</b></span>
        <span class="best-ticket__row"><span>FEATHERS</span><b data-best="feathers">0</b></span>
      </div>
    </div>

    <footer class="title-foot">
      <span>CORAL COAST // PIER 9</span>
      <span class="title-foot__mid">A SUN-SOAKED CRIME RIDE</span>
      <span>&copy; 1986 SANTA PELICANO DEPT. OF VICE</span>
    </footer>
  </section>

  <!-- ========================================================== PAUSE -->
  <section class="screen screen--overlay screen--pause" data-screen-el="paused" aria-label="Paused">
    <div class="scrim" aria-hidden="true"></div>
    <div class="scrim-rays" aria-hidden="true"></div>
    <div class="pause-card">
      <span class="tape tape--tl" aria-hidden="true"></span>
      <span class="tape tape--br" aria-hidden="true"></span>
      <div class="pause-card__top">
        <span class="tag tag--navy">SHIFT ON HOLD</span>
        <span class="pause-card__run">MODE <b data-pause="mode">SHIFT</b></span>
      </div>
      <div class="pause-card__head">
        <h2 class="display display--pause" data-pause-title>PAUSED</h2>
        <span class="pause-card__sun" aria-hidden="true">${icon('i-sun')}</span>
      </div>
      <div class="runstats">
        <div class="runstats__cell"><span>HAUL ON YOU</span><b data-pause="haul">$0</b></div>
        <div class="runstats__cell"><span>BANKED</span><b data-pause="banked">$0</b></div>
        <div class="runstats__cell"><span>COMBO</span><b data-pause="combo">&times;1</b></div>
        <div class="runstats__cell"><span>RUN TIME</span><b data-pause="time">0:00</b></div>
        <div class="runstats__cell"><span>FEATHERS</span><b data-pause="feathers">0/12</b></div>
        <div class="runstats__cell"><span>THEFTS</span><b data-pause="thefts">0</b></div>
      </div>
      <div class="pause-card__actions">
        <button class="btn btn--coral btn--wide" type="button" data-cb="resume">
          ${icon('i-play', 'i btn__icon')}RESUME
        </button>
        <div class="btn-row">
          <button class="btn btn--paper" type="button" data-cb="restart">
            ${icon('i-restart', 'i btn__icon')}RESTART SHIFT
          </button>
          <button class="btn btn--paper" type="button" data-cb="open-help">
            ${icon('i-dpad', 'i btn__icon')}CONTROLS
          </button>
        </div>
        <div class="btn-row">
          <button class="btn btn--paper" type="button" data-cb="open-settings">
            ${icon('i-sliders', 'i btn__icon')}SETTINGS
          </button>
          <button class="btn btn--ghost btn--danger" type="button" data-cb="quit">
            ${icon('i-exit', 'i btn__icon')}QUIT TO TITLE
          </button>
        </div>
      </div>
      <div class="keyhint">
        <kbd>ESC</kbd> RESUME <span>·</span> <kbd>↑</kbd><kbd>↓</kbd> MOVE <span>·</span> <kbd>ENTER</kbd> SELECT
      </div>
    </div>
  </section>

  <!-- ========================================================= BUSTED -->
  <section class="screen screen--busted" data-screen-el="busted" aria-label="Busted">
    <div class="busted-bg" aria-hidden="true">
      <div class="busted-stripes"></div>
      <div class="busted-halftone"></div>
      <span class="busted-glow"></span>
    </div>
    <div class="mug-card">
      <span class="tape tape--tl" aria-hidden="true"></span>
      <span class="tape tape--br" aria-hidden="true"></span>
      <div class="mug-card__shot">
        <span class="mug-card__pd">SANTA PELICANO P.D. · CASE #0867</span>
        <svg class="mug-svg" viewBox="0 0 240 300" role="img" aria-label="Pelican mugshot">
          <use href="#pv-mugshot"></use>
        </svg>
        <span class="mug-card__stamp">BOOKED</span>
      </div>
      <div class="mug-card__body">
        <div class="mug-card__head">
          <span class="tag tag--coral">PELICAN PATROL REPORT</span>
          <h2 class="display display--busted" data-bust-title>BUSTED</h2>
        </div>
        <div class="charge">
          <span class="charge__k">CHARGE</span>
          <p class="charge__v" data-bust="charge">GRAND THEFT BICYCLE</p>
          <p class="charge__line" data-bust="line">&ldquo;Riding suspiciously well.&rdquo;</p>
        </div>
        <div class="bust-stats">
          <div class="bust-stats__cell"><span>BIKE</span><b data-bust="bike">BOMBER</b></div>
          <div class="bust-stats__cell"><span>BANKED</span><b data-bust="banked">$0</b></div>
          <div class="bust-stats__cell"><span>HAUL LOST</span><b data-bust="haul">$0</b></div>
          <div class="bust-stats__cell"><span>SURVIVED</span><b data-bust="time">0:00</b></div>
        </div>
        <div class="mug-card__actions">
          <button class="btn btn--coral" type="button" data-cb="restart">
            ${icon('i-restart', 'i btn__icon')}RIDE AGAIN
          </button>
          <button class="btn btn--ghost" type="button" data-cb="quit">
            ${icon('i-exit', 'i btn__icon')}QUIT TO TITLE
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- ========================================================== HELP -->
  <section class="screen screen--overlay screen--help" data-screen-el="help" aria-label="Controls">
    <div class="scrim" aria-hidden="true"></div>
    <div class="sheet sheet--help">
      <header class="sheet__head">
        <div>
          <span class="tag tag--navy">FIELD MANUAL</span>
          <h2 class="display display--sheet">THE CONTROLS</h2>
        </div>
        <button class="iconbtn iconbtn--paper" type="button" data-cb="back" aria-label="Back">
          ${icon('i-back')}
        </button>
      </header>
      <div class="help-grid">
        <section class="help-col">
          <h3>ON THE BIKE</h3>
          <ul class="keylist">
            <li><span class="keys"><kbd>W</kbd><kbd>↑</kbd></span><span class="keylist__label">THROTTLE</span></li>
            <li><span class="keys"><kbd>S</kbd><kbd>↓</kbd></span><span class="keylist__label">BRAKE / REVERSE</span></li>
            <li><span class="keys"><kbd>A</kbd><kbd>←</kbd></span><span class="keylist__label">STEER LEFT</span></li>
            <li><span class="keys"><kbd>D</kbd><kbd>→</kbd></span><span class="keylist__label">STEER RIGHT</span></li>
            <li><span class="keys"><kbd>SHIFT</kbd></span><span class="keylist__label">BOOST</span></li>
            <li><span class="keys"><kbd>SPACE</kbd></span><span class="keylist__label">KICK</span></li>
            <li><span class="keys"><kbd>E</kbd></span><span class="keylist__label">GRAB</span></li>
            <li><span class="keys"><kbd>Q</kbd></span><span class="keylist__label">SWAP BIKE</span></li>
            <li><span class="keys"><kbd>C</kbd></span><span class="keylist__label">CAMERA</span></li>
            <li><span class="keys"><kbd>H</kbd></span><span class="keylist__label">BELL</span></li>
            <li><span class="keys"><kbd>R</kbd></span><span class="keylist__label">RESET</span></li>
            <li><span class="keys"><kbd>P</kbd><kbd>ESC</kbd></span><span class="keylist__label">PAUSE</span></li>
          </ul>
        </section>
        <div class="help-col help-col--right">
          <section>
            <h3>MOUSE</h3>
            <ul class="keylist">
              <li><span class="keys"><kbd>LMB</kbd></span><span class="keylist__label">GRAB</span></li>
              <li><span class="keys"><kbd>RMB</kbd></span><span class="keylist__label">KICK</span></li>
              <li><span class="keys"><kbd>WHEEL</kbd></span><span class="keylist__label">SWAP BIKE</span></li>
            </ul>
          </section>
          <section>
            <h3>TOUCH</h3>
            <ul class="keylist">
              <li><span class="keys"><kbd>STICK</kbd></span><span class="keylist__label">STEER · THROTTLE</span></li>
              <li><span class="keys"><kbd>PULL ↓</kbd></span><span class="keylist__label">BRAKE</span></li>
              <li><span class="keys"><kbd>PAD</kbd></span><span class="keylist__label">KICK · GRAB · BOOST</span></li>
              <li><span class="keys"><kbd>SWAP / BANK</kbd></span><span class="keylist__label">QUICK ACTIONS</span></li>
            </ul>
          </section>
        </div>
      </div>
      <div class="help-notes">
        <span class="help-note">KICK A RIDER &rarr; FREE BIKE</span>
        <span class="help-note">BANK AT THE PERCH BEFORE THE PATROL GETS YOU</span>
        <span class="help-note">STEERING FOLLOWS THE BIKE, NOT THE CAMERA</span>
      </div>
      <footer class="sheet__foot">
        <span class="sheet__fine">The coast does not care how good you look. But it notices.</span>
        <button class="btn btn--coral btn--sm" type="button" data-cb="back">
          ${icon('i-back', 'i btn__icon')}BACK
        </button>
      </footer>
    </div>
  </section>

  <!-- ====================================================== SETTINGS -->
  <section class="screen screen--overlay screen--settings" data-screen-el="settings" aria-label="Settings">
    <div class="scrim" aria-hidden="true"></div>
    <div class="sheet sheet--settings">
      <header class="sheet__head">
        <div>
          <span class="tag tag--navy">THE MIX</span>
          <h2 class="display display--sheet">SETTINGS</h2>
        </div>
        <button class="iconbtn iconbtn--paper" type="button" data-cb="back" aria-label="Back">
          ${icon('i-back')}
        </button>
      </header>
      <div class="sheet__body">
        <section class="set-group">
          <h3>SOUND</h3>
          <label class="set-slider">
            <span class="set-slider__label">MUSIC</span>
            <input type="range" min="0" max="100" step="1" value="70" data-setting="music" aria-label="Music volume" />
            <output class="set-slider__out" data-out="music">70%</output>
          </label>
          <label class="set-slider">
            <span class="set-slider__label">SFX</span>
            <input type="range" min="0" max="100" step="1" value="80" data-setting="sfx" aria-label="Sound effects volume" />
            <output class="set-slider__out" data-out="sfx">80%</output>
          </label>
        </section>
        <section class="set-group">
          <h3>PICTURE</h3>
          <div class="set-seg">
            <span class="set-row__label">QUALITY</span>
            <div class="seg" role="radiogroup" aria-label="Quality">
              <button class="seg__btn" type="button" role="radio" data-quality="auto" aria-checked="true">AUTO</button>
              <button class="seg__btn" type="button" role="radio" data-quality="high" aria-checked="false">HIGH</button>
              <button class="seg__btn" type="button" role="radio" data-quality="low" aria-checked="false">LOW</button>
            </div>
          </div>
          <div class="set-toggle">
            <span class="set-toggle__label">CAMERA SHAKE</span>
            <button class="switch" type="button" role="switch" data-toggle="shake" aria-checked="true">
              <i aria-hidden="true"></i><span data-toggle-label>ON</span>
            </button>
          </div>
          <div class="set-toggle">
            <span class="set-toggle__label">REDUCE MOTION</span>
            <button class="switch" type="button" role="switch" data-toggle="reduceMotion" aria-checked="false">
              <i aria-hidden="true"></i><span data-toggle-label>OFF</span>
            </button>
          </div>
        </section>
        <section class="set-group">
          <h3>HANDS</h3>
          <div class="set-toggle">
            <span class="set-toggle__label">TOUCH CONTROLS<small>SHOW ON ANY SCREEN</small></span>
            <button class="switch" type="button" role="switch" data-toggle="touchControls" aria-checked="false">
              <i aria-hidden="true"></i><span data-toggle-label>OFF</span>
            </button>
          </div>
          <p class="set-note">Settings apply live. The coast remembers nothing.</p>
        </section>
      </div>
      <footer class="sheet__foot">
        <span class="sheet__fine">1986 SANTA PELICANO DEPT. OF VICE</span>
        <button class="btn btn--coral btn--sm" type="button" data-cb="back">
          ${icon('i-check', 'i btn__icon')}DONE
        </button>
      </footer>
    </div>
  </section>

  <!-- ========================================================= TOUCH -->
  <div class="touch" data-touch aria-hidden="true">
    <div class="touch__stick" data-stick aria-label="Steering stick">
      <span class="touch__ring" aria-hidden="true"></span>
      <span class="touch__cross" aria-hidden="true"></span>
      <span class="touch__nub" data-nub>${icon('i-bike')}</span>
      <span class="touch__label">STEER · THROTTLE</span>
    </div>
    <div class="touch__pad">
      <button class="tbtn tbtn--mini" type="button" data-act="swap" aria-label="Swap bike">
        ${icon('i-swap', 'i tbtn__icon')}<span class="tbtn__label">SWAP</span>
      </button>
      <button class="tbtn tbtn--mini" type="button" data-act="grab" aria-label="Grab">
        ${icon('i-grab', 'i tbtn__icon')}<span class="tbtn__label">GRAB</span>
      </button>
      <button class="tbtn tbtn--boost" type="button" data-act="boost" aria-label="Hold to boost">
        ${icon('i-bolt', 'i tbtn__icon')}<span class="tbtn__label">BOOST</span>
      </button>
      <button class="tbtn tbtn--mini" type="button" data-act="bank" aria-label="Bank the haul">
        ${icon('i-coin', 'i tbtn__icon')}<span class="tbtn__label">BANK</span>
      </button>
      <button class="tbtn tbtn--brake" type="button" data-act="brake" aria-label="Hold to brake">
        ${icon('i-brake', 'i tbtn__icon')}<span class="tbtn__label">BRAKE</span>
      </button>
      <button class="tbtn tbtn--kick" type="button" data-act="kick" aria-label="Kick">
        ${icon('i-kick', 'i tbtn__icon')}<span class="tbtn__label">KICK</span>
      </button>
    </div>
  </div>
</div>`;
}

/* --------------------------------------------------------------- headless */

// <-- this is very approximate; kept for quick visual checks -->
function $(sel, root) {
  return (root || document).querySelector(sel);
}

/* ----------------------------------------------------------------- create */

export function createUI(callbacks = {}) {
  const cb = callbacks || {};
  const root = document.getElementById('ui-root');
  if (!root) throw new Error('[ui] #ui-root is missing from index.html');

  // HMR / double-mount safety
  if (window.__PV_UI__) {
    try {
      window.__PV_UI__.destroy();
    } catch {
      /* ignore */
    }
  }
  const prior = root.querySelector('.pv');
  if (prior) prior.remove();

  const host = document.createElement('div');
  host.className = 'pv-host';
  host.innerHTML = buildTemplate();
  const pv = host.firstElementChild;
  root.appendChild(pv);

  const uiIsTouch = detectTouch();
  const offs = [];
  const on = (target, type, fn, opts) => {
    target.addEventListener(type, fn, opts);
    offs.push(() => target.removeEventListener(type, fn, opts));
  };

  const q = (sel) => pv.querySelector(sel);
  const qa = (sel) => Array.from(pv.querySelectorAll(sel));
  const screenEls = qa('[data-screen-el]');
  const boot = document.getElementById('boot');

  /* ---------------------------------------------------------- refs */

  const refs = {
    hud: q('.hud'),
    haul: q('[data-hud="haul"]'),
    banked: q('[data-hud="banked"]'),
    best: q('[data-hud="best"]'),
    combo: q('[data-hud="combo"]'),
    comboBarWrap: q('[data-combo-bar]'),
    comboBar: q('[data-hud="comboBar"]'),
    heatWord: q('[data-hud="heatWord"]'),
    heatPanel: q('[data-heat-panel]'),
    pips: qa('[data-heat-pips] .pip'),
    objective: q('[data-objective]'),
    objectiveLabel: q('[data-hud="objective"]'),
    objectiveDist: q('[data-hud="objectiveDist"]'),
    perch: q('[data-perch]'),
    safehouseDist: q('[data-hud="safehouseDist"]'),
    speed: q('[data-hud="speed"]'),
    bikeName: q('[data-hud="bikeName"]'),
    bikeColor: q('[data-hud="bikeColor"]'),
    boostPct: q('[data-hud="boostPct"]'),
    boostSegs: qa('[data-boost-segs] i'),
    feathers: qa('[data-hud="feathers"]'),
    feathersTotal: qa('[data-hud="feathersTotal"]'),
    thefts: qa('[data-hud="thefts"]'),
    time: qa('[data-hud="time"]'),
    dash: q('.dash'),
    prompt: q('[data-prompt]'),
    promptKey: q('[data-prompt-key]'),
    promptLabel: q('[data-prompt-label]'),
    promptSub: q('[data-prompt-sub]'),
    promptProg: q('[data-prompt-progress]'),
    promptBar: q('[data-prompt-bar]'),
    toasts: q('[data-toasts]'),
    banner: q('[data-banner]'),
    bannerTag: q('[data-banner-tag]'),
    bannerTitle: q('[data-banner-title]'),
    bannerSub: q('[data-banner-sub]'),
    flash: q('[data-flash]'),
    touch: q('[data-touch]'),
    stick: q('[data-stick]'),
    nub: q('[data-nub]'),
  };

  /* ------------------------------------------------------- ui state */

  const settings = {
    music: 0.7,
    sfx: 0.8,
    quality: 'auto',
    shake: true,
    reduceMotion: false,
    touchControls: uiIsTouch,
  };
  const best = { bestBanked: 0, bestCombo: 0, runs: 0, thefts: 0, feathers: 0 };

  let screen = 'boot';
  let baseScreen = 'title';
  let overlayOpener = null;
  let pendingFocus = null;
  let focusTimer = 0;
  let lastHUD = {};
  let toastSeq = 0;
  let bannerTimer = 0;
  let flashTimer = 0;
  const toastTimers = new Set();

  // touch state (stable object — root polls it every fixed step)
  const touch = { steer: 0, throttle: 0, brake: 0 };
  const stickState = { steer: 0, throttle: 0, brake: 0, pointer: null };
  let brakeHeld = false;
  let boostHeld = false;
  let forcedTouchVisible = null;

  let lastHeatLevel = -1;
  let lastBoostLevel = -1;
  let lastBikeColor = '';

  /* --------------------------------------------------- callback glue */

  function safe(name, ...args) {
    const fn = cb[name];
    if (typeof fn !== 'function') return;
    try {
      fn(...args);
    } catch (err) {
      console.error(`[ui] ${name} callback threw`, err);
    }
  }

  const CB_ACTIONS = {
    'start-shift': () => safe('onStart', 'shift'),
    'start-cruise': () => safe('onStart', 'cruise'),
    resume: () => safe('onResume'),
    restart: () => safe('onRestart'),
    quit: () => safe('onQuit'),
    'open-settings': () => showScreen('settings'),
    'open-help': () => showScreen('help'),
    back: () => closeOverlay(),
    pause: () => safe('onAction', 'pause'),
  };

  /* -------------------------------------------------------- screens */

  function showScreen(name, data) {
    if (!['playing', 'title', 'paused', 'settings', 'help', 'busted'].includes(name)) {
      console.warn(`[ui] unknown screen "${name}" — falling back to playing`);
      name = 'playing';
    }
    const prev = screen;
    if (name === 'settings' || name === 'help') {
      if (prev !== 'settings' && prev !== 'help' && prev !== 'boot') {
        baseScreen = prev;
        overlayOpener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      }
    }
    screen = name;
    pv.dataset.screen = name;
    clearFocus();

    for (const el of screenEls) el.classList.toggle('is-active', el.dataset.screenEl === name);

    const baseForHud = name === 'settings' || name === 'help' ? baseScreen : name;
    const hudOn = baseForHud === 'playing' || baseForHud === 'paused';
    pv.classList.toggle('hud-on', hudOn);

    if (name === 'playing') {
      hideBanner();
      blurIfInside();
    } else if (name === 'title') {
      if (
        data && typeof data === 'object' &&
        (data.bestBanked != null || data.bestCombo != null || data.runs != null || data.feathers != null)
      ) {
        setBest({
          bestBanked: data.bestBanked,
          bestCombo: data.bestCombo,
          runs: data.runs,
          thefts: data.thefts,
          feathers: data.feathers,
        });
      }
      fillBest();
      scheduleFocus(null);
    } else if (name === 'paused') {
      fillPause(data);
      scheduleFocus(pendingFocus || null);
    } else if (name === 'busted') {
      fillBusted(data);
      scheduleFocus(null);
    } else if (name === 'settings') {
      reflectSettings();
      scheduleFocus(null);
    } else if (name === 'help') {
      scheduleFocus(null);
    }
    updateTouchVisibility();
    if (hudOn) refreshHUD(true);
  }

  function closeOverlay() {
    if (screen !== 'settings' && screen !== 'help') return;
    const target = ['playing', 'paused', 'title', 'busted'].includes(baseScreen) ? baseScreen : 'paused';
    pendingFocus = overlayOpener;
    overlayOpener = null;
    showScreen(target);
  }

  function blurIfInside() {
    const active = document.activeElement;
    if (active && active instanceof HTMLElement && pv.contains(active)) active.blur();
  }

  function clearFocus() {
    clearTimeout(focusTimer);
    focusTimer = 0;
  }

  function getActiveScreenEl() {
    return screenEls.find((el) => el.classList.contains('is-active')) || null;
  }

  function firstButton(scope) {
    const list = Array.from(scope.querySelectorAll('button:not([disabled])')).filter(
      (el) => el.offsetParent !== null,
    );
    return list[0] || null;
  }

  function scheduleFocus(preferred) {
    clearFocus();
    focusTimer = window.setTimeout(() => {
      const active = getActiveScreenEl();
      if (!active) return;
      let target = preferred;
      if (!target && pendingFocus) target = pendingFocus;
      pendingFocus = null;
      if (target && active.contains(target) && target.offsetParent !== null) {
        target.focus({ preventScroll: true });
      } else {
        const btn = firstButton(active);
        if (btn) btn.focus({ preventScroll: true });
      }
    }, 90);
  }

  function fillBest() {
    const setOne = (key, text) => {
      const el = q(`[data-best="${key}"]`);
      if (el) el.textContent = text;
    };
    setOne('banked', fmtMoney(best.bestBanked));
    setOne('combo', '\u00d7' + Math.max(1, Math.round(num(best.bestCombo, 0))));
    setOne('runs', String(Math.max(0, Math.round(num(best.runs, 0)))));
    setOne('feathers', String(Math.max(0, Math.round(num(best.feathers, 0)))));
    if (refs.best) refs.best.textContent = fmtMoney(best.bestBanked);
  }

  function fillPause(data) {
    const d = data && typeof data === 'object' ? data : {};
    const m = lastHUD || {};
    const one = (key, text) => {
      const el = q(`[data-pause="${key}"]`);
      if (el) el.textContent = text;
    };
    const pick = (key) => (d[key] != null ? d[key] : m[key]);
    one('mode', d.mode === 'cruise' ? 'CRUISE' : 'SHIFT');
    one('haul', fmtMoney(pick('haul')));
    one('banked', fmtMoney(pick('banked')));
    one('combo', '\u00d7' + Math.max(1, Math.round(num(pick('combo'), 1))));
    one('time', fmtTime(pick('time')));
    one(
      'feathers',
      `${Math.max(0, Math.round(num(pick('feathers'), 0)))}/${Math.max(0, Math.round(num(pick('feathersTotal'), 0)))}`,
    );
    one('thefts', String(Math.max(0, Math.round(num(pick('thefts'), 0)))));
  }

  function fillBusted(data) {
    const d = data && typeof data === 'object' ? data : {};
    const m = lastHUD || {};
    const src = d.model && typeof d.model === 'object' ? d.model : d;
    const one = (key, text) => {
      const el = q(`[data-bust="${key}"]`);
      if (el) el.textContent = text;
    };
    const pick = (key) => (src[key] != null ? src[key] : m[key]);
    const charge =
      typeof d.charge === 'string' && d.charge
        ? d.charge
        : CHARGES[Math.min(CHARGES.length - 1, Math.floor(num(pick('thefts'), 0) / 3))];
    const rawLine =
      typeof d.line === 'string' && d.line ? d.line
        : typeof d.bustLine === 'string' && d.bustLine ? d.bustLine
          : BUST_LINES[Math.floor(Math.random() * BUST_LINES.length)];
    one('charge', charge);
    one('line', '\u201c' + String(rawLine).replace(/^["“']|["”']$/g, '') + '\u201d');
    one('bike', String(src.bike || pick('bikeName') || '\u2014'));
    one('banked', fmtMoney(pick('banked')));
    one('haul', fmtMoney(pick('haul')));
    one('time', fmtTime(pick('time')));
    if (d.best != null || d.bestBanked != null) {
      setBest({ bestBanked: d.best != null ? d.best : d.bestBanked });
    }
  }

  /* ------------------------------------------------------- settings */

  const SETTING_KEYS = ['music', 'sfx', 'quality', 'shake', 'reduceMotion', 'touchControls'];

  function reflectSettings() {
    for (const key of ['music', 'sfx']) {
      const input = q(`[data-setting="${key}"]`);
      if (input && document.activeElement !== input) {
        input.value = String(Math.round(clamp(num(settings[key], 0), 0, 1) * 100));
      }
      const out = q(`[data-out="${key}"]`);
      if (out) out.textContent = Math.round(clamp(num(settings[key], 0), 0, 1) * 100) + '%';
    }
    for (const btn of qa('[data-quality]')) {
      const isOn = btn.dataset.quality === String(settings.quality);
      btn.setAttribute('aria-checked', String(isOn));
      btn.classList.toggle('is-on', isOn);
    }
    for (const btn of qa('[data-toggle]')) {
      const key = btn.dataset.toggle;
      const on = !!settings[key];
      btn.setAttribute('aria-checked', String(on));
      btn.classList.toggle('is-on', on);
      const label = btn.querySelector('[data-toggle-label]');
      if (label) label.textContent = on ? 'ON' : 'OFF';
    }
    pv.classList.toggle('reduce-motion', !!settings.reduceMotion);
  }

  function emitSettings() {
    reflectSettings();
    updateTouchVisibility();
    safe('onSettings', {
      music: settings.music,
      sfx: settings.sfx,
      quality: settings.quality,
      shake: settings.shake ? 1 : 0,
      reduceMotion: !!settings.reduceMotion,
      touchControls: !!settings.touchControls,
    });
  }

  /* ----------------------------------------------------------- HUD */

  function setText(node, text) {
    if (node && node.textContent !== text) node.textContent = text;
  }
  function setAll(nodes, text) {
    for (const n of nodes) setText(n, text);
  }

  function refreshHUD(force) {
    if (!pv.classList.contains('hud-on') && !force) return;
    const m = lastHUD || {};

    // money / combo
    setText(refs.haul, fmtMoney(m.haul));
    setText(refs.banked, fmtMoney(m.banked));
    const comboN = Math.max(1, Math.round(num(m.combo, 1)));
    setText(refs.combo, '\u00d7' + comboN);
    if (refs.comboBarWrap) {
      const timer = num(m.comboTimer, 0);
      const frac = clamp(timer > 1 ? timer / 6 : timer, 0, 1);
      refs.comboBarWrap.classList.toggle('is-on', comboN > 1);
      if (refs.comboBar) refs.comboBar.style.width = (frac * 100).toFixed(1) + '%';
      const badge = refs.combo && refs.combo.parentElement;
      if (badge) badge.classList.toggle('is-hot', comboN > 1);
    }

    // heat
    const heatMax = Math.max(1, num(m.heatMax, 5));
    const ratio = clamp(num(m.heat, 0) / heatMax, 0, 1);
    let level = Math.round(ratio * 5);
    if (typeof m.wanted === 'number' && m.wanted > 0) {
      level = Math.max(level, Math.round(clamp(m.wanted, 0, 5)));
    }
    level = clamp(level, 0, 5);
    if (level !== lastHeatLevel) {
      lastHeatLevel = level;
      refs.pips.forEach((p, i) => p.classList.toggle('is-on', i < level));
      if (refs.heatPanel) refs.heatPanel.dataset.level = String(level);
    }
    if (refs.heatPanel) refs.heatPanel.dataset.wanted = m.wanted ? '1' : '0';
    setText(refs.heatWord, HEAT_WORDS[level] || 'COOL');
    setText(refs.best, fmtMoney(num(m.bestBanked, best.bestBanked)));

    // objective
    const objective = typeof m.objective === 'string' && m.objective ? m.objective : '';
    if (refs.objective) refs.objective.classList.toggle('is-empty', !objective);
    if (objective) setText(refs.objectiveLabel, objective);
    const distVal = num(m.objectiveDist, NaN);
    if (refs.objectiveDist) {
      if (Number.isFinite(distVal) && distVal > 0) {
        refs.objectiveDist.textContent = Math.round(distVal) + ' M';
        refs.objectiveDist.hidden = false;
      } else {
        refs.objectiveDist.hidden = true;
      }
    }
    const sdist = num(m.safehouseDist, NaN);
    if (refs.perch) {
      refs.perch.classList.toggle('is-near', !!m.atSafehouse || (Number.isFinite(sdist) && sdist < 26));
      if (Number.isFinite(sdist)) {
        setText(refs.safehouseDist, (m.atSafehouse ? 'AT THE PERCH' : 'PERCH ' + Math.round(sdist) + ' M'));
        refs.perch.hidden = false;
      } else {
        refs.perch.hidden = true;
      }
    }

    // speed / bike / boost
    setText(refs.speed, String(Math.round(num(m.speedKph, 0))));
    if (typeof m.bikeName === 'string' && m.bikeName) setText(refs.bikeName, m.bikeName);
    if (refs.bikeColor) {
      const c = cssColor(m.bikeColor, '');
      if (c !== lastBikeColor) {
        lastBikeColor = c;
        refs.bikeColor.style.background = c || 'var(--coral)';
      }
    }
    const boost = clamp(num(m.boost, 0), 0, 1);
    setText(refs.boostPct, Math.round(boost * 100) + '%');
    const boostLevel = Math.round(boost * refs.boostSegs.length);
    if (boostLevel !== lastBoostLevel) {
      lastBoostLevel = boostLevel;
      refs.boostSegs.forEach((s, i) => s.classList.toggle('is-on', i < boostLevel));
    }
    if (refs.dash) {
      refs.dash.classList.toggle('is-boosting', !!m.boosting);
      refs.dash.classList.toggle('is-low', boost < 0.2);
    }

    // feathers / thefts / clock
    const fe = Math.max(0, Math.round(num(m.feathers, 0)));
    const feTotal = Math.max(0, Math.round(num(m.feathersTotal, 0)));
    setAll(refs.feathers, String(fe));
    setAll(refs.feathersTotal, String(feTotal));
    setAll(refs.thefts, String(Math.max(0, Math.round(num(m.thefts, 0)))));
    setAll(refs.time, fmtTime(m.time));

    // danger states (root sends a 0..1 bust pressure)
    const bustRaw = m.busting;
    const busting = typeof bustRaw === 'number' ? bustRaw > 0.06 : !!bustRaw;
    pv.classList.toggle('is-busting', busting);
    if (refs.hud) refs.hud.setAttribute('aria-busy', 'false');
  }

  /* ---------------------------------------------------------- misc */

  function ready() {
    if (boot && !boot.classList.contains('is-done')) {
      boot.classList.add('is-done');
      window.setTimeout(() => {
        if (boot && boot.parentNode) boot.remove();
      }, 900);
    }
    pv.classList.add('is-ready');
  }

  function showToast(opts) {
    const o = opts && typeof opts === 'object' ? opts : {};
    if (!refs.toasts) return;
    const tone = o.tone || 'info';
    const node = document.createElement('div');
    node.className = 'toast toast--' + tone;
    node.dataset.toast = String(++toastSeq);
    const eyebrow = o.eyebrow ? `<span class="toast__eyebrow">${esc(o.eyebrow)}</span>` : '';
    const title = o.title ? `<b class="toast__title">${esc(o.title)}</b>` : '';
    const body = o.body ? `<span class="toast__text">${esc(o.body)}</span>` : '';
    node.innerHTML = `<span class="toast__stripe" aria-hidden="true"></span><span class="toast__body">${eyebrow}${title}${body}</span>`;
    refs.toasts.appendChild(node);
    while (refs.toasts.children.length > 3) refs.toasts.firstElementChild.remove();
    requestAnimationFrame(() => node.classList.add('is-in'));
    const ttl = Math.max(900, num(o.ms, o.body ? 4200 : 2800));
    const t1 = window.setTimeout(() => {
      node.classList.remove('is-in');
      node.classList.add('is-out');
    }, Math.max(500, ttl - 240));
    const t2 = window.setTimeout(() => {
      toastTimers.delete(t1);
      toastTimers.delete(t2);
      node.remove();
    }, ttl);
    toastTimers.add(t1);
    toastTimers.add(t2);
  }

  function showPrompt(opts) {
    const o = opts && typeof opts === 'object' ? opts : {};
    if (!refs.prompt) return;
    const key = o.key == null ? '' : String(o.key);
    refs.promptKey.textContent = key;
    refs.promptKey.hidden = !key;
    setText(refs.promptLabel, o.label || '');
    setText(refs.promptSub, o.sub || '');
    refs.promptSub.hidden = !o.sub;
    refs.prompt.classList.add('is-on');
    if (refs.promptProg) {
      const hasNumber = typeof o.progress === 'number' && Number.isFinite(o.progress);
      const indeterminate = o.progress === true;
      refs.prompt.classList.toggle('has-progress', hasNumber || indeterminate);
      refs.prompt.classList.toggle('is-indeterminate', indeterminate);
      if (hasNumber && refs.promptBar) {
        refs.promptBar.style.width = (clamp(o.progress, 0, 1) * 100).toFixed(1) + '%';
      } else if (refs.promptBar) {
        refs.promptBar.style.width = indeterminate ? '' : '0%';
      }
    }
    refs.prompt.setAttribute('aria-hidden', 'false');
  }

  function hidePrompt() {
    if (!refs.prompt) return;
    refs.prompt.classList.remove('is-on');
    refs.prompt.setAttribute('aria-hidden', 'true');
  }

  function hideBanner() {
    clearTimeout(bannerTimer);
    if (refs.banner) refs.banner.classList.remove('is-on');
  }

  function banner(opts) {
    const o = opts && typeof opts === 'object' ? opts : {};
    if (!refs.banner) return;
    clearTimeout(bannerTimer);
    setText(refs.bannerTag, o.eyebrow || '');
    refs.bannerTag.hidden = !o.eyebrow;
    setText(refs.bannerTitle, o.title || '');
    setText(refs.bannerSub, o.sub || '');
    refs.bannerSub.hidden = !o.sub;
    const BANNER_TONES = {
      bad: 'danger', danger: 'danger', steal: 'steal', good: 'good',
      warn: 'warn', sun: 'sun', gold: 'sun', info: 'info',
    };
    refs.banner.className = 'banner is-on tone--' + (BANNER_TONES[String(o.tone)] || 'info');
    refs.bannerSub.hidden = !o.sub;
    const ttl = Math.max(700, num(o.ms, 2200));
    bannerTimer = window.setTimeout(() => refs.banner.classList.remove('is-on'), ttl);
  }

  const FLASH_ALIASES = {
    danger: 'danger', bad: 'danger', bust: 'bust', coral: 'coral',
    warn: 'warn', sun: 'gold', gold: 'gold',
    good: 'good', steal: 'steal', info: 'info', aqua: 'aqua',
  };
  function flash(tone) {
    if (!refs.flash) return;
    const t = FLASH_ALIASES[String(tone)] || 'info';
    clearTimeout(flashTimer);
    refs.flash.className = 'flash';
    void refs.flash.offsetWidth; // restart CSS animation
    refs.flash.className = 'flash flash--' + t + ' is-on';
    flashTimer = window.setTimeout(() => {
      refs.flash.className = 'flash';
    }, 520);
  }

  function updateTouchVisibility() {
    const show =
      forcedTouchVisible !== null
        ? !!forcedTouchVisible
        : uiIsTouch || !!settings.touchControls;
    pv.classList.toggle('has-touch', show);
    if (refs.touch) {
      const active = show && screen === 'playing';
      refs.touch.classList.toggle('is-on', active);
      refs.touch.setAttribute('aria-hidden', String(!active));
    }
  }

  function setTouchVisible(v) {
    forcedTouchVisible = !!v;
    updateTouchVisibility();
  }

  function setSettings(next) {
    if (!next || typeof next !== 'object') return;
    for (const key of SETTING_KEYS) {
      if (!(key in next)) continue;
      if (key === 'quality') {
        const val = String(next.quality);
        settings.quality = val === 'high' || val === 'low' ? val : 'auto';
      } else if (key === 'music' || key === 'sfx') {
        settings[key] = clamp(num(next[key], settings[key]), 0, 1);
      } else if (key === 'shake') {
        settings.shake = typeof next.shake === 'number' ? next.shake > 0.01 : !!next.shake;
      } else if (key === 'touchControls') {
        const v = next.touchControls;
        settings.touchControls =
          v === true || v === 'on' || v === 'always'
            ? true
            : v === false || v === 'off' || v === 'never'
              ? false
              : uiIsTouch;
        // An explicit settings value takes over from the boot-time force.
        forcedTouchVisible = null;
      } else {
        settings[key] = !!next[key];
      }
    }
    reflectSettings();
    updateTouchVisibility();
  }

  function setBest(next) {
    if (!next || typeof next !== 'object') return;
    if ('bestBanked' in next) best.bestBanked = Math.max(0, num(next.bestBanked, best.bestBanked));
    if ('bestCombo' in next) best.bestCombo = Math.max(0, num(next.bestCombo, best.bestCombo));
    if ('runs' in next) best.runs = Math.max(0, num(next.runs, best.runs));
    if ('thefts' in next) best.thefts = Math.max(0, num(next.thefts, best.thefts));
    if ('feathers' in next) best.feathers = Math.max(0, num(next.feathers, best.feathers));
    if (screen === 'title') fillBest();
    setText(refs.best, fmtMoney(best.bestBanked));
  }

  function setHUD(model) {
    if (model && typeof model === 'object') lastHUD = model;
    refreshHUD(false);
  }

  /* ------------------------------------------------------ delegation */

  on(pv, 'click', (e) => {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    const actionBtn = target.closest('[data-cb]');
    if (actionBtn && pv.contains(actionBtn)) {
      const fn = CB_ACTIONS[actionBtn.dataset.cb];
      if (fn) fn();
      return;
    }
    const qualityBtn = target.closest('[data-quality]');
    if (qualityBtn && pv.contains(qualityBtn)) {
      settings.quality = qualityBtn.dataset.quality;
      emitSettings();
      return;
    }
    const toggleBtn = target.closest('[data-toggle]');
    if (toggleBtn && pv.contains(toggleBtn)) {
      const key = toggleBtn.dataset.toggle;
      settings[key] = !settings[key];
      emitSettings();
      return;
    }
  });

  on(pv, 'input', (e) => {
    const input = e.target;
    if (!(input instanceof HTMLInputElement) || !input.dataset.setting) return;
    const key = input.dataset.setting;
    if (key !== 'music' && key !== 'sfx') return;
    settings[key] = clamp(num(input.valueAsNumber, 0) / 100, 0, 1);
    const out = q(`[data-out="${key}"]`);
    if (out) out.textContent = Math.round(settings[key] * 100) + '%';
    safe('onSettings', { ...settings });
  });

  /* -------------------------------------------------------- keyboard */

  function isTextTarget(t) {
    return (
      t instanceof HTMLElement &&
      (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)
    );
  }

  function onKeyDown(e) {
    if (e.defaultPrevented) return;
    if (e.key === 'Escape') {
      if (screen === 'settings' || screen === 'help') {
        e.preventDefault();
        closeOverlay();
      } else if (screen === 'paused') {
        e.preventDefault();
        safe('onResume');
      }
      return;
    }
    if (screen === 'playing' || screen === 'boot') return;
    if (isTextTarget(e.target)) return;
    const navKeys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
    if (!navKeys.includes(e.key)) return;
    const active = getActiveScreenEl();
    if (!active) return;
    const list = Array.from(active.querySelectorAll('button:not([disabled]), input:not([disabled])')).filter(
      (el) => el.offsetParent !== null,
    );
    if (!list.length) return;
    e.preventDefault();
    const i = list.indexOf(document.activeElement);
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1;
    const next = i < 0 ? (dir > 0 ? 0 : list.length - 1) : (i + dir + list.length) % list.length;
    list[next].focus({ preventScroll: true });
    if (typeof list[next].scrollIntoView === 'function') list[next].scrollIntoView({ block: 'nearest' });
  }
  on(window, 'keydown', onKeyDown);

  /* ----------------------------------------------------- touch input */

  function recomputeTouch() {
    touch.steer = stickState.steer;
    touch.throttle = stickState.throttle;
    touch.brake = Math.max(stickState.brake, brakeHeld ? 1 : 0);
    return touch;
  }

  function updateStick(e) {
    if (!refs.stick) return;
    const r = refs.stick.getBoundingClientRect();
    if (!r.width) return;
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const travel = Math.max(26, r.width * 0.3);
    let dx = (e.clientX - cx) / travel;
    let dy = (e.clientY - cy) / travel;
    const len = Math.hypot(dx, dy);
    if (len > 1) {
      dx /= len;
      dy /= len;
    }
    const dead = 0.16;
    const shape = (v) => {
      const a = Math.abs(v);
      if (a < dead) return 0;
      return Math.sign(v) * ((a - dead) / (1 - dead));
    };
    stickState.steer = clamp(shape(dx), -1, 1);
    stickState.throttle = clamp(-dy, 0, 1) > 0 ? clamp((-dy - dead) / (1 - dead), 0, 1) : 0;
    stickState.brake = clamp(dy, 0, 1) > 0 ? clamp((dy - dead) / (1 - dead), 0, 1) : 0;
    if (refs.nub) {
      refs.nub.style.transform = `translate(${(clamp(dx, -1, 1) * travel * 0.86).toFixed(1)}px, ${(
        clamp(dy, -1, 1) *
        travel *
        0.86
      ).toFixed(1)}px)`;
    }
    if (refs.stick) {
      refs.stick.classList.toggle('is-left', stickState.steer < -0.15);
      refs.stick.classList.toggle('is-right', stickState.steer > 0.15);
      refs.stick.classList.toggle('is-throttle', stickState.throttle > 0.15);
      refs.stick.classList.toggle('is-brake', stickState.brake > 0.15);
    }
    recomputeTouch();
  }

  function resetStick() {
    stickState.steer = 0;
    stickState.throttle = 0;
    stickState.brake = 0;
    stickState.pointer = null;
    if (refs.nub) refs.nub.style.transform = 'translate(0px, 0px)';
    if (refs.stick) refs.stick.classList.remove('is-left', 'is-right', 'is-throttle', 'is-brake');
    recomputeTouch();
  }

  if (refs.stick) {
    on(refs.stick, 'pointerdown', (e) => {
      if (stickState.pointer !== null) return;
      stickState.pointer = e.pointerId;
      try {
        refs.stick.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      refs.stick.classList.add('is-active');
      updateStick(e);
      safe('onTouch', { type: 'start', steer: touch.steer, throttle: touch.throttle, brake: touch.brake });
      e.preventDefault();
    });
    on(refs.stick, 'pointermove', (e) => {
      if (stickState.pointer !== e.pointerId) return;
      updateStick(e);
    });
    const endStick = (e) => {
      if (stickState.pointer !== e.pointerId) return;
      refs.stick.classList.remove('is-active');
      resetStick();
      safe('onTouch', { type: 'end', steer: 0, throttle: 0, brake: 0 });
    };
    on(refs.stick, 'pointerup', endStick);
    on(refs.stick, 'pointercancel', endStick);
    on(refs.stick, 'lostpointercapture', endStick);
  }

  function bindTap(btn, act) {
    if (!btn) return;
    btn.addEventListener('pointerdown', (e) => {
      if (btn.disabled) return;
      btn.classList.add('is-pressed');
      try {
        btn.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      e.preventDefault();
      safe('onAction', act);
    });
    const up = () => btn.classList.remove('is-pressed');
    btn.addEventListener('pointerup', up);
    btn.addEventListener('pointercancel', up);
    btn.addEventListener('lostpointercapture', up);
    // keyboard / assistive activation fallback
    btn.addEventListener('click', (e) => {
      if (e.detail === 0) safe('onAction', act);
    });
  }

  function bindHold(btn, down, up) {
    if (!btn) return;
    let held = false;
    const release = () => {
      if (!held) return;
      held = false;
      btn.classList.remove('is-held');
      up();
    };
    btn.addEventListener('pointerdown', (e) => {
      if (held) return;
      held = true;
      btn.classList.add('is-held');
      try {
        btn.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
      e.preventDefault();
      down();
    });
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('lostpointercapture', release);
    btn.addEventListener('click', (e) => {
      if (e.detail === 0) {
        down();
        up();
      }
    });
  }

  const actBtn = (act) => q(`[data-act="${act}"]`);
  bindTap(actBtn('kick'), 'kick');
  bindTap(actBtn('grab'), 'grab');
  bindTap(actBtn('swap'), 'swap');
  bindTap(actBtn('bank'), 'bank');
  bindTap(actBtn('camera'), 'camera');
  bindTap(actBtn('bell'), 'bell');
  bindHold(
    actBtn('boost'),
    () => {
      boostHeld = true;
      safe('onAction', 'boostStart');
    },
    () => {
      boostHeld = false;
      safe('onAction', 'boostEnd');
    },
  );
  bindHold(
    actBtn('brake'),
    () => {
      brakeHeld = true;
      recomputeTouch();
    },
    () => {
      brakeHeld = false;
      recomputeTouch();
    },
  );

  if (refs.touch) {
    on(refs.touch, 'contextmenu', (e) => e.preventDefault());
  }
  on(document, 'gesturestart', (e) => e.preventDefault(), { passive: false });
  on(document, 'selectstart', (e) => {
    const t = e.target;
    if (t instanceof Element && t.closest('.pv')) e.preventDefault();
  });

  /* --------------------------------------------------------- expose */

  prepareInitialState();

  function prepareInitialState() {
    pv.dataset.screen = 'boot';
    pv.classList.remove('hud-on');
    reflectSettings();
    fillBest();
    updateTouchVisibility();
    refreshHUD(true);
  }

  function destroy() {
    clearFocus();
    clearTimeout(bannerTimer);
    clearTimeout(flashTimer);
    for (const t of toastTimers) clearTimeout(t);
    toastTimers.clear();
    for (const off of offs.splice(0)) off();
    host.remove();
    if (window.__PV_UI__ === ui) window.__PV_UI__ = null;
  }

  const ui = {
    ready,
    showScreen,
    setHUD,
    showToast,
    showPrompt,
    hidePrompt,
    banner,
    flash,
    setTouchVisible,
    getTouchState: () => recomputeTouch(),
    setSettings,
    setBest,
    isTouch: uiIsTouch,
    // extras (harmless, handy for smoke tests)
    destroy,
    get screen() {
      return screen;
    },
    get touchVisible() {
      return pv.classList.contains('has-touch');
    },
  };

  window.__PV_UI__ = ui;
  return ui;
}

export default createUI;
