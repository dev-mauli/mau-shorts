// Paper Atlas: the COMPONENT ZOO. History told with paper cut-outs on aged parchment: every shape is cut paper
// (light edge + soft drop shadow), maps are stylized, routes are crimson, dates ride on gold ribbons.
import { ctx, setCtx, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line } from './lib.js';

export const P = {
  parch: '#E9DCBC', parchDark: '#D6C39B', ink: '#3E2C1E', sepia: '#8A6A48', crimson: '#A8322D', gold: '#C8952F',
  sea: '#9DB4B0', seaDark: '#86A09B', land: '#DCC9A0', forest: '#7E8B5A', skin: '#E3B98F', edge: '#F7EFDC',
  royal: '#3D5A80', green: '#4F6D4A', wine: '#7A2E3A', stone: '#B9A98C', stoneDark: '#9C8C70', sky: '#E7D7AE',
};
// Myth Mau is in Hindi: every label/ribbon/slip/caption uses Noto Sans Devanagari (never let Devanagari fall back)
export const DEVA = 'NotoDeva';
const SERIF = "NotoDeva, Caladea";

// ═════════════════════════ CUT PAPER ═════════════════════════
/** draw a path as a piece of cut paper: soft shadow, light paper edge, then the fill. path() builds the path. */
export function cut(path, fill, { shadow = 1, edge = 6 } = {}) {
  ctx.save();
  if (shadow) { ctx.shadowColor = 'rgba(70,45,20,0.35)'; ctx.shadowBlur = 14 * shadow; ctx.shadowOffsetX = 6 * shadow; ctx.shadowOffsetY = 9 * shadow; path(); ctx.fillStyle = fill; ctx.fill(); }
  ctx.restore();
  if (edge) { path(); ctx.strokeStyle = P.edge; ctx.lineWidth = edge; ctx.lineJoin = 'round'; ctx.stroke(); }
  path(); ctx.fillStyle = fill; ctx.fill();
}
export const P_rr = (x, y, w, h, r) => () => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };
export const P_circ = (x, y, r) => () => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); };
export const P_poly = (pts) => () => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };

/** aged parchment page: base, blotches, fibres, darker edges */
export function parchment(seed = 0) {
  ctx.fillStyle = P.parch; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 14; i++) { const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); ctx.save(); ctx.translate(rnd(i + seed) * W, rnd(i + 30 + seed) * H); ctx.scale(160 + rnd(i + 5) * 260, 120 + rnd(i + 9) * 200); g.addColorStop(0, 'rgba(160,120,70,0.13)'); g.addColorStop(1, 'rgba(160,120,70,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = 'rgba(120,90,50,0.08)'; ctx.lineWidth = 2; for (let i = 0; i < 160; i++) { const x = rnd(i * 2 + seed) * W, y = rnd(i * 3 + seed) * H; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 30 + rnd(i) * 60, y + (rnd(i + 1) - 0.5) * 10); ctx.stroke(); }
  const g = ctx.createRadialGradient(540, 960, 500, 540, 960, 1250); g.addColorStop(0, 'rgba(90,60,30,0)'); g.addColorStop(1, 'rgba(90,60,30,0.38)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
}

// ═════════════════════════ MAPS ═════════════════════════
/** an invented coastline polygon around (cx, cy) */
export function landPts(cx, cy, rx, ry, seed, n = 90) { const pts = []; for (let i = 0; i < n; i++) { const a = i / n * TAU, k = 1 + 0.18 * Math.sin(3 * a + seed) + 0.1 * Math.sin(7 * a + seed * 2) + 0.05 * Math.sin(13 * a + seed * 3); pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); } return pts; }
/** a sea-and-land map page. o = { highlight: index of land to fill crimson-edged gold (0..2), route: 0..1, labels } */
export function map(o = {}) {
  parchment(o.seed || 3);
  ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = P.sea; ctx.fillRect(60, 160, 960, 1300); ctx.restore();
  ctx.strokeStyle = 'rgba(62,44,30,0.18)'; ctx.lineWidth = 2; for (let x = 60; x <= 1020; x += 120) { ctx.beginPath(); ctx.moveTo(x, 160); ctx.lineTo(x, 1460); ctx.stroke(); } for (let y = 160; y <= 1460; y += 130) { ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(1020, y); ctx.stroke(); }
  const lands = [landPts(330, 520, 260, 300, 1.3), landPts(770, 1090, 230, 260, 4.1), landPts(820, 400, 120, 110, 2.2)];
  lands.forEach((pts, i) => cut(P_poly(pts), i === o.highlight ? P.gold : P.land, { shadow: 0.8, edge: 5 }));
  if (o.highlight != null) { P_poly(lands[o.highlight])(); ctx.strokeStyle = P.crimson; ctx.lineWidth = 8; ctx.stroke(); }
  ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.strokeRect(60, 160, 960, 1300);
  compass(900, 1340, 0.55);
  const route = [[420, 640], [560, 820], [640, 960], [720, 1040]];
  if (o.route) dashedRoute(route, o.route);
  const L = o.labels || [['OLD PORT', 420, 640], ['NEW HARBOR', 720, 1040]];
  L.forEach(([t, x, y]) => { circle(x, y, 12, P.ink); label(t, x, y - 40, 34); });
  return { route };
}
/** crimson dashed route through pts; p 0..1 draws it on; returns the head point [x, y, angle] */
export function dashedRoute(pts, p = 1) {
  const seglen = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seglen.push(l); tot += l; }
  let left = tot * clamp(p); ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); let head = [...pts[0], 0];
  for (let i = 1; i < pts.length && left > 0; i++) { const k = Math.min(1, left / seglen[i - 1]); const x = lerp(pts[i - 1][0], pts[i][0], k), y = lerp(pts[i - 1][1], pts[i][1], k); ctx.lineTo(x, y); head = [x, y, Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])]; left -= seglen[i - 1]; }
  ctx.setLineDash([22, 16]); ctx.strokeStyle = P.crimson; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke(); ctx.setLineDash([]);
  return head;
}
export function compass(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circle(0, 0, 110, 'rgba(233,220,188,0.9)'); ctx.strokeStyle = P.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 110, 0, TAU); ctx.stroke(); for (let i = 0; i < 4; i++) { ctx.save(); ctx.rotate(i * Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, -100); ctx.lineTo(18, 0); ctx.lineTo(-18, 0); ctx.closePath(); ctx.fillStyle = i ? P.ink : P.crimson; ctx.fill(); ctx.restore(); } ctx.font = `700 40px ${SERIF}`; ctx.fillStyle = P.ink; ctx.textAlign = 'center'; ctx.fillText('N', 0, -120); ctx.restore(); }
/** ink map label (small caps serif) */
export function label(text, x, y, size = 36, color = P.ink) { ctx.font = `700 ${size}px ${SERIF}`; ctx.letterSpacing = '0px'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = color; ctx.fillText(text, x, y); ctx.letterSpacing = '0px'; }

// ═════════════════════════ PEOPLE: paper cut-outs ═════════════════════════
/** a paper figure standing on (x, y). o = { h (default 640), dir, role: 'king'|'queen'|'sailor'|'scholar'|'guard'|'merchant'|'worker', walk, arm (deg raise of front arm) } */
export function figure(o) {
  const h = o.h || 640, d = o.dir || 1, s = h / 640, wk = o.walk != null ? Math.sin(o.walk) : 0;
  const R = { king: [P.wine, P.gold], queen: [P.royal, P.gold], sailor: [P.royal, P.ink], scholar: [P.green, P.ink], guard: [P.sepia, P.stoneDark], merchant: [P.wine, P.ink], worker: [P.sepia, P.ink] }[o.role || 'merchant'];
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * d, s);
  const robe = o.role === 'king' || o.role === 'queen' || o.role === 'scholar';
  // legs
  if (!robe) for (const k of [-1, 1]) cut(P_poly([[k * 22 - 18, -250], [k * 22 + 18, -250], [k * 22 + 16 + k * wk * 30, 0], [k * 22 - 16 + k * wk * 30, 0]]), P.ink, { shadow: 0.6, edge: 4 });
  // back arm
  cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(-30, -440); ctx.rotate(rad(10 - wk * 18)); ctx.roundRect(-20, 0, 40, 220, 20); ctx.restore(); }, R[0], { shadow: 0.5, edge: 4 });
  // body
  if (robe) cut(P_poly([[-70, -470], [70, -470], [120, 0], [-120, 0]]), R[0]);
  else cut(P_rr(-75, -470, 150, 240, 40), R[0]);
  rr(-75, -260, 150, 22, 6); ctx.fillStyle = R[1]; ctx.fill();                               // belt / trim
  // head
  cut(P_circ(0, -540, 66), P.skin);
  hat(o.role || 'merchant');
  // front arm (raise with o.arm)
  cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(30, -440); ctx.rotate(rad(-(o.arm || 0) - 10 + wk * 18)); ctx.roundRect(-20, 0, 40, 220, 20); ctx.restore(); }, R[0], { shadow: 0.5, edge: 4 });
  ctx.restore();
}
const rad = (dd) => dd * Math.PI / 180;
function hat(role) {
  if (role === 'king' || role === 'queen') cut(P_poly([[-60, -585], [-70, -665], [-35, -620], [0, -680], [35, -620], [70, -665], [60, -585]]), P.gold, { shadow: 0.5, edge: 4 });
  if (role === 'sailor') cut(P_poly([[-95, -590], [0, -660], [95, -590], [0, -605]]), P.ink, { shadow: 0.5, edge: 4 });
  if (role === 'guard') cut(() => { ctx.beginPath(); ctx.arc(0, -560, 76, Math.PI, TAU); ctx.lineTo(90, -555); ctx.lineTo(-90, -555); ctx.closePath(); }, P.stoneDark, { shadow: 0.5, edge: 4 });
  if (role === 'merchant') { cut(P_rr(-48, -680, 96, 90, 8), P.ink, { shadow: 0.5, edge: 4 }); cut(P_rr(-82, -598, 164, 18, 9), P.ink, { shadow: 0, edge: 4 }); }
  if (role === 'scholar') cut(P_rr(-70, -625, 140, 40, 12), P.ink, { shadow: 0.5, edge: 4 });
  if (role === 'worker') cut(() => { ctx.beginPath(); ctx.arc(0, -575, 70, Math.PI, TAU); ctx.closePath(); }, P.sepia, { shadow: 0.5, edge: 4 });
}

// ═════════════════════════ PLACES ═════════════════════════
/** stone hall with arches, crimson banners and a throne */
export function hall() {
  parchment(7); const fl = 1380;
  cut(P_rr(-40, 200, 1160, fl - 160, 0), P.stone, { shadow: 0, edge: 0 });
  for (const x of [120, 540, 960]) cut(() => { ctx.beginPath(); ctx.moveTo(x - 150, fl); ctx.lineTo(x - 150, 620); ctx.arc(x, 620, 150, Math.PI, TAU); ctx.lineTo(x + 150, fl); ctx.closePath(); }, P.stoneDark, { shadow: 0, edge: 0 });
  for (const x of [330, 750]) cut(P_poly([[x - 70, 260], [x + 70, 260], [x + 70, 820], [x, 760], [x - 70, 820]]), P.crimson);
  cut(P_rr(-40, fl, 1160, 600, 0), P.sepia, { shadow: 0, edge: 0 }); cut(P_rr(330, fl, 420, 600, 0), P.wine, { shadow: 0, edge: 0 });
  cut(P_rr(440, 900, 200, 420, 20), P.wine); cut(P_rr(420, 1180, 240, 60, 14), P.gold); cut(P_poly([[470, 900], [540, 820], [610, 900]]), P.gold);
}
/** harbor: layered paper waves, a ship, a pier */
export function harbor(t = 0, shipX = 600) {
  parchment(11); ctx.fillStyle = P.sky; ctx.fillRect(-300, -300, W + 600, 1300);
  cut(P_circ(820, 420, 90), '#EFC66A', { shadow: 0.4, edge: 5 });
  for (let i = 0; i < 4; i++) { const y = 1000 + i * 150; cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, y); for (let x = -300; x <= W + 300; x += 40) ctx.lineTo(x, y + Math.sin(x * 0.012 + t * 1.5 + i) * 24); ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, i % 2 ? P.seaDark : P.sea, { shadow: 0.7, edge: 5 }); if (i === 1) ship(shipX, 1080 + Math.sin(t * 2) * 10, 1, Math.sin(t * 1.6) * 0.04); }
  cut(P_rr(-40, 1250, 300, 40, 6), P.sepia); for (const x of [0, 120, 230]) cut(P_rr(x, 1250, 26, 300, 4), P.sepia);
}
export function ship(x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  cut(P_poly([[-260, -60], [260, -60], [200, 50], [-200, 50]]), P.sepia);
  cut(P_rr(-10, -480, 20, 430, 6), P.ink, { shadow: 0.5, edge: 3 });
  cut(P_poly([[-200, -420], [180, -420], [150, -110], [-170, -110]]), P.edge);
  cut(P_poly([[10, -500], [110, -470], [10, -440]]), P.crimson, { shadow: 0.3, edge: 3 });
  ctx.restore();
}

// ═════════════════════════ GRAPHICS ═════════════════════════
/** gold date ribbon. sc = pop scale */
export function ribbon(text, x, y, sc = 1, size = 110) {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = `700 ${size}px ${SERIF}`;
  const w = ctx.measureText(text).width + size * 1.2, h = size * 1.35;
  for (const s of [-1, 1]) cut(P_poly([[s * w / 2, -h / 2 + 30], [s * (w / 2 + 110), -h / 2 + 30], [s * (w / 2 + 70), 30], [s * (w / 2 + 110), h / 2 + 30], [s * w / 2, h / 2 + 30]]), '#A87A22', { shadow: 0.6, edge: 4 });
  cut(P_rr(-w / 2, -h / 2, w, h, 6), P.gold); ctx.fillStyle = P.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 6);
  ctx.restore();
}
/** red wax seal with an initial */
export function seal(x, y, s = 1, letter = 'R') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(() => { ctx.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, r = 90 + Math.sin(a * 9) * 7; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); }, P.crimson, { shadow: 0.7, edge: 0 }); ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.strokeStyle = '#7E2420'; ctx.lineWidth = 6; ctx.stroke(); ctx.font = `700 80px ${SERIF}`; ctx.fillStyle = '#7E2420'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(letter, 0, 6); ctx.restore(); }
/** horizontal timeline with years; p 0..1 moves the marker; active = index of the highlighted year */
export function timeline(years, x, y, w, p = 0, active = -1) {
  line([[x, y], [x + w, y]], P.ink, 8);
  years.forEach((yr, i) => { const tx = x + w * i / (years.length - 1); circle(tx, y, i === active ? 22 : 14, i === active ? P.crimson : P.ink); label(String(yr), tx, y + 60, 40, i === active ? P.crimson : P.ink); });
  const mx = x + w * clamp(p); cut(P_poly([[mx, y - 26], [mx - 26, y - 70], [mx + 26, y - 70]]), P.crimson, { shadow: 0.5, edge: 4 });
}
/** a pinned paper slip with a few words (for names, places, numbers) */
export function slip(text, x, y, sc = 1, rot = -0.03, size = 54) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `700 ${size}px ${SERIF}`; const w = ctx.measureText(text).width + 70; cut(P_rr(-w / 2, -size * 0.8, w, size * 1.6, 4), P.edge); ctx.fillStyle = P.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 4); circle(-w / 2 + 16, -size * 0.8 + 16, 9, P.crimson); ctx.restore(); }

// ═════════════════════════ CAPTION LOOK ═════════════════════════
export const CAPLOOK = { font: `800 84px ${SERIF}`, y: 1640, maxW: 940, fg: P.ink, hi: P.crimson };
/** caption on a torn paper strip */
export function captionStrip(words, x, y, sc = 1, look = CAPLOOK) {
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = look.font; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const sp = 24, ws = words.map((w) => ctx.measureText(w.txt).width), tw = ws.reduce((a, b) => a + b, 0) + sp * (words.length - 1), hw = tw / 2 + 50;
  const fit = Math.min(1, (look.maxW || 960) / (tw + 100)); ctx.scale(fit, fit);
  cut(() => { ctx.beginPath(); ctx.moveTo(-hw, -70); for (let x = -hw; x <= hw; x += 24) ctx.lineTo(x, -70 + (rnd(x) - 0.5) * 12); for (let x = hw; x >= -hw; x -= 24) ctx.lineTo(x, 70 + (rnd(x + 7) - 0.5) * 12); ctx.closePath(); }, '#F3E9D2', { shadow: 0.8, edge: 0 });
  let cx = -tw / 2; words.forEach((w, i) => { ctx.fillStyle = w.hi ? look.hi : look.fg; ctx.fillText(w.txt, cx, 6); cx += ws[i] + sp; });
  ctx.restore();
}

// ═════════════════════════════════════════════════════════════════════════════════════════════
// MYTH MAU KIT: the warm, cinematic mythic look on top of Paper Atlas (cut paper, glowing backdrops, halos).
// Grows run by run: deity figures, divine backdrops, sacred props. Keep iconography correct and dignified.
// ═════════════════════════════════════════════════════════════════════════════════════════════
export const M = {
  saffron: '#E8892B', marigold: '#F2B233', crimson: '#9E2A2B', gold: '#D4A33A', goldDeep: '#A87A22', peacock: '#1F6F8B',
  ash: '#9DB3C9', ashShade: '#7E96B0', ashDark: '#5F7894', indigo: '#1B1E45', indigo2: '#2B2E68', dusk: '#5A3A6E',
  milk: '#F4EEDC', milkShade: '#E2D6B8', milkDeep: '#CFC09A', poison: '#24183A', poisonMid: '#3E2B63', poisonGlow: '#6B4FA8',
  throat: '#2C4FA6', throatGlow: '#5C8DF0', hair: '#2A2030', hair2: '#3A2E40', skinWarm: '#E2AE86', skinWarmShade: '#C8906A',
  tiger: '#D98A2B', tigerStripe: '#3A2414', leaf: '#3F6B4A', leafLight: '#6E9A5E', rock: '#6E5A4A', rockDark: '#53433A',
  snow: '#EEF2F6', snowShade: '#C9D3DF', moon: '#F6EBC4', ganga: '#BFE3F0', lotus: '#E89AAE', lotusDeep: '#C86A86',
};
const rd = (d) => d * Math.PI / 180;
export function lerpColor(a, b, t) { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const c = (s) => Math.round(lerp((pa >> s) & 255, (pb >> s) & 255, clamp(t))); return `rgb(${c(16)},${c(8)},${c(0)})`; }

// ─────────── BACKDROPS ───────────
/** deep indigo night with cut-paper stars (top → bottom gradient). glow = warm horizon 0..1 */
export function mythSky(seed = 1, glow = 0.4, top = M.indigo, bottom = M.indigo2) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, top); g.addColorStop(0.7, bottom); g.addColorStop(1, lerpColor(bottom, M.saffron, glow)); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 46; i++) { const x = rnd(i + seed) * W, y = rnd(i + 40 + seed) * 1100, r = 2 + rnd(i * 3) * 4; ctx.globalAlpha = 0.5 + 0.5 * rnd(i + 9); star(x, y, r); } ctx.globalAlpha = 1;
  // faint paper fibres so it still reads as paper
  ctx.strokeStyle = 'rgba(255,240,210,0.04)'; ctx.lineWidth = 2; for (let i = 0; i < 120; i++) { const x = rnd(i * 2 + seed) * W, y = rnd(i * 3 + seed) * H; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 30 + rnd(i) * 60, y + (rnd(i + 1) - 0.5) * 10); ctx.stroke(); }
}
export function star(x, y, r, c = M.moon) { ctx.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr_ = k % 2 ? r * 0.4 : r * 1.6; ctx.lineTo(x + Math.cos(a) * rr_, y + Math.sin(a) * rr_); } ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
/** warm dawn/dusk sky: saffron to marigold, for holy places */
export function dawnSky(seed = 2) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3B2A5E'); g.addColorStop(0.45, '#C8603A'); g.addColorStop(0.8, M.marigold); g.addColorStop(1, '#F6D58A'); ctx.fillStyle = g; ctx.fillRect(-300, -300, W + 600, H + 600); }
/** soft radial sunburst with rays behind a divine figure. a = alpha, rot = slow turn */
export function sunburst(x, y, r, t = 0, a = 1, c1 = M.marigold, c2 = M.saffron, rays = 24) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.6); g.addColorStop(0, 'rgba(255,236,170,0.95)'); g.addColorStop(0.35, 'rgba(242,178,51,0.55)'); g.addColorStop(1, 'rgba(232,137,43,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 1.6, 0, TAU); ctx.fill();
  ctx.rotate(t * 0.08); for (let i = 0; i < rays; i++) { ctx.rotate(TAU / rays); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(r * 1.5, -r * 0.07); ctx.lineTo(r * 1.5, r * 0.07); ctx.closePath(); ctx.fillStyle = i % 2 ? 'rgba(242,178,51,0.22)' : 'rgba(255,228,160,0.18)'; ctx.fill(); }
  ctx.restore();
}
/** a flat cut-paper halo disc (prabhamandala) with a gold rim */
export function halo(x, y, r, a = 1, fill = M.marigold) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; cut(P_circ(x, y, r), fill, { shadow: 0.4, edge: 6 }); ctx.beginPath(); ctx.arc(x, y, r * 0.86, 0, TAU); ctx.strokeStyle = M.goldDeep; ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); }
/** the Ocean of Milk: layered cream waves with froth. y = top line, t = time */
export function milkOcean(t, y = 1150, tint = 0) {
  for (let i = 0; i < 4; i++) { const yy = y + i * 120, c = [M.milk, M.milkShade, M.milk, M.milkDeep][i]; cut(() => { ctx.beginPath(); ctx.moveTo(-300, H + 300); ctx.lineTo(-300, yy); for (let x = -300; x <= W + 300; x += 36) ctx.lineTo(x, yy + Math.sin(x * 0.011 + t * 1.4 + i * 1.7) * 20); ctx.lineTo(W + 300, H + 300); ctx.closePath(); }, tint ? lerpColor(c, M.poisonMid, tint) : c, { shadow: 0.5, edge: 4 });
    for (let k = 0; k < 6; k++) { const fx = ((k * 211 + i * 97 + t * 40 * (i % 2 ? 1 : -1)) % 1400) - 150; ctx.globalAlpha = 0.8; circle(fx, yy + Math.sin(fx * 0.011 + t * 1.4 + i * 1.7) * 20 - 4, 9, '#FFFFFF'); ctx.globalAlpha = 1; } }
}
/** a snowy Mount Kailash silhouette (cut paper), peak at (x, y), scale s */
export function kailash(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-900, 900], [-420, 220], [-260, 330], [0, 0], [260, 330], [420, 220], [900, 900]]), '#5C6E8A', { shadow: 0.6, edge: 5 });
  cut(P_poly([[-130, 160], [0, 0], [130, 160], [80, 210], [30, 170], [-20, 230], [-70, 180]]), M.snow, { shadow: 0, edge: 3 });
  cut(P_poly([[-470, 290], [-420, 220], [-360, 280], [-400, 300]]), M.snow, { shadow: 0, edge: 2 }); cut(P_poly([[370, 280], [420, 220], [480, 290], [430, 300]]), M.snow, { shadow: 0, edge: 2 });
  ctx.restore();
}
// ─────────── SACRED PROPS ───────────
/** Mount Mandara as the churning rod: a tall rocky, wooded cone. spin = 0..∞ moves the bands */
export function mandara(x, y, s = 1, spin = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const shape = P_poly([[-230, 0], [-170, -420], [-110, -700], [-40, -880], [0, -920], [50, -870], [120, -680], [180, -400], [240, 0]]);
  cut(shape, M.rock, { shadow: 0.8, edge: 6 });
  ctx.save(); shape(); ctx.clip(); for (let i = 0; i < 12; i++) { const yy = -900 + i * 80, off = ((spin * 160 + i * 53) % 300) - 150; ctx.fillStyle = i % 2 ? M.rockDark : M.leaf; ctx.globalAlpha = 0.55; ctx.beginPath(); ctx.ellipse(off, yy, 120, 22, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1; for (let k = 0; k < 3; k++) { const tx = ((spin * 200 + k * 170 + i * 61) % 520) - 260; cut(P_poly([[tx - 18, yy + 20], [tx, yy - 30], [tx + 18, yy + 20]]), M.leafLight, { shadow: 0, edge: 2 }); } } ctx.restore();
  ctx.restore();
}
/** Vasuki, the great serpent: a thick scaled body along pts (array of [x,y]); head at the LAST point, facing dir */
export function serpent(pts, w = 44, headDir = 1, body = M.leaf, belly = M.leafLight) {
  const path = () => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.shadowColor = 'rgba(20,10,30,0.4)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 8; path(); ctx.strokeStyle = M.edge; ctx.lineWidth = w + 10; ctx.stroke(); ctx.shadowColor = 'transparent';
  path(); ctx.strokeStyle = body; ctx.lineWidth = w; ctx.stroke();
  path(); ctx.setLineDash([w * 0.5, w * 0.5]); ctx.strokeStyle = belly; ctx.lineWidth = w * 0.35; ctx.stroke(); ctx.setLineDash([]);
  ctx.restore();
  const [hx, hy] = pts[pts.length - 1]; ctx.save(); ctx.translate(hx, hy); ctx.scale(headDir, 1);
  cut(() => { ctx.beginPath(); ctx.ellipse(10, -10, w * 1.3, w * 1.1, 0, 0, TAU); }, body, { shadow: 0.5, edge: 5 });   // hood
  cut(() => { ctx.beginPath(); ctx.ellipse(10, -10, w * 0.7, w * 0.75, 0, 0, TAU); }, belly, { shadow: 0, edge: 0 });
  cut(() => { ctx.beginPath(); ctx.ellipse(w * 0.9, -w * 0.5, w * 0.55, w * 0.35, -0.2, 0, TAU); }, body, { shadow: 0.3, edge: 3 }); // head
  circle(w * 1.05, -w * 0.62, 4, '#F2C14E'); ctx.restore();
}
/** golden kalasha (pot of amrita) with a glow */
export function kalasha(x, y, s = 1, glow = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0) sunburst(0, -120, 160, t, glow, M.marigold, M.saffron, 18);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -100, 120, 110, 0, 0, TAU); }, M.gold); cut(P_rr(-55, -250, 110, 70, 14), M.gold); cut(P_rr(-80, -268, 160, 26, 13), M.goldDeep, { shadow: 0.3, edge: 3 });
  for (const a of [-0.5, 0, 0.5]) cut(() => { ctx.beginPath(); ctx.ellipse(Math.sin(a) * 60, -300, 22, 60, a, 0, TAU); }, M.leafLight, { shadow: 0.3, edge: 3 });   // mango leaves
  cut(P_circ(0, -330, 42), '#B6874A', { shadow: 0.3, edge: 3 });                       // coconut
  ctx.beginPath(); ctx.ellipse(0, -100, 120, 30, 0, 0, Math.PI); ctx.strokeStyle = M.crimson; ctx.lineWidth = 10; ctx.stroke();
  ctx.restore();
}
/** halahala poison: a dark violet swirling cloud. r radius, a alpha */
export function poisonCloud(x, y, r, t = 0, a = 1) {
  if (a <= 0 || r <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y);
  const g = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.4); g.addColorStop(0, 'rgba(107,79,168,0.45)'); g.addColorStop(1, 'rgba(36,24,58,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * 1.4, 0, TAU); ctx.fill();
  cut(() => { ctx.beginPath(); for (let k = 0; k < 9; k++) { const an = k / 9 * TAU + t * 0.3, rr_ = r * (0.55 + 0.12 * Math.sin(k * 2.3 + t)); const cx = Math.cos(an) * r * 0.5, cy = Math.sin(an) * r * 0.42; ctx.moveTo(cx + rr_ * 0.6, cy); ctx.arc(cx, cy, rr_ * 0.6, 0, TAU); } }, M.poison, { shadow: 0.6, edge: 0 });
  ctx.strokeStyle = M.poisonGlow; ctx.lineWidth = Math.max(4, r * 0.04); ctx.lineCap = 'round';
  for (let k = 0; k < 4; k++) { ctx.beginPath(); for (let i = 0; i <= 30; i++) { const an = i / 30 * TAU * 0.8 + k * 1.6 + t * 0.9, rr_ = r * (0.12 + i / 30 * 0.5); ctx.lineTo(Math.cos(an) * rr_, Math.sin(an) * rr_ * 0.8); } ctx.stroke(); }
  ctx.restore();
}
/** a palm-leaf manuscript (pothi) with ink lines; title on a slip above it */
export function pothi(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 3; i++) cut(P_rr(-380, -60 + i * -26, 760, 120, 40), i ? '#D9B978' : '#E6C98C', { shadow: 0.6, edge: 4 }); for (let r = 0; r < 3; r++) { ctx.strokeStyle = 'rgba(62,44,30,0.6)'; ctx.lineWidth = 5; ctx.setLineDash([26, 10, 8, 10]); ctx.beginPath(); ctx.moveTo(-320, -90 + r * 28); ctx.lineTo(320, -90 + r * 28); ctx.stroke(); } ctx.setLineDash([]); circle(-200, -52, 10, M.rockDark); circle(200, -52, 10, M.rockDark); ctx.restore(); }

// ─────────── FIGURES ───────────
/** a deva or asura pulling the rope. o = { x, y (feet), h, dir, kind: 'deva'|'asura', lean 0..1, walk } */
export function being(o) {
  const h = o.h || 520, d = o.dir || 1, s = h / 640, deva = o.kind !== 'asura', wk = o.walk || 0;
  const robe = deva ? M.saffron : '#4A2E5E', trim = deva ? M.gold : M.crimson, skin = deva ? P.skin : '#A97A63';
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * d, s); ctx.rotate(rd(-(o.lean || 0) * 14));
  for (const k of [-1, 1]) cut(P_poly([[k * 22 - 18, -250], [k * 22 + 18, -250], [k * 22 + 16 + k * Math.sin(wk) * 20, 0], [k * 22 - 16 + k * Math.sin(wk) * 20, 0]]), deva ? M.goldDeep : '#2F1E3E', { shadow: 0.6, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(-30, -440); ctx.rotate(rd(-75)); ctx.roundRect(-20, 0, 40, 210, 20); ctx.restore(); }, skin, { shadow: 0.5, edge: 4 });
  cut(P_poly([[-70, -470], [70, -470], [95, -230], [-95, -230]]), robe); rr(-95, -262, 190, 24, 6); ctx.fillStyle = trim; ctx.fill();
  cut(P_poly([[-95, -240], [95, -240], [80, -120], [-80, -120]]), deva ? M.crimson : '#2F1E3E', { shadow: 0.4, edge: 4 });
  cut(P_circ(0, -540, 64), skin);
  if (deva) cut(P_poly([[-52, -590], [-46, -660], [-20, -640], [0, -700], [20, -640], [46, -660], [52, -590]]), M.gold, { shadow: 0.5, edge: 4 });
  else { cut(() => { ctx.beginPath(); ctx.arc(0, -560, 70, Math.PI, TAU); ctx.closePath(); }, '#2A1A30', { shadow: 0.4, edge: 4 }); cut(P_poly([[-50, -592], [-40, -680], [0, -720], [40, -680], [50, -592]]), '#4A3A5E', { shadow: 0.4, edge: 4 }); circle(0, -640, 12, M.crimson); }
  circle(30, -545, 6, P.ink);
  cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(30, -440); ctx.rotate(rd(-80)); ctx.roundRect(-20, 0, 40, 220, 20); ctx.restore(); }, skin, { shadow: 0.5, edge: 4 });
  ctx.restore();
}
/** Shiva (dignified, simple face). o = { x, y (base of seat / feet), s (scale; 1 ≈ 1000 px tall seated), seated (default true),
 *  throat 0..1 (blue), glow 0..1 (throat glow), palm 0..1 (right hand lifts from abhaya to the lips), eyes 'closed'|'open',
 *  trishul (default true), ganga (default true), snake (default true), poisonInPalm 0..1 } */
export function shiva(o) {
  const s = o.s || 1, th = o.throat || 0, palm = clamp(o.palm || 0), t = o.t || 0;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s);
  const skin = M.ash, shade = M.ashShade;
  // trishul with damru, planted beside him
  if (o.trishul !== false) { ctx.save(); ctx.translate(300, 0);
    cut(P_rr(-11, -1120, 22, 1120, 8), '#8A6A48', { shadow: 0.6, edge: 4 });
    cut(() => { ctx.beginPath(); ctx.moveTo(-110, -1180); ctx.quadraticCurveTo(-100, -1080, 0, -1060); ctx.quadraticCurveTo(100, -1080, 110, -1180); ctx.lineTo(90, -1180); ctx.quadraticCurveTo(80, -1100, 14, -1092); ctx.lineTo(14, -1250); ctx.lineTo(0, -1290); ctx.lineTo(-14, -1250); ctx.lineTo(-14, -1092); ctx.quadraticCurveTo(-80, -1100, -90, -1180); ctx.closePath(); }, '#C9CED6', { shadow: 0.6, edge: 4 });
    cut(P_poly([[-110, -1180], [-125, -1225], [-90, -1185]]), '#C9CED6', { shadow: 0, edge: 3 }); cut(P_poly([[110, -1180], [125, -1225], [90, -1185]]), '#C9CED6', { shadow: 0, edge: 3 });
    // damru: two drums joined at the waist, tied with a cord
    ctx.save(); ctx.translate(0, -1000); cut(P_poly([[-46, -56], [46, -56], [0, 0]]), M.saffron, { shadow: 0.4, edge: 3 }); cut(P_poly([[-46, 56], [46, 56], [0, 0]]), M.saffron, { shadow: 0.4, edge: 3 }); rr(-46, -62, 92, 12, 4); ctx.fillStyle = M.crimson; ctx.fill(); rr(-46, 50, 92, 12, 4); ctx.fill(); line([[0, 0], [-60, 30]], M.crimson, 5); circle(-64, 34, 8, M.gold); ctx.restore();
    ctx.restore(); }
  // flowing locks behind the shoulders
  cut(() => { ctx.beginPath(); ctx.moveTo(-70, -690); ctx.bezierCurveTo(-150, -660, -150, -520, -175, -430); ctx.quadraticCurveTo(-150, -445, -130, -420); ctx.quadraticCurveTo(-115, -450, -95, -430); ctx.lineTo(-70, -520); ctx.lineTo(70, -520); ctx.lineTo(95, -430); ctx.quadraticCurveTo(115, -450, 130, -420); ctx.quadraticCurveTo(150, -445, 175, -430); ctx.bezierCurveTo(150, -520, 150, -660, 70, -690); ctx.closePath(); }, M.hair, { shadow: 0.5, edge: 4 });
  if (o.seated !== false) {
    // crossed legs (padmasana) on a tiger skin
    cut(() => { ctx.beginPath(); ctx.ellipse(0, -10, 330, 40, 0, 0, TAU); }, M.tiger, { shadow: 0.6, edge: 5 });
    for (let i = -4; i <= 4; i++) { ctx.fillStyle = M.tigerStripe; ctx.beginPath(); ctx.ellipse(i * 70, -10, 10, 30, 0.3, 0, TAU); ctx.fill(); }
    cut(() => { ctx.beginPath(); ctx.ellipse(0, -100, 270, 95, 0, 0, TAU); }, shade, { shadow: 0.6, edge: 5 });
    cut(() => { ctx.beginPath(); ctx.ellipse(-20, -120, 220, 70, -0.05, 0, TAU); }, skin, { shadow: 0.3, edge: 4 });
    cut(P_poly([[-150, -190], [150, -190], [190, -110], [-190, -110]]), M.tiger, { shadow: 0.4, edge: 4 });             // tiger-skin wrap
    for (let i = -2; i <= 2; i++) { ctx.fillStyle = M.tigerStripe; ctx.beginPath(); ctx.ellipse(i * 60, -150, 8, 24, 0.3, 0, TAU); ctx.fill(); }
  }
  // torso
  cut(P_poly([[-150, -470], [150, -470], [120, -190], [-120, -190]]), skin);
  ctx.fillStyle = shade; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(0, -420); ctx.lineTo(0, -230); ctx.lineWidth = 4; ctx.strokeStyle = shade; ctx.stroke(); ctx.globalAlpha = 1;
  // left arm resting on the knee, jnana mudra
  cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(-140, -450); ctx.rotate(rd(18)); ctx.roundRect(-26, 0, 52, 260, 26); ctx.restore(); }, skin, { shadow: 0.5, edge: 4 });
  cut(P_circ(-205, -185, 34), skin, { shadow: 0.4, edge: 4 });
  // rudraksha mala
  for (let i = 0; i <= 14; i++) { const a = Math.PI * (0.15 + 0.7 * i / 14); circle(Math.cos(a) * 110, -470 + Math.sin(a) * 150, 9, '#6B3A22'); }
  // neck + throat (turns blue with th, glows with o.glow)
  const g = o.glow || 0;
  if (g > 0) { const gg = ctx.createRadialGradient(0, -490, 0, 0, -490, 140); gg.addColorStop(0, `rgba(92,141,240,${0.75 * g})`); gg.addColorStop(1, 'rgba(92,141,240,0)'); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, -490, 140, 0, TAU); ctx.fill(); }
  cut(P_rr(-46, -545, 92, 95, 20), lerpColor(skin, M.throat, th), { shadow: 0.3, edge: 4 });
  if (th > 0.3) { ctx.globalAlpha = (th - 0.3) * 0.8; ctx.strokeStyle = M.throatGlow; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -500, 22, 0.2, Math.PI - 0.2); ctx.stroke(); ctx.globalAlpha = 1; }
  // serpent draped over the shoulders like a garland (below the throat), hood raised at the right shoulder
  if (o.snake !== false) { ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-135, -462); ctx.quadraticCurveTo(0, -330, 112, -470); ctx.strokeStyle = M.edge; ctx.lineWidth = 26; ctx.stroke(); ctx.strokeStyle = M.leaf; ctx.lineWidth = 18; ctx.stroke(); ctx.setLineDash([8, 10]); ctx.strokeStyle = M.leafLight; ctx.lineWidth = 6; ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    cut(() => { ctx.beginPath(); ctx.ellipse(118, -505, 30, 42, 0.15, 0, TAU); }, M.leaf, { shadow: 0.4, edge: 4 }); cut(() => { ctx.beginPath(); ctx.ellipse(118, -503, 14, 26, 0.15, 0, TAU); }, M.leafLight, { shadow: 0, edge: 0 }); circle(110, -530, 4, '#F2C14E'); circle(128, -528, 4, '#F2C14E'); }
  // head
  cut(P_circ(0, -610, 88), skin);
  ctx.fillStyle = M.hair; ctx.beginPath(); ctx.arc(0, -620, 90, Math.PI * 1.05, Math.PI * 1.95); ctx.lineTo(60, -660); ctx.quadraticCurveTo(0, -690, -60, -660); ctx.closePath(); ctx.fill();
  // tripundra (three ash lines) + third eye
  ctx.strokeStyle = '#F4F1EA'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-40, -652 + i * 10); ctx.lineTo(40, -652 + i * 10); ctx.stroke(); }
  ctx.fillStyle = M.crimson; ctx.beginPath(); ctx.ellipse(0, -646, 6, 14, 0, 0, TAU); ctx.fill();
  // face: calm eyes, brows, nose, gentle smile
  ctx.strokeStyle = M.hair; ctx.lineWidth = 5;
  for (const k of [-1, 1]) { ctx.beginPath(); if (o.eyes === 'open') { ctx.ellipse(k * 32, -608, 14, 8, 0, 0, TAU); ctx.fillStyle = '#F7F2E6'; ctx.fill(); ctx.stroke(); circle(k * 32, -608, 5, M.hair); } else { ctx.arc(k * 32, -612, 15, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); } ctx.beginPath(); ctx.arc(k * 32, -618, 22, 1.2 * Math.PI, 1.8 * Math.PI); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(0, -600); ctx.lineTo(-6, -575); ctx.lineTo(4, -572); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -572, 20, 0.2 * Math.PI, 0.8 * Math.PI); ctx.strokeStyle = '#7A4A5A'; ctx.stroke();
  // gold earrings
  for (const k of [-1, 1]) cut(P_circ(k * 88, -585, 14), M.gold, { shadow: 0.3, edge: 3 });
  // jata: tall top-knot, crescent moon, Ganga
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -742, 60, 62, 0, 0, TAU); ctx.ellipse(0, -808, 42, 44, 0, 0, TAU); }, M.hair, { shadow: 0.5, edge: 4 });
  ctx.strokeStyle = M.hair2; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(0, -755 + i * 18, 44 - i * 4, 1.1 * Math.PI, 1.9 * Math.PI); ctx.stroke(); }
  cut(() => { ctx.beginPath(); ctx.arc(-52, -770, 40, rd(110), rd(290)); ctx.arc(-36, -776, 32, rd(290), rd(110), true); ctx.closePath(); }, M.moon, { shadow: 0.4, edge: 3 });
  if (o.ganga !== false) { ctx.save(); ctx.strokeStyle = M.ganga; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(26, -840); for (let i = 0; i <= 12; i++) ctx.lineTo(26 + i * 9 + Math.sin(i * 0.9 + t * 4) * 6, -840 - i * 12); ctx.stroke(); circle(26 + 108, -984, 9, M.ganga); ctx.restore(); }
  // right arm: abhaya (blessing) → lifts the cupped palm to the lips with palm
  const ang = lerp(-150, -200, palm), hx = 140 + Math.cos(rd(ang + 90)) * 0, len = lerp(250, 270, palm);
  ctx.save(); ctx.translate(140, -450); ctx.rotate(rd(lerp(-20, 52, palm)));
  cut(P_rr(-26, -10, 52, 190, 26), skin, { shadow: 0.5, edge: 4 }); ctx.translate(0, 170); ctx.rotate(rd(lerp(-150, -227.5, palm)));
  cut(P_rr(-24, -10, 48, 170, 24), skin, { shadow: 0.5, edge: 4 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, 175, 40, 46, 0, 0, TAU); }, skin, { shadow: 0.4, edge: 4 });
  if (o.poisonInPalm > 0) poisonCloud(0, 205, 46 * o.poisonInPalm, t, 1);
  ctx.restore();
  ctx.restore();
}
/** Parvati, standing, in a crimson sari with gold border. o = { x, y (feet), h, dir, reach 0..1 (front arm reaches to Shiva's throat) } */
export function parvati(o) {
  const h = o.h || 900, s = h / 900, d = o.dir || 1, skin = M.skinWarm;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * d, s);
  cut(P_poly([[-90, -620], [90, -620], [170, 0], [-170, 0]]), M.crimson);                 // sari
  cut(P_poly([[150, -20], [170, 0], [-170, 0], [-150, -20]]), M.gold, { shadow: 0, edge: 2 });
  cut(P_poly([[-90, -620], [40, -620], [120, -300], [60, -280]]), M.saffron, { shadow: 0.4, edge: 4 });   // pallu over the shoulder
  cut(P_rr(-80, -660, 160, 70, 26), M.marigold, { shadow: 0.3, edge: 4 });                // blouse
  cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(-70, -640); ctx.rotate(rd(12)); ctx.roundRect(-20, 0, 40, 300, 20); ctx.restore(); }, skin, { shadow: 0.5, edge: 4 });
  cut(P_rr(-26, -700, 52, 50, 14), skin, { shadow: 0.3, edge: 3 });
  for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.2 + 0.6 * i / 10); circle(Math.cos(a) * 60, -690 + Math.sin(a) * 60, 7, M.gold); }
  cut(() => { ctx.beginPath(); ctx.ellipse(-30, -770, 80, 86, 0, 0, TAU); }, M.hair, { shadow: 0.5, edge: 4 });   // hair behind
  cut(P_circ(0, -770, 72), skin);
  ctx.fillStyle = M.hair; ctx.beginPath(); ctx.arc(0, -780, 74, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(0, -800, -72, -790); ctx.fill();
  cut(P_circ(-70, -800, 40), M.hair, { shadow: 0.3, edge: 3 }); for (let i = 0; i < 5; i++) circle(-70 + Math.cos(i * 1.25) * 40, -800 + Math.sin(i * 1.25) * 40, 8, '#F6F1E4');     // bun with jasmine
  cut(P_poly([[-44, -836], [-30, -880], [0, -900], [30, -880], [44, -836]]), M.gold, { shadow: 0.4, edge: 3 });   // small crown
  circle(0, -800, 8, M.crimson);                                                           // bindi
  ctx.strokeStyle = M.hair; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 26, -768, 12, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(0, -740, 14, 0.2 * Math.PI, 0.8 * Math.PI); ctx.strokeStyle = '#9A4A50'; ctx.stroke();
  for (const k of [-1, 1]) circle(k * 70, -755, 9, M.gold);
  // front arm reaching
  ctx.save(); ctx.translate(70, -640); ctx.rotate(rd(lerp(-10, -58, clamp(o.reach || 0)))); cut(P_rr(-20, 0, 40, 290, 20), skin, { shadow: 0.5, edge: 4 }); for (let i = 0; i < 3; i++) { rr(-22, 220 + i * 14, 44, 8, 4); ctx.fillStyle = M.gold; ctx.fill(); } cut(P_circ(0, 300, 30), skin, { shadow: 0.3, edge: 3 }); ctx.restore();
  ctx.restore();
}

// ═════════════════════════════════════════════════════════════════════════════════════════════
// MYTH MAU KIT, run 2 (Nachiketa, Katha Upanishad): a boy, a rishi, cows, Yama, the gate of Yamaloka,
// havan kund, diya, horse, palace, gold coins. Dignified simple faces; no fear imagery on deities.
// ═════════════════════════════════════════════════════════════════════════════════════════════
Object.assign(M, { yama: '#3E5577', yamaShade: '#31445F', yamaRobe: '#7A1F2B', stoneNight: '#2A2D52', stoneNight2: '#363A66', beard: '#EDE6D8', cowOld: '#B7AC9C', cowOldShade: '#958A7B', earth: '#5A4232', earthDark: '#43301F' });
function face(cx, cy, r, mood = 'calm', ink = M.hair) {
  ctx.save(); ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineWidth = Math.max(3, r * 0.07); ctx.lineCap = 'round';
  for (const k of [-1, 1]) {
    if (mood === 'closed') { ctx.beginPath(); ctx.arc(cx + k * r * 0.36, cy - r * 0.02, r * 0.16, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
    else circle(cx + k * r * 0.36, cy - r * 0.05, r * 0.085, ink);
    ctx.beginPath();
    if (mood === 'angry') { ctx.moveTo(cx + k * r * 0.55, cy - r * 0.34); ctx.lineTo(cx + k * r * 0.16, cy - r * 0.2); }
    else if (mood === 'ask') { ctx.moveTo(cx + k * r * 0.56, cy - r * 0.26); ctx.quadraticCurveTo(cx + k * r * 0.36, cy - r * 0.44, cx + k * r * 0.16, cy - r * 0.3); }
    else { ctx.arc(cx + k * r * 0.36, cy - r * 0.14, r * 0.2, 1.25 * Math.PI, 1.75 * Math.PI); }
    ctx.stroke();
  }
  ctx.beginPath();
  if (mood === 'angry') { ctx.moveTo(cx - r * 0.2, cy + r * 0.42); ctx.quadraticCurveTo(cx, cy + r * 0.32, cx + r * 0.2, cy + r * 0.42); }
  else if (mood === 'ask') { ctx.arc(cx, cy + r * 0.4, r * 0.1, 0, TAU); }
  else { ctx.arc(cx, cy + r * 0.22, r * 0.24, 0.22 * Math.PI, 0.78 * Math.PI); }
  ctx.strokeStyle = '#7A4A40'; ctx.stroke(); ctx.restore();
}
/** Nachiketa: a young boy in a saffron dhoti, sacred thread, small shikha. o = { x, y (feet), h (default 520), dir,
 *  arm (deg the front arm lifts), seated, namaste, walk (phase), mood 'calm'|'ask'|'closed', glow 0..1 (light in the chest) } */
export function boy(o) {
  const h = o.h || 520, s = h / 640, d = o.dir || 1, skin = M.skinWarm, wk = o.walk != null ? Math.sin(o.walk) : 0, t = o.t || 0;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * d, s);
  if (o.seated) {
    cut(() => { ctx.beginPath(); ctx.ellipse(0, -60, 190, 62, 0, 0, TAU); }, M.saffron, { shadow: 0.6, edge: 5 });
    cut(() => { ctx.beginPath(); ctx.ellipse(-120, -40, 46, 26, 0, 0, TAU); ctx.ellipse(120, -40, 46, 26, 0, 0, TAU); }, skin, { shadow: 0.3, edge: 3 });
    ctx.translate(0, 170);
  } else {
    for (const k of [-1, 1]) cut(P_poly([[k * 26 - 18, -230], [k * 26 + 18, -230], [k * 26 + 15 + k * wk * 26, 0], [k * 26 - 15 + k * wk * 26, 0]]), skin, { shadow: 0.5, edge: 4 });
    cut(P_poly([[-88, -330], [88, -330], [100, -150], [30, -120], [0, -170], [-30, -120], [-100, -150]]), M.saffron);
    rr(-88, -338, 176, 22, 8); ctx.fillStyle = M.crimson; ctx.fill();
  }
  // back arm
  if (!o.namaste) cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(-62, -450); ctx.rotate(rd(12 - wk * 16)); ctx.roundRect(-17, 0, 34, 190, 17); ctx.restore(); }, skin, { shadow: 0.5, edge: 4 });
  // torso
  cut(P_rr(-78, -480, 156, 160, 36), skin);
  ctx.strokeStyle = '#F7F2E6'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-50, -478); ctx.lineTo(62, -330); ctx.stroke();   // sacred thread
  if (o.seated) cut(P_rr(-86, -350, 172, 66, 22), M.saffron, { shadow: 0.3, edge: 4 });   // dhoti waist joins the torso to the lap
  if ((o.glow || 0) > 0) { sunburst(0, -400, 90, t, o.glow, M.marigold, M.saffron, 14); cut(() => { ctx.beginPath(); ctx.moveTo(0, -440 - 30 * o.glow); ctx.quadraticCurveTo(22, -405, 0, -385); ctx.quadraticCurveTo(-22, -405, 0, -440 - 30 * o.glow); }, '#FFE9A8', { shadow: 0, edge: 2 }); }
  // neck + head
  cut(P_rr(-20, -515, 40, 46, 12), skin, { shadow: 0.2, edge: 3 });
  cut(P_circ(0, -575, 70), skin);
  ctx.fillStyle = M.hair; ctx.beginPath(); ctx.arc(0, -585, 72, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(10, -610, -72, -590); ctx.fill();
  cut(() => { ctx.beginPath(); ctx.moveTo(-28, -650); ctx.quadraticCurveTo(-70, -700, -40, -730); ctx.quadraticCurveTo(-30, -690, -8, -652); ctx.closePath(); }, M.hair, { shadow: 0.3, edge: 3 });   // shikha
  ctx.fillStyle = M.crimson; ctx.beginPath(); ctx.ellipse(0, -610, 4, 10, 0, 0, TAU); ctx.fill();   // tilak
  face(10, -568, 60, o.mood || 'calm');
  // front arm
  if (o.namaste) { for (const k of [-1, 1]) { cut(P_poly([[k * 62, -470], [k * 92, -460], [k * 84, -350], [k * 56, -352]]), skin, { shadow: 0.4, edge: 4 }); cut(P_poly([[k * 84, -362], [k * 60, -340], [k * 8, -392], [k * 18, -418]]), skin, { shadow: 0.4, edge: 4 }); } cut(P_poly([[-14, -380], [14, -380], [10, -470], [0, -482], [-10, -470]]), skin, { shadow: 0.3, edge: 3 }); }
  else cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(58, -450); ctx.rotate(rd(-(o.arm || 0) - 12 + wk * 16)); ctx.roundRect(-17, 0, 34, 190, 17); ctx.restore(); }, skin, { shadow: 0.5, edge: 4 });
  ctx.restore();
}
/** a rishi: long saffron robe, white beard, top-knot, rudraksha. o = { x, y (feet), h (default 820), dir, arm (deg), mood, pointing } */
export function rishi(o) {
  const h = o.h || 820, s = h / 820, d = o.dir || 1, skin = '#D7A27C';
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * d, s);
  cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(-80, -600); ctx.rotate(rd(10)); ctx.roundRect(-24, 0, 48, 280, 24); ctx.restore(); }, M.saffron, { shadow: 0.5, edge: 4 });
  cut(P_poly([[-100, -620], [100, -620], [150, 0], [-150, 0]]), M.saffron);
  cut(P_poly([[-100, -620], [10, -620], [120, -200], [70, -180]]), '#F4EEDC', { shadow: 0.4, edge: 4 });     // white angavastram
  rr(-150, -20, 300, 20, 6); ctx.fillStyle = M.crimson; ctx.fill();
  for (let i = 0; i <= 12; i++) { const a = Math.PI * (0.18 + 0.64 * i / 12); circle(Math.cos(a) * 80, -640 + Math.sin(a) * 120, 8, '#6B3A22'); }
  cut(P_rr(-26, -670, 52, 50, 14), skin, { shadow: 0.3, edge: 3 });
  cut(P_circ(0, -730, 78), skin);
  // beard
  cut(() => { ctx.beginPath(); ctx.moveTo(-66, -720); ctx.quadraticCurveTo(-70, -600, 0, -560); ctx.quadraticCurveTo(70, -600, 66, -720); ctx.quadraticCurveTo(0, -680, -66, -720); ctx.closePath(); }, M.beard, { shadow: 0.3, edge: 3 });
  // hair + top knot
  ctx.fillStyle = '#CFC8BC'; ctx.beginPath(); ctx.arc(0, -742, 80, Math.PI * 1.02, Math.PI * 1.98); ctx.quadraticCurveTo(0, -770, -80, -752); ctx.fill();
  cut(P_circ(0, -830, 36), '#CFC8BC', { shadow: 0.3, edge: 3 });
  ctx.strokeStyle = '#F4F1EA'; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-36, -778 + i * 9); ctx.lineTo(36, -778 + i * 9); ctx.stroke(); }
  face(8, -735, 66, o.mood || 'calm', '#3A2E28');
  // front arm
  ctx.save(); ctx.translate(80, -600); ctx.rotate(rd(-(o.arm || 0) - 8)); cut(P_rr(-24, 0, 48, 290, 24), M.saffron, { shadow: 0.5, edge: 4 }); cut(P_circ(0, 300, 28), skin, { shadow: 0.3, edge: 3 }); if (o.pointing) cut(P_rr(-8, 300, 16, 60, 8), skin, { shadow: 0, edge: 2 }); ctx.restore();
  ctx.restore();
}
/** a cow in profile (cut paper). old = thin, grey, ribs and a bowed head. dir faces right by default */
export function cow(x, y, s = 1, dir = 1, old = 1, walk = 0) {
  const body = lerpColor('#E9DFCC', M.cowOld, old), shade = lerpColor('#CDBFA6', M.cowOldShade, old), wk = Math.sin(walk);
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  for (const [lx, ph] of [[-120, 0], [-80, 1], [90, 1], [130, 0]]) cut(P_rr(lx - 12 + (ph ? wk : -wk) * 14, -170, 24, 170, 10), shade, { shadow: 0.4, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-170, -270); ctx.quadraticCurveTo(-190, -200, -150, -160); ctx.lineTo(160, -160 - old * 0); ctx.quadraticCurveTo(200, -210, 170, -280); ctx.quadraticCurveTo(0, -300 + old * 25, -170, -270); ctx.closePath(); }, body, { shadow: 0.6, edge: 5 });
  ctx.strokeStyle = 'rgba(62,44,30,0.4)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < 4 * old; i++) { ctx.beginPath(); ctx.moveTo(-40 + i * 34, -260); ctx.quadraticCurveTo(-30 + i * 34, -210, -40 + i * 34, -175); ctx.stroke(); }
  cut(() => { ctx.beginPath(); ctx.moveTo(-175, -255); ctx.quadraticCurveTo(-230, -230, -225, -140); ctx.lineTo(-215, -140); ctx.quadraticCurveTo(-215, -220, -170, -240); }, shade, { shadow: 0, edge: 2 });   // tail
  ctx.save(); ctx.translate(170, -265); ctx.rotate(rd(20 + old * 18));
  cut(P_rr(-10, -30, 120, 60, 26), body, { shadow: 0.4, edge: 4 }); cut(P_poly([[10, -28], [-12, -70], [22, -34]]), '#E6DCC4', { shadow: 0, edge: 2 }); circle(70, -8, 6, P.ink); ell(112, 4, 14, 18, '#C9A08A');
  ctx.restore(); ctx.restore();
}
/** the gate of Yamaloka: dark stone arch with gold trim; open 0..1 swings the doors, light pours out */
export function yamaGate(x, y, s = 1, open = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (open > 0) sunburst(0, -420, 320, t, open, M.marigold, M.saffron, 20);
  cut(() => { ctx.beginPath(); ctx.moveTo(-420, 0); ctx.lineTo(-420, -620); ctx.arc(0, -620, 420, Math.PI, TAU); ctx.lineTo(420, 0); ctx.lineTo(280, 0); ctx.lineTo(280, -600); ctx.arc(0, -600, 280, 0, Math.PI, true); ctx.lineTo(-280, 0); ctx.closePath(); }, M.stoneNight2, { shadow: 0.8, edge: 6 });
  ctx.strokeStyle = M.gold; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, -620, 380, Math.PI, TAU); ctx.stroke();
  for (let i = 0; i < 9; i++) { const a = Math.PI + i / 8 * Math.PI; circle(Math.cos(a) * 350, -620 + Math.sin(a) * 350, 10, M.gold); }
  cut(P_circ(0, -1010, 40), M.gold, { shadow: 0.4, edge: 4 });
  // doors
  const dw = 280 * (1 - open);
  const inner = () => { ctx.beginPath(); ctx.moveTo(-280, 0); ctx.lineTo(-280, -600); ctx.arc(0, -600, 280, Math.PI, TAU); ctx.lineTo(280, 0); ctx.closePath(); };
  ctx.save(); inner(); ctx.clip(); ctx.fillStyle = open > 0 ? `rgba(255,226,150,${0.25 + 0.6 * open})` : '#14122E'; ctx.fillRect(-300, -900, 600, 900);
  for (const k of [-1, 1]) { cut(P_rr(k > 0 ? 280 - dw : -280, -900, dw, 900, 0), '#4A2E2A', { shadow: 0.5, edge: 0 }); for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) circle(k > 0 ? 280 - dw * (0.3 + c * 0.4) : -280 + dw * (0.3 + c * 0.4), -720 + r * 170, 9, M.goldDeep); }
  ctx.restore(); ctx.restore();
}
/** Yama, lord of dharma and death: dark blue-grey skin, crimson robe, tall gold crown, mace (gada) and noose (pasha).
 *  Calm and dignified, never frightening. o = { x, y (feet), h (default 1000), dir, seated, bless 0..1 (raises the right hand) } */
export function yama(o) {
  const h = o.h || 1000, s = h / 1000, d = o.dir || 1, skin = M.yama;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * d, s);
  // mace in the left hand (behind)
  ctx.save(); ctx.translate(-235, -560); cut(P_rr(-12, 0, 24, 560, 8), M.goldDeep, { shadow: 0.5, edge: 4 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -60, 70, 90, 0, 0, TAU); }, M.gold, { shadow: 0.5, edge: 5 }); ctx.strokeStyle = M.goldDeep; ctx.lineWidth = 6; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.ellipse(0, -60, 70 - Math.abs(i) * 30, 90, 0, Math.PI * 0.5, Math.PI * 1.5, i > 0); ctx.stroke(); } cut(P_circ(0, -160, 16), M.gold, { shadow: 0.2, edge: 3 }); ctx.restore();
  cut(() => { ctx.beginPath(); ctx.save(); ctx.translate(-120, -700); ctx.rotate(rd(42)); ctx.roundRect(-30, 0, 60, 190, 30); ctx.restore(); }, skin, { shadow: 0.5, edge: 4 });
  cut(P_circ(-237, -545, 34), skin, { shadow: 0.3, edge: 3 });
  // robe
  cut(P_poly([[-130, -720], [130, -720], [200, 0], [-200, 0]]), M.yamaRobe);
  cut(P_poly([[200, -20], [200, 0], [-200, 0], [-200, -20]]), M.gold, { shadow: 0, edge: 2 });
  cut(P_poly([[-130, -720], [130, -720], [110, -460], [-110, -460]]), skin, { shadow: 0.3, edge: 4 });
  cut(P_poly([[-125, -470], [125, -470], [130, -430], [-130, -430]]), M.gold, { shadow: 0.3, edge: 3 });
  for (let i = 0; i <= 14; i++) { const a = Math.PI * (0.15 + 0.7 * i / 14); circle(Math.cos(a) * 110, -720 + Math.sin(a) * 150, 9, M.gold); }
  // noose (pasha) at the right hip
  ctx.strokeStyle = M.goldDeep; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(150, -330, 46, 56, 0.2, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(150, -386); ctx.lineTo(140, -440); ctx.stroke();
  // head
  cut(P_rr(-32, -790, 64, 80, 18), skin, { shadow: 0.3, edge: 3 });
  cut(P_circ(0, -860, 90), skin);
  ctx.fillStyle = '#1E2438'; ctx.beginPath(); ctx.moveTo(-40, -812); ctx.quadraticCurveTo(0, -800, 40, -812); ctx.quadraticCurveTo(0, -790, -40, -812); ctx.fill();   // moustache
  face(0, -865, 80, 'calm', '#151A2A');
  ctx.fillStyle = M.marigold; ctx.beginPath(); ctx.ellipse(0, -920, 5, 12, 0, 0, TAU); ctx.fill();
  for (const k of [-1, 1]) cut(P_circ(k * 90, -840, 16), M.gold, { shadow: 0.3, edge: 3 });
  // tall crown (mukuta)
  cut(P_poly([[-92, -930], [-80, -1030], [-40, -1000], [0, -1120], [40, -1000], [80, -1030], [92, -930]]), M.gold, { shadow: 0.5, edge: 4 });
  cut(P_rr(-96, -950, 192, 34, 10), M.goldDeep, { shadow: 0.3, edge: 3 }); circle(0, -1040, 16, M.crimson);
  // right hand: blessing (abhaya) lifts with bless
  ctx.save(); ctx.translate(120, -700); ctx.rotate(rd(lerp(-12, -150, clamp(o.bless || 0))));
  cut(P_rr(-30, 0, 60, 240, 30), skin, { shadow: 0.5, edge: 4 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, 260, 36, 44, 0, 0, TAU); }, skin, { shadow: 0.3, edge: 3 });
  ctx.restore();
  ctx.restore();
}
/** square brick havan kund with a fire. s scale, f fire 0..1 */
export function havan(x, y, s = 1, t = 0, f = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (f > 0) { sunburst(0, -150, 170, t, 0.5 * f, M.marigold, M.saffron, 14); for (const [w, hh, c, k] of [[90, 260, M.crimson, 0], [66, 200, M.saffron, 1], [36, 130, '#F6D58A', 2]]) cut(() => { const sc = f * (1 + 0.06 * Math.sin(t * 9 + k)); ctx.beginPath(); ctx.moveTo(-w, -40); ctx.quadraticCurveTo(-w * 1.1, -40 - hh * 0.5 * sc, Math.sin(t * 6 + k) * 10, -40 - hh * sc); ctx.quadraticCurveTo(w * 1.1, -40 - hh * 0.5 * sc, w, -40); ctx.closePath(); }, c, { shadow: 0.3, edge: 3 }); }
  cut(P_poly([[-170, -60], [170, -60], [140, 0], [-140, 0]]), '#A8503E', { shadow: 0.6, edge: 5 });
  ctx.strokeStyle = 'rgba(62,30,20,0.5)'; ctx.lineWidth = 4; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 45, -60); ctx.lineTo(i * 40, 0); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(-155, -30); ctx.lineTo(155, -30); ctx.stroke();
  ctx.restore();
}
/** a clay diya; lit 0..1 grows the flame, glow adds a soft burst */
export function diya(x, y, s = 1, t = 0, lit = 1, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow > 0) sunburst(0, -70, 110, t, glow, M.marigold, M.saffron, 16);
  if (lit > 0) { const fl = lit * (1 + 0.08 * Math.sin(t * 10 + x)); cut(() => { ctx.beginPath(); ctx.moveTo(-22, -30); ctx.quadraticCurveTo(-26, -70 * fl, 0, -120 * fl); ctx.quadraticCurveTo(26, -70 * fl, 22, -30); ctx.closePath(); }, M.saffron, { shadow: 0, edge: 3 }); cut(() => { ctx.beginPath(); ctx.moveTo(-11, -32); ctx.quadraticCurveTo(-12, -60 * fl, 0, -84 * fl); ctx.quadraticCurveTo(12, -60 * fl, 11, -32); ctx.closePath(); }, '#FFE9A8', { shadow: 0, edge: 0 }); }
  cut(() => { ctx.beginPath(); ctx.moveTo(-90, -40); ctx.quadraticCurveTo(-80, 10, 0, 12); ctx.quadraticCurveTo(80, 10, 90, -40); ctx.lineTo(120, -50); ctx.lineTo(60, -40); ctx.closePath(); }, '#B4603A', { shadow: 0.5, edge: 4 });
  ctx.restore();
}
/** cut-paper horse in profile (royal, with a saddle cloth) */
export function horse(x, y, s = 1, dir = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); const c = '#F4EEDC', sh = '#D9CFBB';
  for (const [lx, k] of [[-110, 0], [-70, 1], [90, 1], [130, 0]]) cut(P_rr(lx - 13, -200, 26, 200, 10), sh, { shadow: 0.4, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(10, -250, 170, 75, 0, 0, TAU); }, c, { shadow: 0.6, edge: 5 });
  cut(P_poly([[120, -290], [160, -300], [250, -430], [215, -460], [130, -330]]), c, { shadow: 0.4, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.ellipse(250, -430, 70, 32, 0.5, 0, TAU); }, c, { shadow: 0.4, edge: 4 });
  cut(P_poly([[200, -470], [214, -510], [226, -462]]), c, { shadow: 0, edge: 2 }); circle(250, -446, 6, P.ink);
  cut(P_poly([[130, -300], [210, -470], [180, -480], [110, -320]]), M.hair, { shadow: 0.2, edge: 2 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-155, -270); ctx.quadraticCurveTo(-230, -230, -200, -120); ctx.quadraticCurveTo(-180, -200, -150, -230); }, M.hair, { shadow: 0, edge: 2 });
  cut(P_rr(-60, -330, 120, 100, 12), M.crimson, { shadow: 0.3, edge: 3 }); rr(-60, -244, 120, 14, 4); ctx.fillStyle = M.gold; ctx.fill();
  ctx.restore();
}
/** a small palace with three domes and a flag */
export function palace(x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_rr(-260, -260, 520, 260, 6), '#E6C98C'); for (const [dx, r, hh] of [[-170, 70, 300], [0, 110, 380], [170, 70, 300]]) { cut(P_rr(dx - r, -hh, r * 2, hh - 250, 4), '#E6C98C'); cut(() => { ctx.beginPath(); ctx.moveTo(dx - r, -hh); ctx.quadraticCurveTo(dx - r, -hh - r * 1.3, dx, -hh - r * 1.6); ctx.quadraticCurveTo(dx + r, -hh - r * 1.3, dx + r, -hh); ctx.closePath(); }, M.gold); }
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-200 + i * 100 - 26, 0); ctx.lineTo(-200 + i * 100 - 26, -110); ctx.arc(-200 + i * 100, -110, 26, Math.PI, TAU); ctx.lineTo(-200 + i * 100 + 26, 0); ctx.closePath(); ctx.fillStyle = M.goldDeep; ctx.fill(); }
  cut(P_rr(-4, -660, 8, 120, 3), P.ink, { shadow: 0, edge: 2 }); cut(P_poly([[4, -660], [90 + Math.sin(t * 4) * 8, -635], [4, -610]]), M.saffron, { shadow: 0.2, edge: 2 });
  ctx.restore();
}
/** a heap of gold coins */
export function coins(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 16; i++) { const row = i < 7 ? 0 : i < 12 ? 1 : i < 15 ? 2 : 3, n = [7, 5, 3, 1][row], k = i - [0, 7, 12, 15][row]; const cx = (k - (n - 1) / 2) * 62, cy = -24 - row * 40; cut(() => { ctx.beginPath(); ctx.ellipse(cx, cy, 40, 22, 0, 0, TAU); }, i % 3 ? M.gold : M.marigold, { shadow: 0.3, edge: 3 }); ctx.strokeStyle = M.goldDeep; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(cx, cy, 26, 13, 0, 0, TAU); ctx.stroke(); }
  ctx.restore();
}
/** a crescent moon (cut paper) */
export function moon(x, y, r, c = M.moon) { cut(() => { ctx.beginPath(); ctx.arc(x, y, r, rd(110), rd(290)); ctx.arc(x + r * 0.4, y - r * 0.15, r * 0.8, rd(290), rd(110), true); ctx.closePath(); }, c, { shadow: 0.4, edge: 3 }); }
/** a question mark in a cut-paper bubble (pure shape, no font) */
export function askBubble(x, y, sc = 1) {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  cut(P_circ(0, 0, 60), '#F3E9D2', { shadow: 0.5, edge: 4 }); cut(P_poly([[-14, 50], [-30, 86], [12, 56]]), '#F3E9D2', { shadow: 0, edge: 0 });
  ctx.strokeStyle = M.crimson; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -14, 20, Math.PI * 1.05, Math.PI * 2.35); ctx.lineTo(0, 16); ctx.stroke(); circle(0, 36, 7, M.crimson);
  ctx.restore();
}

// ─────────── RUN 3 (Barbarik / Khatu Shyam) ───────────
Object.assign(M, { krishna: '#2F6FA0', krishnaShade: '#255A85', pitambar: '#F2C230', peepal: '#4E7D46', peepalLight: '#79A65E', bark: '#6B4A33', shyam: '#3C4A78', armour: '#B8862C', warriorRobe: '#8E2433' });
/** a straight arrow (cut paper), tip at (x, y) pointing along angle a. glow 0..1 adds a gold aura */
export function arrow(x, y, a = 0, s = 1, glow = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
  if (glow > 0) sunburst(-20, 0, 70, t, glow * 0.8, M.marigold, M.saffron, 10);
  cut(P_rr(-260, -6, 240, 12, 6), M.bark, { shadow: 0.4, edge: 3 });
  cut(P_poly([[0, 0], [-46, -20], [-36, 0], [-46, 20]]), M.gold, { shadow: 0.4, edge: 3 });
  for (const k of [-1, 1]) cut(P_poly([[-230, 0], [-270, k * 26], [-300, k * 26], [-262, 0]]), M.crimson, { shadow: 0.2, edge: 2 });
  ctx.restore();
}
/** Barbarik: a young warrior (dignified), crimson dhoti, gold armour band and crown-band, quiver with three arrows.
 *  o = { x, y (feet), h (default 900), dir, draw 0..1 (raises the bow and pulls), namaste, glow 0..1, t, arrows (how many in the quiver, default 3), mood } */
export function warrior(o) {
  const h = o.h || 900, s = h / 900, d = o.dir || 1, skin = M.skinWarm, t = o.t || 0, dr = clamp(o.draw || 0);
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * d, s);
  if ((o.glow || 0) > 0) sunburst(0, -520, 420, t, o.glow);
  // quiver on the back with arrows
  ctx.save(); ctx.translate(-70, -700); ctx.rotate(rd(-18));
  const n = o.arrows == null ? 3 : o.arrows;
  for (let i = 0; i < n; i++) { cut(P_rr(-30 + i * 22, -110, 8, 120, 3), M.bark, { shadow: 0, edge: 2 }); cut(P_poly([[-26 + i * 22, -150], [-36 + i * 22, -110], [-16 + i * 22, -110]]), M.gold, { shadow: 0.2, edge: 2 }); }
  cut(P_rr(-50, -20, 90, 300, 20), M.rockDark, { shadow: 0.5, edge: 4 }); rr(-50, 20, 90, 14, 4); ctx.fillStyle = M.gold; ctx.fill();
  ctx.restore();
  // legs
  for (const k of [-1, 1]) cut(P_poly([[k * 34 - 22, -300], [k * 34 + 22, -300], [k * 34 + 20, 0], [k * 34 - 20, 0]]), skin, { shadow: 0.5, edge: 4 });
  // dhoti
  cut(P_poly([[-110, -470], [110, -470], [130, -220], [40, -180], [0, -240], [-40, -180], [-130, -220]]), o.robe || M.warriorRobe);
  rr(-112, -480, 224, 30, 8); ctx.fillStyle = M.gold; ctx.fill();
  // back arm (bow arm when drawing)
  if (!o.namaste && o.wheel == null) { ctx.save(); ctx.translate(-80, -720); ctx.rotate(rd(lerp(10, -80, dr))); cut(P_rr(-22, 0, 44, 230, 22), skin, { shadow: 0.5, edge: 4 }); ctx.restore(); }
  // torso + armour
  cut(P_rr(-100, -760, 200, 300, 50), skin);
  cut(P_poly([[-100, -640], [100, -640], [96, -500], [-96, -500]]), M.armour, { shadow: 0.4, edge: 4 });
  ctx.strokeStyle = M.goldDeep; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-90, -610 + i * 40); ctx.lineTo(90, -610 + i * 40); ctx.stroke(); }
  ctx.strokeStyle = M.rockDark; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-90, -750); ctx.lineTo(80, -500); ctx.stroke();   // quiver strap
  for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.2 + 0.6 * i / 10); circle(Math.cos(a) * 80, -770 + Math.sin(a) * 70, 8, M.gold); }
  // head
  cut(P_rr(-26, -800, 52, 50, 14), skin, { shadow: 0.2, edge: 3 });
  cut(P_circ(0, -870, 84), skin);
  ctx.fillStyle = M.hair; ctx.beginPath(); ctx.arc(0, -880, 88, Math.PI * 1.0, Math.PI * 2.0); ctx.quadraticCurveTo(20, -905, -88, -870); ctx.fill();
  cut(() => { ctx.beginPath(); ctx.moveTo(-88, -880); ctx.quadraticCurveTo(-120, -800, -96, -760); ctx.lineTo(-70, -800); ctx.closePath(); }, M.hair, { shadow: 0.2, edge: 2 });
  cut(P_rr(-90, -948, 180, 30, 10), M.gold, { shadow: 0.3, edge: 3 }); cut(P_poly([[-24, -946], [0, -1000], [24, -946]]), M.gold, { shadow: 0.3, edge: 3 }); circle(0, -965, 9, M.crimson);
  ctx.fillStyle = M.crimson; ctx.beginPath(); ctx.ellipse(0, -912, 5, 12, 0, 0, TAU); ctx.fill();
  face(12, -862, 72, o.mood || 'calm');
  // front arm + bow
  if (o.wheel != null) {
    // run 5: both arms lift a chariot wheel overhead (Abhimanyu). wheel 0..1 = low (in front) → overhead
    const wp = clamp(o.wheel), A = rd(lerp(25, 158, wp)), L_ = 270;
    const hands = [[-80 - Math.sin(A) * L_, -720 + Math.cos(A) * L_], [80 + Math.sin(A) * L_, -720 + Math.cos(A) * L_]];
    const wy = lerp(-560, -1160, wp);
    rathWheel(0, wy, lerp(150, 200, wp), (o.t || 0) * 0.3);
    limb([[-80, -720], hands[0]], 44, skin); limb([[80, -720], hands[1]], 44, skin);
    for (const hp of hands) cut(P_circ(hp[0], hp[1], 26), skin, { shadow: 0.3, edge: 3 });
  } else if (o.namaste) {
    for (const k of [-1, 1]) { cut(P_poly([[k * 88, -740], [k * 120, -720], [k * 106, -590], [k * 76, -594]]), skin, { shadow: 0.4, edge: 4 }); cut(P_poly([[k * 106, -604], [k * 80, -580], [k * 10, -640], [k * 22, -668]]), skin, { shadow: 0.4, edge: 4 }); }
    cut(P_poly([[-16, -630], [16, -630], [12, -730], [0, -744], [-12, -730]]), skin, { shadow: 0.3, edge: 3 });
  } else {
    ctx.save(); ctx.translate(80, -720); ctx.rotate(rd(lerp(-12, -88, dr)));
    cut(P_rr(-22, 0, 44, 250, 22), skin, { shadow: 0.5, edge: 4 }); cut(P_circ(0, 262, 26), skin, { shadow: 0.3, edge: 3 });
    // bow held in the front hand (vertical in hand space)
    ctx.save(); ctx.translate(0, 262); ctx.rotate(rd(90));
    ctx.strokeStyle = M.bark; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-10, -240); ctx.quadraticCurveTo(110, 0, -10, 240); ctx.stroke();
    ctx.strokeStyle = M.gold; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-10, -240); ctx.quadraticCurveTo(110, 0, -10, 240); ctx.stroke();
    const pull = -10 - 120 * dr; ctx.strokeStyle = '#F4EEDC'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-10, -240); ctx.lineTo(pull, 0); ctx.lineTo(-10, 240); ctx.stroke();
    if (dr > 0.05) arrow(60, 0, 0, 0.9, o.arrowGlow || 0, t);
    ctx.restore(); ctx.restore();
  }
  ctx.restore();
}
/** Shri Krishna: peacock-blue skin, yellow pitambar, gold crown with a peacock feather, flute. o = { x, y (feet), h (default 1000), dir, flute 0..1 (to the lips), glow 0..1, t } */
export function krishna(o) {
  const h = o.h || 1000, s = h / 1000, d = o.dir || 1, skin = M.krishna, t = o.t || 0, fl = clamp(o.flute || 0);
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s * d, s);
  if ((o.glow || 0) > 0) { sunburst(0, -700, 420, t, o.glow); halo(0, -880, 170, o.glow * 0.9); }
  for (const k of [-1, 1]) cut(P_poly([[k * 34 - 22, -300], [k * 34 + 22, -300], [k * 34 + 20, 0], [k * 34 - 20, 0]]), skin, { shadow: 0.5, edge: 4 });
  cut(P_poly([[-110, -480], [110, -480], [140, -190], [40, -150], [0, -220], [-40, -150], [-140, -190]]), M.pitambar);
  rr(-112, -490, 224, 28, 8); ctx.fillStyle = M.crimson; ctx.fill();
  ctx.save(); ctx.translate(-80, -720); ctx.rotate(rd(lerp(12, -60, fl))); cut(P_rr(-22, 0, 44, 230, 22), skin, { shadow: 0.5, edge: 4 }); ctx.restore();
  cut(P_rr(-100, -770, 200, 300, 50), skin);
  // vaijayanti garland
  for (let i = 0; i <= 16; i++) { const a = Math.PI * (0.12 + 0.76 * i / 16); circle(Math.cos(a) * 92, -780 + Math.sin(a) * 230, 12, i % 2 ? M.marigold : M.lotus); }
  cut(P_rr(-26, -810, 52, 50, 14), skin, { shadow: 0.2, edge: 3 });
  cut(P_circ(0, -880, 84), skin);
  ctx.fillStyle = M.hair; ctx.beginPath(); ctx.arc(0, -888, 88, Math.PI * 1.0, Math.PI * 2.0); ctx.quadraticCurveTo(20, -915, -88, -878); ctx.fill();
  for (const k of [-1, 1]) cut(P_circ(k * 86, -850, 14), M.gold, { shadow: 0.3, edge: 3 });
  // crown + peacock feather
  cut(P_poly([[-80, -940], [-70, -1010], [-36, -985], [0, -1040], [36, -985], [70, -1010], [80, -940]]), M.gold, { shadow: 0.4, edge: 4 });
  ctx.save(); ctx.translate(40, -1010); ctx.rotate(rd(18));
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -80, 30, 80, 0, 0, TAU); }, M.leaf, { shadow: 0.3, edge: 3 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -110, 20, 30, 0, 0, TAU); }, M.peacock, { shadow: 0, edge: 2 }); circle(0, -110, 10, '#1B2B5A'); circle(0, -112, 4, M.marigold);
  ctx.restore();
  ctx.fillStyle = '#FFF4D8'; ctx.beginPath(); ctx.moveTo(-10, -950); ctx.lineTo(0, -905); ctx.lineTo(10, -950); ctx.fill();   // urdhva pundra tilak
  ctx.fillStyle = M.crimson; ctx.beginPath(); ctx.ellipse(0, -930, 3, 14, 0, 0, TAU); ctx.fill();
  face(12, -870, 72, o.mood || 'calm', '#14213A');
  // front arm + flute
  ctx.save(); ctx.translate(80, -730); ctx.rotate(rd(lerp(-10, -120, fl)));
  cut(P_rr(-22, 0, 44, 230, 22), skin, { shadow: 0.5, edge: 4 }); cut(P_circ(0, 242, 26), skin, { shadow: 0.3, edge: 3 });
  ctx.restore();
  ctx.save(); ctx.translate(lerp(150, 60, fl), lerp(-470, -830, fl)); ctx.rotate(rd(lerp(70, 8, fl)));
  cut(P_rr(-150, -10, 300, 20, 10), M.goldDeep, { shadow: 0.4, edge: 3 }); for (let i = 0; i < 5; i++) circle(-90 + i * 40, 0, 4, M.hair);
  ctx.restore();
  ctx.restore();
}
/** heart-shaped peepal leaf with a drip tip, centred at (x, y), size r, rotation a. hole 0..1 shows the arrow hole */
export function peepalLeaf(x, y, r, a = 0, fill = M.peepal, hole = 0, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a);
  if (glow > 0) { ctx.globalAlpha = glow; circle(0, 0, r * 1.5, 'rgba(242,178,51,0.45)'); ctx.globalAlpha = 1; }
  cut(() => { ctx.beginPath(); ctx.moveTo(0, -r * 0.7); ctx.bezierCurveTo(r * 0.6, -r * 1.3, r * 1.25, -r * 0.3, 0, r * 1.0); ctx.lineTo(0, r * 1.5); ctx.lineTo(0, r * 1.0); ctx.bezierCurveTo(-r * 1.25, -r * 0.3, -r * 0.6, -r * 1.3, 0, -r * 0.7); ctx.closePath(); }, fill, { shadow: 0.3, edge: Math.max(2, r * 0.06) });
  ctx.strokeStyle = 'rgba(30,50,25,0.45)'; ctx.lineWidth = Math.max(2, r * 0.05); ctx.beginPath(); ctx.moveTo(0, -r * 0.6); ctx.lineTo(0, r * 1.2); ctx.stroke();
  if (hole > 0) { circle(0, -r * 0.05, r * 0.2 * hole, '#2A1B12'); ctx.strokeStyle = M.gold; ctx.lineWidth = Math.max(2, r * 0.05); ctx.beginPath(); ctx.arc(0, -r * 0.05, r * 0.2 * hole + 3, 0, TAU); ctx.stroke(); }
  ctx.restore();
}
/** a peepal tree: trunk + canopy of heart leaves. holes 0..1 = fraction of leaves pierced (in leaf order). Returns leaf positions. */
export function peepalTree(x, y, s = 1, holes = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-60, 0], [60, 0], [40, -380], [120, -560], [90, -580], [20, -430], [-10, -620], [-50, -610], [-30, -420], [-110, -540], [-140, -520], [-50, -360]]), M.bark, { shadow: 0.6, edge: 5 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -760, 430, 330, 0, 0, TAU); }, '#3E6638', { shadow: 0.6, edge: 6 });
  const N = 34, pts = [];
  for (let i = 0; i < N; i++) { const a = rnd(i + 3) * TAU, rr_ = Math.sqrt(rnd(i + 11)) * 0.92; pts.push([Math.cos(a) * 400 * rr_, -760 + Math.sin(a) * 300 * rr_, rd(-30 + rnd(i + 7) * 60 + Math.sin(t * 2 + i) * 4)]); }
  pts.sort((p, q) => p[1] - q[1]);
  pts.forEach((p, i) => peepalLeaf(p[0], p[1], 38, p[2], i % 3 ? M.peepal : M.peepalLight, (i / N) < holes ? 1 : 0));
  ctx.restore();
  return pts.map((p) => [x + p[0] * s, y + p[1] * s]);
}
/** a gold balance scale (tarazu); tilt -1..1 (positive = right pan down) */
export function balance(x, y, s = 1, tilt = 0, leftCol = M.saffron, rightCol = M.crimson) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(P_poly([[-120, 0], [120, 0], [70, -40], [-70, -40]]), M.goldDeep, { shadow: 0.6, edge: 4 });
  cut(P_rr(-14, -520, 28, 490, 8), M.gold, { shadow: 0.5, edge: 4 }); cut(P_circ(0, -530, 30), M.gold, { shadow: 0.4, edge: 4 });
  const a = rd(tilt * 16);
  ctx.save(); ctx.translate(0, -520); ctx.rotate(a); cut(P_rr(-340, -12, 680, 24, 10), M.gold, { shadow: 0.5, edge: 4 }); ctx.restore();
  for (const k of [-1, 1]) {
    const px = Math.cos(a) * 320 * k, py = -520 + Math.sin(a) * 320 * k;
    ctx.strokeStyle = M.goldDeep; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 110, py + 240); ctx.moveTo(px, py); ctx.lineTo(px + 110, py + 240); ctx.stroke();
    cut(() => { ctx.beginPath(); ctx.moveTo(px - 140, py + 240); ctx.quadraticCurveTo(px, py + 330, px + 140, py + 240); ctx.closePath(); }, M.gold, { shadow: 0.5, edge: 4 });
    // a small army banner standing in each pan
    const c = k < 0 ? leftCol : rightCol; cut(P_rr(px - 6, py + 120, 12, 130, 4), M.bark, { shadow: 0.2, edge: 2 }); cut(P_poly([[px + 6, py + 120], [px + 90, py + 145], [px + 6, py + 175]]), c, { shadow: 0.3, edge: 3 });
  }
  ctx.restore();
}
/** a row of army banners + chariot wheels on the horizon (no fighting). col = flag colour, n = count, dir = which way flags fly */
export function army(x, y, w, s = 1, col = M.saffron, n = 7, dir = 1, t = 0) {
  for (let i = 0; i < n; i++) {
    const bx = x + (i / (n - 1) - 0.5) * w, by = y + (i % 2) * 26 * s, hh = (150 + (i % 3) * 40) * s;
    cut(P_rr(bx - 5 * s, by - hh, 10 * s, hh, 3), M.bark, { shadow: 0.3, edge: 2 });
    cut(() => { ctx.beginPath(); ctx.moveTo(bx, by - hh); ctx.quadraticCurveTo(bx + dir * 50 * s, by - hh + 10 * s + Math.sin(t * 4 + i) * 6 * s, bx + dir * 95 * s, by - hh + 22 * s); ctx.lineTo(bx, by - hh + 50 * s); ctx.closePath(); }, col, { shadow: 0.3, edge: 3 });
    if (i % 2 === 0) { ctx.strokeStyle = M.rockDark; ctx.lineWidth = 6 * s; ctx.beginPath(); ctx.arc(bx + 30 * s, by - 20 * s, 26 * s, 0, TAU); ctx.stroke(); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; ctx.beginPath(); ctx.moveTo(bx + 30 * s + Math.cos(a) * 26 * s, by - 20 * s + Math.sin(a) * 26 * s); ctx.lineTo(bx + 30 * s - Math.cos(a) * 26 * s, by - 20 * s - Math.sin(a) * 26 * s); ctx.stroke(); } }
  }
}
/** the worshipped form of Shyam (Barbarik's sheesh) as seen at Khatu shrines: a calm dark-blue face, large eyes,
 *  gold mukut with peacock feathers, marigold garland, in a halo. Dignified, never gory. */
export function shyam(x, y, s = 1, t = 0, glow = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  sunburst(0, 0, 330, t, glow); halo(0, -10, 250, 0.95);
  // garland of marigolds around the face (below)
  for (let i = 0; i <= 18; i++) { const a = Math.PI * (0.05 + 0.9 * i / 18); circle(Math.cos(a) * 190, 30 + Math.sin(a) * 160, 22, i % 2 ? M.marigold : M.saffron); }
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 150, 170, 0, 0, TAU); }, M.shyam, { shadow: 0.5, edge: 6 });
  // eyes: large, calm, white with dark pupils
  for (const k of [-1, 1]) { cut(() => { ctx.beginPath(); ctx.ellipse(k * 58, -10, 42, 24, 0, 0, TAU); }, '#F7F2E6', { shadow: 0, edge: 2 }); circle(k * 58, -8, 15, '#141A2E'); ctx.strokeStyle = '#141A2E'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(k * 58, -10, 42, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); }
  ctx.fillStyle = '#141A2E'; ctx.beginPath(); ctx.moveTo(-60, 78); ctx.quadraticCurveTo(0, 60, 60, 78); ctx.quadraticCurveTo(0, 92, -60, 78); ctx.fill();   // moustache
  ctx.strokeStyle = '#141A2E'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 90, 26, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.fillStyle = M.marigold; ctx.beginPath(); ctx.moveTo(-14, -60); ctx.lineTo(0, -130); ctx.lineTo(14, -60); ctx.fill(); ctx.fillStyle = M.crimson; ctx.beginPath(); ctx.ellipse(0, -80, 5, 18, 0, 0, TAU); ctx.fill();
  for (const k of [-1, 1]) cut(P_circ(k * 150, 20, 20), M.gold, { shadow: 0.3, edge: 3 });
  // mukut
  cut(P_poly([[-150, -110], [-140, -230], [-80, -190], [-40, -280], [0, -220], [40, -280], [80, -190], [140, -230], [150, -110]]), M.gold, { shadow: 0.5, edge: 5 });
  cut(P_rr(-156, -130, 312, 40, 12), M.goldDeep, { shadow: 0.3, edge: 3 }); for (let i = -2; i <= 2; i++) circle(i * 56, -110, 10, i % 2 ? M.crimson : M.peacock);
  for (const k of [-1, 0, 1]) { ctx.save(); ctx.translate(k * 70, -260); ctx.rotate(rd(k * 20)); cut(() => { ctx.beginPath(); ctx.ellipse(0, -60, 22, 60, 0, 0, TAU); }, M.leaf, { shadow: 0.2, edge: 2 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -84, 14, 20, 0, 0, TAU); }, M.peacock, { shadow: 0, edge: 2 }); circle(0, -84, 6, '#1B2B5A'); ctx.restore(); }
  ctx.restore();
}
/** a crimson ∞ loop drawn on with p 0..1 (an endless war) */
export function infinity(x, y, s = 1, p = 1, col = M.crimson) {
  if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const N = 120, pts = []; for (let i = 0; i <= N * p; i++) { const a = i / N * TAU; const d = 1 + Math.sin(a) ** 2; pts.push([200 * Math.cos(a) / d, 200 * Math.sin(a) * Math.cos(a) / d]); }
  ctx.strokeStyle = P.edge; ctx.lineWidth = 46; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 32; ctx.stroke();
  ctx.restore();
}
/** a round cut-paper medallion with a name (family tree) */
export function medallion(x, y, r, name, fill = M.saffron, sc = 1, size = 56) {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  cut(P_circ(0, 0, r), M.gold, { shadow: 0.6, edge: 6 }); cut(P_circ(0, 0, r * 0.84), fill, { shadow: 0, edge: 3 });
  ctx.font = `800 ${size}px ${SERIF}`; ctx.fillStyle = '#FFF4D8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(name, 0, 6);
  ctx.restore();
}
/** a gada (mace) icon */
export function gada(x, y, s = 1, a = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s); cut(P_rr(-10, -20, 20, 260, 8), M.goldDeep, { shadow: 0.4, edge: 3 }); cut(() => { ctx.beginPath(); ctx.ellipse(0, -80, 62, 80, 0, 0, TAU); }, M.gold, { shadow: 0.5, edge: 4 }); ctx.strokeStyle = M.goldDeep; ctx.lineWidth = 5; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.ellipse(0, -80, 62 - Math.abs(i) * 26, 80, 0, Math.PI * 0.5, Math.PI * 1.5, i > 0); ctx.stroke(); } cut(P_circ(0, -170, 14), M.gold, { shadow: 0.2, edge: 3 }); ctx.restore(); }
/** a rolling hill silhouette with its top at (x, y) */
export function hill(x, y, w, col = '#4A3A5E') { cut(() => { ctx.beginPath(); ctx.moveTo(x - w, H + 300); ctx.quadraticCurveTo(x - w * 0.45, y, x, y); ctx.quadraticCurveTo(x + w * 0.45, y, x + w, H + 300); ctx.closePath(); }, col, { shadow: 0.6, edge: 5 }); }

// ═════════════════════════════════════════════════════════════════════════════════════════════
// MYTH MAU KIT, run 4 (Ardhanarishvara, Shiva Purana): offscreen layers (silhouette / half reveals), limb, lotus,
// splitHalo, Ardhanarishvara (right half Shiva = viewer's LEFT, left half Parvati = viewer's RIGHT), Brahma (four heads,
// three shown; four arms: pothi, akshamala, kamandalu, abhaya; seated on a lotus), bird.
// ═════════════════════════════════════════════════════════════════════════════════════════════
Object.assign(M, { brahma: '#D9A066', brahmaShade: '#BF8650', kohl: '#2A2030', brass: '#C9962E', nightWater: '#2B3F7A', nightWater2: '#1D2B5C' });
let _LA = null, _LB = null;
const _mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
/** draw fn() into an offscreen layer with the CURRENT transform (camera etc.). Then composite it with layerPut(). Don't nest. */
export function layerDraw(fn) {
  const main = ctx, T = main.getTransform(); if (!_LA) { _LA = _mk(); _LB = _mk(); }
  const lc = _LA.getContext('2d'); lc.setTransform(1, 0, 0, 1, 0, 0); lc.globalAlpha = 1; lc.globalCompositeOperation = 'source-over'; lc.clearRect(0, 0, W, H); lc.setTransform(T); lc.letterSpacing = '0px';
  setCtx(lc); try { fn(); } finally { setCtx(main); }
}
/** composite the last layerDraw: a alpha, tint colour + tintA (silhouette), clip [x0, y0, x1, y1] in world coords */
export function layerPut({ a = 1, tint = null, tintA = 0, clip = null } = {}) {
  if (a <= 0 || !_LA) return; let src = _LA;
  if (tint && tintA > 0) { const bc = _LB.getContext('2d'); bc.setTransform(1, 0, 0, 1, 0, 0); bc.globalCompositeOperation = 'source-over'; bc.globalAlpha = 1; bc.clearRect(0, 0, W, H); bc.drawImage(_LA, 0, 0); bc.globalCompositeOperation = 'source-atop'; bc.globalAlpha = clamp(tintA); bc.fillStyle = tint; bc.fillRect(0, 0, W, H); bc.globalCompositeOperation = 'source-over'; bc.globalAlpha = 1; src = _LB; }
  ctx.save(); if (clip) { ctx.beginPath(); ctx.rect(clip[0], clip[1], clip[2] - clip[0], clip[3] - clip[1]); ctx.clip(); }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha *= a; ctx.drawImage(src, 0, 0); ctx.restore();
}
/** a cut-paper limb along pts (shoulder → elbow → hand), width w */
export function limb(pts, w, col, sh = 0.5) {
  const path = () => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (sh) { ctx.shadowColor = 'rgba(40,25,20,0.35)'; ctx.shadowBlur = 12 * sh; ctx.shadowOffsetX = 5 * sh; ctx.shadowOffsetY = 8 * sh; path(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); ctx.shadowColor = 'transparent'; }
  path(); ctx.strokeStyle = P.edge; ctx.lineWidth = w + 8; ctx.stroke(); path(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); ctx.restore();
}
/** a lotus: open 0..1 (0 = closed bud), spread = fan width */
export function lotus(x, y, s = 1, open = 1, spread = 0.32, col = M.lotus, deep = M.lotusDeep) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 6, 150 * (0.5 + spread), 30, 0, 0, TAU); }, M.leaf, { shadow: 0.5, edge: 4 });
  const petal = (a, len, w, c) => cut(() => { ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-w, -len * 0.5, 0, -len); ctx.quadraticCurveTo(w, -len * 0.5, 0, 0); ctx.restore(); }, c, { shadow: 0.3, edge: 3 });
  const o = clamp(open);
  for (let i = -3; i <= 3; i++) petal(i * spread * o, 150, 50, deep);
  for (let i = -2; i <= 2; i++) petal((i + 0.5 * Math.sign(i)) * spread * 0.8 * o, 118, 46, col);
  if (o > 0.4) circle(0, -40, 18 * o, M.marigold);
  ctx.restore();
}
/** halo split down the middle: left half cl, right half cr, gold rim */
export function splitHalo(x, y, r, a = 1, cl = M.ash, cr = M.crimson) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; cut(P_circ(x, y, r), M.gold, { shadow: 0.4, edge: 6 });
  ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.86, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); ctx.fillStyle = cl; ctx.fill();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.86, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fillStyle = cr; ctx.fill();
  line([[x, y - r * 0.86], [x, y + r * 0.86]], M.gold, 6); ctx.restore();
}
/** Ardhanarishvara, standing on (x, y) feet. h = figure height (≈ head-top; trishul rises ~20% higher). o.t time.
 *  Viewer's LEFT half = Shiva (ash skin, jata + crescent moon + Ganga, third eye, blue throat, serpent, tiger skin, trishul with damru);
 *  viewer's RIGHT half = Parvati (warm skin, crown, kohl eye, earring, marigold blouse, crimson sari, bangles, lotus). */
export function ardhanari(o) {
  const h = o.h || 1100, s = h / 1100, t = o.t || 0, ash = M.ash, ashS = M.ashShade, warm = M.skinWarm;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s);
  const Lh = (fn) => { ctx.save(); ctx.beginPath(); ctx.rect(-3000, -3000, 3000, 6000); ctx.clip(); fn(); ctx.restore(); };
  const Rh = (fn) => { ctx.save(); ctx.beginPath(); ctx.rect(0, -3000, 3000, 6000); ctx.clip(); fn(); ctx.restore(); };
  // hair behind: Shiva's locks (left), Parvati's long braid (right)
  Lh(() => cut(() => { ctx.beginPath(); ctx.moveTo(0, -1060); ctx.bezierCurveTo(-120, -1050, -150, -900, -190, -800); ctx.quadraticCurveTo(-160, -810, -150, -785); ctx.quadraticCurveTo(-130, -815, -110, -795); ctx.lineTo(-60, -860); ctx.lineTo(0, -860); ctx.closePath(); }, M.hair, { shadow: 0.5, edge: 4 }));
  Rh(() => cut(() => { ctx.beginPath(); ctx.moveTo(0, -1060); ctx.bezierCurveTo(110, -1060, 140, -950, 130, -860); ctx.quadraticCurveTo(150, -760, 120, -680); ctx.lineTo(95, -690); ctx.quadraticCurveTo(110, -780, 70, -860); ctx.lineTo(0, -860); ctx.closePath(); }, M.hair, { shadow: 0.5, edge: 4 }));
  // trishul with damru (held by Shiva's raised hand)
  ctx.save(); ctx.translate(-270, -40);
  cut(P_rr(-11, -1120, 22, 1120, 8), '#8A6A48', { shadow: 0.6, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.moveTo(-110, -1180); ctx.quadraticCurveTo(-100, -1080, 0, -1060); ctx.quadraticCurveTo(100, -1080, 110, -1180); ctx.lineTo(90, -1180); ctx.quadraticCurveTo(80, -1100, 14, -1092); ctx.lineTo(14, -1250); ctx.lineTo(0, -1290); ctx.lineTo(-14, -1250); ctx.lineTo(-14, -1092); ctx.quadraticCurveTo(-80, -1100, -90, -1180); ctx.closePath(); }, '#C9CED6', { shadow: 0.6, edge: 4 });
  cut(P_poly([[-110, -1180], [-125, -1225], [-90, -1185]]), '#C9CED6', { shadow: 0, edge: 3 }); cut(P_poly([[110, -1180], [125, -1225], [90, -1185]]), '#C9CED6', { shadow: 0, edge: 3 });
  ctx.save(); ctx.translate(0, -985); cut(P_poly([[-42, -52], [42, -52], [0, 0]]), M.saffron, { shadow: 0.4, edge: 3 }); cut(P_poly([[-42, 52], [42, 52], [0, 0]]), M.saffron, { shadow: 0.4, edge: 3 }); rr(-42, -58, 84, 12, 4); ctx.fillStyle = M.crimson; ctx.fill(); rr(-42, 46, 84, 12, 4); ctx.fill(); line([[0, 0], [-56, 28]], M.crimson, 5); circle(-60, 32, 8, M.gold); ctx.restore();
  ctx.restore();
  // legs / feet: Shiva's ash leg (left); Parvati's foot under the sari (right)
  cut(P_poly([[-25, -480], [-105, -480], [-118, -20], [-58, -20]]), ash, { shadow: 0.5, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.ellipse(-100, -14, 52, 20, 0, 0, TAU); }, ash, { shadow: 0.4, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.ellipse(92, -12, 48, 18, 0, 0, TAU); }, warm, { shadow: 0.4, edge: 4 });
  // lower garments: tiger skin (left), crimson sari with gold border (right)
  Lh(() => { cut(P_poly([[0, -600], [-138, -600], [-160, -340], [-120, -320], [-90, -345], [-55, -318], [-20, -340], [0, -330]]), M.tiger, { shadow: 0.5, edge: 4 }); for (let i = 0; i < 5; i++) { ctx.fillStyle = M.tigerStripe; ctx.beginPath(); ctx.ellipse(-25 - i * 26, -470 + (i % 2) * 40, 7, 26, 0.35, 0, TAU); ctx.fill(); } });
  Rh(() => { cut(P_poly([[0, -600], [128, -600], [150, -330], [190, -30], [0, -30]]), M.crimson, { shadow: 0.5, edge: 4 }); cut(P_poly([[0, -80], [184, -80], [190, -30], [0, -30]]), M.gold, { shadow: 0, edge: 2 }); ctx.strokeStyle = 'rgba(60,15,20,0.35)'; ctx.lineWidth = 5; for (const x of [45, 90, 135]) { ctx.beginPath(); ctx.moveTo(x * 0.7, -560); ctx.lineTo(x, -90); ctx.stroke(); } for (let i = 0; i < 4; i++) circle(70 + i * 16, -24, 5, M.gold); });
  // torso
  Lh(() => { cut(P_poly([[0, -890], [-148, -875], [-132, -590], [0, -590]]), ash, { shadow: 0.5, edge: 4 }); ctx.strokeStyle = ashS; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-70, -820); ctx.quadraticCurveTo(-60, -760, -20, -740); ctx.stroke(); for (let i = 0; i <= 8; i++) { const a = Math.PI * (0.5 + 0.42 * i / 8); circle(Math.cos(a) * 105, -880 + Math.sin(a) * 150, 8, '#6B3A22'); } });
  Rh(() => { cut(P_poly([[0, -890], [128, -875], [96, -690], [116, -590], [0, -590]]), warm, { shadow: 0.5, edge: 4 }); cut(P_poly([[0, -855], [122, -855], [108, -740], [0, -740]]), M.marigold, { shadow: 0.3, edge: 3 }); cut(P_poly([[96, -880], [132, -868], [60, -600], [0, -590], [0, -640]]), M.saffron, { shadow: 0.4, edge: 3 }); for (let i = 0; i <= 7; i++) { const a = Math.PI * (0.5 - 0.42 * i / 7); circle(Math.cos(a) * 70, -900 + Math.sin(a) * 90, 7, M.gold); } });
  rr(-140, -612, 268, 28, 8); ctx.fillStyle = M.gold; ctx.fill(); circle(0, -598, 16, M.crimson);
  // serpent around Shiva's half of the neck, hood at the left shoulder
  Lh(() => { ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(4, -860); ctx.quadraticCurveTo(-70, -840, -118, -880); ctx.strokeStyle = M.edge; ctx.lineWidth = 24; ctx.stroke(); ctx.strokeStyle = M.leaf; ctx.lineWidth = 16; ctx.stroke(); ctx.restore(); });
  // cobra hood raised at the shoulder: broad hood, light belly band, small head on top with eyes
  ctx.save(); ctx.translate(-124, -912); ctx.rotate(-0.12);
  cut(() => { ctx.beginPath(); ctx.moveTo(0, 46); ctx.bezierCurveTo(-44, 30, -46, -26, -22, -48); ctx.quadraticCurveTo(0, -60, 22, -48); ctx.bezierCurveTo(46, -26, 44, 30, 0, 46); ctx.closePath(); }, M.leaf, { shadow: 0.4, edge: 4 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, 2, 13, 34, 0, 0, TAU); }, M.leafLight, { shadow: 0, edge: 0 });
  ctx.strokeStyle = M.leaf; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-12, -18 + i * 13); ctx.lineTo(12, -18 + i * 13); ctx.stroke(); }
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -58, 16, 13, 0, 0, TAU); }, M.leaf, { shadow: 0.2, edge: 3 }); circle(-7, -60, 3.5, '#F2C14E'); circle(7, -60, 3.5, '#F2C14E');
  ctx.restore();
  // arms: Shiva holds the trishul; Parvati raises a lotus
  limb([[-132, -850], [-222, -705], [-262, -805]], 50, ash); cut(P_circ(-266, -818, 32), ash, { shadow: 0.3, edge: 4 }); rr(-205, -760, 46, 16, 6); ctx.save(); ctx.translate(-178, -770); ctx.rotate(-1.0); ctx.fillStyle = M.gold; ctx.fillRect(-26, -8, 52, 16); ctx.restore();
  limb([[120, -850], [188, -705], [178, -808]], 42, warm); for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(184, -760 - i * 14); ctx.fillStyle = M.gold; ctx.fillRect(-24, -4, 48, 8); ctx.restore(); }
  line([[178, -820], [186, -905]], M.leaf, 7); cut(P_circ(176, -820, 28), warm, { shadow: 0.3, edge: 3 }); lotus(188, -900, 0.42, 1, 0.34);
  // neck: blue throat (Shiva) / warm (Parvati)
  Lh(() => cut(P_rr(-42, -945, 50, 70, 16), lerpColor(ash, M.throat, 0.85), { shadow: 0.3, edge: 4 }));
  Rh(() => cut(P_rr(-8, -945, 46, 70, 16), warm, { shadow: 0.3, edge: 4 }));
  // head
  Lh(() => cut(P_circ(0, -1000, 84), ash, { shadow: 0.5, edge: 5 }));
  Rh(() => cut(P_circ(0, -1000, 84), warm, { shadow: 0.5, edge: 5 }));
  Lh(() => { ctx.fillStyle = M.hair; ctx.beginPath(); ctx.arc(0, -1010, 86, Math.PI * 1.05, Math.PI * 1.5); ctx.lineTo(0, -1068); ctx.quadraticCurveTo(-40, -1060, -70, -1046); ctx.closePath(); ctx.fill(); });
  Rh(() => { ctx.fillStyle = M.hair; ctx.beginPath(); ctx.arc(0, -1010, 86, Math.PI * 1.5, Math.PI * 1.95); ctx.quadraticCurveTo(40, -1060, 0, -1066); ctx.closePath(); ctx.fill(); });
  // Shiva's jata (left) with crescent moon and Ganga; Parvati's gold crown (right)
  Lh(() => { cut(() => { ctx.beginPath(); ctx.ellipse(0, -1125, 58, 66, 0, 0, TAU); ctx.ellipse(0, -1195, 40, 44, 0, 0, TAU); }, M.hair, { shadow: 0.5, edge: 4 }); ctx.strokeStyle = M.hair2; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(0, -1140 + i * 18, 42 - i * 4, 1.1 * Math.PI, 1.9 * Math.PI); ctx.stroke(); } });
  Lh(() => { ctx.save(); ctx.strokeStyle = M.ganga; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-14, -1230); for (let i = 0; i <= 9; i++) ctx.lineTo(-14 - i * 7 + Math.sin(i * 0.9 + t * 4) * 6, -1230 - i * 11); ctx.stroke(); circle(-80, -1332, 8, M.ganga); ctx.restore(); });
  cut(() => { ctx.beginPath(); ctx.arc(-58, -1150, 36, rd(110), rd(290)); ctx.arc(-44, -1156, 29, rd(290), rd(110), true); ctx.closePath(); }, M.moon, { shadow: 0.4, edge: 3 });
  Rh(() => { cut(P_poly([[0, -1060], [76, -1058], [66, -1120], [44, -1170], [16, -1215], [0, -1225]]), M.gold, { shadow: 0.5, edge: 4 }); for (const [x, y, c] of [[30, -1100, M.crimson], [26, -1160, M.peacock], [52, -1125, M.crimson]]) circle(x, y, 8, c); ctx.strokeStyle = M.goldDeep; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -1078); ctx.lineTo(72, -1076); ctx.stroke(); });
  // face: tripundra (left), third eye on the centre line, calm closed eye (Shiva), open kohl eye (Parvati)
  Lh(() => { ctx.strokeStyle = '#F4F1EA'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-58, -1050 + i * 10); ctx.lineTo(-8, -1050 + i * 10); ctx.stroke(); } });
  ctx.fillStyle = M.crimson; ctx.beginPath(); ctx.ellipse(0, -1040, 6, 14, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = M.hair; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-34, -1002, 15, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(-34, -1010, 22, 1.2 * Math.PI, 1.8 * Math.PI); ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(18, -1000); ctx.quadraticCurveTo(34, -1014, 52, -1000); ctx.quadraticCurveTo(34, -990, 18, -1000); ctx.closePath(); ctx.fillStyle = '#F7F2E6'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = M.kohl; ctx.stroke(); circle(35, -1001, 5.5, M.kohl);
  ctx.beginPath(); ctx.moveTo(52, -1000); ctx.lineTo(60, -1006); ctx.stroke();
  ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(34, -1012, 20, 1.22 * Math.PI, 1.8 * Math.PI); ctx.stroke();
  ctx.strokeStyle = M.hair; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -992); ctx.lineTo(-5, -968); ctx.lineTo(4, -965); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -966, 18, 0.22 * Math.PI, 0.78 * Math.PI); ctx.strokeStyle = '#9A4A50'; ctx.stroke();
  // earrings: big gold ring (Shiva), jhumka (Parvati)
  ctx.beginPath(); ctx.arc(-86, -965, 15, 0, TAU); ctx.strokeStyle = M.gold; ctx.lineWidth = 7; ctx.stroke();
  cut(P_circ(86, -978, 9), M.gold, { shadow: 0.2, edge: 2 }); cut(() => { ctx.beginPath(); ctx.arc(86, -950, 16, Math.PI, TAU); ctx.closePath(); }, M.gold, { shadow: 0.3, edge: 3 }); for (let i = 0; i < 3; i++) circle(76 + i * 10, -944, 3.5, M.crimson);
  ctx.restore();
}
/** Brahma seated on a lotus: four heads (three shown), white beards, gold crowns; four arms with pothi (Veda), akshamala,
 *  kamandalu, abhaya. o = { x, y (lotus base), s (1 ≈ 800 px tall), eyes 'calm'|'closed'|'ask', t } */
export function brahma(o) {
  const s = o.s || 1, sk = M.brahma, mood = o.eyes || 'calm';
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s);
  lotus(0, 0, 1.6, 1, 0.42);
  // upper arms (behind): pothi (left), akshamala (right)
  limb([[-110, -470], [-235, -430], [-250, -560]], 40, sk); cut(P_circ(-250, -572, 26), sk, { shadow: 0.3, edge: 3 });
  ctx.save(); ctx.translate(-262, -615); ctx.rotate(-0.12); for (let i = 0; i < 3; i++) cut(P_rr(-95, -22 - i * 12, 190, 40, 14), i ? '#D9B978' : '#E6C98C', { shadow: 0.4, edge: 3 }); ctx.strokeStyle = 'rgba(62,44,30,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-70, -30); ctx.lineTo(70, -30); ctx.moveTo(-70, -16); ctx.lineTo(70, -16); ctx.stroke(); ctx.restore();
  limb([[110, -470], [235, -430], [250, -560]], 40, sk); cut(P_circ(250, -572, 26), sk, { shadow: 0.3, edge: 3 });
  for (let i = 0; i <= 14; i++) { const a = Math.PI * (-0.2 + 1.4 * i / 14); circle(250 + Math.cos(a) * 34, -540 + Math.sin(a) * 50, 7, '#6B3A22'); }
  // seated legs + robe
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -150, 250, 80, 0, 0, TAU); }, M.crimson, { shadow: 0.6, edge: 5 });
  cut(() => { ctx.beginPath(); ctx.ellipse(0, -112, 250, 22, 0, 0, Math.PI); }, M.gold, { shadow: 0, edge: 2 });
  // torso, sacred thread, angavastram
  cut(P_poly([[-118, -490], [118, -490], [104, -210], [-104, -210]]), sk);
  cut(P_poly([[-118, -490], [-40, -490], [104, -260], [104, -210], [70, -210]]), M.saffron, { shadow: 0.4, edge: 3 });
  ctx.strokeStyle = '#F7F2E6'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(60, -488); ctx.lineTo(-70, -260); ctx.stroke();
  // lower arms: kamandalu on the knee (left), abhaya (right)
  limb([[-112, -455], [-175, -320], [-205, -215]], 42, sk);
  ctx.save(); ctx.translate(-215, -150); cut(() => { ctx.beginPath(); ctx.ellipse(0, 0, 58, 50, 0, 0, TAU); }, M.brass, { shadow: 0.5, edge: 4 }); cut(P_rr(-20, -72, 40, 30, 8), M.brass, { shadow: 0.3, edge: 3 }); cut(P_poly([[40, -20], [92, -54], [96, -44], [50, -6]]), M.brass, { shadow: 0.3, edge: 3 }); ctx.beginPath(); ctx.arc(0, -60, 42, Math.PI * 1.1, Math.PI * 1.9); ctx.strokeStyle = M.goldDeep; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
  cut(P_circ(-205, -210, 26), sk, { shadow: 0.3, edge: 3 });
  limb([[112, -455], [182, -330], [178, -420]], 42, sk); cut(P_rr(152, -478, 52, 66, 20), sk, { shadow: 0.3, edge: 3 }); ctx.strokeStyle = M.brahmaShade; ctx.lineWidth = 3; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(162 + i * 13, -476); ctx.lineTo(162 + i * 13, -456); ctx.stroke(); }
  // three heads (side ones behind), white beards, gold crowns
  const head = (hx, hy, r, crownH, m) => {
    cut(P_rr(hx - r * 0.35, hy + r * 0.6, r * 0.7, r * 0.6, 10), sk, { shadow: 0.2, edge: 3 });
    cut(P_circ(hx, hy, r), sk);
    cut(() => { ctx.beginPath(); ctx.moveTo(hx - r * 0.86, hy + r * 0.05); ctx.quadraticCurveTo(hx - r * 0.9, hy + r * 1.35, hx, hy + r * 1.7); ctx.quadraticCurveTo(hx + r * 0.9, hy + r * 1.35, hx + r * 0.86, hy + r * 0.05); ctx.quadraticCurveTo(hx, hy + r * 0.55, hx - r * 0.86, hy + r * 0.05); ctx.closePath(); }, M.beard, { shadow: 0.3, edge: 3 });
    cut(P_poly([[hx - r * 0.82, hy - r * 0.55], [hx - r * 0.6, hy - r * 0.55 - crownH * 0.6], [hx - r * 0.25, hy - r * 0.55 - crownH * 0.85], [hx, hy - r * 0.55 - crownH], [hx + r * 0.25, hy - r * 0.55 - crownH * 0.85], [hx + r * 0.6, hy - r * 0.55 - crownH * 0.6], [hx + r * 0.82, hy - r * 0.55]]), M.gold, { shadow: 0.4, edge: 4 });
    circle(hx, hy - r * 0.55 - crownH * 0.45, r * 0.12, M.crimson);
    rr(hx - r * 0.84, hy - r * 0.62, r * 1.68, r * 0.16, 4); ctx.fillStyle = M.goldDeep; ctx.fill();
    face(hx, hy - r * 0.05, r * 0.85, m, '#4A3426');
  };
  head(-108, -585, 56, 90, mood); head(108, -585, 56, 90, mood); head(0, -615, 70, 120, mood);
  ctx.restore();
}
/** a small paper bird in flight (wings flap with t) */
export function bird(x, y, s = 1, t = 0, col = '#3E2C1E') { const f = Math.sin(t * 9 + x) * 0.5; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); cut(P_poly([[-70, -40 * (1 + f)], [-30, -6], [0, 4], [30, -6], [70, -40 * (1 + f)], [20, 10], [0, 18], [-20, 10]]), col, { shadow: 0.3, edge: 3 }); ctx.restore(); }

// ═════════════════════════════════════════════════════════════════════════════════════════════
// MYTH MAU KIT, run 5 (Abhimanyu and the Chakravyuha, Drona Parva): rathWheel, chakravyuh (top-down spiral army
// formation with an entry route), tick / cross marks, warrior({ wheel, robe }) (arms lift a chariot wheel; robe colour).
// ═════════════════════════════════════════════════════════════════════════════════════════════
/** a chariot wheel (cut paper): rim, 8 spokes, hub. rot = turn */
export function rathWheel(x, y, r, rot = 0, col = M.bark, rim = M.goldDeep) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  cut(() => { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.arc(0, 0, r * 0.8, 0, TAU, true); }, col, { shadow: 0.6, edge: 5 });
  ctx.beginPath(); ctx.arc(0, 0, r * 0.9, 0, TAU); ctx.strokeStyle = rim; ctx.lineWidth = r * 0.05; ctx.stroke();
  for (let i = 0; i < 8; i++) { ctx.save(); ctx.rotate(i * TAU / 8); cut(P_rr(-r * 0.045, r * 0.12, r * 0.09, r * 0.7, 3), col, { shadow: 0.2, edge: 2 }); ctx.restore(); }
  cut(P_circ(0, 0, r * 0.18), rim, { shadow: 0.3, edge: 3 }); circle(0, 0, r * 0.07, M.hair);
  ctx.restore();
}
/** Chakravyuha seen from above: rings of soldier tokens with flags (alternate rings turn opposite ways), a spiral
 *  entry gap. o = { x, y, s, spin (time), rings (7), route 0..1 (crimson path in to the centre), back 0..1 (gold path of
 *  followers that stops at the gate), blocked 0..1 (crimson bar at the gate), closing 0..1 (rings tighten), glowC (centre glow) } */
export function chakravyuh(o) {
  const s = o.s || 1, R = o.rings || 7, sp = o.spin || 0, close = clamp(o.closing || 0);
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s);
  // ground disc
  cut(P_circ(0, 0, 470), 'rgba(90,58,40,0.55)', { shadow: 0.8, edge: 0 });
  const spiral = (u) => { const a = -Math.PI / 2 + u * TAU * 2.6, rr_ = lerp(450, 30, u); return [Math.cos(a) * rr_, Math.sin(a) * rr_]; };
  for (let k = 0; k < R; k++) {
    const rad = lerp(420, 90, k / (R - 1)) * (1 - close * 0.25 * (k / R)), n = Math.round(10 + rad / 16), dir = k % 2 ? 1 : -1;
    ctx.beginPath(); ctx.arc(0, 0, rad, 0, TAU); ctx.strokeStyle = 'rgba(246,235,196,0.18)'; ctx.lineWidth = 3; ctx.stroke();
    for (let i = 0; i < n; i++) {
      const a = i / n * TAU + dir * sp * 0.25 + k * 0.4, x = Math.cos(a) * rad, y = Math.sin(a) * rad;
      const gapA = ((a + Math.PI / 2 - k * 0.9) % TAU + TAU) % TAU; if (gapA < 0.35) continue;   // the entry gap winds inward
      const c = k % 3 === 0 ? M.crimson : k % 3 === 1 ? '#5A3A6E' : M.saffron;
      cut(P_circ(x, y, 13), c, { shadow: 0.3, edge: 3 });
      ctx.fillStyle = M.gold; ctx.beginPath(); ctx.moveTo(x, y - 12); ctx.lineTo(x + dir * 18, y - 22); ctx.lineTo(x, y - 30); ctx.fill();
    }
  }
  if ((o.glowC || 0) > 0) sunburst(0, 0, 90, sp, o.glowC);
  const path = (p, col, w, dash) => { if (p <= 0) return; ctx.save(); ctx.setLineDash(dash ? [26, 16] : []); ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 120 * p; i++) { const q = spiral(i / 120); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.strokeStyle = P.edge; ctx.lineWidth = w + 8; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); ctx.restore(); };
  const entry = [[0, -640], spiral(0)];
  const lead = (p, col, w, dash) => { if (p <= 0) return; ctx.save(); ctx.setLineDash(dash ? [26, 16] : []); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(entry[0][0], entry[0][1]); ctx.lineTo(entry[0][0], lerp(entry[0][1], entry[1][1], clamp(p))); ctx.strokeStyle = P.edge; ctx.lineWidth = w + 8; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); ctx.restore(); };
  if ((o.back || 0) > 0) { ctx.save(); ctx.translate(-34, 0); lead(clamp(o.back) * 0.85, M.gold, 14, true); ctx.restore(); }
  const rt = clamp(o.route || 0); lead(rt * 4, M.crimson, 16, false); path(clamp((rt - 0.25) / 0.75), M.crimson, 16, false);
  if (rt > 0) { const q = rt < 0.25 ? [0, lerp(-640, -450, rt * 4)] : spiral(clamp((rt - 0.25) / 0.75)); cut(P_circ(q[0], q[1], 26), M.marigold, { shadow: 0.5, edge: 5 }); }
  if ((o.blocked || 0) > 0) { const b = clamp(o.blocked); ctx.save(); ctx.translate(-20, -560); ctx.scale(b, 1); cut(P_rr(-110, -16, 220, 32, 10), M.crimson, { shadow: 0.6, edge: 5 }); ctx.restore(); }
  ctx.restore();
}
/** a gold tick in a circle, or a crimson cross in a circle (good = true/false), pop scale sc */
export function mark(x, y, good = true, sc = 1) {
  if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  cut(P_circ(0, 0, 70), good ? M.gold : M.crimson, { shadow: 0.5, edge: 6 });
  ctx.strokeStyle = '#FFF4D8'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  if (good) { ctx.moveTo(-30, 2); ctx.lineTo(-8, 26); ctx.lineTo(34, -24); } else { ctx.moveTo(-26, -26); ctx.lineTo(26, 26); ctx.moveTo(26, -26); ctx.lineTo(-26, 26); }
  ctx.stroke(); ctx.restore();
}
