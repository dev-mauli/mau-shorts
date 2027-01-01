// Inside Out engine: the COMPONENT ZOO. Every reusable thing on screen lives here.
// All functions draw immediately with the shared ctx, in 1080x1920 canvas pixels unless a scale is given.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll, eo, seg } from './lib.js';

// ═════════════════════════ PROPS ═════════════════════════
/** a piece of gum (pill shape). s = scale (1 = 80x52 px) */
export function gum(x, y, s, rot = 0, sx = 1, sy = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * sx, s * sy);
  rr(-40, -26, 80, 52, 24); ctx.fillStyle = C.gum; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.gumEdge; ctx.stroke();
  ell(-14, -11, 14, 6, C.white, -0.3);
  circle(14, 8, 4, '#E2DCD0'); circle(24, -4, 3, '#E2DCD0'); circle(-4, 10, 3, '#E2DCD0');
  ctx.restore();
}

/** the J-shaped stomach (flat, pink, highlight). s = scale; pulse 0..1 swells it */
function stomachPath() {
  ctx.beginPath(); ctx.moveTo(-30, -110);
  ctx.bezierCurveTo(-30, -40, -120, -20, -100, 50);
  ctx.bezierCurveTo(-80, 120, 40, 120, 90, 60);
  ctx.bezierCurveTo(120, 25, 110, -10, 95, -20);
}
export function stomach(x, y, s, pulse = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  stomachPath(); ctx.strokeStyle = C.pinkDark; ctx.lineWidth = 92 + pulse * 14; ctx.stroke();
  stomachPath(); ctx.strokeStyle = C.pink; ctx.lineWidth = 80 + pulse * 14; ctx.stroke();
  ctx.save(); ctx.translate(-8, -8); stomachPath(); ctx.strokeStyle = C.pinkLight; ctx.globalAlpha = 0.7; ctx.lineWidth = 22; ctx.stroke(); ctx.restore();
  ctx.restore();
}
/** the stomach's top opening in local units (where the esophagus joins), for a stomach drawn at (x, y, s) */
export const stomachTop = (x, y, s) => [x - 30 * s, y - 110 * s];

/** flat heart icon. beat 0..1 scales it up */
export function heart(x, y, s, beat = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + beat * 0.12), s * (1 + beat * 0.12));
  const p = () => { ctx.beginPath(); ctx.moveTo(0, 70); ctx.bezierCurveTo(-150, -20, -90, -130, 0, -60); ctx.bezierCurveTo(90, -130, 150, -20, 0, 70); };
  p(); ctx.fillStyle = C.pinkDark; ctx.fill(); ctx.save(); ctx.translate(-6, -6); ctx.scale(0.92, 0.92); p(); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
  ell(-48, -52, 22, 12, C.pinkLight, -0.6);
  ctx.restore();
}

/** stopwatch. ang = hand angle in radians */
export function stopwatch(x, y, s, ang) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-40, -330, 80, 60, 14); ctx.fillStyle = C.watch; ctx.fill();
  ctx.save(); ctx.rotate(0.75); rr(-22, -300, 44, 46, 10); ctx.fill(); ctx.restore();
  circle(0, 0, 280, C.watch); circle(0, 0, 240, C.white);
  for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i * Math.PI / 6); rr(-6, -226, 12, i % 3 === 0 ? 44 : 26, 6); ctx.fillStyle = C.watch; ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.rotate(ang); rr(-9, -200, 18, 220, 9); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
  circle(0, 0, 24, C.watch);
  ctx.restore();
}

/** tear-off calendar card: big number + word under it. Card is 600x680 at s = 1 */
export function calendar(x, y, s, big, small, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-300, -340, 600, 680, 46); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-300, -340, 600, 170, [46, 46, 0, 0]); ctx.fillStyle = C.red; ctx.fill(); ctx.lineWidth = 10; ctx.stroke();
  for (const bx of [-150, 150]) { rr(bx - 18, -390, 36, 100, 18); ctx.fillStyle = C.ink; ctx.fill(); }
  ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
  ctx.font = '900 330px Inter'; ctx.fillText(big, 0, 170);
  ctx.font = '900 92px Inter'; ctx.letterSpacing = '4px'; ctx.fillText(small, 0, 285); ctx.letterSpacing = '0px';
  ctx.restore();
}

// ═════════════════════════ GRAPHICS ═════════════════════════
/** dark rounded label ("GUM BASE"). sc animates the pop */
export function pill(text, x, y, size, bg = C.ink, fg = C.white, sc = 1) {
  if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.font = `900 ${size}px Inter`; ctx.letterSpacing = '2px';
  const w = ctx.measureText(text).width + size * 1.1, h = size * 1.6;
  rr(-w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = bg; ctx.fill();
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, size * 0.05);
  ctx.letterSpacing = '0px'; ctx.restore();
}
/** label with a pointer line down to a target point */
export function tag(text, x, y, tx, ty, size = 60, sc = 1) {
  if (sc <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(sc); line([[x, y], [tx, ty]], C.ink, 8); ctx.restore();
  pill(text, x, y, size, C.ink, C.white, sc);
}
/** the danger X (red, ink outline). a = alpha */
export function redX(x, y, s, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a; ctx.lineCap = 'round';
  for (const [w, c] of [[96, C.ink], [72, C.red]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(-230, -230); ctx.lineTo(230, 230); ctx.moveTo(230, -230); ctx.lineTo(-230, 230); ctx.stroke(); }
  ctx.restore();
}
/** flat red arrow pointing along ang (radians). len in px */
export function arrow(x, y, len, ang = 0, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalAlpha = a;
  ctx.beginPath(); ctx.moveTo(-len / 2, -28); ctx.lineTo(len / 2 - 110, -28); ctx.lineTo(len / 2 - 110, -80); ctx.lineTo(len / 2, 0);
  ctx.lineTo(len / 2 - 110, 80); ctx.lineTo(len / 2 - 110, 28); ctx.lineTo(-len / 2, 28); ctx.closePath(); ctx.fillStyle = C.red; ctx.fill();
  ctx.restore();
}
/** red warning triangle with "!" */
export function warning(x, y, s) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -130); ctx.lineTo(140, 110); ctx.lineTo(-140, 110); ctx.closePath();
  ctx.lineJoin = 'round'; ctx.lineWidth = 40; ctx.strokeStyle = C.red; ctx.stroke(); ctx.fillStyle = C.red; ctx.fill();
  rr(-14, -60, 28, 110, 14); ctx.fillStyle = C.white; ctx.fill(); circle(0, 82, 17, C.white);
  ctx.restore();
}
/** "enzyme" chomper: pink pac-man. open = mouth angle (rad), flip = face left */
export function chomper(x, y, r, open, flip) {
  ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, open, TAU - open); ctx.closePath(); ctx.fillStyle = C.pink; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = C.pinkDark; ctx.stroke(); circle(r * 0.15, -r * 0.5, r * 0.13, C.ink);
  ctx.restore();
}
/** impact burst (yellow rays) */
export function burst(x, y, s, a) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.strokeStyle = C.yellow; ctx.lineCap = 'round'; ctx.lineWidth = 12;
  for (let i = 0; i < 8; i++) { const an = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 30 * s, Math.sin(an) * 30 * s); ctx.lineTo(Math.cos(an) * 80 * s, Math.sin(an) * 80 * s); ctx.stroke(); }
  ctx.restore();
}
/** horizontal speed lines trailing left of (x, y) */
export function speedLines(x, y, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 5; i++) line([[x - 80 - i * 20, y - 60 + i * 30], [x - 260 - i * 40, y - 60 + i * 30]], C.ink, 10); ctx.restore();
}
/** three "shock" strokes around a point (head reaction) */
export function shockLines(x, y, r, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  for (const an of [-2.4, -Math.PI / 2, -0.75]) line([[x + Math.cos(an) * r, y + Math.sin(an) * r], [x + Math.cos(an) * (r + 70), y + Math.sin(an) * (r + 70)]], C.ink, 14);
  ctx.restore();
}

// ═════════════════════════ BACKGROUNDS ═════════════════════════
/** (A) real world: a simple room with a window, framed picture, plant and floor */
export function room() {
  fillAll(C.bg);
  ctx.fillStyle = C.floor; ctx.fillRect(-300, 1560, W + 600, 700);
  rr(600, 230, 360, 440, 22); ctx.fillStyle = C.white; ctx.fill();
  rr(622, 252, 316, 396, 12); ctx.fillStyle = C.sky; ctx.fill();
  ell(720, 360, 70, 30, C.white); ell(770, 345, 50, 34, C.white);
  ctx.fillStyle = C.white; ctx.fillRect(772, 252, 14, 396); ctx.fillRect(622, 442, 316, 14);
  rr(110, 330, 200, 150, 10); ctx.fillStyle = C.ink; ctx.fill(); rr(124, 344, 172, 122, 4); ctx.fillStyle = '#F7D88A'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(124, 466); ctx.lineTo(190, 390); ctx.lineTo(240, 440); ctx.lineTo(270, 410); ctx.lineTo(296, 466); ctx.fillStyle = '#E0956B'; ctx.fill();
  for (const [x, y, r] of [[130, 1170, -0.5], [170, 1140, 0], [210, 1170, 0.5], [150, 1110, -0.2], [195, 1105, 0.25]]) ell(x, y, 26, 62, C.leaf, r);
  rr(110, 1200, 120, 130, 14); ctx.fillStyle = C.pot; ctx.fill();
}
/** (B) x-ray: navy film with a cyan grid and a sweeping scan line */
export function xray(t) {
  fillAll(C.navy);
  ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.07; ctx.lineWidth = 2;
  for (let x = 0; x <= W; x += 90) { ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x, H + 300); ctx.stroke(); }
  for (let y = 0; y <= H; y += 90) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(W + 300, y); ctx.stroke(); }
  const sy = ((t * 700) % (H + 400)) - 200;
  ctx.globalAlpha = 0.1; ctx.fillStyle = C.cyan; ctx.fillRect(-300, sy, W + 600, 70);
  ctx.globalAlpha = 0.25; ctx.fillRect(-300, sy + 66, W + 600, 6); ctx.globalAlpha = 1;
}
/** (C) inside the stomach: wobbling pink wall, folds, acid pool (acid = 0..1 strength), rising bubbles */
export function insideStomach(t, acid = 1) {
  fillAll(C.stomachBg);
  for (let i = 0; i < 7; i++) circle(rnd(i) * W + Math.sin(t + i) * 20, rnd(i + 9) * H + Math.cos(t * 0.8 + i) * 20, 120 + rnd(i + 3) * 140, C.stomachBgDark);
  ctx.beginPath();
  for (let a = 0; a <= TAU + 0.01; a += 0.05) {
    const r = 1 + 0.035 * Math.sin(3 * a + t * 2) + 0.02 * Math.sin(5 * a - t * 3);
    const x = 540 + 480 * r * Math.cos(a), y = 880 + 660 * r * Math.sin(a); a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath(); ctx.fillStyle = C.pink; ctx.fill();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = C.stomachFold; ctx.lineWidth = 20; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) { const y0 = 360 + i * 120; ctx.beginPath(); for (let x = 80; x <= 1000; x += 20) { const y = y0 + Math.sin(x * 0.012 + t * 1.5 + i) * 26; x === 80 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
  if (acid > 0) {
    ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 1180 + Math.sin(x * 0.015 + t * 3) * 18); ctx.lineTo(W, H); ctx.closePath();
    ctx.fillStyle = C.yellow; ctx.globalAlpha = 0.55 * acid; ctx.fill(); ctx.globalAlpha = 1;
    for (let i = 0; i < 16; i++) {
      const ph = (t * 0.6 + rnd(i)) % 1; ctx.globalAlpha = 0.85 * (1 - ph) * acid;
      ctx.beginPath(); ctx.arc(120 + rnd(i + 20) * 840 + Math.sin(t * 3 + i) * 12, 1400 - ph * 700, 10 + rnd(i + 5) * 18, 0, TAU);
      ctx.strokeStyle = C.yellow; ctx.lineWidth = 6; ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

// ═════════════════════════ INTESTINE ═════════════════════════
/** serpentine gut path (5 rows) filling the upper screen; returns { pts, at(u) -> [x, y, angle], draw() } */
export function makeGut({ L = 210, R = 870, r = 100, y0 = 320, rows = 5 } = {}) {
  const pts = [];
  for (let y = y0 - 260; y < y0; y += 8) pts.push([L, y]);
  for (let row = 0; row < rows; row++) {
    const y = y0 + row * 2 * r, ltr = row % 2 === 0;
    for (let i = 0; i <= 60; i++) pts.push([ltr ? lerp(L, R, i / 60) : lerp(R, L, i / 60), y]);
    if (row < rows - 1) { const cy = y + r; for (let i = 1; i <= 24; i++) { const k = i / 24, a = ltr ? -Math.PI / 2 + k * Math.PI : -Math.PI / 2 - k * Math.PI; pts.push([(ltr ? R : L) + r * Math.cos(a), cy + r * Math.sin(a)]); } }
  }
  const last = pts[pts.length - 1]; for (let x = last[0]; x < 1250; x += 10) pts.push([x, last[1]]);
  const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const len = cum[cum.length - 1];
  const at = (u) => { const d = clamp(u) * len; let i = 1; while (i < cum.length - 1 && cum[i] < d) i++; const a = pts[i - 1], b = pts[i], k = (d - cum[i - 1]) / ((cum[i] - cum[i - 1]) || 1); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
  const draw = () => {
    const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const q of pts) ctx.lineTo(q[0], q[1]); };
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    path(); ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.25; ctx.lineWidth = 112; ctx.stroke(); ctx.globalAlpha = 1;
    path(); ctx.strokeStyle = C.pinkDark; ctx.lineWidth = 92; ctx.stroke();
    path(); ctx.strokeStyle = C.pink; ctx.lineWidth = 76; ctx.stroke();
    path(); ctx.strokeStyle = C.pinkLight; ctx.globalAlpha = 0.6; ctx.lineWidth = 22; ctx.stroke(); ctx.globalAlpha = 1;
  };
  return { pts, at, draw };
}
/** a straight gut segment across the screen at y (close-up). Returns nothing; draw blockages on top */
export function gutTube(y, t = 0, width = 300) {
  const tube = () => { ctx.beginPath(); for (let x = -150; x <= 1230; x += 20) { const yy = y + Math.sin(x * 0.006 + t * 0.5) * 20; x === -150 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } };
  ctx.lineCap = 'round';
  tube(); ctx.strokeStyle = C.pinkDark; ctx.lineWidth = width + 30; ctx.stroke();
  tube(); ctx.strokeStyle = C.pink; ctx.lineWidth = width; ctx.stroke();
  tube(); ctx.strokeStyle = C.pinkLight; ctx.globalAlpha = 0.5; ctx.lineWidth = width * 0.2; ctx.stroke(); ctx.globalAlpha = 1;
}

// ═════════════════════════ CHARACTER ═════════════════════════
// One hero: flat man, blue tee, navy pants. Origin = chest centre; at s = 1 he is ~950 px tall (head top -480, feet +620).
// Arm poses are elbow/hand points for the RIGHT arm (the left mirrors). Blend them with armPose(a, b, t).
export const ARM = {
  down: { e: [172, 0], h: [176, 138] },
  mouth: { e: [220, -50], h: [58, -262] },     // hand at the mouth (eating, gasp)
  point: { e: [240, -90], h: [205, -300] },    // index finger up (pass finger: angle)
  wave: { e: [250, -120], h: [300, -330] },
  hip: { e: [250, 20], h: [150, 110] },
};
export const armPose = (a, b, t) => ({ e: [lerp(a.e[0], b.e[0], t), lerp(a.e[1], b.e[1], t)], h: [lerp(a.h[0], b.h[0], t), lerp(a.h[1], b.h[1], t)] });
/** mouth position in the man's local coords (for things going in / out of the mouth) */
export const MOUTH = [0, -272];
/** points along the food path in local coords: mouth -> throat -> stomach top -> inside stomach */
export const FOOD_PATH = [[0, -262], [0, -200], [-4, -80], [-12, 58]];

function arm(side, pose, finger, xr) {
  const sx = side, sh = [140 * sx, -170], e = [pose.e[0] * sx, pose.e[1]], h = [pose.h[0] * sx, pose.h[1]];
  const ang = Math.atan2(h[1] - e[1], h[0] - e[0]);
  if (xr) {
    line([sh, e], C.cyan, 58); line([e, h], C.cyan, 52);
    ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ell(6, 0, 38, 32, C.cyan); ctx.restore();
    if (finger != null) { ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(finger); rr(-15, -90, 30, 88, 15); ctx.fillStyle = C.cyan; ctx.fill(); rr(-10, -85, 20, 78, 10); ctx.fillStyle = C.xnavy; ctx.fill(); line([[0, -76], [0, -10]], C.cyan, 6); ctx.restore(); }
    line([sh, e], C.xnavy, 48); line([e, h], C.xnavy, 42);
    ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ell(6, 0, 33, 27, C.xnavy); for (const k of [-12, 0, 12]) line([[-10, k * 0.8], [28, k]], C.cyan, 6); ctx.restore();
    line([sh, e], C.cyan, 13); circle(e[0], e[1], 11, C.cyan);
    const nx = -(h[1] - e[1]), ny = h[0] - e[0], nl = Math.hypot(nx, ny) || 1, ox = nx / nl * 7, oy = ny / nl * 7;
    line([[e[0] + ox, e[1] + oy], [h[0] + ox, h[1] + oy]], C.cyan, 7); line([[e[0] - ox, e[1] - oy], [h[0] - ox, h[1] - oy]], C.cyan, 7);
    return;
  }
  line([sh, e], C.skin, 50); line([e, h], C.skin, 44);
  line([sh, [lerp(sh[0], e[0], 0.55), lerp(sh[1], e[1], 0.55)]], C.shirt, 72);       // short sleeve
  if (finger != null) { ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(finger); rr(-11, -86, 22, 80, 11); ctx.fillStyle = C.skin; ctx.fill(); ctx.restore(); }
  ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(ang); ell(6, 0, 34, 28, C.skin); ell(-2, -sx * 22, 15, 10, C.skin, -0.5 * sx); ctx.restore();
}
function torsoPath() {
  ctx.beginPath(); ctx.moveTo(-50, -214);
  ctx.bezierCurveTo(-130, -214, -162, -196, -164, -120); ctx.lineTo(-140, 192); ctx.quadraticCurveTo(-138, 210, -120, 210);
  ctx.lineTo(120, 210); ctx.quadraticCurveTo(138, 210, 140, 192); ctx.lineTo(164, -120); ctx.bezierCurveTo(162, -196, 130, -214, 50, -214); ctx.closePath();
}
function skeletonTorso(pulse) {
  ctx.save(); torsoPath(); ctx.clip();
  ctx.fillStyle = C.xnavy; ctx.fillRect(-170, -220, 340, 440);
  for (let y = -192; y < 200; y += 32) { rr(-14, y, 28, 24, 7); ctx.fillStyle = C.cyan; ctx.globalAlpha = 0.9; ctx.fill(); }
  ctx.globalAlpha = 1; ctx.strokeStyle = C.cyan; ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(sd * 22, -186); ctx.quadraticCurveTo(sd * 80, -202, sd * 146, -180); ctx.stroke();
    for (let i = 0; i < 6; i++) { const y = -150 + i * 37; ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(sd * 18, y); ctx.quadraticCurveTo(sd * 152, y - 26, sd * 116, y + 56); ctx.stroke(); }
    ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(sd * 72, 232, 74, 46, 0, Math.PI, TAU); ctx.stroke();
  }
  line([[0, -205], [-4, -80]], C.pink, 22);
  stomach(20, 10, 0.8, pulse);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.8; torsoPath(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 7; ctx.stroke(); ctx.restore();
}
function head(o) {
  ctx.save(); ctx.translate(0, -350);
  ell(0, -34, 116, 94, C.hair);
  for (const sd of [-1, 1]) { ell(sd * 104, 14, 22, 28, C.skin); ell(sd * 106, 14, 10, 15, C.skinShade); }
  ell(0, 12, 102, 112, C.skin);
  // fringe with side part
  ctx.beginPath(); ctx.moveTo(-104, -6); ctx.quadraticCurveTo(-118, -112, -14, -124); ctx.quadraticCurveTo(96, -132, 112, -26);
  ctx.quadraticCurveTo(92, -70, 40, -74); ctx.quadraticCurveTo(-20, -76, -58, -50); ctx.quadraticCurveTo(-86, -34, -104, -6); ctx.closePath();
  ctx.fillStyle = C.hair; ctx.fill(); rr(-106, -40, 18, 46, 8); ctx.fill(); rr(88, -40, 18, 46, 8); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-60, -98); ctx.quadraticCurveTo(0, -118, 62, -96); ctx.strokeStyle = C.hairHi; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke();
  // brows: brow 0..1 raises them; smirk tilts
  const br = (o.brow || 0) * 16, tl = o.smirk ? 1 : 0, fr = o.frown ? 1 : 0;
  ctx.strokeStyle = C.hair; ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(-66, -26 - br - fr * 6); ctx.quadraticCurveTo(-44, -40 - br - tl * 4, -20, -32 - br + tl * 6 + fr * 12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(20, -32 - br - tl * 8 + fr * 12); ctx.quadraticCurveTo(44, -42 - br - tl * 10, 66, -28 - br - tl * 6 - fr * 6); ctx.stroke();
  // eyes: 'n' | 'wide' | 'closed'
  if (o.eyes === 'wide') {
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 40, 6, 24, 27, 0, 0, TAU); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = C.ink; ctx.stroke(); circle(sd * 40, 8, 12, C.ink); circle(sd * 40 + 4, 3, 4, C.white); }
  } else if (o.eyes === 'closed') {
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 40, 2, 13, 0.15 * Math.PI, 0.85 * Math.PI); ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.stroke(); }
  } else {
    const look = o.look || 0;
    for (const sd of [-1, 1]) { ell(sd * 40 + look * 6, 6, 11, 14, C.ink); circle(sd * 40 + 4 + look * 6, 1, 4, C.white); }
  }
  ctx.beginPath(); ctx.moveTo(4, 26); ctx.quadraticCurveTo(16, 44, 0, 48); ctx.strokeStyle = C.skinShade; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.stroke();
  ctx.globalAlpha = 0.3; for (const sd of [-1, 1]) ell(sd * 62, 46, 20, 12, C.pink); ctx.globalAlpha = 1;
  // mouth: 'smile' | 'smirk' | 'chew' | 'o' | 'flat' | 'grin'
  const m = o.mouth || 'smile'; ctx.lineCap = 'round'; ctx.strokeStyle = C.mouth; ctx.lineWidth = 8;
  if (m === 'smile') { ctx.beginPath(); ctx.moveTo(-24, 70); ctx.quadraticCurveTo(0, 90, 24, 70); ctx.stroke(); }
  if (m === 'smirk') { ctx.beginPath(); ctx.moveTo(-22, 74); ctx.quadraticCurveTo(8, 88, 32, 64); ctx.stroke(); }
  if (m === 'flat') { ctx.beginPath(); ctx.moveTo(-20, 76); ctx.lineTo(20, 76); ctx.stroke(); }
  if (m === 'chew') ell(0, 76, 18, 4 + 8 * (o.chew || 0), C.mouth);
  if (m === 'o') { ell(0, 80, 20, 27, C.mouth); ell(0, 96, 13, 8, C.pink); }
  if (m === 'grin') { ctx.beginPath(); ctx.moveTo(-34, 66); ctx.quadraticCurveTo(0, 112, 34, 66); ctx.closePath(); ctx.fillStyle = C.mouth; ctx.fill(); rr(-26, 66, 52, 12, 4); ctx.fillStyle = C.white; ctx.fill(); }
  ctx.restore();
}
/**
 * The hero. o = { x, y, s, arm (pose), finger (rad or null), eyes, mouth, chew, brow, smirk, frown, look (-1..1),
 *   xray (bool: whole body becomes x-ray, head stays normal), pulse (stomach swell 0..1),
 *   holding: [drawFn(x, y)] drawn at the right hand, inside: [x, y, rot] a gum drawn inside the body (local coords) }
 */
export function man(o) {
  const s = o.s || 1, XR = !!o.xray;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(s, s);
  if (XR) {
    for (const x of [-128, 6]) {
      rr(x, 180, 122, 440, 40); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
      const cx = x + 61; line([[cx, 200], [cx, 380]], C.cyan, 16); circle(cx, 400, 20, C.cyan); line([[cx - 9, 420], [cx - 9, 600]], C.cyan, 8); line([[cx + 9, 420], [cx + 9, 600]], C.cyan, 8);
    }
    rr(-36, -250, 72, 60, 20); ctx.fillStyle = C.xnavy; ctx.fill();
    for (let y = -246; y < -200; y += 22) { rr(-13, y, 26, 16, 6); ctx.fillStyle = C.cyan; ctx.fill(); }
  } else {
    rr(-128, 180, 122, 440, 40); ctx.fillStyle = C.pants; ctx.fill(); rr(6, 180, 122, 440, 40); ctx.fill();
    rr(6, 180, 40, 440, [0, 0, 0, 30]); ctx.fillStyle = C.pantsShade; ctx.fill();
    rr(-36, -250, 72, 60, 20); ctx.fillStyle = C.skin; ctx.fill();
  }
  arm(-1, o.armL || ARM.down, null, XR);
  if (XR) skeletonTorso(o.pulse || 0);
  else {
    torsoPath(); ctx.fillStyle = C.shirt; ctx.fill();
    ctx.save(); torsoPath(); ctx.clip(); ctx.beginPath(); ctx.moveTo(95, -220); ctx.quadraticCurveTo(70, 0, 100, 220); ctx.lineTo(200, 220); ctx.lineTo(200, -220); ctx.closePath(); ctx.fillStyle = C.shirtShade; ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.ellipse(0, -214, 46, 26, 0, 0, Math.PI); ctx.fillStyle = C.skin; ctx.fill(); ctx.strokeStyle = C.shirtShade; ctx.lineWidth = 12; ctx.stroke();
  }
  head(o);
  const ra = o.arm || ARM.down;
  arm(1, ra, o.finger ?? null, XR);
  if (o.holding) o.holding(ra.h[0] - 34, ra.h[1] - 14);
  if (o.inside) gum(o.inside[0], o.inside[1], 0.5, o.inside[2] || 0);
  ctx.restore();
}
/** follow FOOD_PATH: u 0..1 → [x, y] in the man's local coords */
export function foodAt(u) {
  const P = FOOD_PATH, n = P.length - 1, k = clamp(u) * n, i = Math.min(n - 1, Math.floor(k)), f = k - i;
  return [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)];
}

// ═════════════════════════ DEV MAULI KIT (dark code look) ═════════════════════════
// House style for Dev Mauli: near-black navy + faint grid, thin line-art, flat rounded cards, monospace labels.
// Accents: cyan/blue = pointers & flow · amber = active/found · pink = 2nd pointer/danger · green = success.
// Fonts: 'DMono' (DejaVu Sans Mono 400/700, loaded in index.html + main.js). Captions stay Inter (captions.js).
export const D = {
  bg: '#0f1117', bg2: '#161a23', grid: '#1a1f2b', gridHi: '#222838', card: '#1c1e29', cardTop: '#242736', border: '#3a3e54',
  text: '#e6e8ee', dim: '#7d8396', faint: '#4a4f63', cyan: '#4FD1E8', blue: '#5B9BFF', amber: '#FFB02E', amberBg: '#33240f',
  pink: '#F472B6', pinkBg: '#3a1a2c', green: '#3DDC84', greenBg: '#11301f', red: '#FF5468', redBg: '#3a141c',
  kw: '#C792EA', num: '#F78C6C', str: '#C3E88D', com: '#5c6370',
};
export const MONO = 'DMono, "DejaVu Sans Mono", monospace';

/** dark background with a faint grid (drifts slowly with t). Fills past the edges for camera zoom. */
export function devBg(t = 0, o = {}) {
  ctx.fillStyle = D.bg; ctx.fillRect(-400, -400, W + 800, H + 800);
  const g = o.grid ?? 60, off = (t * (o.drift ?? 6)) % g;
  ctx.strokeStyle = D.grid; ctx.lineWidth = 2; ctx.beginPath();
  for (let x = -400 + off; x < W + 400; x += g) { ctx.moveTo(x, -400); ctx.lineTo(x, H + 400); }
  for (let y = -400 + off; y < H + 400; y += g) { ctx.moveTo(-400, y); ctx.lineTo(W + 400, y); }
  ctx.stroke();
  // soft top/bottom band (flat, two tones) so the caption zone reads well
  ctx.fillStyle = 'rgba(15,17,23,0.55)'; ctx.fillRect(-400, 1240, W + 800, 340);
}

/** monospace text. align 'center' | 'left' | 'right' */
export function mono(text, x, y, size, color = D.text, align = 'center', weight = 400, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.font = `${weight} ${size}px ${MONO}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  ctx.fillStyle = color; ctx.fillText(text, x, y); ctx.restore();
}
export function monoW(text, size, weight = 400) { ctx.save(); ctx.font = `${weight} ${size}px ${MONO}`; const w = ctx.measureText(text).width; ctx.restore(); return w; }

/** flat rounded card with a subtle border and a lighter top strip */
export function card(x, y, w, h, o = {}) {
  const r = o.r ?? 22;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  rr(x, y, w, h, r); ctx.fillStyle = o.fill ?? D.card; ctx.fill();
  if (o.top !== false) { ctx.save(); rr(x, y, w, h, r); ctx.clip(); ctx.fillStyle = o.topFill ?? D.cardTop; ctx.fillRect(x, y, w, Math.min(14, h * 0.15)); ctx.restore(); }
  rr(x, y, w, h, r); ctx.strokeStyle = o.stroke ?? D.border; ctx.lineWidth = o.lw ?? 4; ctx.stroke();
  ctx.restore();
}

/** one array cell (centre x,y). state: 'n' | 'active' (amber) | 'found' | 'dim' | 'danger' | 'ok' */
export function cell(x, y, size, value, o = {}) {
  const st = o.state || 'n', a = o.a ?? 1, s = o.scale ?? 1;
  const map = { n: [D.card, D.border, D.text], active: [D.amberBg, D.amber, D.amber], found: [D.amberBg, D.amber, D.amber],
    dim: [D.bg2, D.faint, D.faint], danger: [D.pinkBg, D.pink, D.pink], ok: [D.greenBg, D.green, D.green], blue: ['#14213a', D.blue, D.blue] };
  const [f, b, tc] = map[st];
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  card(-size / 2, -size * 0.42, size, size * 0.84, { fill: f, stroke: b, r: size * 0.12, lw: st === 'n' || st === 'dim' ? 4 : 6, topFill: st === 'n' ? D.cardTop : f });
  if (value != null) mono(String(value), 0, 2, size * (String(value).length > 2 ? 0.3 : 0.36), tc, 'center', 700);
  if (o.index != null) mono(String(o.index), 0, size * 0.62, size * 0.2, D.dim);
  ctx.restore();
}
/** a row of cells. Returns the x of each cell centre. cells: [{v, state, a, dy}] */
export function cellRow(cx, y, size, gap, cells, o = {}) {
  const n = cells.length, total = n * size + (n - 1) * gap, xs = [];
  cells.forEach((c, i) => { const x = cx - total / 2 + size / 2 + i * (size + gap); xs.push(x);
    cell(x, y + (c.dy || 0), size, c.v, { state: c.state, a: c.a, index: o.index === false ? null : i, scale: c.s }); });
  return xs;
}
/** pointer: small triangle pointing down at (x, y) with a mono label above */
export function pointer(x, y, label, color, a = 1, size = 46) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.moveTo(x - size * 0.45, y - size * 0.5); ctx.lineTo(x + size * 0.45, y - size * 0.5); ctx.lineTo(x, y); ctx.closePath();
  ctx.fillStyle = color; ctx.fill();
  mono(label, x, y - size * 1.25, size, color, 'center', 700);
  ctx.restore();
}

// tiny Java/C-ish highlighter: keywords, numbers, comments
const KW = new Set(['FROM', 'RUN', 'COPY', 'WORKDIR', 'AS', 'GET', 'int', 'while', 'if', 'else', 'return', 'for', 'new', 'long', 'class', 'public', 'static', 'void', 'SELECT', 'FROM', 'WHERE', 'CREATE', 'INDEX', 'ON', 'AND', 'EXPLAIN', 'ANALYZE', 'const', 'let', 'def', 'double', 'decimal', 'var', 'true', 'false', 'float', 'LIKE', 'volatile', 'ref', 'POST', 'await', 'async', 'function', 'try', 'catch', 'in', 'print', 'JOIN', 'INNER', 'of', 'NOT', 'EXISTS', 'IS', 'NULL', 'IN', 'TABLE', 'INT', 'TIMESTAMP', 'DATETIME', 'BIGINT', 'time_t', 'include', 'ORDER', 'BY', 'LIMIT', 'OFFSET', 'DESC']);
function tokens(s) { return s.match(/\/\/.*$|--(?=\s|$).*$|"[^"]*"|'[^']*'|\d[\d_,]*|[A-Za-z_]\w*|\s+|./g) || []; }
/** code card: lines (<= 6, short), hl = highlighted line index, hlColor, title. size = font px (>= 40 keeps it phone-readable) */
export function codeCard(x, y, w, lines, o = {}) {
  const size = o.size ?? 44, lh = size * 1.5, pad = 40, head = 70, h = head + pad + lines.length * lh + pad * 0.6;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  card(x, y, w, h, { fill: '#151823', stroke: D.border });
  // window dots + title
  [D.pink, D.amber, D.green].forEach((c, i) => circle(x + 40 + i * 32, y + 36, 9, c));
  if (o.title) mono(o.title, x + w / 2, y + 37, 30, D.dim);
  ctx.fillStyle = D.border; ctx.fillRect(x, y + head, w, 3);
  const show = o.show ?? lines.length;
  lines.forEach((ln, i) => {
    if (i >= show) return;
    const ly = y + head + pad + i * lh + lh / 2 - 6;
    if (i === o.hl) { ctx.save(); ctx.globalAlpha *= o.hlA ?? 1; rr(x + 14, ly - lh / 2 + 2, w - 28, lh - 4, 10); ctx.fillStyle = (o.hlColor ?? D.amber) + '2e'; ctx.fill();
      ctx.fillStyle = o.hlColor ?? D.amber; ctx.fillRect(x + 14, ly - lh / 2 + 2, 8, lh - 4); ctx.restore(); }
    let cx = x + pad + 10; ctx.font = `400 ${size}px ${MONO}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const strike = o.strike === i;
    for (const tk of tokens(ln)) {
      let col = D.text;
      if (tk.startsWith('//') || tk.startsWith('--')) col = D.com; else if (KW.has(tk)) col = D.kw; else if (/^\d/.test(tk)) col = D.num; else if (tk.startsWith('"') || tk.startsWith("'")) col = D.str; else if (tk === '*') col = o.starColor ?? D.text;
      if (o.dimOthers && i !== o.hl) col = D.faint;
      ctx.fillStyle = col; ctx.fillText(tk, cx, ly); cx += ctx.measureText(tk).width;
    }
    if (strike) line([[x + pad, ly], [cx, ly]], D.red, 5);
  });
  ctx.restore();
  return { h, lineY: (i) => y + head + pad + i * lh + lh / 2 - 6, lh };
}

/** counter card: small mono label over a big mono value */
export function counter(x, y, w, label, value, color = D.amber, o = {}) {
  const h = o.h ?? 190, s = o.size ?? 84;
  card(x - w / 2, y - h / 2, w, h, { a: o.a, stroke: o.stroke ?? D.border });
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  mono(label, x, y - h / 2 + 34, Math.min(36, s * 0.45), D.dim);
  mono(String(value), x, y + 20, s, color, 'center', 700);
  ctx.restore();
}

/** flat horizontal bar (a list of n items as one strip); frac 0..1 filled from `from` side */
export function bar(x, y, w, h, color, a = 1) { ctx.save(); ctx.globalAlpha *= a; rr(x, y, Math.max(0, w), h, Math.min(14, h / 2)); ctx.fillStyle = color; ctx.fill(); ctx.restore(); }

/** terminal window with lines [{t, c}] (c = color); show = how many lines are typed */
export function terminal(x, y, w, lines, o = {}) {
  const size = o.size ?? 38, lh = size * 1.45, head = 64, h = head + 30 + lines.length * lh + 20;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  card(x, y, w, h, { fill: '#0b0d12', stroke: o.stroke ?? D.border });
  [D.pink, D.amber, D.green].forEach((c, i) => circle(x + 36 + i * 30, y + 32, 8, c));
  mono(o.title ?? 'terminal', x + w / 2, y + 33, 28, D.dim);
  const show = o.show ?? lines.length;
  lines.forEach((l, i) => { if (i < show) mono(l.t, x + 30, y + head + 30 + i * lh + lh / 2 - 10, size, l.c ?? D.text, 'left', l.b ? 700 : 400); });
  ctx.restore(); return h;
}

/** green check mark, line-art */
export function check(x, y, s, color = D.green, a = 1, p = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  const pts = [[x - 40 * s, y], [x - 10 * s, y + 30 * s], [x + 45 * s, y - 35 * s]];
  const p1 = clamp(p * 2), p2 = clamp(p * 2 - 1);
  const mid = [lerp(pts[0][0], pts[1][0], p1), lerp(pts[0][1], pts[1][1], p1)];
  const end = [lerp(pts[1][0], pts[2][0], p2), lerp(pts[1][1], pts[2][1], p2)];
  line(p2 > 0 ? [pts[0], pts[1], end] : [pts[0], mid], color, 14 * s); ctx.restore();
}
/** line-art X mark (danger) */
export function xMark(x, y, s, color = D.red, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
  line([[x - 40 * s, y - 40 * s], [x + 40 * s, y + 40 * s]], color, 14 * s); line([[x + 40 * s, y - 40 * s], [x - 40 * s, y + 40 * s]], color, 14 * s); ctx.restore();
}
/** line-art bug glyph (software bug) */
export function bug(x, y, s, color = D.pink, a = 1, t = 0) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.lineCap = 'round';
  const wig = Math.sin(t * 18) * 6;
  for (let i = -1; i <= 1; i++) for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 30, i * 28); ctx.lineTo(sd * 62, i * 34 + wig * sd); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(0, 10, 34, 50, 0, 0, TAU); ctx.fillStyle = D.bg; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -46, 20, 0, TAU); ctx.fillStyle = D.bg; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(0, 58); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-10, -62); ctx.lineTo(-24, -86); ctx.moveTo(10, -62); ctx.lineTo(24, -86); ctx.stroke();
  ctx.restore();
}
/** field of tiny cells (a "huge list"); lit = index of one amber cell, a = alpha */
export function cellField(x, y, cols, rows, size, gap, o = {}) {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const i = r * cols + c, gone = o.gone ? o.gone(c, r, i) : 0;
    if (gone >= 1) continue;
    ctx.globalAlpha = i === o.lit ? (o.a ?? 1) : (o.a ?? 1) * (1 - gone) * (0.5 + 0.5 * rnd(i) * (o.twinkle ?? 0.6));
    rr(x + c * (size + gap), y + r * (size + gap), size, size, size * 0.2);
    ctx.fillStyle = i === o.lit ? D.amber : (o.color ? o.color(c, r, i) : D.faint); ctx.fill();
  }
  ctx.restore();
}
/** horizontal gauge with a max marker; value/max as fractions of w. over > 1 spills red past the marker */
export function gauge(x, y, w, h, frac, o = {}) {
  card(x, y, w, h, { r: h / 2, top: false, fill: D.bg2 });
  const f = Math.max(0, frac), mx = o.mark ?? 0.85;
  bar(x + 6, y + 6, (w - 12) * Math.min(f, mx), h - 12, o.color ?? D.cyan);
  if (f > mx) bar(x + 6 + (w - 12) * mx, y + 6, (w - 12) * (Math.min(f, 1) - mx), h - 12, D.red);
  const mxX = x + 6 + (w - 12) * mx; line([[mxX, y - 24], [mxX, y + h + 24]], D.text, 5);
  if (o.markLabel) mono(o.markLabel, mxX, y - 52, 34, D.dim);
}

// ═════════════════════════ DEV MAULI · NETWORK / SYSTEM VOCAB (added 2026-12-01) ═════════════════════════
/** dashed line from a to b; dash offset animates with t (flow direction a→b) */
export function dashLine(ax, ay, bx, by, color = D.dim, w = 5, t = 0, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash([18, 16]); ctx.lineDashOffset = -t * 60;
  ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); ctx.restore();
}
/** arrow head at (x,y) pointing along angle ang */
export function arrowHead(x, y, ang, color = D.dim, s = 26, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-s, -s * 0.55); ctx.lineTo(-s, s * 0.55); ctx.closePath();
  ctx.fillStyle = color; ctx.fill(); ctx.restore();
}
/** dashed arrow a→b, p = how much of it is drawn (0..1) */
export function flowArrow(ax, ay, bx, by, color = D.dim, p = 1, t = 0, a = 1) {
  if (p <= 0 || a <= 0) return; const ex = lerp(ax, bx, p), ey = lerp(ay, by, p);
  dashLine(ax, ay, ex, ey, color, 5, t, a); arrowHead(ex, ey, Math.atan2(by - ay, bx - ax), color, 26, a);
}
/** a labelled packet (pill) travelling: centre x,y */
export function packet(x, y, label, color = D.cyan, a = 1, size = 40) {
  if (a <= 0) return; const w = monoW(label, size, 700) + 56, h = size * 1.7;
  ctx.save(); ctx.globalAlpha *= a; rr(x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = D.bg2; ctx.fill();
  ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); mono(label, x, y + 2, size, color, 'center', 700, a);
}
/** isometric line-art box (system block). x,y = centre of top face; w = width, dep = height of the box */
export function isoBox(x, y, w, dep, o = {}) {
  const hw = w / 2, hh = w * 0.29, col = o.color ?? D.text, a = o.a ?? 1;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round'; ctx.lineWidth = o.lw ?? 4; ctx.strokeStyle = col;
  const top = [[x, y - hh], [x + hw, y], [x, y + hh], [x - hw, y]];
  // sides
  ctx.beginPath(); ctx.moveTo(x - hw, y); ctx.lineTo(x - hw, y + dep); ctx.lineTo(x, y + hh + dep); ctx.lineTo(x, y + hh); ctx.closePath(); ctx.fillStyle = o.side1 ?? '#141824'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + hw, y); ctx.lineTo(x + hw, y + dep); ctx.lineTo(x, y + hh + dep); ctx.lineTo(x, y + hh); ctx.closePath(); ctx.fillStyle = o.side2 ?? '#10131c'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); top.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.fillStyle = o.topFill ?? '#1b2030'; ctx.fill(); ctx.stroke();
  if (o.glow) { ctx.globalAlpha *= o.glow; ctx.beginPath(); top.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath(); ctx.fillStyle = (o.glowColor ?? D.amber) + '55'; ctx.fill(); }
  ctx.restore();
  if (o.label) mono(o.label, x, y + hh + dep + 52, o.labelSize ?? 38, o.labelColor ?? D.dim, 'center', 700, a);
}
/** isometric database cylinder (line art). x,y = centre of top ellipse */
export function dbCyl(x, y, w, h, o = {}) {
  const rx = w / 2, ry = w * 0.18, col = o.color ?? D.text, a = o.a ?? 1;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineWidth = 4; ctx.strokeStyle = col;
  ctx.beginPath(); ctx.moveTo(x - rx, y); ctx.lineTo(x - rx, y + h); ctx.ellipse(x, y + h, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(x + rx, y); ctx.fillStyle = '#121622'; ctx.fill(); ctx.stroke();
  for (let k = 1; k < 3; k++) { ctx.beginPath(); ctx.ellipse(x, y + h * k / 3, rx, ry, 0, 0, Math.PI); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fillStyle = '#1b2030'; ctx.fill(); ctx.stroke();
  ctx.restore();
  if (o.label) mono(o.label, x, y + h + ry + 52, o.labelSize ?? 38, o.labelColor ?? D.dim, 'center', 700, a);
}
/** line-art laptop (the client). x,y = centre of screen */
export function laptop(x, y, s = 1, o = {}) {
  const a = o.a ?? 1; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  rr(-110, -75, 220, 150, 12); ctx.fillStyle = '#141824'; ctx.fill(); ctx.strokeStyle = o.color ?? D.text; ctx.lineWidth = 4; ctx.stroke();
  rr(-94, -60, 188, 120, 6); ctx.fillStyle = o.screen ?? '#0b0d12'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-130, 75); ctx.lineTo(130, 75); ctx.lineTo(150, 98); ctx.lineTo(-150, 98); ctx.closePath(); ctx.fillStyle = '#141824'; ctx.fill(); ctx.stroke();
  ctx.restore(); if (o.label) mono(o.label, x, y + 150 * s, 38, o.labelColor ?? D.dim, 'center', 700, a);
}
/** line-art server rack (stack of 3 units). x,y = centre */
export function server(x, y, s = 1, o = {}) {
  const a = o.a ?? 1; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  for (let k = 0; k < 3; k++) { rr(-100, -105 + k * 72, 200, 62, 10); ctx.fillStyle = '#141824'; ctx.fill(); ctx.strokeStyle = o.color ?? D.text; ctx.lineWidth = 4; ctx.stroke();
    circle(-70, -74 + k * 72, 7, k === 0 && o.led ? o.led : D.green); ctx.fillStyle = D.faint; ctx.fillRect(-40, -78 + k * 72, 110, 8); }
  ctx.restore(); if (o.label) mono(o.label, x, y + 150 * s, 38, o.labelColor ?? D.dim, 'center', 700, a);
}
/** browser address bar card: text typed up to `chars`, caret blinks with t. x,y = top-left */
export function addressBar(x, y, w, text, o = {}) {
  const h = o.h ?? 120, a = o.a ?? 1, size = o.size ?? 50;
  card(x, y, w, h, { r: h / 2, a, top: false, fill: '#151823', stroke: o.stroke ?? D.border, lw: 5 });
  ctx.save(); ctx.globalAlpha *= a;
  // lock / globe glyph
  ctx.strokeStyle = o.lockColor ?? D.dim; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x + 70, y + h / 2, 22, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x + 70, y + h / 2, 10, 22, 0, 0, TAU); ctx.moveTo(x + 48, y + h / 2); ctx.lineTo(x + 92, y + h / 2); ctx.stroke();
  const shown = text.slice(0, o.chars ?? text.length);
  mono(shown, x + 120, y + h / 2 + 2, size, D.text, 'left', 400);
  if (o.caret !== false && Math.floor((o.t ?? 0) * 2.5) % 2 === 0) { const cx = x + 124 + monoW(shown, size); ctx.fillStyle = D.cyan; ctx.fillRect(cx, y + h / 2 - size * 0.55, 5, size * 1.1); }
  ctx.restore();
}
/** keyboard key with a label; press 0..1 pushes it down and lights it amber */
export function keycap(x, y, w, h, label, press = 0, o = {}) {
  const dy = press * 14, a = o.a ?? 1;
  ctx.save(); ctx.globalAlpha *= a;
  rr(x - w / 2, y - h / 2 + 18, w, h, 22); ctx.fillStyle = '#0a0c11'; ctx.fill();
  rr(x - w / 2, y - h / 2 + dy, w, h, 22); ctx.fillStyle = press > 0.5 ? D.amberBg : D.card; ctx.fill();
  ctx.strokeStyle = press > 0.5 ? D.amber : D.border; ctx.lineWidth = 5; ctx.stroke();
  ctx.restore(); mono(label, x, y + dy, o.size ?? 54, press > 0.5 ? D.amber : D.text, 'center', 700, a);
}
/** padlock (line art). open 0..1 lifts the shackle; color */
export function padlock(x, y, s = 1, color = D.green, open = 0, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = color; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-42, -20); ctx.lineTo(-42, -60 - open * 30); ctx.arc(0, -60 - open * 30, 42, Math.PI, 0); ctx.lineTo(42, -20 - open * 50); ctx.stroke();
  rr(-70, -24, 140, 110, 18); ctx.fillStyle = D.bg2; ctx.fill(); ctx.lineWidth = 8; ctx.stroke();
  circle(0, 20, 13, color); ctx.fillStyle = color; ctx.fillRect(-5, 22, 10, 30); ctx.restore();
}
/** key glyph (line art), rot in rad */
export function keyGlyph(x, y, s = 1, color = D.amber, rot = 0, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.strokeStyle = color; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-40, 0, 28, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(60, 0); ctx.moveTo(40, 0); ctx.lineTo(40, 22); ctx.moveTo(58, 0); ctx.lineTo(58, 18); ctx.stroke(); ctx.restore();
}
/** tree node (rounded pill with mono label) */
export function treeNode(x, y, label, o = {}) {
  const size = o.size ?? 40, w = Math.max(monoW(label, size, 700) + 60, 140), h = size * 1.9, a = o.a ?? 1, col = o.color ?? D.text;
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(o.s ?? 1, o.s ?? 1);
  rr(-w / 2, -h / 2, w, h, 18); ctx.fillStyle = o.fill ?? D.card; ctx.fill(); ctx.strokeStyle = o.stroke ?? col; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  mono(label, x, y + 2, size * (o.s ?? 1), col, 'center', 700, a);
}
/** edge between two tree nodes, p = drawn fraction */
export function treeEdge(ax, ay, bx, by, p = 1, color = D.faint, a = 1) { if (p <= 0) return; ctx.save(); ctx.globalAlpha *= a; line([[ax, ay], [lerp(ax, bx, p), lerp(ay, by, p)]], color, 5); ctx.restore(); }
/** protocol layer stack: layers [{t, c, strike, a, dy}] drawn top→bottom, centre x, top y */
export function layerStack(x, y, w, layers, o = {}) {
  const h = o.h ?? 120, gap = o.gap ?? 22;
  layers.forEach((l, i) => { const a = l.a ?? 1; if (a <= 0) return; const ly = y + i * (h + gap) + (l.dy || 0);
    card(x - w / 2, ly, w, h, { a, stroke: l.c ?? D.border, lw: 6, fill: l.fill ?? D.card });
    mono(l.t, x, ly + h / 2 + 2, o.size ?? 56, l.c ?? D.text, 'center', 700, a);
    if (l.strike) { ctx.save(); ctx.globalAlpha *= a; line([[x - w / 2 + 30, ly + h / 2], [lerp(x - w / 2 + 30, x + w / 2 - 30, l.strike), ly + h / 2]], D.red, 10); ctx.restore(); }
  });
}
/** a lane diagram of a handshake: client at left x1, server at right x2, vertical time axis from y0 */
export function laneHeads(x1, x2, y0, y1, o = {}) {
  dashLine(x1, y0, x1, y1, D.faint, 4, 0, o.a ?? 1); dashLine(x2, y0, x2, y1, D.faint, 4, 0, o.a ?? 1);
}

// ═════════════════════════ DEV MAULI · SQL VOCAB (added 2026-12-02) ═════════════════════════
/** SQL table / index card. cols [{name, w}], rows [[cell strings]]. x,y = top-left.
 *  o: title, stroke, size (font), rowH, hlRow (row index), hlColor, hlCols (Set of col idx to tint hlColor), hlA (0..1),
 *  colA(ci) -> alpha for a column (ghosting), rowA(ri) -> alpha for a row, headColor.
 *  Returns { w, h, rowY(ri) (centre), colX(ci) (centre), colL(ci) } */
export function sqlTable(x, y, cols, rows, o = {}) {
  const size = o.size ?? 32, rowH = o.rowH ?? size * 2.3, head = o.title ? 70 : 0, hdr = size * 2.1;
  const w = cols.reduce((a, c) => a + c.w, 0), h = head + hdr + rows.length * rowH + 10, a = o.a ?? 1;
  const colL = (ci) => x + cols.slice(0, ci).reduce((s2, c) => s2 + c.w, 0);
  const colX = (ci) => colL(ci) + cols[ci].w / 2, rowY = (ri) => y + head + hdr + ri * rowH + rowH / 2;
  if (a <= 0) return { w, h, rowY, colX, colL };
  ctx.save(); ctx.globalAlpha *= a;
  card(x, y, w, h, { fill: o.fill ?? '#151823', stroke: o.stroke ?? D.border, lw: o.lw ?? 4, top: false });
  if (o.title) { mono(o.title, x + w / 2, y + 38, 30, o.titleColor ?? D.dim, 'center', 700); ctx.fillStyle = D.border; ctx.fillRect(x, y + head, w, 3); }
  // header row
  ctx.fillStyle = '#1b1f2c'; ctx.fillRect(x + 3, y + head + 3, w - 6, hdr - 3);
  cols.forEach((c, ci) => { const ca = o.colA ? o.colA(ci) : 1; if (ca > 0) mono(c.name, colX(ci), y + head + hdr / 2 + 2, size * 0.9, o.hlCols?.has(ci) ? (o.colColor ?? D.cyan) : (o.headColor ?? D.dim), 'center', 700, ca); });
  ctx.fillStyle = D.border; ctx.fillRect(x, y + head + hdr, w, 3);
  rows.forEach((r, ri) => {
    const ra = o.rowA ? o.rowA(ri) : 1; if (ra <= 0) return;
    const ry = y + head + hdr + ri * rowH;
    if (ri > 0) { ctx.fillStyle = D.grid; ctx.fillRect(x + 10, ry, w - 20, 2); }
    const isHl = ri === o.hlRow;
    if (isHl && (o.hlA ?? 1) > 0) { ctx.save(); ctx.globalAlpha *= (o.hlA ?? 1) * ra; rr(x + 8, ry + 5, w - 16, rowH - 10, 10); ctx.fillStyle = (o.hlColor ?? D.amber) + '30'; ctx.fill();
      ctx.strokeStyle = o.hlColor ?? D.amber; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
    r.forEach((v, ci) => { const ca = o.colA ? o.colA(ci) : 1; if (ca <= 0) return;
      const col = isHl && (o.hlA ?? 1) > 0.5 ? (o.hlColor ?? D.amber) : (o.cellColor ? o.cellColor(ri, ci) : D.text);
      mono(String(v), colX(ci), ry + rowH / 2 + 2, size, col, 'center', isHl ? 700 : 400, ra * ca); });
  });
  ctx.restore();
  return { w, h, rowY, colX, colL };
}
/** dashed ghost chip for something that is NOT there (missing column): pink dashed outline + label */
export function ghostChip(x, y, label, o = {}) {
  const a = o.a ?? 1, size = o.size ?? 40; if (a <= 0) return;
  const w = monoW(label, size, 700) + 70, h = size * 2;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(o.s ?? 1, o.s ?? 1);
  ctx.setLineDash([14, 12]); rr(-w / 2, -h / 2, w, h, 16); ctx.fillStyle = o.fill ?? D.pinkBg; ctx.fill(); ctx.strokeStyle = o.color ?? D.pink; ctx.lineWidth = 5; ctx.stroke();
  ctx.setLineDash([]); ctx.restore();
  mono(label, x, y + 2, size * (o.s ?? 1), o.color ?? D.pink, 'center', 700, a);
}
/** stacked row-width bar: segs [{label, w, c}] laid left→right from x; p 0..1 reveals segments in order. y = top */
export function rowBar(x, y, segs, h = 110, p = 1, o = {}) {
  let cx = x; const n = segs.length;
  segs.forEach((sg, i) => { const q = clamp(p * n - i); if (q <= 0) { cx += sg.w + 8; return; }
    ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * clamp(q * 3);
    rr(cx, y, sg.w * (0.6 + 0.4 * q), h, 14); ctx.fillStyle = (sg.c ?? D.cyan) + '33'; ctx.fill(); ctx.strokeStyle = sg.c ?? D.cyan; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
    mono(sg.label, cx + sg.w / 2, y + h / 2 + 2, sg.size ?? 34, sg.c ?? D.cyan, 'center', 700, (o.a ?? 1) * clamp(q * 3));
    cx += sg.w + 8; });
  return cx;
}

// ═════════════════════════ DEV MAULI · NUMBERS / FLOATING POINT VOCAB (added 2026-12-04) ═════════════════════════
/** fraction bar: a whole (0..1) of width w at x,y (top-left); pieces [{f, c, label, p}] stack left→right,
 *  p 0..1 = grow-in. o.target = fraction to mark with an amber line + o.targetLabel. Returns {xAt(f)} */
export function fracBar(x, y, w, h, pieces, o = {}) {
  const a = o.a ?? 1, xAt = (f) => x + w * f;
  card(x, y, w, h, { a, r: 18, top: false, fill: D.bg2, stroke: D.border });
  ctx.save(); ctx.globalAlpha *= a;
  let acc = 0;
  pieces.forEach((pc) => { const q = clamp(pc.p ?? 1); if (q <= 0) { acc += pc.f; return; }
    const px = xAt(acc), pw = w * pc.f * eo(q), c = pc.c ?? D.cyan;
    ctx.save(); ctx.globalAlpha *= clamp(q * 3); rr(px + 4, y + 8, Math.max(2, pw - 8), h - 16, Math.min(12, pw / 3)); ctx.fillStyle = c + '40'; ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
    if (pc.label && q > 0.3) mono(pc.label, px + w * pc.f / 2, y - 44, pc.size ?? 42, c, 'center', 700, a * clamp((q - 0.3) * 3));
    acc += pc.f; });
  ctx.restore();
  if (o.target != null && (o.targetA ?? 1) > 0) { const tx = xAt(o.target), ta = a * (o.targetA ?? 1);
    ctx.save(); ctx.globalAlpha *= ta; line([[tx, y - 16], [tx, y + h + 16]], D.amber, 7); ctx.restore();
    if (o.targetLabel) mono(o.targetLabel, tx, y + h + 60, 44, D.amber, 'center', 700, ta); }
  return { xAt };
}
/** number line from x1 to x2 at y. ticks [{x, label, c, size, up, a, big}] (label below unless up). */
export function numLine(x1, x2, y, ticks = [], o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; line([[x1, y], [x2, y]], o.color ?? D.dim, 6);
  arrowHead(x2 + 20, y, 0, o.color ?? D.dim, 28); ctx.restore();
  ticks.forEach((tk) => { const ta = a * (tk.a ?? 1); if (ta <= 0) return; const c = tk.c ?? D.text, len = tk.big ? 44 : 30;
    ctx.save(); ctx.globalAlpha *= ta; line([[tk.x, y - len], [tk.x, y + len]], c, tk.big ? 8 : 6); ctx.restore();
    if (tk.label) mono(tk.label, tk.x, tk.up ? y - len - 44 : y + len + 46, tk.size ?? 40, c, 'center', 700, ta); });
}
/** CPU chip (line art) with a mono label in the middle. x,y = centre */
export function chip(x, y, s = 1, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = o.color ?? D.text; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let k = -3; k <= 3; k++) { const d = k * 40; ctx.beginPath();
    ctx.moveTo(d, -150); ctx.lineTo(d, -190); ctx.moveTo(d, 150); ctx.lineTo(d, 190); ctx.moveTo(-150, d); ctx.lineTo(-190, d); ctx.moveTo(150, d); ctx.lineTo(190, d); ctx.stroke(); }
  rr(-150, -150, 300, 300, 26); ctx.fillStyle = '#141824'; ctx.fill(); ctx.stroke();
  rr(-95, -95, 190, 190, 14); ctx.strokeStyle = o.core ?? D.cyan; ctx.lineWidth = 5; ctx.stroke();
  ctx.restore(); if (o.label) mono(o.label, x, y + 2, (o.size ?? 46) * s, o.core ?? D.cyan, 'center', 700, a);
}
/** a tape of bit cells (strings '0'/'1'), centre-left x, y; bits [{v, state, a, dx, dy}] using cell(). Returns xs */
export function bitTape(x, y, size, gap, bits) {
  return bits.map((b, i) => { const bx = x + size / 2 + i * (size + gap) + (b.dx || 0);
    if ((b.a ?? 1) > 0) cell(bx, y + (b.dy || 0), size, b.v, { state: b.state, a: b.a, scale: b.s }); return bx; });
}

// ═════════════════════════ DEV MAULI · AI TOOLS VOCAB (added 2026-12-05) ═════════════════════════
/** 4-point AI sparkle glyph (filled), r = radius */
export function aiGlyph(x, y, r, color = D.cyan, a = 1, rot = 0) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath();
  for (let i = 0; i < 4; i++) { const an = i * Math.PI / 2; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); ctx.lineTo(Math.cos(an + Math.PI / 4) * r * 0.28, Math.sin(an + Math.PI / 4) * r * 0.28); }
  ctx.closePath(); ctx.fillStyle = color; ctx.fill(); ctx.restore();
}
/** chat bubble. x,y = top-left; lines [{t, c, b}] (mono); o: side 'left'|'right' (tail side), fill, stroke, size, a, s (pop scale about top-left), ai (draws a sparkle avatar left of it), show (# of chars typed across all lines). Returns h */
export function chatBubble(x, y, w, lines, o = {}) {
  const size = o.size ?? 40, lh = size * 1.45, pad = 34, h = pad * 2 + lines.length * lh - (lh - size) , a = o.a ?? 1, s = o.s ?? 1;
  if (a <= 0 || s <= 0) return h;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  const r = 30; rr(0, 0, w, h, o.side === 'right' ? [r, r, 6, r] : [r, r, r, 6]); ctx.fillStyle = o.fill ?? D.card; ctx.fill();
  ctx.strokeStyle = o.stroke ?? D.border; ctx.lineWidth = 4; ctx.stroke();
  let left = o.show ?? 1e9;
  lines.forEach((l, i) => { if (left <= 0) return; const txt = l.t.slice(0, Math.max(0, left)); left -= l.t.length;
    mono(txt, pad, pad + i * lh + size / 2, size, l.c ?? D.text, 'left', l.b ? 700 : 400); });
  ctx.restore();
  if (o.ai) { circle(x - 62, y + h - 40, 40, '#14213a'); ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.arc(x - 62, y + h - 40, 40, 0, TAU); ctx.strokeStyle = D.cyan; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); aiGlyph(x - 62, y + h - 40, 24, D.cyan, a); }
  return h;
}
/** line-art die showing 5 pips. x,y = centre, s = scale (1 = 160 px), rot rad */
export function dice(x, y, s = 1, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? 0); ctx.scale(s, s);
  rr(-80, -80, 160, 160, 28); ctx.fillStyle = D.bg2; ctx.fill(); ctx.strokeStyle = o.color ?? D.text; ctx.lineWidth = 7; ctx.stroke();
  for (const [px, py] of [[-40, -40], [40, -40], [0, 0], [-40, 40], [40, 40]]) circle(px, py, 13, o.color ?? D.text);
  ctx.restore();
}

// ═════════════════════════ DEV MAULI · HASHING VOCAB (added 2026-12-06) ═════════════════════════
/** hash function "machine": card with hash() title and a spinning dashed ring. x,y = centre. o.spin 0..1, o.a, o.label */
export function hashBox(x, y, w, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  card(x - w / 2, y - h / 2, w, h, { a, stroke: o.stroke ?? D.kw, lw: 6, fill: '#171a28' });
  ctx.save(); ctx.globalAlpha *= a;
  const r = Math.min(w, h) * 0.2, cy = y - h * 0.08, sp = o.spin ?? 0;
  ctx.setLineDash([14, 12]); ctx.lineDashOffset = -(o.t ?? 0) * 80 * (0.3 + sp); ctx.strokeStyle = sp > 0.05 ? D.cyan : D.faint; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(x, cy, r, 0, TAU); ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(x, cy, r * 0.45, 0, TAU); ctx.strokeStyle = sp > 0.05 ? D.cyan : D.faint; ctx.stroke();
  ctx.restore();
  mono(o.label ?? 'hash()', x, y + h * 0.33, o.size ?? 52, D.kw, 'center', 700, a);
}
/** vertical array of slots (buckets). x = left of the cells, y = top, n rows of rowH, cell width w.
 *  o.vals[i] = label, o.state[i] = cell state ('n'|'active'|'danger'|'ok'|'dim'|'blue'), o.a, o.rowA(i), o.index (default true).
 *  Returns { y(i) centre, x: centre x, r: right edge }. */
export function slotCol(x, y, n, rowH, w, o = {}) {
  const a = o.a ?? 1, cy = (i) => y + i * rowH + rowH / 2;
  const map = { n: [D.card, D.border, D.text], active: [D.amberBg, D.amber, D.amber], danger: [D.pinkBg, D.pink, D.pink],
    ok: [D.greenBg, D.green, D.green], dim: [D.bg2, D.faint, D.faint], blue: ['#14213a', D.blue, D.blue] };
  for (let i = 0; i < n; i++) {
    const ra = a * (o.rowA ? o.rowA(i) : 1); if (ra <= 0) continue;
    const [f, b, tc] = map[(o.state && o.state[i]) || 'n'];
    card(x, cy(i) - rowH * 0.42, w, rowH * 0.84, { a: ra, fill: f, stroke: b, r: 14, lw: (o.state && o.state[i] && o.state[i] !== 'n') ? 6 : 4, top: false });
    if (o.index !== false) mono(String(i), x - 34, cy(i) + 2, o.idxSize ?? 34, D.dim, 'right', 400, ra);
    const v = o.vals && o.vals[i]; if (v) mono(v, x + w / 2, cy(i) + 2, o.size ?? Math.min(40, rowH * 0.42), tc, 'center', 700, ra);
  }
  return { y: cy, x: x + w / 2, r: x + w };
}
/** linked-list chain to the right of a slot: starts at x0, centre y; items [{t, c, a}]; arrows between. Returns end x. */
export function chain(x0, y, items, o = {}) {
  const size = o.size ?? 36, gap = o.gap ?? 60, h = o.h ?? size * 1.9; let x = x0;
  items.forEach((it, i) => {
    const a = it.a ?? 1, w = o.w ?? (monoW(it.t, size, 700) + 44);
    if (a > 0) {
      flowArrow(x, y, x + gap - 8, y, it.c ?? D.dim, 1, o.t ?? 0, a);
      card(x + gap, y - h / 2, w, h, { a, fill: D.bg2, stroke: it.c ?? D.border, lw: 5, r: 14, top: false });
      mono(it.t, x + gap + w / 2, y + 2, size, it.c ?? D.text, 'center', 700, a);
    }
    x += gap + w;
  });
  return x;
}
/** big Big-O label, e.g. 'O(1)'. color, scale s, a */
export function bigO(x, y, text, color = D.green, s = 1, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); mono(text, 0, 0, 220, color, 'center', 700, a); ctx.restore();
}

// ═════════════════════════ DEV MAULI · RATE LIMIT VOCAB (added 2026-12-07) ═════════════════════════
/** token coin (amber ring). x,y centre, r radius. o: color, fill, a, s, label (false = no letter) */
export function token(x, y, r = 40, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const c = o.color ?? D.amber, s = o.s ?? 1;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = o.fill ?? D.amberBg; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = Math.max(4, r * 0.14); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.56, 0, TAU); ctx.lineWidth = Math.max(3, r * 0.08); ctx.stroke();
  ctx.restore();
}
/** centre of token slot i inside a bucket (x centre, y top rim, h height). 3 per row from the bottom, rows staggered */
export function bucketSlot(x, y, h, i, r = 44) {
  const row = Math.floor(i / 3), col = i % 3;
  return [x + (col - 1) * r * 2.2 + (row % 2 ? r * 0.35 : 0), y + h - r - 18 - row * r * 2.05];
}
/** token bucket (line art). x centre, y top rim, w rim width, h height.
 *  o: n tokens shown, r token radius, color (outline), hide(i) skip token i, capLine (dashed "max" line at 10 tokens), capLabel, a, label */
export function tokenBucket(x, y, w, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const bw = w * 0.8, col = o.color ?? D.text, r = o.r ?? 44;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x - bw / 2, y + h); ctx.lineTo(x + bw / 2, y + h); ctx.lineTo(x + w / 2, y);
  ctx.fillStyle = o.fill ?? '#141824'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y + h, bw / 2, 22, 0, 0, Math.PI); ctx.stroke();
  ctx.restore();
  const n = Math.max(0, Math.floor(o.n ?? 0));
  for (let i = 0; i < n; i++) { if (o.hide && o.hide(i)) continue; const [tx, ty] = bucketSlot(x, y, h, i, r); token(tx, ty, r, { a }); }
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.ellipse(x, y, w / 2, 26, 0, 0, TAU); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.stroke(); ctx.restore();
  if (o.capLine) { const cy = y + h - r - 18 - 3 * r * 2.05 - r - 8; dashLine(x - w / 2 + 30, cy, x + w / 2 - 30, cy, o.capColor ?? D.dim, 4, 0, a * o.capLine);
    if (o.capLabel) mono(o.capLabel, x + w / 2 + 20, cy, 34, o.capColor ?? D.dim, 'left', 700, a * o.capLine); }
  if (o.label) mono(o.label, x, y + h + 70, 40, o.labelColor ?? D.dim, 'center', 700, a);
}
/** speed-limit sign: ring + big mono value + small unit. x,y centre, r radius */
export function limitSign(x, y, r, value, unit, o = {}) {
  const a = o.a ?? 1, s = o.s ?? 1; if (a <= 0 || s <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = D.bg2; ctx.fill(); ctx.strokeStyle = o.color ?? D.red; ctx.lineWidth = r * 0.16; ctx.stroke();
  ctx.restore();
  mono(String(value), x, y - r * 0.12 * s, r * 0.9 * s, D.text, 'center', 700, a);
  mono(unit, x, y + r * 0.48 * s, r * 0.15 * s, D.dim, 'center', 700, a);
}

// ═════════════════════════ DEV MAULI · AUTH / JWT VOCAB (added 2026-12-08) ═════════════════════════
/** wrapped monospace token string with coloured parts. parts [{t, c, a}] joined by '.' (dots in o.dotColor).
 *  x = left, y = centre of first row, cols = chars per row. o.size, o.lh, o.show (chars typed), o.dotA, o.dotColor, o.dotScale.
 *  Returns { rows, w, h, charPos(k) -> [x, y] } */
export function tokenText(x, y, parts, o = {}) {
  const size = o.size ?? 46, lh = o.lh ?? size * 1.45, cols = o.cols ?? 30, cw = monoW('M', size, 700);
  const chars = [];
  parts.forEach((p, pi) => { if (pi > 0) chars.push({ ch: '.', c: o.dotColor ?? D.text, a: o.dotA ?? 1, dot: true }); for (const ch of p.t) chars.push({ ch, c: p.c, a: p.a ?? 1, part: pi }); });
  const show = o.show ?? chars.length;
  ctx.save(); ctx.font = `700 ${size}px ${MONO}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  chars.forEach((c, k) => { if (k >= show) return; const r = Math.floor(k / cols), cx = x + (k % cols) * cw + cw / 2, cy = y + r * lh;
    ctx.save(); ctx.globalAlpha *= c.a; ctx.fillStyle = c.c;
    if (c.dot && o.dotScale) { ctx.translate(cx, cy); ctx.scale(o.dotScale, o.dotScale); ctx.fillText(c.ch, 0, 0); } else ctx.fillText(c.ch, cx, cy);
    ctx.restore(); });
  ctx.restore();
  const rows = Math.ceil(chars.length / cols);
  return { rows, w: cols * cw, h: rows * lh, charPos: (k) => [x + (k % cols) * cw + cw / 2, y + Math.floor(k / cols) * lh] };
}
/** line-art eye (reading); open 0..1 */
export function eye(x, y, s = 1, color = D.cyan, a = 1, open = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = color; ctx.lineWidth = 10; ctx.lineCap = 'round';
  const k = Math.max(0.05, open);
  ctx.beginPath(); ctx.moveTo(-80, 0); ctx.quadraticCurveTo(0, -70 * k, 80, 0); ctx.quadraticCurveTo(0, 70 * k, -80, 0); ctx.closePath(); ctx.fillStyle = D.bg2; ctx.fill(); ctx.stroke();
  if (open > 0.3) { ctx.beginPath(); ctx.arc(0, 0, 26 * k, 0, TAU); ctx.fillStyle = color; ctx.fill(); circle(8, -8, 7 * k, D.bg); }
  ctx.restore();
}
/** line-art shield (integrity); p = check drawn 0..1 */
export function shield(x, y, s = 1, color = D.green, a = 1, p = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = color; ctx.lineWidth = 10; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, -90); ctx.lineTo(75, -62); ctx.lineTo(70, 10); ctx.quadraticCurveTo(60, 62, 0, 95); ctx.quadraticCurveTo(-60, 62, -70, 10); ctx.lineTo(-75, -62); ctx.closePath();
  ctx.fillStyle = D.bg2; ctx.fill(); ctx.stroke(); ctx.restore();
  check(x, y + 2 * s, 0.75 * s, color, a, p);
}
/** labelled machine card (e.g. "base64url decode", "HMAC-SHA256") with a moving scan bar. x,y = centre */
export function machine(x, y, w, h, label, o = {}) {
  const a = o.a ?? 1, col = o.color ?? D.cyan;
  card(x - w / 2, y - h / 2, w, h, { a, stroke: col, lw: 6, fill: '#151a26' });
  ctx.save(); ctx.globalAlpha *= a; rr(x - w / 2 + 20, y + h / 2 - 34, w - 40, 12, 6); ctx.fillStyle = D.bg2; ctx.fill();
  const u = ((o.t ?? 0) * 1.6) % 1; rr(x - w / 2 + 20 + (w - 140) * u, y + h / 2 - 34, 100, 12, 6); ctx.fillStyle = col; ctx.fill(); ctx.restore();
  mono(label, x, y - 12, o.size ?? 46, col, 'center', 700, a);
  if (o.icon === 'key') keyGlyph(x + w / 2 - 70, y - h / 2 + 2, 0.6, D.amber, -0.3, a);
}

// ═════════════════════════ DEV MAULI · INDEX / B-TREE VOCAB (added 2026-12-09) ═════════════════════════
/** B-tree page: a card of sorted key slots. x,y = centre. keys [string]; o: kw (slot width), h, size, hl (slot idx, amber),
 *  hlColor, color (stroke), a, s (scale), more (true adds a dim '…' slot), label (small mono above), fill.
 *  Returns { w, h, kx(i) slot centre x, gx(i) x of the boundary before slot i (i=0 left edge, i=n right edge), top, bot } */
export function pageNode(x, y, keys, o = {}) {
  const kw = o.kw ?? 120, h = o.h ?? 86, size = o.size ?? 38, pad = 10, a = o.a ?? 1, s = o.s ?? 1;
  const all = o.more ? [...keys, '…'] : keys, n = all.length, w = n * kw + pad * 2;
  const L0 = x - (w * s) / 2, kx = (i) => L0 + (pad + kw * i + kw / 2) * s, gx = (i) => L0 + (pad + kw * i) * s;
  const out = { w: w * s, h: h * s, kx, gx, top: y - (h * s) / 2, bot: y + (h * s) / 2 };
  if (a <= 0) return out;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  card(-w / 2, -h / 2, w, h, { r: 16, fill: o.fill ?? D.card, stroke: o.color ?? D.border, lw: o.color ? 6 : 4 });
  all.forEach((k, i) => {
    const cx = -w / 2 + pad + kw * i + kw / 2;
    if (i > 0) { ctx.fillStyle = D.border; ctx.fillRect(cx - kw / 2 - 1, -h / 2 + 14, 3, h - 28); }
    if (i === o.hl) { rr(cx - kw / 2 + 6, -h / 2 + 8, kw - 12, h - 16, 10); ctx.fillStyle = (o.hlColor ?? D.amber) + '33'; ctx.fill(); ctx.strokeStyle = o.hlColor ?? D.amber; ctx.lineWidth = 4; ctx.stroke(); }
    const col = i === o.hl ? (o.hlColor ?? D.amber) : k === '…' ? D.dim : (o.textColor ?? D.text);
    mono(k, cx, 2, size * (k.length > 4 ? 0.85 : 1), col, 'center', 700);
  });
  ctx.restore();
  if (o.label) mono(o.label, x, y - (h * s) / 2 - 34, 30, o.labelColor ?? D.dim, 'center', 700, a);
  return out;
}
/** solid down-link between pages (a child pointer), p = drawn fraction, with a small arrow head at the end */
export function pageLink(ax, ay, bx, by, p = 1, color = D.faint, a = 1, w = 5) {
  if (p <= 0 || a <= 0) return; const ex = lerp(ax, bx, p), ey = lerp(ay, by, p);
  ctx.save(); ctx.globalAlpha *= a; line([[ax, ay], [ex, ey]], color, w); ctx.restore();
  if (p > 0.95) arrowHead(ex, ey, Math.atan2(by - ay, bx - ax), color, 20, a);
}

// ═════════════════════════ DEV MAULI · TEXT / UNICODE VOCAB (added 2026-12-10) ═════════════════════════
export const EMOJI_FONT = '"Noto Color Emoji", "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
/** a colour emoji (system Noto Color Emoji), centre x,y. s = scale multiplier, rot = rotation */
export function emoji(ch, x, y, size, a = 1, s = 1, rot = 0) {
  if (a <= 0 || s <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.font = `${size}px ${EMOJI_FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(ch, 0, size * 0.04); ctx.restore();
}
/** a 16-bit code-unit box: cell with a hex value and an optional small label under it (instead of the index) */
export function unitBox(x, y, size, hex, o = {}) {
  cell(x, y, size, hex, { state: o.state, a: o.a, scale: o.s });
  if (o.label) mono(o.label, x, y + size * 0.62 * (o.s ?? 1), o.labelSize ?? size * 0.2, o.labelColor ?? D.dim, 'center', 400, o.a ?? 1);
}
/** a broken-glyph box (lone surrogate / U+FFFD shown as a box with '?'), centre x,y */
export function brokenGlyph(x, y, s = 1, color = D.red, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  rr(-48, -62, 96, 124, 12); ctx.fillStyle = D.redBg; ctx.fill(); ctx.setLineDash([12, 9]); ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.stroke(); ctx.setLineDash([]);
  mono('?', 0, 4, 84, color, 'center', 700); ctx.restore();
}
/** square bracket under a span x1..x2 at y with a mono label below (p = draw progress 0..1) */
export function underBracket(x1, x2, y, label, color = D.cyan, p = 1, a = 1, size = 40) {
  if (p <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const m = (x1 + x2) / 2, hw = (x2 - x1) / 2 * p;
  line([[m - hw, y - 24], [m - hw, y], [m + hw, y], [m + hw, y - 24]], color, 6); ctx.restore();
  if (label) mono(label, m, y + 50, size, color, 'center', 700, a * clamp(p * 2 - 1));
}

// ═════════════════════════ DEV MAULI · CONTAINERS / DOCKER (added 2026-12-11) ═════════════════════════
/** one image layer card: instruction text left (mono), size right. x,y = top-left.
 *  o: color (accent), a, size (font), sizeLabel, lock (0..1 shows a small padlock at right), glow (0..1 tint fill), dim */
export function layerCard(x, y, w, h, text, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const col = o.color ?? D.text, fs = o.size ?? 40;
  const fill = o.glow ? (col === D.amber ? D.amberBg : col === D.pink ? D.pinkBg : col === D.green ? D.greenBg : '#14213a') : D.card;
  card(x, y, w, h, { a, stroke: o.dim ? D.faint : col, lw: 6, fill: o.dim ? D.bg2 : fill, topFill: o.glow ? fill : D.cardTop });
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = o.dim ? D.faint : col; rr(x + 18, y + 18, 10, h - 36, 5); ctx.fill();
  ctx.restore();
  mono(text, x + 50, y + h / 2 + 2, fs, o.dim ? D.faint : D.text, 'left', 700, a);
  const lk = o.lock ?? 0;
  if (o.sizeLabel) mono(o.sizeLabel, x + w - (lk > 0 ? 100 : 36), y + h / 2 + 2, fs, o.dim ? D.faint : col, 'right', 700, a);
  if (lk > 0) padlock(x + w - 52, y + h / 2 - 6, 0.26 * eo(lk), D.dim, 0, a);
}
/** a vertical stack of layer cards, base at the BOTTOM. layers [{t, size, c, a, dy, glow, dim, lock}] (index 0 = base).
 *  x = left, yBottom = top-left y of the base card. Returns the top-left y of each card. */
export function layerTower(x, yBottom, w, layers, o = {}) {
  const h = o.h ?? 120, gap = o.gap ?? 22, ys = [];
  layers.forEach((l, i) => { const y = yBottom - i * (h + gap) + (l.dy || 0); ys.push(y);
    layerCard(x, y, w, h, l.t, { color: l.c, a: l.a, size: o.size, sizeLabel: l.size, lock: l.lock, glow: l.glow, dim: l.dim }); });
  return ys;
}

// ═════════════════════════ DEV MAULI · CONCURRENCY VOCAB (added 2026-12-12) ═════════════════════════
/** thread tag: rounded pill with a small spinning-thread glyph + mono label (e.g. 'Thread A'), centre x,y */
export function threadTag(x, y, label, color = D.cyan, o = {}) {
  const a = o.a ?? 1, size = o.size ?? 44; if (a <= 0) return;
  const w = monoW(label, size, 700) + 120, h = size * 2.1;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(o.s ?? 1, o.s ?? 1);
  rr(-w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = o.fill ?? D.bg2; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.stroke();
  // wavy thread glyph
  ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath();
  for (let k = 0; k <= 20; k++) { const px = -w / 2 + 34 + k * 1.6, py = Math.sin(k / 20 * Math.PI * 2 + (o.t ?? 0) * 8) * 12; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.stroke(); ctx.restore();
  mono(label, x + 26 * (o.s ?? 1), y + 2, size * (o.s ?? 1), color, 'center', 700, a);
}
/** shared memory cell: label above ('count'), big mono value, state colour (n | amber | green | pink | cyan). flash 0..1 pulses the border */
export function memCell(x, y, value, o = {}) {
  const w = o.w ?? 300, h = o.h ?? 200, a = o.a ?? 1, col = o.color ?? D.text; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(o.s ?? 1, o.s ?? 1);
  card(-w / 2, -h / 2, w, h, { fill: o.fill ?? D.card, stroke: o.stroke ?? (o.color ?? D.border), lw: 6 + (o.flash ?? 0) * 8 });
  ctx.restore();
  const s = o.s ?? 1;
  if (o.label) mono(o.label, x, y - (h / 2) * s - 40, 38 * s, D.dim, 'center', 700, a);
  mono(String(value), x, y + 4, (o.size ?? 110) * s, col, 'center', 700, a);
}
/** CPU register box: small 'reg' label inside top, value below */
export function regBox(x, y, value, o = {}) {
  const w = o.w ?? 200, h = o.h ?? 160, a = o.a ?? 1, col = o.color ?? D.text; if (a <= 0) return;
  card(x - w / 2, y - h / 2, w, h, { a, fill: '#121622', stroke: o.stroke ?? D.border, lw: 5 });
  mono(o.label ?? 'register', x, y - h / 2 + 30, 26, D.dim, 'center', 400, a);
  if (value != null) mono(String(value), x, y + 18, o.size ?? 80, col, 'center', 700, a);
}
/** step card: number badge + verb + detail, e.g. (1, 'READ', 'count') ; on 0..1 lights it in color. x,y = centre */
export function stepCard(x, y, w, n, verb, detail, color = D.cyan, o = {}) {
  const h = o.h ?? 130, a = o.a ?? 1, on = o.on ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(o.s ?? 1, o.s ?? 1);
  card(-w / 2, -h / 2, w, h, { fill: on > 0.5 ? '#151a26' : D.card, stroke: on > 0.5 ? color : D.border, lw: on > 0.5 ? 7 : 4 });
  circle(-w / 2 + 70, 0, 38, on > 0.5 ? color : D.faint);
  ctx.restore();
  const s = o.s ?? 1;
  mono(String(n), x + (-w / 2 + 70) * s, y + 2, 42 * s, D.bg, 'center', 700, a);
  mono(verb, x + (-w / 2 + 135) * s, y + 2, 56 * s, on > 0.5 ? color : D.dim, 'left', 700, a);
  if (detail) mono(detail, x + (w / 2 - 36) * s, y + 2, 44 * s, D.text, 'right', 400, a * (on > 0.5 ? 1 : 0.6));
}

// ═════════════════════════ DEV MAULI · PAYMENTS / IDEMPOTENCY VOCAB (added 2026-12-13) ═════════════════════════
/** phone checkout screen (line art). x,y = centre; s scale (s 1 = 400x800).
 *  o: state 'pay' | 'press' | 'wait' | 'frozen' | 'paid' | 'q'; amount ('$49.00'); item; t (spinner); a; taps (small 'taps: n' badge) */
export function phone(x, y, s = 1, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const st = o.state ?? 'pay';
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  rr(-200, -400, 400, 800, 60); ctx.fillStyle = '#141824'; ctx.fill(); ctx.strokeStyle = o.color ?? D.text; ctx.lineWidth = 7; ctx.stroke();
  rr(-176, -372, 352, 744, 42); ctx.fillStyle = '#0b0d12'; ctx.fill();
  rr(-50, -360, 100, 22, 11); ctx.fillStyle = '#141824'; ctx.fill();
  mono('checkout', 0, -290, 34, D.dim, 'center', 400);
  ctx.fillStyle = D.border; ctx.fillRect(-140, -250, 280, 3);
  mono(o.item ?? 'coffee beans', 0, -180, 34, D.text, 'center', 400);
  mono(o.amount ?? '$49.00', 0, -90, 84, D.text, 'center', 700);
  // button
  const bx = -140, by = 150, bw = 280, bh = 110;
  const map = { pay: ['#14213a', D.blue, D.blue], press: [D.amberBg, D.amber, D.amber], wait: ['#14213a', D.cyan, D.cyan], frozen: [D.bg2, D.faint, D.faint],
    paid: [D.greenBg, D.green, D.green], q: [D.pinkBg, D.pink, D.pink] };
  const [f, b, tc] = map[st] || map.pay;
  rr(bx, by, bw, bh, bh / 2); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = b; ctx.lineWidth = 6; ctx.stroke();
  if (st === 'wait' || st === 'frozen') {
    const ang = st === 'wait' ? (o.t ?? 0) * 7 : (o.freezeAng ?? 1.2);
    ctx.beginPath(); ctx.arc(0, by + bh / 2, 30, ang, ang + 4.2); ctx.strokeStyle = tc; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke();
  } else if (st === 'paid') { check(-70, by + bh / 2, 0.42, D.green, 1, 1); mono('paid', 25, by + bh / 2 + 2, 54, tc, 'center', 700); }
  else if (st === 'q') mono('?', 0, by + bh / 2 + 4, 76, tc, 'center', 700);
  else mono('Pay', 0, by + bh / 2 + 3, 58, tc, 'center', 700);
  if (o.note) mono(o.note, 0, 330, 30, o.noteColor ?? D.dim, 'center', 400);
  ctx.restore();
}
/** where the phone's Pay button centre is on screen */
export const phoneBtn = (x, y, s = 1) => [x, y + 205 * s];
/** tap ripple: finger dot + expanding ring, p 0..1 */
export function tapRipple(x, y, p, color = D.amber, s = 1) {
  if (p <= 0 || p >= 1) return; ctx.save(); ctx.globalAlpha *= 1 - p;
  ctx.beginPath(); ctx.arc(x, y, (24 + 110 * eo(p)) * s, 0, TAU); ctx.strokeStyle = color; ctx.lineWidth = 8 * s; ctx.stroke();
  ctx.globalAlpha = Math.min(1, (1 - p) * 2); circle(x, y, 22 * s, color); ctx.restore();
}
/** bank statement card. x,y = top-left, w. rows [{t, v, c, ghost, a, s}] (ghost = dashed pink 'missing' row). Returns rowY(i) centre */
export function statement(x, y, w, rows, o = {}) {
  const rh = o.rh ?? 120, head = 96, h = head + 24 + rows.length * rh + 10, a = o.a ?? 1;
  card(x, y, w, h, { a, fill: '#151823' });
  ctx.save(); ctx.globalAlpha *= a;
  mono(o.title ?? 'card •••• 4242', x + 40, y + 52, 36, D.dim, 'left', 700);
  ctx.fillStyle = D.border; ctx.fillRect(x, y + head, w, 3);
  rows.forEach((r, i) => {
    const ra = r.a ?? 1; if (ra <= 0) return; const cy = y + head + 24 + i * rh + rh / 2 - 6, col = r.c ?? D.text;
    ctx.save(); ctx.globalAlpha *= ra; ctx.translate(x + w / 2, cy); ctx.scale(r.s ?? 1, r.s ?? 1); ctx.translate(-(x + w / 2), -cy);
    if (r.ghost) { ctx.setLineDash([14, 12]); rr(x + 20, cy - rh / 2 + 8, w - 40, rh - 16, 14); ctx.fillStyle = D.pinkBg; ctx.fill(); ctx.strokeStyle = D.pink; ctx.lineWidth = 5; ctx.stroke(); ctx.setLineDash([]); }
    else { rr(x + 20, cy - rh / 2 + 8, w - 40, rh - 16, 14); ctx.fillStyle = r.fill ?? D.card; ctx.fill(); if (r.stroke) { ctx.strokeStyle = r.stroke; ctx.lineWidth = 5; ctx.stroke(); } }
    mono(r.t, x + 50, cy + 2, 40, r.ghost ? D.pink : D.text, 'left', 400);
    mono(r.v, x + w - 50, cy + 2, 44, r.ghost ? D.pink : col, 'right', 700);
    ctx.restore();
  });
  ctx.restore();
  return { h, rowY: (i) => y + head + 24 + i * rh + rh / 2 - 6 };
}
/** idempotency store: card titled 'saved responses' with rows [{k, r, hl, kc, rc, a}]; x,y top-left. Returns rowY(i) */
export function keyStore(x, y, w, rows, o = {}) {
  const rh = o.rh ?? 100, head = 86, h = head + 16 + Math.max(1, rows.length) * rh + 8, a = o.a ?? 1;
  card(x, y, w, h, { a, fill: '#151823', stroke: o.stroke ?? D.border });
  ctx.save(); ctx.globalAlpha *= a;
  mono(o.title ?? 'saved responses', x + 40, y + 46, 34, D.dim, 'left', 700);
  mono('key → response', x + w - 40, y + 46, 30, D.faint, 'right', 400);
  ctx.fillStyle = D.border; ctx.fillRect(x, y + head, w, 3);
  rows.forEach((r, i) => {
    const ra = r.a ?? 1; if (ra <= 0) return; const cy = y + head + 16 + i * rh + rh / 2 - 4;
    ctx.save(); ctx.globalAlpha *= ra;
    rr(x + 20, cy - rh / 2 + 8, w - 40, rh - 16, 14); ctx.fillStyle = r.hl ? D.amberBg : D.card; ctx.fill();
    if (r.hl) { ctx.strokeStyle = D.amber; ctx.lineWidth = 6; ctx.stroke(); }
    keyGlyph(x + 70, cy, 0.42, r.kc ?? D.amber, 0, 1);
    mono(r.k, x + 112, cy + 2, 40, r.kc ?? D.amber, 'left', 700);
    mono(r.r, x + w - 46, cy + 2, 40, r.rc ?? D.green, 'right', 700);
    ctx.restore();
  });
  ctx.restore(); return { h, rowY: (i) => y + head + 16 + i * rh + rh / 2 - 4 };
}
/** small amber key chip (key glyph + short id) that rides with a packet. x,y centre */
export function keyChip(x, y, id, o = {}) {
  const a = o.a ?? 1, col = o.color ?? D.amber, size = o.size ?? 32; if (a <= 0) return;
  const w = monoW(id, size, 700) + 100, h = size * 1.75;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(o.s ?? 1, o.s ?? 1);
  rr(-w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = o.fill ?? D.amberBg; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke();
  keyGlyph(-w / 2 + 40, 0, 0.32, col, 0, 1); mono(id, 22, 2, size, col, 'center', 700);
  ctx.restore();
}

// ═════════════════════════ DEV MAULI · LOAD / RETRIES (added 2026-12-14) ═════════════════════════
/** requests-per-second chart card. x,y = top-left, w,h = card size. o.tMax = seconds on the x axis,
 *  o.cap = capacity as a fraction of plot height (dashed green line + label), o.bars = [{t, v, w, color, a}]
 *  (t seconds, v fraction of plot height, may exceed cap; bars above cap are drawn in their colour with the overflow red-tinted).
 *  o.title, o.ticks (array of seconds to label). Returns { px(t), py(v), x0, x1, y0, y1 }. */
export function loadChart(x, y, w, h, o = {}) {
  const a = o.a ?? 1, tMax = o.tMax ?? 8, cap = o.cap ?? 0.45;
  card(x, y, w, h, { a, fill: '#151823' });
  const x0 = x + 90, x1 = x + w - 50, y0 = y + h - 90, y1 = y + (o.title ? 120 : 60);
  const px = (t) => lerp(x0, x1, t / tMax), py = (v) => lerp(y0, y1, v);
  ctx.save(); ctx.globalAlpha *= a;
  if (o.title) mono(o.title, x + w / 2, y + 60, 36, D.dim, 'center', 700);
  line([[x0, y1 - 10], [x0, y0], [x1 + 10, y0]], D.faint, 4);
  (o.ticks ?? Array.from({ length: tMax + 1 }, (_, i) => i)).forEach((s) => { line([[px(s), y0], [px(s), y0 + 14]], D.faint, 4); mono(s + 's', px(s), y0 + 44, 30, D.dim); });
  mono('req/s', x0 - 10, y1 - 34, 28, D.dim, 'left');
  for (const b of o.bars ?? []) {
    const bw = b.w ?? 36, v = Math.max(0, b.v), col = b.color ?? D.cyan; if (v <= 0.002) continue;
    ctx.save(); ctx.globalAlpha *= b.a ?? 1;
    rr(px(b.t) - bw / 2, py(v), bw, y0 - py(v), Math.min(8, bw / 3)); ctx.fillStyle = col; ctx.fill();
    if (v > cap && o.overRed !== false) { ctx.save(); rr(px(b.t) - bw / 2, py(v), bw, py(cap) - py(v), Math.min(8, bw / 3)); ctx.fillStyle = D.red; ctx.fill(); ctx.restore(); }
    ctx.restore();
  }
  ctx.setLineDash([16, 12]); line([[x0, py(cap)], [x1, py(cap)]], D.green, 5); ctx.setLineDash([]);
  { const lb = o.capLabel ?? 'capacity', lw = monoW(lb, 30, 700) + 24, lx = o.capX ?? (x1 - lw / 2);
    rr(lx - lw / 2, py(cap) - 52, lw, 44, 12); ctx.fillStyle = '#151823'; ctx.fill(); mono(lb, lx, py(cap) - 29, 30, D.green, 'center', 700); }
  ctx.restore();
  return { px, py, x0, x1, y0, y1 };
}
/** status pill: coloured dot + mono label (e.g. UP green / DOWN red). x,y centre */
export function statusPill(x, y, label, color = D.green, o = {}) {
  const a = o.a ?? 1, size = o.size ?? 44; if (a <= 0) return;
  const w = monoW(label, size, 700) + 110, h = size * 1.8;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(o.s ?? 1, o.s ?? 1);
  rr(-w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = o.fill ?? D.bg2; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.stroke();
  circle(-w / 2 + 42, 0, 13, color); mono(label, 22, 2, size, color, 'center', 700);
  ctx.restore();
}
/** a small doc card (source reference): title line + sub line, optional check. x,y top-left */
export function docCard(x, y, w, title, sub, o = {}) {
  const a = o.a ?? 1, h = o.h ?? 170; if (a <= 0) return;
  card(x, y, w, h, { a, stroke: o.stroke ?? D.border });
  ctx.save(); ctx.globalAlpha *= a;
  ctx.strokeStyle = D.dim; ctx.lineWidth = 4; rr(x + 34, y + 38, 70, 94, 8); ctx.stroke();
  for (let k = 0; k < 3; k++) line([[x + 48, y + 64 + k * 22], [x + 90, y + 64 + k * 22]], D.faint, 4);
  mono(title, x + 136, y + 64, 40, D.text, 'left', 700); mono(sub, x + 136, y + 118, 30, D.dim, 'left');
  ctx.restore();
  if (o.check) check(x + w - 70, y + h / 2, 0.8, D.green, a, o.check);
}

// ═════════════════════════ DEV MAULI · ORM / N+1 (added 2026-12-15) ═════════════════════════
export const AUTHORS = ['ana', 'raj', 'li', 'sam', 'eva', 'omar', 'kim', 'leo', 'zoe', 'max', 'ivy', 'dev'];
/** web page card listing posts. x,y top-left. o: url, rows (visible rows), scroll (px), author: 'ok' | 'ghost' | 'none',
 *  hl (row index tinted amber), a. Each row: avatar dot, grey title bar, author tag "by ana" (cyan) or a pink dashed "?" chip. */
export function pageCard(x, y, w, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  card(x, y, w, h, { a, fill: '#151823' });
  ctx.save(); ctx.globalAlpha *= a;
  [D.pink, D.amber, D.green].forEach((c, i) => circle(x + 36 + i * 30, y + 34, 8, c));
  rr(x + 140, y + 14, w - 170, 42, 21); ctx.fillStyle = D.bg2; ctx.fill();
  mono(o.url ?? 'myblog.dev/posts', x + 170, y + 36, 26, D.dim, 'left');
  ctx.fillStyle = D.border; ctx.fillRect(x, y + 70, w, 3);
  ctx.save(); rr(x + 4, y + 74, w - 8, h - 78, 18); ctx.clip();
  const rh = o.rowH ?? 118, scroll = o.scroll ?? 0;
  const first = Math.max(0, Math.floor(scroll / rh));
  for (let i = first; i < first + Math.ceil(h / rh) + 1; i++) {
    const ry = y + 90 + i * rh - scroll; if (ry > y + h) break;
    if (i === o.hl) { rr(x + 16, ry - 6, w - 32, rh - 14, 14); ctx.fillStyle = D.amber + '22'; ctx.fill(); ctx.strokeStyle = D.amber; ctx.lineWidth = 4; ctx.stroke(); }
    circle(x + 64, ry + 44, 26, i === o.hl ? D.amber : D.faint);
    bar(x + 112, ry + 16, (w - 200) * (0.55 + 0.35 * rnd(i + 3)), 24, i === o.hl ? D.amber : '#3a3f55');
    if (o.author === 'ghost') { ctx.setLineDash([10, 9]); rr(x + 112, ry + 54, 150, 40, 12); ctx.fillStyle = D.pinkBg; ctx.fill(); ctx.strokeStyle = D.pink; ctx.lineWidth = 4; ctx.stroke(); ctx.setLineDash([]); mono('by ?', x + 187, ry + 75, 26, D.pink, 'center', 700); }
    else if (o.author !== 'none') mono('by ' + AUTHORS[i % AUTHORS.length], x + 112, ry + 75, 28, D.cyan, 'left', 700);
    if (o.num) mono('#' + (i + 1), x + w - 40, ry + 44, 26, D.dim, 'right');
  }
  ctx.restore(); ctx.restore();
}
/** circular loop arrow (for-loop glyph). p 0..1 = how much of the circle is drawn, spin rotates it */
export function loopArrow(x, y, r, p = 1, color = D.cyan, a = 1, spin = 0) {
  if (p <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(spin);
  const end = -Math.PI / 2 + p * Math.PI * 1.7;
  ctx.strokeStyle = color; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, end); ctx.stroke();
  ctx.restore(); ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(spin);
  arrowHead(Math.cos(end) * r, Math.sin(end) * r, end + Math.PI / 2, color, 30); ctx.restore();
}

// ═════════════════════════ DEV MAULI · CORS / BROWSER (added 2026-12-16) ═════════════════════════
/** browser window card. x,y top-left. o: url, a, stroke, size (url font), dim. Returns { cx, cy, top } (content area centre / top) */
export function browserWin(x, y, w, h, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return { cx: x + w / 2, cy: y + h / 2, top: y + 76 };
  card(x, y, w, h, { a, fill: '#151823', stroke: o.stroke ?? D.border, lw: o.lw ?? 4 });
  ctx.save(); ctx.globalAlpha *= a;
  const sc = Math.min(1, w / 600);
  [D.pink, D.amber, D.green].forEach((c, i) => circle(x + 34 * sc + i * 28 * sc, y + 36, 8 * Math.max(0.8, sc), c));
  const bx = x + 34 * sc + 3 * 28 * sc + 8; rr(bx, y + 14, x + w - 20 - bx, 44, 22); ctx.fillStyle = D.bg2; ctx.fill();
  if (o.url) mono(o.url, bx + 22, y + 37, o.size ?? 28, o.urlColor ?? D.dim, 'left', 700);
  ctx.fillStyle = D.border; ctx.fillRect(x, y + 72, w, 3);
  ctx.restore();
  return { cx: x + w / 2, cy: y + 72 + (h - 72) / 2, top: y + 76 };
}
/** generic API client card (no brand). x,y top-left. o: method, url, sent (0..1 button press), status ('200 OK'), statusA, body [lines], show (lines typed), a */
export function apiClient(x, y, w, o = {}) {
  const a = o.a ?? 1, body = o.body ?? [], h = o.h ?? (230 + 70 + body.length * 58 + 40); if (a <= 0) return h;
  card(x, y, w, h, { a, fill: '#151823' });
  ctx.save(); ctx.globalAlpha *= a;
  mono(o.title ?? 'API client', x + 36, y + 40, 30, D.dim, 'left', 700);
  ctx.fillStyle = D.border; ctx.fillRect(x, y + 76, w, 3);
  // request row: method pill + url + send
  rr(x + 30, y + 104, 120, 70, 14); ctx.fillStyle = '#14213a'; ctx.fill(); ctx.strokeStyle = D.cyan; ctx.lineWidth = 4; ctx.stroke();
  mono(o.method ?? 'GET', x + 90, y + 140, 36, D.cyan, 'center', 700);
  rr(x + 166, y + 104, w - 166 - 190, 70, 14); ctx.fillStyle = D.bg2; ctx.fill();
  mono(o.url ?? '', x + 186, y + 140, o.urlSize ?? 32, D.text, 'left');
  const pr = o.sent ?? 0, press = pr > 0 && pr < 1 ? Math.sin(pr * Math.PI) : 0;
  rr(x + w - 170, y + 104 + press * 6, 140, 70, 14); ctx.fillStyle = pr > 0 ? D.amberBg : D.card; ctx.fill(); ctx.strokeStyle = D.amber; ctx.lineWidth = 4; ctx.stroke();
  mono('Send', x + w - 100, y + 140 + press * 6, 34, D.amber, 'center', 700);
  // response
  ctx.fillStyle = D.border; ctx.fillRect(x + 30, y + 212, w - 60, 2);
  if ((o.statusA ?? 0) > 0) {
    const ok = !(o.statusColor && o.statusColor !== D.green), col = o.statusColor ?? D.green;
    ctx.save(); ctx.globalAlpha *= o.statusA; mono('Status', x + 36, y + 262, 30, D.dim, 'left', 700);
    const sw = monoW(o.status ?? '200 OK', 36, 700) + 50; rr(x + 160, y + 234, sw, 56, 28); ctx.fillStyle = ok ? D.greenBg : D.redBg; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke();
    mono(o.status ?? '200 OK', x + 160 + sw / 2, y + 263, 36, col, 'center', 700); ctx.restore();
  }
  const show = o.show ?? body.length;
  body.forEach((ln, i) => { if (i < show) mono(ln, x + 40, y + 340 + i * 58, o.bodySize ?? 34, ln.includes('"') ? D.str : D.text, 'left'); });
  ctx.restore();
  return h;
}
/** response headers card: rows [{k, v, st}] st: 'n' | 'hl' (amber) | 'ghost' (pink dashed, missing) | 'ok' (green) | 'dim'. x,y top-left */
export function headerCard(x, y, w, rows, o = {}) {
  const a = o.a ?? 1, size = o.size ?? 34, rh = o.rowH ?? 100, h = 90 + rows.length * rh + 20; if (a <= 0) return h;
  card(x, y, w, h, { a, fill: '#151823', stroke: o.stroke ?? D.border });
  ctx.save(); ctx.globalAlpha *= a;
  mono(o.title ?? 'response headers', x + 36, y + 44, 30, D.dim, 'left', 700);
  ctx.fillStyle = D.border; ctx.fillRect(x, y + 82, w, 3);
  rows.forEach((r, i) => {
    const ra = r.a ?? 1; if (ra <= 0) return; const ry = y + 96 + i * rh, st = r.st ?? 'n';
    ctx.save(); ctx.globalAlpha *= ra;
    const col = { n: D.text, hl: D.amber, ghost: D.pink, ok: D.green, dim: D.faint }[st];
    if (st !== 'n' && st !== 'dim') { if (st === 'ghost') ctx.setLineDash([12, 10]); rr(x + 18, ry + 4, w - 36, rh - 12, 14);
      ctx.fillStyle = st === 'hl' ? D.amberBg : st === 'ghost' ? D.pinkBg : D.greenBg; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke(); ctx.setLineDash([]); }
    const kc = st === 'n' ? D.cyan : col, vc = st === 'n' ? D.text : col;
    if (r.v == null) mono(r.k, x + 40, ry + rh / 2 - 4, size, kc, 'left', 700);
    else if (o.stack) { mono(r.k, x + 40, ry + rh * 0.3, size, kc, 'left', 700); mono(r.v, x + 40, ry + rh * 0.68, size, vc, 'left'); }
    else { mono(r.k, x + 40, ry + rh / 2 - 4, size, kc, 'left', 700); mono(r.v, x + 48 + monoW(r.k, size, 700), ry + rh / 2 - 4, size, vc, 'left'); }
    ctx.restore();
  });
  ctx.restore(); return h;
}
/** URL split into coloured parts, centred at x,y. parts [{t, c, a}]. Returns [{x1, x2}] span of each part */
export function urlParts(x, y, parts, size = 64, a = 1) {
  const full = parts.map((p) => p.t).join(''), w = monoW(full, size, 700); let cx = x - w / 2; const spans = [];
  parts.forEach((p) => { const pw = monoW(p.t, size, 700); mono(p.t, cx, y, size, p.c ?? D.text, 'left', 700, a * (p.a ?? 1)); spans.push({ x1: cx, x2: cx + pw }); cx += pw; });
  return spans;
}
/** a barrier (pink dashed wall) from (x, y1) to (x, y2); p 0..1 drops it in from the top */
export function wall(x, y1, y2, p = 1, color = D.pink, a = 1) {
  if (p <= 0 || a <= 0) return; const ye = lerp(y1, y2, p);
  ctx.save(); ctx.globalAlpha *= a; rr(x - 16, y1, 32, ye - y1, 10); ctx.fillStyle = D.pinkBg; ctx.fill();
  ctx.setLineDash([16, 12]); ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.stroke(); ctx.setLineDash([]); ctx.restore();
}

// ═════════════════════════ DEV MAULI · SORTING / STRINGS (added 2026-12-17) ═════════════════════════
/** variable-width array cell (centre x,y): fits long values like 100000 or "10". state like cell(); o.color overrides text colour,
 *  o.index = small index label below, o.a alpha, o.s scale, o.dashed = ghost outline (expected / missing) */
export function vCell(x, y, w, h, value, o = {}) {
  const st = o.state || 'n', a = o.a ?? 1, s = o.s ?? 1; if (a <= 0) return;
  const map = { n: [D.card, D.border, D.text], active: [D.amberBg, D.amber, D.amber], danger: [D.pinkBg, D.pink, D.pink], ok: [D.greenBg, D.green, D.green],
    dim: [D.bg2, D.faint, D.faint], blue: ['#14213a', D.blue, D.blue], str: ['#1d2416', '#7f9a5c', D.str] };
  const [f, b, tc] = map[st];
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  if (o.dashed) { ctx.setLineDash([16, 12]); rr(-w / 2, -h / 2, w, h, h * 0.14); ctx.strokeStyle = b; ctx.lineWidth = 5; ctx.stroke(); ctx.setLineDash([]); }
  else card(-w / 2, -h / 2, w, h, { fill: f, stroke: b, r: h * 0.14, lw: st === 'n' || st === 'dim' ? 4 : 6, topFill: st === 'n' ? D.cardTop : f });
  if (value != null) { const txt = String(value), fs = Math.min(h * 0.46, (w - 28) / (txt.length * 0.6)); mono(txt, 0, 3, fs, o.color ?? tc, 'center', 700); }
  if (o.index != null) mono(String(o.index), 0, h / 2 + 34, 30, D.dim);
  ctx.restore();
}
/** row of vCells centred on cx. items: [{v, state, a, dx, dy, w, dashed, color}] ; returns centre xs */
export function vRow(cx, y, w, h, gap, items, o = {}) {
  const n = items.length, total = n * w + (n - 1) * gap, xs = [];
  items.forEach((it, i) => { const x = cx - total / 2 + w / 2 + i * (w + gap); xs.push(x);
    vCell(x + (it.dx || 0), y + (it.dy || 0), it.w ?? w, h, it.v, { state: it.state, a: it.a, dashed: it.dashed, color: it.color, index: o.index ? i : null, s: it.s }); });
  return xs;
}
/** a string drawn as one cell per character, between green quote marks. x = left edge, y = centre.
 *  o.hl = column to highlight (amber), o.hlColor, o.dimFrom = columns >= this are dimmed, o.codes = show char codes under cells,
 *  o.size cell size, o.a alpha. Returns { xs, right } */
export function charRow(x, y, str, o = {}) {
  const size = o.size ?? 120, gap = o.gap ?? 14, a = o.a ?? 1, xs = [];
  ctx.save(); ctx.globalAlpha *= a;
  mono('"', x + 18, y, size * 0.7, D.str, 'center', 700);
  [...str].forEach((ch, i) => {
    const cx = x + 50 + size / 2 + i * (size + gap); xs.push(cx);
    const dim = o.dimFrom != null && i >= o.dimFrom, hl = i === o.hl;
    vCell(cx, y, size, size, ch, { state: hl ? (o.hlState ?? 'active') : dim ? 'dim' : 'n', color: hl ? undefined : dim ? D.faint : D.str });
    if (o.codes && !dim) mono(String(ch.charCodeAt(0)), cx, y + size / 2 + 40, 34, hl ? (o.hlColor ?? D.amber) : D.dim, 'center', 700);
  });
  const right = x + 50 + str.length * (size + gap) - gap;
  mono('"', right + 32, y, size * 0.7, D.str, 'center', 700);
  ctx.restore();
  return { xs, right: right + 50 };
}
/** a "less than" verdict glyph between two things: big mono symbol in a ring. sym '<' '>' '?' */
export function verdict(x, y, sym, color = D.amber, a = 1, s = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 0, 54, 0, TAU); ctx.fillStyle = D.bg2; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.stroke();
  mono(sym, 0, 4, 64, color, 'center', 700); ctx.restore();
}

// ═════════════════════════ DEV MAULI · LOAD BALANCING (added 2026-12-18) ═════════════════════════
/** load balancer block: isoBox + a cyan fork glyph (one in, three out) on its top face. x,y = centre of top face.
 *  o.label drawn to the RIGHT (so packets leaving the bottom never cross it), o.glow 0..1 amber, o.color stroke. */
export function lbBox(x, y, w = 300, dep = 90, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  isoBox(x, y, w, dep, { a, glow: o.glow, color: o.color ?? D.text, lw: 5 });
  const s = w / 300; ctx.save(); ctx.globalAlpha *= a;
  const gc = o.glyph ?? D.cyan;
  line([[x, y - 46 * s], [x, y - 12 * s]], gc, 6 * s);
  for (const dx of [-46, 0, 46]) { line([[x, y - 12 * s], [x + dx * s, y + 26 * s]], gc, 6 * s); circle(x + dx * s, y + 30 * s, 8 * s, gc); }
  ctx.restore();
  if (o.label) mono(o.label, x + w / 2 + 24, y + w * 0.29 + dep / 2, o.labelSize ?? 36, o.labelColor ?? D.dim, 'left', 700, a);
}
/** small outlined badge pill with mono text (e.g. "open 7", "queue 3"). x,y centre */
export function badge(x, y, text, color = D.dim, o = {}) {
  const a = o.a ?? 1, size = o.size ?? 32; if (a <= 0) return;
  const w = monoW(text, size, 700) + 44, h = size * 1.75;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(o.s ?? 1, o.s ?? 1);
  rr(-w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = o.fill ?? D.bg2; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.stroke();
  mono(text, 0, 2, size, color, 'center', 700); ctx.restore();
}
/** pile of waiting requests stacked upward from (x, yBottom): n blocks (fractional n fades the top one in) */
export function queuePile(x, yBottom, n, o = {}) {
  const bw = o.w ?? 120, bh = o.h ?? 32, gap = o.gap ?? 8, col = o.color ?? D.pink;
  for (let i = 0; i < Math.ceil(n); i++) {
    const f = clamp(n - i), y = yBottom - (i + 1) * (bh + gap);
    ctx.save(); ctx.globalAlpha *= (o.a ?? 1) * f; rr(x - bw / 2, y, bw, bh, 10); ctx.fillStyle = col + '33'; ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = col; ctx.fillRect(x - bw / 2 + 16, y + bh / 2 - 3, bw * 0.45, 6); ctx.restore();
  }
}
/** dashed ghost outline of a removed block (x,y centre, w,h) */
export function ghostBox(x, y, w, h, color = D.pink, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash([16, 12]); rr(x - w / 2, y - h / 2, w, h, 14);
  ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
}
/** round-robin ring: n numbered nodes on a circle, arrows between them, node `hl` (float, wraps) lit amber */
export function rrRing(x, y, r, n, hl, o = {}) {
  const a = o.a ?? 1, ang = (i) => -Math.PI / 2 + (i / n) * TAU, node = 64;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const a0 = ang(i) + 0.36, a1 = ang(i + 1) - 0.36;
    ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.strokeStyle = D.faint; ctx.lineWidth = 6; ctx.setLineDash([16, 12]); ctx.lineDashOffset = -(o.t ?? 0) * 40; ctx.stroke(); ctx.setLineDash([]);
    arrowHead(x + r * Math.cos(a1), y + r * Math.sin(a1), a1 + Math.PI / 2, D.faint, 24);
  }
  const cur = ((Math.floor(hl) % n) + n) % n;
  for (let i = 0; i < n; i++) cell(x + r * Math.cos(ang(i)), y + r * Math.sin(ang(i)), node * 2, i + 1, { state: i === cur ? 'active' : 'n' });
  ctx.restore();
}

// ═════════════════════════ DEV MAULI · GIT HISTORY / BISECT (added 2026-12-19) ═════════════════════════
/** commit node: filled circle + ring. state 'n'|'good'|'bad'|'test'|'found'|'skip'|'dim'.
 *  o.icon 'check'|'x'|'bug' or o.text (mono, inside); o.label (below, dim), o.above (above, state colour) */
export function commitNode(x, y, r, o = {}) {
  const st = o.state || 'n', a = o.a ?? 1, s = o.scale ?? 1; if (a <= 0 || s <= 0) return;
  const map = { n: [D.card, D.border, D.text], good: [D.greenBg, D.green, D.green], bad: [D.pinkBg, D.pink, D.pink],
    test: [D.amberBg, D.amber, D.amber], found: [D.amberBg, D.amber, D.amber], skip: [D.bg2, D.dim, D.dim], dim: [D.bg2, D.faint, D.faint] };
  const [f, b, tc] = map[st];
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  if (st === 'skip') ctx.setLineDash([12, 9]);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = b; ctx.lineWidth = Math.max(4, r * 0.11); ctx.stroke(); ctx.setLineDash([]);
  if (o.icon === 'check') check(0, 4, r / 75, D.green, 1, o.p ?? 1);
  else if (o.icon === 'x') xMark(0, 0, r / 85, D.pink);
  else if (o.icon === 'bug') bug(0, 8, r / 118, D.amber, 1, o.t || 0);
  else if (o.text) mono(o.text, 0, 2, o.size ?? r * 0.46, tc, 'center', 700);
  const ls = o.labelSize ?? 34;
  if (o.label) mono(o.label, 0, r + ls * 1.0, ls, o.labelColor ?? D.dim);
  if (o.above) mono(o.above, 0, -r - ls * 0.95, ls, o.aboveColor ?? tc, 'center', 700);
  ctx.restore();
}
/** git history as a line of commits between x1..x2 at y, showing commit numbers v0..v1 (zoomable view).
 *  Dot density adapts (every 1/2/5/10/25/50/100 commits, >= 22 px apart). o.lo/o.hi = suspect range (bright, dashed cyan band);
 *  outside dims by o.gone (0..1). o.fill 0..1 grows the line left->right. o.band false hides the band. Returns X(k). */
export function history(x1, x2, y, v0, v1, o = {}) {
  const X = (k) => x1 + (k - v0) / (v1 - v0) * (x2 - x1);
  const ppc = (x2 - x1) / (v1 - v0);
  const s = [1, 2, 5, 10, 25, 50, 100].find((q) => q * ppc >= 22) || 100;
  const lo = o.lo ?? v0, hi = o.hi ?? v1, fill = o.fill ?? 1, a = o.a ?? 1; if (a <= 0) return X;
  ctx.save(); ctx.globalAlpha *= a;
  line([[x1 - 40, y], [lerp(x1 - 40, x2 + 40, fill), y]], D.faint, 5);
  if (o.band !== false && fill >= 1) {
    const bx1 = Math.max(x1 - 26, X(lo)), bx2 = Math.min(x2 + 26, X(hi));
    rr(bx1 - 22, y - 36, Math.max(44, bx2 - bx1 + 44), 72, 36); ctx.fillStyle = 'rgba(79,209,232,0.08)'; ctx.fill();
    ctx.strokeStyle = D.cyan; ctx.globalAlpha = a * (o.bandA ?? 0.7); ctx.lineWidth = 3; ctx.setLineDash([12, 10]); ctx.stroke(); ctx.setLineDash([]);
  }
  const kMin = Math.max(v0, o.min ?? 0), kMax = Math.min(v1, o.max ?? 1e9);
  for (let k = Math.ceil(kMin / s) * s; k <= kMax; k += s) {
    const x = X(k); if ((x - x1) / (x2 - x1) > fill + 1e-6) break;
    const inside = k >= lo && k <= hi;
    ctx.globalAlpha = a * (inside ? 1 : 1 - 0.78 * (o.gone ?? 1));
    ctx.beginPath(); ctx.arc(x, y, o.r ?? 9, 0, TAU); ctx.fillStyle = inside ? (o.color ?? D.text) : D.faint; ctx.fill();
  }
  ctx.restore();
  return X;
}
/** a row of n "question" cells (Ask ten questions): lit = how many are lit (fractional pops the next), state per cell from o.state(i) */
export function questionRow(cx, y, n, size, gap, lit, o = {}) {
  const total = n * size + (n - 1) * gap;
  for (let i = 0; i < n; i++) {
    const x = cx - total / 2 + size / 2 + i * (size + gap), p = clamp(lit - i);
    cell(x, y, size, p > 0 ? (o.label ? o.label(i) : '?') : '', { state: p > 0 ? (o.state ? o.state(i) : 'active') : 'dim', scale: p > 0 ? lerp(1.25, 1, eo(clamp(p * 3))) : 1, index: o.index ? i + 1 : null });
  }
}

// ═════════════════════════ DEV MAULI · BIG-O / COMPLEXITY (added 2026-12-20) ═════════════════════════
/** grid of checks (n x n comparisons): x,y top-left, size = side px, n cells per side, p 0..1 = fraction filled row by row
 *  (each row = one outer-loop item). o.color fill colour, o.a alpha, o.outline (stroke colour of the whole square). */
export function checkGrid(x, y, size, n, p = 1, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const c = size / n, g = Math.max(1, c * 0.14), total = n * n, lit = p * total;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < total; i++) {
    const r = Math.floor(i / n), k = i % n, f = clamp(lit - i);
    rr(x + k * c + g / 2, y + r * c + g / 2, c - g, c - g, Math.min(6, c * 0.18));
    ctx.fillStyle = f > 0 ? (o.color ?? D.amber) : D.bg2; ctx.globalAlpha = a * (f > 0 ? 0.35 + 0.65 * f : 1); ctx.fill();
  }
  ctx.globalAlpha = a; rr(x - 8, y - 8, size + 16, size + 16, 14); ctx.strokeStyle = o.outline ?? D.border; ctx.lineWidth = 5; ctx.stroke();
  ctx.restore();
}
/** line-art timer ring: x,y centre, r radius, frac 0..1 sweep (wraps visually with spin), text in the middle, color */
export function timerRing(x, y, r, frac, text, color = D.green, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = D.bg2; ctx.fill(); ctx.strokeStyle = D.border; ctx.lineWidth = 8; ctx.stroke();
  line([[x, y - r - 10], [x, y - r - 34]], D.dim, 10); rr(x - 26, y - r - 52, 52, 22, 8); ctx.fillStyle = D.dim; ctx.fill();
  if (frac > 0) { ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + TAU * Math.min(frac, 1)); ctx.strokeStyle = color; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.stroke(); }
  const ang = -Math.PI / 2 + TAU * (o.hand ?? frac); line([[x, y], [x + Math.cos(ang) * r * 0.62, y + Math.sin(ang) * r * 0.62]], color, 8); circle(x, y, 10, color);
  if (text) mono(text, x, y + r + 60, o.size ?? 56, color, 'center', 700);
  ctx.restore();
}
/** labelled size bar: label left above, value right above, bar w*frac. x,y top-left of bar */
export function sizeBar(x, y, w, h, frac, label, value, color = D.cyan, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  card(x, y, w, h, { a, r: h / 2, top: false, fill: D.bg2 });
  bar(x + 6, y + 6, (w - 12) * clamp(frac), h - 12, color, a);
  mono(label, x + 4, y - 40, 40, D.dim, 'left', 700, a); mono(value, x + w - 4, y - 40, 46, color, 'right', 700, a);
}

// ═════════════════════════ DEV MAULI · REGEX / BACKTRACKING (added 2026-12-21) ═════════════════════════
/** regex shown as one card per token, centred on cx. toks [{t, c (colour), on (0..1 lit), a, sub (label below)}]. Returns centre xs */
export function regexRow(cx, y, toks, o = {}) {
  const size = o.size ?? 92, h = o.h ?? size * 1.55, gap = o.gap ?? 22, pad = o.pad ?? 56, ws = toks.map((k) => monoW(k.t, size, 700) + pad);
  let x = cx - (ws.reduce((a, b) => a + b, 0) + gap * (toks.length - 1)) / 2; const xs = [];
  toks.forEach((k, i) => {
    const on = k.on ?? 0, a = k.a ?? 1, w = ws[i]; xs.push(x + w / 2);
    ctx.save(); ctx.globalAlpha *= a;
    card(x, y - h / 2, w, h, { stroke: on > 0.02 ? k.c : D.border, lw: on > 0.02 ? 7 : 4, fill: D.card, top: false });
    if (on > 0.02) { ctx.save(); ctx.globalAlpha *= on * 0.2; rr(x, y - h / 2, w, h, 22); ctx.fillStyle = k.c; ctx.fill(); ctx.restore(); }
    mono(k.t, x + w / 2, y + 4, size, on > 0.02 ? k.c : D.dim, 'center', 700);
    if (k.sub) mono(k.sub, x + w / 2, y + h / 2 + 44, 42, on > 0.02 ? k.c : D.dim, 'center', 700);
    ctx.restore(); x += w + gap;
  });
  return xs;
}
/** text tape: n character cells centred on cx with coloured spans. o.ch (default 'x'), o.size, o.gap, o.spans [{a, b, c}] in cell units
 *  (fractional ends allowed; tints cells a..b and draws a bracket above). Returns X(k) = x of the boundary before cell k */
export function textTape(cx, y, n, o = {}) {
  const s = o.size ?? 78, g = o.gap ?? 12, x0 = cx - (n * (s + g) - g) / 2, X = (k) => x0 + k * (s + g) - g / 2;
  for (let i = 0; i < n; i++) {
    const x = x0 + i * (s + g), sp = (o.spans ?? []).find((q) => i + 0.5 >= q.a && i + 0.5 <= q.b);
    rr(x, y - s / 2, s, s, 12); ctx.fillStyle = D.card; ctx.fill();
    if (sp) { ctx.save(); ctx.globalAlpha *= 0.24; ctx.fillStyle = sp.c; ctx.fill(); ctx.restore(); }
    ctx.strokeStyle = sp ? sp.c : D.border; ctx.lineWidth = sp ? 5 : 3; ctx.stroke();
    mono(o.ch ?? 'x', x + s / 2, y + 1, s * 0.56, sp ? sp.c : D.text, 'center', 700);
  }
  if (o.bracket !== false) for (const q of o.spans ?? []) if (q.b - q.a > 0.2) {
    const a = X(q.a) + 8, b = X(q.b) - 8, yy = y - s / 2 - 22;
    line([[a, yy + 12], [a, yy], [b, yy], [b, yy + 12]], q.c, 6); if (q.t) mono(q.t, (a + b) / 2, yy - 32, 40, q.c, 'center', 700);
  }
  return X;
}
/** caret under a tape boundary that asks for the next character. x,y = tip; st 'ask' amber | 'fail' red */
export function askCaret(x, y, label, st = 'ask', a = 1) {
  if (a <= 0) return; const c = st === 'fail' ? D.red : D.amber;
  ctx.save(); ctx.globalAlpha *= a; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 20, y + 32); ctx.lineTo(x + 20, y + 32); ctx.closePath(); ctx.fillStyle = c; ctx.fill();
  mono(label, clamp(x, 140, 935), y + 66, 44, c, 'center', 700); ctx.restore();
}
/** bank of vertical CPU core meters. v(i) 0..1; >0.85 turns red */
export function coreBars(x, y, w, h, n, v) {
  const g = 18, bw = (w - g * (n - 1)) / n;
  for (let i = 0; i < n; i++) { const f = clamp(v(i)), bx = x + i * (bw + g); rr(bx, y, bw, h, 12); ctx.fillStyle = D.bg2; ctx.fill(); ctx.strokeStyle = D.border; ctx.lineWidth = 3; ctx.stroke();
    const bh = (h - 10) * f; rr(bx + 5, y + h - 5 - bh, bw - 10, bh, 8); ctx.fillStyle = f > 0.85 ? D.red : f > 0.6 ? D.amber : D.cyan; ctx.fill(); }
}

// ═════════════════════════ DEV MAULI · SECRETS / GIT HISTORY (added 2026-12-22) ═════════════════════════
/** file card (x,y = top-left): tab with a file name + mono lines [{t, c, b}]. o.stroke, o.a, o.size, o.nameColor. Returns h. */
export function fileCard(x, y, w, name, lines, o = {}) {
  const size = o.size ?? 44, lh = size * 1.5, head = 74, h = head + 30 + lines.length * lh + 24, a = o.a ?? 1;
  if (a <= 0) return h;
  ctx.save(); ctx.globalAlpha *= a;
  card(x, y, w, h, { fill: '#151823', stroke: o.stroke ?? D.border, lw: o.lw ?? 5 });
  // folded-corner doc glyph + name
  ctx.strokeStyle = o.nameColor ?? D.dim; ctx.lineWidth = 4; ctx.beginPath();
  ctx.moveTo(x + 34, y + 18); ctx.lineTo(x + 62, y + 18); ctx.lineTo(x + 74, y + 30); ctx.lineTo(x + 74, y + 58); ctx.lineTo(x + 34, y + 58); ctx.closePath(); ctx.stroke();
  mono(name, x + 92, y + 39, 36, o.nameColor ?? D.text, 'left', 700);
  ctx.fillStyle = D.border; ctx.fillRect(x, y + head, w, 3);
  lines.forEach((l, i) => mono(l.t, x + 34, y + head + 30 + i * lh + lh / 2 - 8, size, l.c ?? D.text, 'left', l.b ? 700 : 400));
  ctx.restore(); return h;
}
/** GitHub-like repo card (x,y = top-left): header with repo name + branch pill, file rows [{name, st: n|hl|danger|ghost|dim, key, a, dx}].
 *  st 'danger' = pink row (leaked), 'ghost' = dashed pink outline (deleted). Returns {h, rowY(i)}. */
export function repoCard(x, y, w, rows, o = {}) {
  const rh = o.rowH ?? 96, head = 96, h = head + rows.length * rh + 18, a = o.a ?? 1;
  const rowY = (i) => y + head + 9 + i * rh + rh / 2;
  if (a <= 0) return { h, rowY };
  ctx.save(); ctx.globalAlpha *= a;
  card(x, y, w, h, { fill: D.card, stroke: o.stroke ?? D.border, lw: 5 });
  // repo glyph (book) + name
  ctx.strokeStyle = D.dim; ctx.lineWidth = 4; rr(x + 32, y + 28, 38, 44, 6); ctx.stroke(); line([[x + 42, y + 28], [x + 42, y + 72]], D.dim, 4);
  mono(o.name ?? 'you/my-app', x + 90, y + 50, 38, D.blue, 'left', 700);
  const br = o.branch ?? 'main', bw = monoW(br, 30, 700) + 40;
  rr(x + w - bw - 28, y + 28, bw, 46, 23); ctx.fillStyle = D.bg2; ctx.fill(); ctx.strokeStyle = D.faint; ctx.lineWidth = 3; ctx.stroke();
  mono(br, x + w - bw / 2 - 28, y + 52, 30, D.dim, 'center', 700);
  ctx.fillStyle = D.border; ctx.fillRect(x, y + head, w, 3);
  rows.forEach((r, i) => {
    const ry = rowY(i), st = r.st || 'n', ra = r.a ?? 1; if (ra <= 0) return;
    ctx.save(); ctx.globalAlpha *= ra; ctx.translate(r.dx || 0, 0);
    const col = { n: D.text, hl: D.amber, danger: D.pink, ghost: D.pink, dim: D.faint, ok: D.green }[st];
    if (st === 'hl' || st === 'danger') { rr(x + 14, ry - rh / 2 + 6, w - 28, rh - 12, 14); ctx.fillStyle = st === 'hl' ? D.amberBg : D.pinkBg; ctx.fill(); }
    if (st === 'ghost') { ctx.setLineDash([14, 10]); rr(x + 14, ry - rh / 2 + 6, w - 28, rh - 12, 14); ctx.strokeStyle = D.pink; ctx.lineWidth = 4; ctx.stroke(); ctx.setLineDash([]); }
    // file glyph
    ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + 40, ry - 22); ctx.lineTo(x + 62, ry - 22); ctx.lineTo(x + 72, ry - 12); ctx.lineTo(x + 72, ry + 22); ctx.lineTo(x + 40, ry + 22); ctx.closePath(); ctx.stroke();
    mono(r.name, x + 96, ry + 2, 42, col, 'left', 700);
    if (r.key) keyGlyph(x + w - 90, ry, 0.62, st === 'dim' ? D.faint : (r.keyColor ?? D.amber), 0, r.key);
    if (r.note) mono(r.note, x + w - 40, ry + 2, 30, col, 'right', 700);
    ctx.restore();
  });
  ctx.restore(); return { h, rowY };
}
/** line-art trash can; lid 0..1 opens the lid */
export function trashCan(x, y, s = 1, color = D.pink, lid = 0, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = color; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-50, -40); ctx.lineTo(-40, 70); ctx.lineTo(40, 70); ctx.lineTo(50, -40); ctx.stroke();
  for (const dx of [-18, 0, 18]) line([[dx, -20], [dx * 0.85, 50]], color, 6);
  ctx.save(); ctx.translate(-60, -52); ctx.rotate(-lid * 0.7); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(120, 0); ctx.moveTo(45, 0); ctx.lineTo(45, -14); ctx.lineTo(75, -14); ctx.lineTo(75, 0); ctx.stroke(); ctx.restore();
  ctx.restore();
}
/** rotated outlined stamp label (e.g. REVOKED / STILL HERE); sc = pop scale */
export function stamp(x, y, text, color = D.pink, o = {}) {
  const a = o.a ?? 1, sc = o.sc ?? 1, size = o.size ?? 64; if (a <= 0 || sc <= 0) return;
  const w = monoW(text, size, 700) + 70, h = size * 1.7;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? -0.12); ctx.scale(sc, sc);
  rr(-w / 2, -h / 2, w, h, 16); ctx.fillStyle = o.fill ?? D.bg; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 8; ctx.stroke();
  ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(o.rot ?? -0.12); ctx.scale(sc, sc); mono(text, 0, 3, size, color, 'center', 700); ctx.restore();
}

// ═════════════════════════ DEV MAULI · AI / CONTEXT WINDOW (added 2026-12-23) ═════════════════════════
/** token chip centred at x,y: mono text in a rounded chip tinted by color. o: size, a, s (scale), ghost (dashed, dim). Returns width */
export function tokChip(x, y, text, color = D.cyan, o = {}) {
  const a = o.a ?? 1, size = o.size ?? 44, s = o.s ?? 1, w = monoW(text, size, 700) + 34, h = size * 1.7;
  if (a <= 0 || s <= 0) return w;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  if (o.ghost) ctx.setLineDash([12, 10]);
  rr(-w / 2, -h / 2, w, h, 14); ctx.fillStyle = o.ghost ? D.bg2 : color + '26'; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 4; ctx.stroke();
  ctx.setLineDash([]); mono(text, 0, 2, size, o.ghost ? D.faint : color, 'center', 700); ctx.restore();
  return w;
}
/** widths of a row of token chips (for layout) */
export const tokW = (text, size = 44) => monoW(text, size, 700) + 34;
/** one chat message as a row of plain token blocks (x,y top-left, w max width, h height). seed picks the block widths + row length.
 *  o: len (0..1 of w, default random), color (stroke), fill, a */
export function tokRow(x, y, w, h, seed, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  const end = x + w * (o.len ?? (0.55 + rnd(seed * 7 + 1) * 0.45)), gap = 8; let cx = x, i = 0;
  while (cx < end - 24) {
    let bw = 44 + rnd(seed * 31 + i * 3) * 86; if (cx + bw > end) bw = end - cx;
    rr(cx, y, bw, h, Math.min(10, h / 3)); ctx.fillStyle = o.fill ?? '#20252f'; ctx.fill(); ctx.strokeStyle = o.color ?? D.border; ctx.lineWidth = 3; ctx.stroke();
    cx += bw + gap; i++;
  }
  ctx.restore();
}
/** context-window frame: x,y top-left, w,h. o: color (border), label (tab text above the top-left), show (chars of label typed),
 *  gauge (0..1 fill, drawn as a vertical bar right of the box; red at >= 0.98), gaugeLabel, a, lw */
export function ctxBox(x, y, w, h, o = {}) {
  const a = o.a ?? 1, col = o.color ?? D.cyan; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  rr(x, y, w, h, 26); ctx.fillStyle = '#121620'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = o.lw ?? 6; ctx.stroke();
  if (o.label) {
    const txt = o.label.slice(0, o.show ?? o.label.length), tw = monoW(o.label, 40, 700) + 50;
    if (txt.length) { rr(x + 26, y - 64, tw, 64, [16, 16, 0, 0]); ctx.fillStyle = col; ctx.fill(); mono(txt, x + 51, y - 30, 40, D.bg, 'left', 700); }
  }
  if (o.gauge != null) {
    const gx = x + w + 28, gw = 34, f = clamp(o.gauge), full = f >= 0.98;
    rr(gx, y, gw, h, 17); ctx.fillStyle = D.bg2; ctx.fill(); ctx.strokeStyle = D.border; ctx.lineWidth = 3; ctx.stroke();
    if (f > 0) { rr(gx + 5, y + h - 5 - (h - 10) * f, gw - 10, (h - 10) * f, 12); ctx.fillStyle = full ? D.red : col; ctx.fill(); }
  }
  ctx.restore();
}
/** chart of accuracy by position: x,y top-left of the plot area, w,h. vals 0..1 per position. o: p (draw-in 0..1), color(i) per point,
 *  a, yLabel, xFirst, xLast labels. Returns {px(i), py(i)} */
export function posCurve(x, y, w, h, vals, o = {}) {
  const a = o.a ?? 1, n = vals.length, px = (i) => x + (i / (n - 1)) * w, py = (i) => y + h - vals[i] * h;
  if (a <= 0) return { px, py };
  ctx.save(); ctx.globalAlpha *= a;
  line([[x, y - 20], [x, y + h + 10], [x + w + 20, y + h + 10]], D.faint, 4);
  if (o.yLabel) { ctx.save(); ctx.translate(x - 40, y + h / 2); ctx.rotate(-Math.PI / 2); mono(o.yLabel, 0, 0, 34, D.dim, 'center', 700); ctx.restore(); }
  const p = o.p ?? 1, upto = p * (n - 1);
  ctx.strokeStyle = D.cyan; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (let i = 0; i < n - 1 && i < upto; i++) {
    const f = clamp(upto - i); ctx.strokeStyle = o.color ? o.color(i + 0.5) : D.cyan;
    ctx.beginPath(); ctx.moveTo(px(i), py(i)); ctx.lineTo(lerp(px(i), px(i + 1), f), lerp(py(i), py(i + 1), f)); ctx.stroke();
  }
  for (let i = 0; i < n; i++) if (i <= upto + 0.01) { const c = o.color ? o.color(i) : D.cyan; circle(px(i), py(i), 11, D.bg); ctx.beginPath(); ctx.arc(px(i), py(i), 11, 0, TAU); ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.stroke(); }
  ctx.restore();
  return { px, py };
}
/** small document tile (centre x,y; s scale; 1 = 110x140). o: state 'n' | 'answer' (amber + key) | 'dim', a, num (label under) */
export function docTile(x, y, s = 1, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const st = o.state ?? 'n', w = 110 * s, h = 140 * s;
  const col = st === 'answer' ? D.amber : st === 'dim' ? D.faint : D.dim;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2); ctx.lineTo(w / 2 - 28 * s, -h / 2); ctx.lineTo(w / 2, -h / 2 + 28 * s); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2, h / 2); ctx.closePath();
  ctx.fillStyle = st === 'answer' ? D.amberBg : D.card; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
  if (st === 'answer') keyGlyph(0, 6 * s, 0.9 * s, D.amber, 0, 1);
  else for (let k = 0; k < 4; k++) line([[-w / 2 + 18 * s, -h / 2 + (40 + k * 24) * s], [w / 2 - (18 + (k % 2) * 22) * s, -h / 2 + (40 + k * 24) * s]], D.faint, 4 * s);
  ctx.restore();
  if (o.num != null) mono(String(o.num), x, y + h / 2 + 30 * s, 30 * s, st === 'answer' ? D.amber : D.dim, 'center', 700, a);
}

// ═════════════════════════ DEV MAULI · SQL NULL / THREE-VALUED LOGIC (added 2026-12-24) ═════════════════════════
/** truth value chip centred at x,y: 'TRUE' green · 'FALSE' pink · 'UNKNOWN' amber · 'NULL' dim dashed.
 *  o: size, a, s (scale), x (draw a red-ish strike X over it, 0..1), w (fixed width). Returns width */
export function truthChip(x, y, val, o = {}) {
  const a = o.a ?? 1, s = o.s ?? 1, size = o.size ?? 48; if (a <= 0 || s <= 0) return 0;
  const map = { TRUE: [D.greenBg, D.green], FALSE: [D.pinkBg, D.pink], UNKNOWN: [D.amberBg, D.amber], NULL: [D.bg2, D.dim] };
  const [f, c] = map[val] || [D.card, D.text];
  const w = o.w ?? monoW(val, size, 700) + 64, h = size * 1.8;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  if (val === 'NULL') ctx.setLineDash([14, 10]);
  rr(-w / 2, -h / 2, w, h, 18); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.stroke(); ctx.setLineDash([]);
  mono(val, 0, 3, size, c, 'center', 700);
  if (o.x) { ctx.globalAlpha *= clamp(o.x); line([[-w / 2 - 10, -h / 2 - 6], [w / 2 + 10, h / 2 + 6]], D.red, 12); line([[w / 2 + 10, -h / 2 - 6], [-w / 2 - 10, h / 2 + 6]], D.red, 12); }
  ctx.restore(); return w;
}
/** NULL value box: dashed outline square with a faint '?' and NULL label under it. x,y centre, size = side */
export function nullBox(x, y, size = 220, o = {}) {
  const a = o.a ?? 1, s = o.s ?? 1, c = o.color ?? D.dim; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y + (o.dy ?? 0)); ctx.scale(s, s);
  rr(-size / 2, -size / 2, size, size, size * 0.12); ctx.fillStyle = D.bg2; ctx.fill();
  ctx.setLineDash([18, 12]); ctx.lineDashOffset = -(o.t ?? 0) * 30; ctx.strokeStyle = c; ctx.lineWidth = 6; ctx.stroke(); ctx.setLineDash([]);
  mono(o.mark ?? '?', 0, 6, size * 0.5, o.markColor ?? D.faint, 'center', 700, o.markA ?? 1);
  if (o.label !== false) mono(o.label ?? 'NULL', 0, size / 2 + 50, 44, c, 'center', 700);
  ctx.restore();
}
/** WHERE gate: a vertical card on x with a mono title; rows enter from the left. open = green door strip. x,y = centre */
export function whereGate(x, y, h = 520, o = {}) {
  const a = o.a ?? 1, w = o.w ?? 190; if (a <= 0) return;
  card(x - w / 2, y - h / 2, w, h, { a, stroke: o.stroke ?? D.cyan, lw: 5 });
  ctx.save(); ctx.globalAlpha *= a;
  mono(o.label ?? 'WHERE', x, y - h / 2 - 44, 46, D.kw, 'center', 700);
  ctx.fillStyle = D.green; ctx.fillRect(x - 6, y - h / 2 + 30, 12, h - 60); ctx.globalAlpha *= 0.25; ctx.fillRect(x - w / 2 + 16, y - h / 2 + 30, w - 32, h - 60);
  ctx.restore();
  mono('only', x, y + h / 2 + 40, 34, D.dim, 'center', 400, a); mono('TRUE', x, y + h / 2 + 82, 40, D.green, 'center', 700, a);
}

// ═════════════════════════ DEV MAULI · PASSWORDS / HASHING (added 2026-12-25) ═════════════════════════
/** login form card. x,y top-left, w. o: user (text), dots (n password dots), typed (plain text shown instead of dots),
 *  forgotHl 0..1 (amber 'Forgot password?' link glow), press 0..1 (Sign in button), a. Returns { h, forgot: [x, y], pw: [x, y] } */
export function loginCard(x, y, w, o = {}) {
  const a = o.a ?? 1, h = 640; if (a <= 0) return { h, forgot: [x + w / 2, y + 590], pw: [x + w / 2, y + 330] };
  card(x, y, w, h, { a, fill: '#151823' });
  ctx.save(); ctx.globalAlpha *= a;
  padlock(x + w / 2, y + 92, 0.42, D.cyan);
  mono('Sign in', x + w / 2, y + 150, 46, D.text, 'center', 700);
  const fx = x + 50, fw = w - 100;
  mono('email', fx, y + 212, 28, D.dim, 'left');
  rr(fx, y + 232, fw, 78, 14); ctx.fillStyle = D.bg2; ctx.fill(); ctx.strokeStyle = D.border; ctx.lineWidth = 4; ctx.stroke();
  mono(o.user ?? 'ana@mail.dev', fx + 26, y + 272, 34, D.text, 'left');
  mono('password', fx, y + 340, 28, D.dim, 'left');
  rr(fx, y + 360, fw, 78, 14); ctx.fillStyle = D.bg2; ctx.fill(); ctx.strokeStyle = o.pwStroke ?? D.border; ctx.lineWidth = 4; ctx.stroke();
  if (o.typed != null) mono(o.typed, fx + 26, y + 400, 36, D.amber, 'left', 700);
  else for (let i = 0; i < (o.dots ?? 7); i++) circle(fx + 40 + i * 34, y + 400, 10, D.text);
  const pr = o.press ?? 0; rr(fx, y + 466 + pr * 6, fw, 80, 16); ctx.fillStyle = pr > 0.5 ? D.cyan : '#1d3440'; ctx.fill();
  mono('Sign in', x + w / 2, y + 507 + pr * 6, 36, pr > 0.5 ? D.bg : D.cyan, 'center', 700);
  const fh = o.forgotHl ?? 0;
  if (fh > 0) { ctx.save(); ctx.globalAlpha *= fh; rr(x + w / 2 - 190, y + 568, 380, 50, 12); ctx.fillStyle = D.amber + '30'; ctx.fill(); ctx.strokeStyle = D.amber; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  mono('Forgot password?', x + w / 2, y + 594, 32, fh > 0.5 ? D.amber : D.blue, 'center', 700);
  ctx.restore();
  return { h, forgot: [x + w / 2, y + 594], pw: [x + w / 2, y + 400] };
}
/** hex digest block: str split into rows of `per` chars, chars revealed 0..1 (p), colour; x = centre, y = top. Returns h */
export function hexBlock(x, y, str, o = {}) {
  const per = o.per ?? 16, size = o.size ?? 52, lh = size * 1.3, a = o.a ?? 1, n = Math.floor(str.length * (o.p ?? 1));
  const rows = []; for (let i = 0; i < str.length; i += per) rows.push(str.slice(i, i + per));
  if (a > 0) rows.forEach((r, k) => { const shown = r.slice(0, Math.max(0, n - k * per)); const w = monoW(r, size, 700);
    mono(shown, x - w / 2, y + k * lh + lh / 2, size, o.color ?? D.cyan, 'left', 700, a); });
  return rows.length * lh;
}
/** line-art envelope (email). x,y centre, s scale, open 0..1 lifts the flap */
export function envelope(x, y, s = 1, color = D.text, a = 1, open = 0) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.lineJoin = 'round';
  rr(-110, -70, 220, 140, 12); ctx.fillStyle = D.bg2; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-110, -64); ctx.lineTo(0, lerp(10, -150, open)); ctx.lineTo(110, -64); ctx.stroke();
  ctx.restore();
}
/** email card (inbox message): from, subject, body lines [{t, c, b}], hl = body line index boxed in pink. x,y top-left */
export function mailCard(x, y, w, o = {}) {
  const a = o.a ?? 1, lines = o.lines ?? [], h = 230 + lines.length * 66; if (a <= 0) return h;
  card(x, y, w, h, { a, fill: '#151823' });
  ctx.save(); ctx.globalAlpha *= a;
  envelope(x + 80, y + 78, 0.38, D.cyan);
  mono(o.from ?? 'no-reply@shop.example', x + 140, y + 62, 30, D.dim, 'left');
  mono(o.subject ?? 'Your password', x + 140, y + 106, 40, D.text, 'left', 700);
  ctx.fillStyle = D.border; ctx.fillRect(x, y + 150, w, 3);
  lines.forEach((l, i) => { const ly = y + 200 + i * 66;
    if (i === o.hl && (o.hlA ?? 1) > 0) { ctx.save(); ctx.globalAlpha *= o.hlA ?? 1; rr(x + 24, ly - 30, w - 48, 60, 12); ctx.fillStyle = D.pink + '26'; ctx.fill(); ctx.strokeStyle = D.pink; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
    mono(l.t, x + 44, ly + 2, l.size ?? 38, l.c ?? D.text, 'left', l.b ? 700 : 400); });
  ctx.restore(); return h;
}
/** memory grid that fills while a memory-hard hash runs: cols x rows blocks, p 0..1 filled (row by row), colour */
export function memGrid(x, y, cols, rows, size, gap, p, color = D.amber, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const n = cols * rows, f = Math.floor(n * p);
  for (let i = 0; i < n; i++) { const c = i % cols, r = Math.floor(i / cols);
    rr(x + c * (size + gap), y + r * (size + gap), size, size, size * 0.2); ctx.fillStyle = i < f ? color : D.bg2; ctx.fill();
    if (i >= f) { ctx.strokeStyle = D.faint; ctx.lineWidth = 2; ctx.stroke(); } }
  ctx.restore();
}

// ═════════════════════════ DEV MAULI · CONSISTENT HASHING / HASH RING (added 2026-12-26) ═════════════════════════
/** point on a ring: f = fraction clockwise from 12 o'clock (0..1) */
export const ringXY = (cx, cy, r, f) => [cx + Math.cos(-Math.PI / 2 + f * TAU) * r, cy + Math.sin(-Math.PI / 2 + f * TAU) * r];
/** thick arc on a ring from f0 to f1 (clockwise fractions; f1 may exceed 1 to wrap) */
export function ringArc(cx, cy, r, f0, f1, color = D.cyan, w = 18, a = 1) {
  if (a <= 0 || f1 <= f0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'butt';
  ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2 + f0 * TAU, -Math.PI / 2 + f1 * TAU); ctx.stroke(); ctx.restore();
}
/** hash ring track: faint circle drawn clockwise from the top (p 0..1), with small "0" / "max" mark at the top.
 *  o.arcs = [{f0, f1, color, a, w}] owner arcs drawn over the track. o.t animates a slow dash on the track. */
export function hashRing(cx, cy, r, o = {}) {
  const a = o.a ?? 1, p = o.p ?? 1; if (a <= 0 || p <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = D.faint; ctx.lineWidth = 6; ctx.setLineDash([2, 16]); ctx.lineCap = 'round';
  ctx.lineDashOffset = -(o.t ?? 0) * 20; ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + p * TAU); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = D.border; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r - 22, -Math.PI / 2, -Math.PI / 2 + p * TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, r + 22, -Math.PI / 2, -Math.PI / 2 + p * TAU); ctx.stroke();
  ctx.restore();
  (o.arcs || []).forEach((g) => ringArc(cx, cy, r, g.f0, Math.min(g.f1, g.f0 + (g.f1 - g.f0) * clamp(g.p ?? 1)), g.color, g.w ?? 16, a * (g.a ?? 1)));
  if (o.mark !== false && p > 0.98) { line([[cx, cy - r - 34], [cx, cy - r + 34]], D.dim, 4); }
}
/** clockwise travel arrow along the ring from f0 to f1 (p draws it), arrow head at the end */
export function ringWalk(cx, cy, r, f0, f1, color = D.amber, p = 1, a = 1) {
  if (p <= 0 || a <= 0) return; const fe = f0 + (f1 - f0) * clamp(p);
  ctx.save(); ctx.globalAlpha *= a; ctx.setLineDash([16, 12]); ctx.strokeStyle = color; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2 + f0 * TAU, -Math.PI / 2 + fe * TAU); ctx.stroke(); ctx.restore();
  const [x, y] = ringXY(cx, cy, r, fe), ang = -Math.PI / 2 + fe * TAU + Math.PI / 2;
  arrowHead(x, y, ang, color, 30, a);
}
/** server node sitting on a ring: rounded card with 3 rack lines. o.color stroke, o.glow (amber fill), o.label + label pos lx/ly */
export function ringNode(x, y, label, o = {}) {
  const a = o.a ?? 1, s = o.s ?? 1, col = o.color ?? D.text; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  rr(-46, -46, 92, 92, 18); ctx.fillStyle = o.fill ?? '#151a27'; ctx.fill();
  if (o.glow) { ctx.save(); ctx.globalAlpha *= o.glow; rr(-46, -46, 92, 92, 18); ctx.fillStyle = col + '44'; ctx.fill(); ctx.restore(); }
  rr(-46, -46, 92, 92, 18); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.stroke();
  for (let k = 0; k < 3; k++) { circle(-24, -22 + k * 22, 5, col); ctx.fillStyle = col; ctx.globalAlpha *= 0.7; ctx.fillRect(-10, -25 + k * 22, 38, 6); ctx.globalAlpha /= 0.7; }
  ctx.restore();
  if (label) mono(label, o.lx ?? x, o.ly ?? y + 80 * s, o.size ?? 40, o.labelColor ?? col, 'center', 700, a);
}
/** key dot on the ring (small filled circle with a dark rim); o.ring = outer halo 0..1 */
export function keyDot(x, y, o = {}) {
  const a = o.a ?? 1, r = o.r ?? 15; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  if (o.ring) { ctx.beginPath(); ctx.arc(x, y, r + 14 + 10 * o.ring, 0, TAU); ctx.strokeStyle = o.color ?? D.text; ctx.globalAlpha *= 0.6 * o.ring; ctx.lineWidth = 4; ctx.stroke(); ctx.globalAlpha /= 0.6 * o.ring; }
  circle(x, y, r + 5, D.bg); circle(x, y, r, o.color ?? D.text); ctx.restore();
  if (o.label) mono(o.label, o.lx ?? x, o.ly ?? y - r - 34, o.size ?? 36, o.color ?? D.text, 'center', 700, a);
}
/** load-share bars: rows [{label, frac (0..1 share), color}] stacked from top-left x,y; o.max = frac that fills the bar, o.fair = dashed marker frac + label */
export function shareBars(x, y, w, rows, o = {}) {
  const a = o.a ?? 1, h = o.h ?? 56, gap = o.gap ?? 34, lw = o.labelW ?? 110, mx = o.max ?? 0.5, bw = w - lw - 150;
  ctx.save(); ctx.globalAlpha *= a;
  rows.forEach((r, i) => {
    const yy = y + i * (h + gap), f = clamp(r.frac / mx);
    mono(r.label, x, yy + h / 2, 40, r.labelColor ?? D.dim, 'left', 700);
    card(x + lw, yy, bw, h, { r: h / 2, top: false, fill: D.bg2 });
    if (f > 0) bar(x + lw + 6, yy + 6, Math.max(h - 12, (bw - 12) * f), h - 12, r.color ?? D.cyan);
    mono(Math.round(r.frac * 100) + '%', x + w, yy + h / 2, 44, r.color ?? D.cyan, 'right', 700);
  });
  if (o.fair != null) { const fx = x + lw + 6 + (bw - 12) * clamp(o.fair / mx), y2 = y + rows.length * (h + gap) - gap;
    ctx.save(); ctx.setLineDash([10, 10]); line([[fx, y - 26], [fx, y2 + 18]], D.green, 4); ctx.restore();
    if (o.fairLabel) mono(o.fairLabel, fx, y - 50, 32, D.green, 'center', 700); }
  ctx.restore();
}

// ═════════════════════════ DEV MAULI · NUMBERS / JSON PRECISION (added 2026-12-27) ═════════════════════════
/** card of mono rows made of coloured segments. x,y top-left. rows: [[{t, c, box, a, b}]] (box = colour of a rounded box
 *  around that segment, b = bold). o: size, title (window dots + title strip), a, stroke, pad, center.
 *  Returns { h, rowY(i), segs[i][j] = {x1, x2} } (monospace, so digits in rows starting with equal-width text line up). */
export function segCard(x, y, w, rows, o = {}) {
  const size = o.size ?? 48, lh = size * 1.5, head = o.title != null ? 70 : 0, pad = o.pad ?? 34, a = o.a ?? 1;
  const h = head + pad * 2 + rows.length * lh, rowY = (i) => y + head + pad + i * lh + lh / 2, segs = [];
  if (a <= 0) return { h, rowY, segs };
  card(x, y, w, h, { a, fill: '#151823', stroke: o.stroke ?? D.border, lw: o.lw ?? 4 });
  ctx.save(); ctx.globalAlpha *= a;
  if (o.title != null) { [D.pink, D.amber, D.green].forEach((c, i) => circle(x + 40 + i * 32, y + 36, 9, c));
    mono(o.title, x + w / 2, y + 37, 30, D.dim); ctx.fillStyle = D.border; ctx.fillRect(x, y + head, w, 3); }
  rows.forEach((row, i) => {
    const ry = rowY(i), full = row.map((s) => s.t).join('');
    let cx = o.center ? x + w / 2 - monoW(full, size, 700) / 2 : x + pad + 10; const out = [];
    row.forEach((s) => {
      const sw = monoW(s.t, size, 700), sa = s.a ?? 1;
      if (s.box && sa > 0) { ctx.save(); ctx.globalAlpha *= sa * (s.boxA ?? 1); rr(cx - 2, ry - lh / 2 + 6, sw + 4, lh - 12, 10);
        ctx.fillStyle = s.box + '2e'; ctx.fill(); ctx.strokeStyle = s.box; ctx.lineWidth = 5; if (s.dash) ctx.setLineDash([12, 9]); ctx.stroke(); ctx.restore(); }
      if (sa > 0) mono(s.t, cx, ry + 2, size, s.c ?? D.text, 'left', s.b === false ? 400 : 700, sa);
      out.push({ x1: cx, x2: cx + sw }); cx += sw; });
    segs.push(out);
  });
  ctx.restore();
  return { h, rowY, segs };
}
/** IEEE 754 double laid out as n bit cells in one row from x (left) at centre y. o: w (total width), h, n (64), p (0..1 reveal
 *  left to right), color(i) (default sign pink / exponent cyan / fraction amber), alpha(i), a. Returns { X(i) left edge, cw, x2 } */
export function doubleBits(x, y, o = {}) {
  const n = o.n ?? 64, gap = o.gap ?? 2, w = o.w ?? 1000, h = o.h ?? 84, cw = (w - (n - 1) * gap) / n, a = o.a ?? 1;
  const X = (i) => x + i * (cw + gap), col = o.color ?? ((i) => (i === 0 ? D.pink : i <= 11 ? D.cyan : D.amber));
  const shown = Math.round((o.p ?? 1) * n);
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < shown; i++) { const c = col(i), ca = o.alpha ? o.alpha(i) : 1; if (ca <= 0) continue;
    ctx.save(); ctx.globalAlpha *= ca; rr(X(i), y - h / 2, cw, h, Math.min(5, cw / 3));
    ctx.fillStyle = c + (o.fill ? o.fill(i) : '40'); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  ctx.restore();
  return { X, cw, x2: X(n - 1) + cw };
}

// ═════════════════════════ DEV MAULI · AI SAMPLING / TEMPERATURE (added 2026-12-28) ═════════════════════════
/** temperature dial: line-art arc gauge from vmin..vmax (default 0..2) around (x, y), radius r. o: v (needle value), ticks [values],
 *  color (filled arc, cyan), needle (amber), label (mono readout under the hub, e.g. 'T = 1.0'), title (small label above), a, s.
 *  The arc runs from lower-left (0.85 PI) over the top to lower-right (2.15 PI). Returns { ang(v), tip } */
export function tempDial(x, y, r, o = {}) {
  const a = o.a ?? 1, s = o.s ?? 1, v0 = o.vmin ?? 0, v1 = o.vmax ?? 2, A0 = Math.PI * 0.85, A1 = Math.PI * 2.15;
  const ang = (v) => A0 + (A1 - A0) * clamp((v - v0) / (v1 - v0));
  const v = o.v ?? 1, tip = [x + Math.cos(ang(v)) * r * 0.78, y + Math.sin(ang(v)) * r * 0.78];
  if (a <= 0 || s <= 0) return { ang, tip };
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y);
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y, r, A0, A1); ctx.strokeStyle = D.bg2; ctx.lineWidth = r * 0.16; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r, A0, A1); ctx.strokeStyle = D.border; ctx.lineWidth = 4; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r, A0, ang(v)); ctx.strokeStyle = o.color ?? D.cyan; ctx.lineWidth = r * 0.1; ctx.stroke();
  for (const tv of o.ticks ?? [0, 0.5, 1, 1.5, 2]) {
    const an = ang(tv), c = Math.cos(an), sn = Math.sin(an);
    line([[x + c * (r + r * 0.1), y + sn * (r + r * 0.1)], [x + c * (r + r * 0.2), y + sn * (r + r * 0.2)]], D.dim, 4);
    mono(String(tv), x + c * (r + r * 0.36), y + sn * (r + r * 0.36), Math.max(26, r * 0.15), D.dim, 'center', 700);
  }
  line([[x, y], tip], o.needle ?? D.amber, Math.max(8, r * 0.05));
  circle(x, y, r * 0.09, o.needle ?? D.amber); circle(x, y, r * 0.04, D.bg);
  if (o.label) mono(o.label, x, y + r * 0.45, Math.max(40, r * 0.22), D.text, 'center', 700);
  if (o.title) mono(o.title, x, y - r * 1.55, Math.max(30, r * 0.15), o.color ?? D.cyan, 'center', 700);
  ctx.restore();
  return { ang, tip };
}
/** one probability row: word chip left (left edge x), bar track, value text right-aligned at x + w. y = row centre.
 *  o: frac (0..1 bar fill), color (bar + value), chip (chip colour), txt (value text), h (row height, 84), labelW (290),
 *  ghost (dashed chip + empty track), a, hl (amber glow box around the row) */
export function probRow(x, y, w, word, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return;
  const h = o.h ?? 84, lw = o.labelW ?? 290, size = o.size ?? 44, tw = tokW(word, size), vw = o.valW ?? 210;
  ctx.save(); ctx.globalAlpha *= a;
  if (o.hl) { ctx.save(); ctx.globalAlpha *= o.hl; rr(x - 22, y - h / 2 - 14, w + 44, h + 28, 22); ctx.fillStyle = D.amber + '1f'; ctx.fill(); ctx.strokeStyle = D.amber; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
  tokChip(x + tw / 2, y, word, o.chip ?? D.text, { size, ghost: o.ghost });
  const bx = x + lw, bw = w - lw - vw;
  if (o.ghost) ctx.setLineDash([12, 10]);
  card(bx, y - h * 0.3, bw, h * 0.6, { r: h * 0.3, top: false, fill: D.bg2, lw: 3 }); ctx.setLineDash([]);
  const f = clamp(o.frac ?? 0);
  if (f > 0) bar(bx + 6, y - h * 0.3 + 6, Math.max(h * 0.6 - 12, (bw - 12) * f), h * 0.6 - 12, o.color ?? D.cyan);
  if (o.txt != null) mono(o.txt, x + w, y + 2, o.valSize ?? 50, o.color ?? D.cyan, 'right', 700);
  ctx.restore();
}

// ═════════════════════════ DEV MAULI · DYNAMIC ARRAYS / RESIZING (added 2026-12-29) ═════════════════════════
/** array with spare capacity: cap slots centred on cx; vals[i] fills slot i (null = empty dashed slot).
 *  o: size (cell px), gap, st(i) state per slot, a, index (true = index labels), slotA(i) per-slot alpha, color (empty slot dash colour).
 *  Returns { xs, x1, x2 } (slot centres, outer left/right edges). */
export function capRow(cx, y, cap, vals, o = {}) {
  const size = o.size ?? 120, gap = o.gap ?? 14, a = o.a ?? 1, total = cap * size + (cap - 1) * gap, xs = [];
  for (let i = 0; i < cap; i++) {
    const x = cx - total / 2 + size / 2 + i * (size + gap); xs.push(x);
    const sa = a * (o.slotA ? o.slotA(i) : 1); if (sa <= 0) continue;
    const v = vals[i];
    if (v == null) { ctx.save(); ctx.globalAlpha *= sa; ctx.setLineDash([14, 10]); rr(x - size / 2, y - size * 0.42, size, size * 0.84, size * 0.12);
      ctx.strokeStyle = o.color ?? D.faint; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
    else cell(x, y, size, v, { state: o.st ? o.st(i) : 'n', a: sa });
    if (o.index) mono(String(i), x, y + size * 0.62, Math.max(24, size * 0.22), D.dim, 'center', 400, sa);
  }
  return { xs, x1: cx - total / 2, x2: cx + total / 2 };
}
/** curved copy arrow from (ax, ay) to (bx, by), bulging by `bend` px; p draws it in, head at the end */
export function copyArc(ax, ay, bx, by, bend = -80, color = D.cyan, p = 1, a = 1) {
  if (p <= 0 || a <= 0) return;
  const mx = (ax + bx) / 2 + bend * 0.3, my = (ay + by) / 2 + bend, N = 24, pts = [];
  for (let k = 0; k <= N * p; k++) { const u = k / N; pts.push([(1 - u) ** 2 * ax + 2 * (1 - u) * u * mx + u * u * bx, (1 - u) ** 2 * ay + 2 * (1 - u) * u * my + u * u * by]); }
  if (pts.length < 2) return;
  ctx.save(); ctx.globalAlpha *= a; line(pts, color, 6); ctx.restore();
  const [x2, y2] = pts[pts.length - 1], [x1, y1] = pts[pts.length - 2];
  arrowHead(x2, y2, Math.atan2(y2 - y1, x2 - x1), color, 24, a);
}
/** slim strip of n slots (for capacities too big for full cells). x = left edge, y = centre, w total width, h height.
 *  filled = how many slots are used (fractional fades the last), o.color fill, o.empty dashed colour, o.a. Returns slot width */
export function slotStrip(x, y, w, h, n, filled, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return 0; const gap = o.gap ?? Math.max(2, Math.min(8, w / n * 0.18)), sw = (w - (n - 1) * gap) / n;
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const sx = x + i * (sw + gap), f = clamp(filled - i);
    rr(sx, y - h / 2, sw, h, Math.min(8, sw * 0.25));
    if (f > 0) { ctx.save(); ctx.globalAlpha *= f; ctx.fillStyle = o.color ?? D.cyan; ctx.fill(); ctx.restore(); }
    if (f < 1) { ctx.strokeStyle = o.empty ?? D.faint; ctx.lineWidth = 3; ctx.stroke(); }
  }
  ctx.restore(); return sw;
}
/** chart card of per-add cost: x axis = adds, spikes [{x (0..1), v (0..1)}] rise with p, flat baseline of tiny 1-cost ticks.
 *  o: color, title, xLabel, a, baseColor. x,y = top-left. Returns { px(f), py(v) } */
export function spikeChart(x, y, w, h, spikes, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return null;
  card(x, y, w, h, { a, fill: '#151823' });
  const L0 = x + 70, R0 = x + w - 40, T0 = y + 90, B0 = y + h - 90, px = (f) => lerp(L0, R0, f), py = (v) => lerp(B0, T0, v);
  ctx.save(); ctx.globalAlpha *= a;
  if (o.title) mono(o.title, x + 40, y + 50, 34, D.dim, 'left', 700);
  line([[L0, B0], [R0, B0]], D.border, 4); line([[L0, B0], [L0, T0 - 10]], D.border, 4);
  if (o.xLabel) mono(o.xLabel, R0, B0 + 46, 30, D.dim, 'right');
  if (o.yLabel) mono(o.yLabel, L0 + 14, T0 - 30, 30, D.dim, 'left');
  const base = clamp(o.base ?? 1);
  if (base > 0) bar(L0 + 4, B0 - 14, (R0 - L0 - 8) * base, 10, o.baseColor ?? D.green, 0.9);
  spikes.forEach((s) => { const v = s.v * clamp(o.p ?? 1); if (v <= 0) return; const sx = px(s.x);
    ctx.fillStyle = s.color ?? o.color ?? D.pink; rr(sx - 7, py(v), 14, B0 - py(v), 5); ctx.fill(); });
  ctx.restore();
  return { px, py };
}

// ═════════════════════════ DEV MAULI · TIME / Y2038 (added 2026-12-30) ═════════════════════════
/** system clock card (x,y top-left, width w): window dots + title, big mono date, huge mono time, zone line.
 *  o: date, time, zone, color (time colour, amber), dateColor, stroke (accent border), glitch 0..1 (horizontal jitter, needs o.t),
 *  title ('system clock'), h (460), dateSize (96), timeSize (150), zoneA, a. */
export function clockCard(x, y, w, o = {}) {
  const a = o.a ?? 1; if (a <= 0) return; const h = o.h ?? 460, g = o.glitch ?? 0;
  ctx.save(); ctx.globalAlpha *= a;
  if (g > 0) ctx.translate((rnd(Math.floor((o.t ?? 0) * 40)) - 0.5) * 60 * g, (rnd(Math.floor((o.t ?? 0) * 40) + 7) - 0.5) * 16 * g);
  card(x, y, w, h, { fill: '#151823', stroke: o.stroke ?? D.border, lw: o.stroke ? 6 : 4 });
  [D.pink, D.amber, D.green].forEach((c, i) => circle(x + 40 + i * 32, y + 36, 9, c));
  mono(o.title ?? 'system clock', x + w / 2, y + 37, 30, D.dim); ctx.fillStyle = D.border; ctx.fillRect(x, y + 70, w, 3);
  if (o.date) mono(o.date, x + w / 2, y + 165, o.dateSize ?? 96, o.dateColor ?? D.text, 'center', 700);
  if (o.time) mono(o.time, x + w / 2, y + 310, o.timeSize ?? 150, o.color ?? D.amber, 'center', 700);
  if (o.zone) mono(o.zone, x + w / 2, y + h - 48, 40, D.dim, 'center', 700, o.zoneA ?? 1);
  ctx.restore();
}
/** row of int bits (strings '0'/'1') as cells from x (left) at centre y, total width w. o: h, colors(i) -> accent, on(i) 0..1 lit fill,
 *  digit size, p reveal (left to right), a. Returns { X(i) left edge, cw, x2 } */
export function bitRow(x, y, w, bits, o = {}) {
  const n = bits.length, gap = o.gap ?? 2, h = o.h ?? 110, cw = (w - (n - 1) * gap) / n, a = o.a ?? 1;
  const X = (i) => x + i * (cw + gap), shown = Math.round((o.p ?? 1) * n);
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < shown; i++) { const c = o.colors ? o.colors(i) : D.cyan, on = o.on ? o.on(i) : bits[i] === '1' ? 1 : 0;
    rr(X(i), y - h / 2, cw, h, Math.min(6, cw / 3)); ctx.fillStyle = on > 0.5 ? c + '55' : D.bg2; ctx.fill();
    ctx.strokeStyle = on > 0.5 ? c : D.border; ctx.lineWidth = on > 0.5 ? 3 : 2; ctx.stroke();
    mono(bits[i], X(i) + cw / 2, y + 2, o.size ?? Math.min(30, cw * 0.9), on > 0.5 ? c : D.faint, 'center', 700); }
  ctx.restore();
  return { X, cw, x2: X(n - 1) + cw };
}

// ═════════════════════════ DEV MAULI · CONTAINERS / SIGNALS (added 2026-12-31) ═════════════════════════
/** container block: isoBox with stacked "shipping container" ribs on its sides and a mono name on the top face.
 *  x,y = centre of top face. o: w (300), dep (150), state 'run' (green led) | 'dead' (pink, dim ribs) | 'warn' (amber),
 *  glow 0..1, a, label (under the box), shake (px jitter, use with o.t). */
export function containerBox(x, y, o = {}) {
  const w = o.w ?? 300, dep = o.dep ?? 150, a = o.a ?? 1, st = o.state ?? 'run'; if (a <= 0) return;
  const col = st === 'dead' ? D.pink : st === 'warn' ? D.amber : D.text;
  const jx = o.shake ? (rnd(Math.floor((o.t ?? 0) * 50)) - 0.5) * o.shake : 0; x += jx;
  isoBox(x, y, w, dep, { a, color: col, lw: 5, glow: o.glow, glowColor: o.glowColor ?? (st === 'dead' ? D.pink : D.amber),
    side1: st === 'dead' ? '#1d1220' : '#141824', side2: st === 'dead' ? '#180f1a' : '#10131c' });
  const hw = w / 2, hh = w * 0.29;
  ctx.save(); ctx.globalAlpha *= a * (st === 'dead' ? 0.55 : 0.8); ctx.strokeStyle = st === 'dead' ? D.pink : D.faint; ctx.lineWidth = 3;
  for (let k = 1; k <= 5; k++) { const f = k / 6;   // vertical ribs on both visible sides
    ctx.beginPath(); ctx.moveTo(x - hw + hw * f, y + hh * f + 14); ctx.lineTo(x - hw + hw * f, y + hh * f + dep - 14);
    ctx.moveTo(x + hw * f, y + hh * (1 - f) + 14); ctx.lineTo(x + hw * f, y + hh * (1 - f) + dep - 14); ctx.stroke(); }
  ctx.restore();
  const led = st === 'dead' ? D.red : st === 'warn' ? D.amber : D.green;
  ctx.save(); ctx.globalAlpha *= a; circle(x - hw * 0.5, y + hh * 0.5 + dep * 0.25, 9, led); ctx.restore();
  if (o.name) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.transform(1, 0.58, -1, 0.58, 0, 0);   // lie on the top face
    mono(o.name, 0, 0, o.nameSize ?? 40, col, 'center', 700); ctx.restore(); }
  if (o.label) mono(o.label, x, y + hh + dep + 56, o.labelSize ?? 38, o.labelColor ?? D.dim, 'center', 700, a);
}
/** signal bolt: a lightning glyph inside a pill with a mono name (e.g. SIGKILL pink, SIGTERM cyan). x,y centre, o: a, s, size */
export function signalBolt(x, y, name, color = D.pink, o = {}) {
  const a = o.a ?? 1, s = o.s ?? 1, size = o.size ?? 44; if (a <= 0 || s <= 0) return;
  const tw = monoW(name, size, 700), w = tw + 130, h = size * 1.9;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  rr(-w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = color + '22'; ctx.fill(); ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.stroke();
  const bx = -w / 2 + 52; ctx.beginPath(); ctx.moveTo(bx + 8, -h * 0.34); ctx.lineTo(bx - 14, 4); ctx.lineTo(bx + 2, 4); ctx.lineTo(bx - 8, h * 0.34);
  ctx.lineTo(bx + 16, -6); ctx.lineTo(bx, -6); ctx.closePath(); ctx.fillStyle = color; ctx.fill();
  mono(name, 24, 2, size, color, 'center', 700); ctx.restore();
}
/** power plug + cable (line art). The cable runs from (sx, sy) to the plug at (x, y), plug pointing along ang (rad).
 *  o: color, a, spark 0..1 (sparks at the prongs, for the pull-out moment) */
export function powerPlug(sx, sy, x, y, ang, o = {}) {
  const a = o.a ?? 1, col = o.color ?? D.text; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a;
  const bx = x - Math.cos(ang) * 120, by = y - Math.sin(ang) * 120;
  ctx.beginPath(); ctx.moveTo(sx, sy); ctx.bezierCurveTo(sx, sy + 160, bx - Math.cos(ang) * 200, by - Math.sin(ang) * 200 + 80, bx - Math.cos(ang) * 60, by - Math.sin(ang) * 60);
  ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke();
  ctx.translate(x, y); ctx.rotate(ang);
  rr(-120, -46, 92, 92, 16); ctx.fillStyle = D.bg2; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.stroke();
  rr(-150, -18, 36, 36, 8); ctx.fillStyle = D.bg2; ctx.fill(); ctx.stroke();
  for (const py of [-22, 22]) { rr(-28, py - 7, 50, 14, 5); ctx.fillStyle = col; ctx.fill(); }
  if (o.spark) { ctx.globalAlpha *= clamp(o.spark); ctx.strokeStyle = D.amber; ctx.lineWidth = 6;
    for (let k = 0; k < 6; k++) { const an = -0.9 + k * 0.36, r1 = 50, r2 = 50 + 40 * o.spark; ctx.beginPath();
      ctx.moveTo(30 + Math.cos(an) * r1, Math.sin(an) * r1); ctx.lineTo(30 + Math.cos(an) * r2, Math.sin(an) * r2); ctx.stroke(); } }
  ctx.restore();
}
/** wall socket (line art) for powerPlug: x,y centre of the face, facing left (plug comes in from the left). o: color, a, live (green dot) */
export function socket(x, y, o = {}) {
  const a = o.a ?? 1, col = o.color ?? D.text; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha *= a; rr(x - 20, y - 90, 100, 180, 18); ctx.fillStyle = '#141824'; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.stroke();
  for (const py of [-22, 22]) { rr(x - 20, y + py - 9, 36, 18, 5); ctx.fillStyle = D.bg; ctx.fill(); ctx.strokeStyle = D.faint; ctx.lineWidth = 3; ctx.stroke(); }
  circle(x + 50, y - 60, 9, o.live === false ? D.faint : D.green); ctx.restore();
}


// ═════════════════════════ DEV MAULI · PAGINATION / OFFSET (added 2027-01-01) ═════════════════════════
/** loading spinner: rotating arc (x,y centre, r radius), t drives the spin */
export function spinner(x, y, r, t, color = D.pink, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.strokeStyle = D.border; ctx.lineWidth = r * 0.22; ctx.stroke();
  const a0 = t * 7; ctx.beginPath(); ctx.arc(x, y, r, a0, a0 + 1.9); ctx.strokeStyle = color; ctx.stroke(); ctx.restore();
}
/** quote card: mono lines with highlighted spans. x,y top-left. lines [string], o.hl [{l, from, to, c}] (char ranges, p 0..1 grows),
 *  o.title (doc name in the strip), o.size (44), o.a. Returns {h} */
export function quoteCard(x, y, w, lines, o = {}) {
  const size = o.size ?? 44, lh = size * 1.55, head = o.title ? 76 : 20, h = head + 36 + lines.length * lh + 20, a = o.a ?? 1;
  if (a <= 0) return { h };
  card(x, y, w, h, { a, fill: '#151823' });
  ctx.save(); ctx.globalAlpha *= a;
  if (o.title) { mono(o.title, x + 40, y + 40, 30, D.dim, 'left', 700); ctx.fillStyle = D.border; ctx.fillRect(x, y + 76, w, 3); }
  ctx.fillStyle = D.amber; ctx.fillRect(x + 22, y + head + 30, 8, lines.length * lh - 10);
  ctx.font = `400 ${size}px ${MONO}`; const cw = ctx.measureText('M').width;
  lines.forEach((ln, i) => {
    const ly = y + head + 36 + i * lh + lh / 2 - 6, lx = x + 58;
    for (const hl of o.hl || []) if (hl.l === i && (hl.p ?? 1) > 0) {
      const x1 = lx + hl.from * cw - 6, ww = (hl.to - hl.from) * cw + 12;
      rr(x1, ly - lh / 2 + 6, ww * (hl.p ?? 1), lh - 12, 8); ctx.fillStyle = (hl.c ?? D.amber) + '40'; ctx.fill(); }
    mono(ln, lx, ly, size, D.text, 'left', 400);
  });
  ctx.restore(); return { h };
}
