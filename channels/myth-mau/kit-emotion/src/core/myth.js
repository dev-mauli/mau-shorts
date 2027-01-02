// Myth Mau kit: warm devotional flat 2D. Night skies, diyas, mandalas, a saree-clad heroine, palace, forest.
// Flat fills only; "glow" = a few concentric flat circles at low alpha (no blur, no gradients).
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, TAU, circle, ell, line, rr } from './lib.js';

// ───────────────────────── basics ─────────────────────────
export function glow(x, y, r, color = C.flame, a = 0.16, rings = 5) {
  const base = ctx.globalAlpha; ctx.save(); ctx.fillStyle = color;
  for (let i = 0; i < rings; i++) { ctx.globalAlpha = base * a * (i + 1) / rings * 0.55; ctx.beginPath(); ctx.arc(x, y, r * (1 - i / rings * 0.75), 0, TAU); ctx.fill(); }
  ctx.restore();
}
export function stars(t, n = 70, y0 = 0, y1 = 1100, seed = 1, a = 1) {
  ctx.save();
  for (let i = 0; i < n; i++) {
    const x = rnd(i * 3 + seed) * W, y = lerp(y0, y1, rnd(i * 7 + seed + 1)), s = 1.5 + rnd(i * 11 + seed) * 3.5;
    ctx.globalAlpha = a * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * (1 + rnd(i) * 2) + i)));
    circle(x, y, s, C.cream);
  }
  ctx.restore();
}
export function skyNight(t, { moon = [800, 330], moonR = 85, band = true, starsA = 1 } = {}) {
  ctx.fillStyle = C.night; ctx.fillRect(-300, -300, W + 600, H + 600);
  if (band) { ctx.fillStyle = C.night2; ctx.fillRect(-300, 700, W + 600, 1600); ctx.fillStyle = C.night3; ctx.fillRect(-300, 1050, W + 600, 1400); }
  stars(t, 80, -100, 1000, 3, starsA);
  if (moon) { glow(moon[0], moon[1], moonR * 3.2, C.moon, 0.12); circle(moon[0], moon[1], moonR, C.moon); circle(moon[0] - moonR * 0.3, moon[1] - moonR * 0.15, moonR * 0.16, '#EDE2BE'); circle(moon[0] + moonR * 0.25, moon[1] + moonR * 0.3, moonR * 0.11, '#EDE2BE'); }
}
export function mandala(x, y, r, rot = 0, a = 0.25, color = C.gold) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = a; ctx.fillStyle = color;
  const ring = (rad, n, pw, ph) => { for (let i = 0; i < n; i++) { ctx.save(); ctx.rotate(i / n * TAU); ctx.beginPath(); ctx.ellipse(0, -rad, pw, ph, 0, 0, TAU); ctx.fill(); ctx.restore(); } };
  ctx.globalAlpha = a * 0.75; ring(r * 0.93, 32, r * 0.022, r * 0.06);
  ctx.globalAlpha = a * 0.55; ring(r * 0.7, 20, r * 0.035, r * 0.09);
  ctx.globalAlpha = a * 0.45; ring(r * 0.47, 14, r * 0.035, r * 0.08);
  ctx.globalAlpha = a * 0.35; ring(r * 0.26, 10, r * 0.03, r * 0.06);
  ctx.globalAlpha = a * 0.6; ctx.lineWidth = r * 0.006; ctx.strokeStyle = color;
  for (const k of [0.36, 0.58, 0.81, 1.02]) { ctx.beginPath(); ctx.arc(0, 0, r * k, 0, TAU); ctx.stroke(); }
  ctx.restore();
}
export function petals(t, n = 14, a = 0.8) {   // falling marigold petals
  ctx.save();
  for (let i = 0; i < n; i++) {
    const sp = 60 + rnd(i * 5) * 80, x = rnd(i * 13) * W + Math.sin(t * 1.3 + i) * 30, y = ((rnd(i * 17) * 2200 + t * sp) % 2200) - 150;
    ctx.globalAlpha = a; ell(x, y, 12, 7, i % 3 ? C.saffron : C.flame, t * 2 + i);
  }
  ctx.restore();
}

// ───────────────────────── diya ─────────────────────────
export function diya(x, y, s = 1, t = 0, lit = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (lit > 0) glow(0, -60, 260 * lit, C.flame, 0.22);
  // clay bowl
  ctx.fillStyle = '#B8602F'; ctx.beginPath(); ctx.moveTo(-95, -10); ctx.quadraticCurveTo(0, 85, 95, -10); ctx.lineTo(120, -22); ctx.quadraticCurveTo(0, -5, -95, -10); ctx.fill();
  ctx.fillStyle = '#C8734A'; ctx.beginPath(); ctx.moveTo(-95, -10); ctx.quadraticCurveTo(0, 70, 90, -8); ctx.quadraticCurveTo(0, 20, -95, -10); ctx.fill();
  ell(0, -12, 96, 16, '#8E4422'); ell(0, -14, 80, 10, '#5A2A14');
  ctx.fillStyle = '#E39A5E'; for (let i = -2; i <= 2; i++) circle(i * 30, 28 - Math.abs(i) * 6, 6, '#E39A5E');
  if (lit > 0) {   // flame
    const f = 1 + Math.sin(t * 17) * 0.06 + Math.sin(t * 7.3) * 0.05, sw = Math.sin(t * 5.1) * 6;
    ctx.save(); ctx.translate(98, -26); ctx.scale(lit, lit * f);
    ctx.fillStyle = C.saffron; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-30, -20, -14, -70, sw, -110); ctx.bezierCurveTo(16, -70, 30, -20, 0, 0); ctx.fill();
    ctx.fillStyle = C.flame; ctx.beginPath(); ctx.moveTo(0, -4); ctx.bezierCurveTo(-18, -18, -8, -55, sw * 0.7, -80); ctx.bezierCurveTo(10, -55, 18, -18, 0, -4); ctx.fill();
    ctx.fillStyle = C.flameCore; ctx.beginPath(); ctx.moveTo(0, -8); ctx.bezierCurveTo(-8, -16, -4, -34, sw * 0.4, -46); ctx.bezierCurveTo(5, -34, 8, -16, 0, -8); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
export const DIYA_FLAME = [98, -70];   // flame centre in diya-local coords

// ───────────────────────── the heroine ─────────────────────────
// origin = chest centre. s:1 → head top ≈ -400, feet ≈ +640.
// hands: 'diya' (at chest, holds a lamp) · 'down' · 'fold' (namaste) · 'up' (raised, carrying) · 'eat' · 'rest'
// eyes: 'open' · 'down' · 'closed' · 'cam' (looks at viewer) · 'up' (looks upward, dreaming) · mouth: 'soft' · 'smile' · 'sad'
// look: -1..1 eye direction · modern: plain saree, no crown jewels · saree/border colours
export function woman(o) {
  if (o.skinC) { const a = C.dskin, b = C.dskinD; C.dskin = o.skinC; C.dskinD = o.skinDC || o.skinC; try { womanBody({ ...o, skinC: null }); } finally { C.dskin = a; C.dskinD = b; } return; }
  womanBody(o);
}
function womanBody(o) {
  const { x = 540, y = 900, s = 1, t = 0, eyes = 'open', mouth = 'soft', hands = 'diya', look = 0, modern = false,
    saree = C.maroon, sareeD = C.maroonD, border = C.gold, blouse = C.saffron, tilt = 0, diyaLit = 1, tear = 0, breathe = 1, ghost = 0, showLegs = true,
    hairC = C.dhair, ascetic = false, wrinkle = 0, prop = null, crown = false, unmarried = false, touch = [190, 40], flip = false } = o;
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s); ctx.rotate(tilt);
  const br = Math.sin(t * 1.6) * 3 * breathe;
  if (ghost) ctx.globalAlpha = ghost;
  // braid behind
  ctx.fillStyle = hairC; ctx.beginPath(); ctx.moveTo(60, -230); ctx.quadraticCurveTo(150, 0, 120, 260); ctx.lineTo(95, 260); ctx.quadraticCurveTo(120, 0, 30, -220); ctx.fill();
  for (let i = 0; i < 8; i++) ell(lerp(95, 122, i / 7) + (i % 2 ? 6 : -6), -120 + i * 48, 22, 26, hairC === C.dhair ? '#2A1C1C' : '#A9A199', 0.3);
  ell(108, 278, 14, 22, ascetic ? '#7A4E2E' : C.gold);
  // skirt (saree lower)
  if (showLegs) {
    ctx.fillStyle = saree; ctx.beginPath(); ctx.moveTo(-120, 140); ctx.lineTo(-215, 630); ctx.quadraticCurveTo(0, 665, 215, 630); ctx.lineTo(120, 140); ctx.fill();
    ctx.fillStyle = sareeD; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 30, 180); ctx.lineTo(i * 62 - 14, 640); ctx.lineTo(i * 62 + 14, 640); ctx.lineTo(i * 30 + 4, 180); ctx.fill(); }
    ctx.fillStyle = border; ctx.beginPath(); ctx.moveTo(-205, 590); ctx.quadraticCurveTo(0, 625, 205, 590); ctx.lineTo(215, 630); ctx.quadraticCurveTo(0, 665, -215, 630); ctx.fill();
    if (!modern && !ascetic) for (let i = -5; i <= 5; i++) circle(i * 36, 627 + Math.abs(i) * -1.5, 5, C.maroonD);
    ell(-60, 650, 42, 16, C.dskinD); ell(60, 650, 42, 16, C.dskinD);
  }
  // torso / blouse
  ctx.fillStyle = blouse; ctx.beginPath(); ctx.moveTo(-105, -120 + br); ctx.quadraticCurveTo(-130, 40, -118, 150); ctx.lineTo(118, 150); ctx.quadraticCurveTo(130, 40, 105, -120 + br); ctx.quadraticCurveTo(0, -150 + br, -105, -120 + br); ctx.fill();
  ctx.fillStyle = C.dskin; ctx.beginPath(); ctx.moveTo(-95, 70); ctx.lineTo(95, 70); ctx.lineTo(110, 150); ctx.lineTo(-110, 150); ctx.fill();   // midriff
  // pallu: drape from left shoulder across the body
  ctx.fillStyle = saree; ctx.beginPath(); ctx.moveTo(-110, -125 + br); ctx.lineTo(-40, -135 + br); ctx.lineTo(125, 150); ctx.lineTo(60, 175); ctx.lineTo(-125, 20); ctx.fill();
  ctx.fillStyle = border; ctx.beginPath(); ctx.moveTo(-40, -135 + br); ctx.lineTo(-18, -130 + br); ctx.lineTo(135, 140); ctx.lineTo(125, 150); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-125, 20); ctx.lineTo(60, 175); ctx.lineTo(50, 186); ctx.lineTo(-128, 36); ctx.fill();
  // arms
  const skin = C.dskin, armW = 30;
  let lastHand = null;
  const armTo = (sx, sy, ex, ey, hx, hy) => { line([[sx, sy], [ex, ey], [hx, hy]], skin, armW * 2); circle(hx, hy, 27, skin); if (!ascetic) line([[ex - 6, ey + 18], [lerp(ex, hx, 0.75), lerp(ey, hy, 0.75)]], C.gold, 8); lastHand = [hx, hy]; };
  let handPos = null;
  if (hands === 'diya') { armTo(-110, -90, -140, 60, -40, 95); armTo(110, -90, 140, 60, 40, 95); handPos = [0, 120]; }
  else if (hands === 'fold') { armTo(-110, -90, -120, 40, -10, -40); armTo(110, -90, 120, 40, 10, -40); ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-26, -20); ctx.quadraticCurveTo(0, -150, 26, -20); ctx.closePath(); ctx.fill(); ctx.strokeStyle = C.dskinD; ctx.lineWidth = 5; ctx.stroke(); line([[0, -112], [0, -26]], C.dskinD, 4); }
  else if (hands === 'up') { armTo(-110, -90, -190, -250, -150, -420); armTo(110, -90, 190, -250, 150, -420); }
  else if (hands === 'eat') { armTo(-110, -90, -150, 70, -60, 150); armTo(110, -90, 150, 20, 60, -95 + Math.max(0, Math.sin(t * 2.2)) * 60); }
  else if (hands === 'stop') { armTo(-110, -90, -150, 60, -150, 210); line([[110, -90], [250, -60], [380, -110]], skin, armW * 2); ctx.fillStyle = skin; rr(370, -200, 62, 120, 28); ctx.fill(); for (let i = 0; i < 3; i++) rr(378 + i * 16, -236, 14, 50, 7), ctx.fill(); if (!ascetic) line([[240, -50], [320, -80]], C.gold, 8); }
  else if (hands === 'touch') { armTo(-110, -90, -150, 60, -150, 210); armTo(110, -90, lerp(110, touch[0], 0.55) + 40, lerp(-90, touch[1], 0.55) + 50, touch[0], touch[1]); }
  else if (hands === 'rest') { armTo(-110, -90, -150, 40, -70, 150); armTo(110, -90, 150, 40, 70, 150); }
  else { armTo(-110, -90, -150, 60, -150, 210); armTo(110, -90, 150, 60, 150, 210); }
  if (o.handProp && lastHand) o.handProp(lastHand[0], lastHand[1]);
  if (handPos && prop) prop(handPos[0], handPos[1]);
  else if (handPos && o.holding !== false) diya(handPos[0] - 30, handPos[1] - 20, 0.55, t, diyaLit);
  // neck + necklace
  ctx.fillStyle = C.dskinD; rr(-34, -205 + br, 68, 90, 20); ctx.fill();
  if (ascetic) { for (let i = 0; i < 13; i++) { const a = lerp(0.2, 0.8, i / 12) * Math.PI; circle(Math.cos(a) * 60, -150 + br + Math.sin(a) * 60, 8, '#7A3E22'); } }   // rudraksha mala
  else ctx.strokeStyle = C.gold, ctx.lineWidth = 10, ctx.beginPath(), ctx.arc(0, -150 + br, 62, 0.25 * Math.PI, 0.75 * Math.PI), ctx.stroke();
  if (ascetic) {}
  else if (unmarried) {}
  else if (!modern) { for (let i = 0; i < 7; i++) { const a = lerp(0.3, 0.7, i / 6) * Math.PI; circle(Math.cos(a) * 66, -150 + br + Math.sin(a) * 66 + 6, 7, i === 3 ? C.red : C.gold); } }
  else { ctx.strokeStyle = '#2A1C1C'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, -150 + br, 52, 0.28 * Math.PI, 0.72 * Math.PI); ctx.stroke(); for (let i = 0; i < 9; i++) { const a = lerp(0.3, 0.7, i / 8) * Math.PI; circle(Math.cos(a) * 52, -150 + br + Math.sin(a) * 52, 4, C.ink); } }
  // head
  head({ y: -285 + br, eyes, mouth, look, modern, tear, t, hairC, ascetic, wrinkle, unmarried, knots: o.knots || 0 });
  if (crown) { ctx.save(); ctx.translate(0, -285 + br); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-92, -112); ctx.lineTo(-96, -170); ctx.lineTo(-58, -146); ctx.lineTo(-30, -200); ctx.lineTo(0, -150); ctx.lineTo(30, -200); ctx.lineTo(58, -146); ctx.lineTo(96, -170); ctx.lineTo(92, -112); ctx.quadraticCurveTo(0, -132, -92, -112); ctx.fill(); ctx.fillStyle = C.goldD; ctx.fillRect(-92, -128, 184, 14); circle(0, -150, 12, C.red); circle(-30, -196, 7, C.red); circle(30, -196, 7, C.red); ctx.restore(); }
  ctx.restore();
}

function head({ y, eyes, mouth, look, modern, tear, t, hairC = C.dhair, ascetic = false, wrinkle = 0, unmarried = false, knots = 0 }) {
  ctx.save(); ctx.translate(0, y);
  // hair back mass
  ell(0, -20, 150, 155, hairC);
  if (knots === 3) { for (const [kx, ky, kr] of [[-78, -118, 44], [0, -150, 50], [78, -118, 44]]) { ell(kx, ky, kr, kr * 0.9, hairC); line([[kx - kr * 0.8, ky + kr * 0.55], [kx + kr * 0.8, ky + kr * 0.55]], '#B08A5E', 8); } }   // three jata knots (Trijata)
  else ell(62, -120, 70, 62, hairC);   // bun
  if (!modern && !ascetic && !knots) { for (let i = 0; i < 7; i++) circle(62 + Math.cos(i / 7 * TAU) * 62, -120 + Math.sin(i / 7 * TAU) * 52, 9, '#F6F1E4'); }   // gajra
  // ears + jhumka
  for (const sx of [-1, 1]) {
    ell(sx * 122, 15, 20, 30, C.dskinD);
    if (ascetic) continue;
    const sw = Math.sin(t * 2 + sx) * 0.12;
    ctx.save(); ctx.translate(sx * 122, 42); ctx.rotate(sw);
    circle(0, 0, 8, C.gold); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-18, 30); ctx.quadraticCurveTo(0, 0, 18, 30); ctx.closePath(); ctx.fill();
    if (!modern) for (let i = -1; i <= 1; i++) circle(i * 12, 34, 4, C.goldD);
    ctx.restore();
  }
  // face
  ell(0, 10, 124, 138, C.dskin);
  ell(-60, 60, 26, 16, '#E58F7A'); ell(60, 60, 26, 16, '#E58F7A');   // blush
  // hair front with centre parting
  ctx.fillStyle = hairC;
  ctx.beginPath(); ctx.moveTo(0, -128); ctx.quadraticCurveTo(-90, -120, -128, -30); ctx.quadraticCurveTo(-140, 40, -118, 80); ctx.quadraticCurveTo(-120, -40, -60, -85); ctx.quadraticCurveTo(-20, -105, 0, -118); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, -128); ctx.quadraticCurveTo(90, -120, 128, -30); ctx.quadraticCurveTo(140, 40, 118, 80); ctx.quadraticCurveTo(120, -40, 60, -85); ctx.quadraticCurveTo(20, -105, 0, -118); ctx.fill();
  if (!ascetic && !unmarried) line([[0, -128], [0, -100]], C.red, 7);   // sindoor
  if (wrinkle > 0) { ctx.save(); ctx.globalAlpha *= wrinkle; ctx.strokeStyle = C.dskinD; ctx.lineWidth = 4; for (const k of [-70, -58]) { ctx.beginPath(); ctx.moveTo(-50, k); ctx.quadraticCurveTo(0, k - 8, 50, k); ctx.stroke(); } for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 34, 62); ctx.quadraticCurveTo(sx * 46, 84, sx * 38, 104); ctx.stroke(); ctx.beginPath(); ctx.moveTo(sx * 84, 4); ctx.lineTo(sx * 98, -2); ctx.moveTo(sx * 84, 14); ctx.lineTo(sx * 98, 16); ctx.stroke(); } ctx.restore(); }
  if (!modern && !ascetic) {   // maang tikka
    line([[0, -150], [0, -98]], C.gold, 5); circle(0, -90, 14, C.gold); circle(0, -90, 7, C.red); ell(0, -72, 6, 10, C.gold);
  }
  // brows
  ctx.strokeStyle = hairC === C.dhair ? C.dhair : '#8A8078'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  const bl = eyes === 'down' || eyes === 'closed' ? 6 : 0;
  if (mouth === 'stern') { ctx.beginPath(); ctx.moveTo(-82, -34); ctx.lineTo(-24, -20); ctx.stroke(); ctx.beginPath(); ctx.moveTo(82, -34); ctx.lineTo(24, -20); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-82, -22 + bl); ctx.quadraticCurveTo(-52, -40 + bl * 0.5, -22, -26); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(82, -22 + bl); ctx.quadraticCurveTo(52, -40 + bl * 0.5, 22, -26); ctx.stroke(); }
  // bindi
  if (ascetic) { ctx.fillStyle = C.cream; rr(-6, -66, 12, 34, 6); ctx.fill(); circle(0, -40, 6, C.red); }   // chandan tilak
  else circle(0, -42, 9, C.red);
  // eyes
  const blink = (t % 4.2) > 4.05;
  for (const sx of [-1, 1]) {
    const ex = sx * 50, ey = 12;
    if (eyes === 'closed' || blink) {
      ctx.strokeStyle = C.dhair; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(ex - 28, ey); ctx.quadraticCurveTo(ex, ey + 16, ex + 28, ey); ctx.stroke();
      for (const k of [-1, 0, 1]) line([[ex + k * 12, ey + 10], [ex + k * 14, ey + 20]], C.dhair, 3);
    } else {
      const down = eyes === 'down';
      ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 32, down ? 15 : 22, 0, 0, TAU); ctx.clip();
      ell(ex, ey, 32, 22, '#FFFFFF');
      const px = ex + (eyes === 'cam' || eyes === 'up' ? 0 : look * 9), py = ey + (down ? 9 : eyes === 'up' ? -8 : 2);
      circle(px, py, 17, '#3A2418'); circle(px, py, 9, '#120B08'); circle(px + 6, py - 6, 5.5, '#FFFFFF');
      if (down) { ctx.fillStyle = C.dskinD; ctx.fillRect(ex - 34, ey - 24, 68, 18); }
      ctx.restore();
      ctx.strokeStyle = C.dhair; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(ex, ey, 33, down ? 15 : 22, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
      line([[ex + sx * 30, ey - 8], [ex + sx * 42, ey - 16]], C.dhair, 5);   // lash flick
    }
  }
  // nose + mouth
  ctx.strokeStyle = C.dskinD; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-4, 30); ctx.quadraticCurveTo(-12, 58, 2, 62); ctx.stroke();
  if (!modern && !ascetic) { ctx.strokeStyle = C.gold; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(12, 60, 10, -0.6, 2.2); ctx.stroke(); }
  ctx.fillStyle = '#B5443F';
  if (mouth === 'smile') { ctx.beginPath(); ctx.moveTo(-30, 86); ctx.quadraticCurveTo(0, 112, 30, 86); ctx.quadraticCurveTo(0, 96, -30, 86); ctx.fill(); }
  else if (mouth === 'stern') { ctx.fillRect(-24, 92, 48, 7); }
  else if (mouth === 'sad') { ctx.beginPath(); ctx.moveTo(-22, 98); ctx.quadraticCurveTo(0, 86, 22, 98); ctx.quadraticCurveTo(0, 92, -22, 98); ctx.fill(); }
  else { ctx.beginPath(); ctx.moveTo(-24, 90); ctx.quadraticCurveTo(0, 104, 24, 90); ctx.quadraticCurveTo(0, 94, -24, 90); ctx.fill(); }
  if (tear > 0) { ctx.globalAlpha *= tear; ctx.fillStyle = '#BFE3F2'; const ty = 42 + tear * 40; ctx.beginPath(); ctx.moveTo(-62, ty - 18); ctx.quadraticCurveTo(-72, ty, -62, ty + 6); ctx.quadraticCurveTo(-52, ty, -62, ty - 18); ctx.fill(); }
  ctx.restore();
}

// ───────────────────────── the brothers (silhouettes + Lakshman on guard) ─────────────────────────
// silhouette walking away (back view). origin = feet. h = height in px. bow: carries a bow. walk phase.
export function walker(x, y, h, walk = 0, { bow = true, color = C.ink2, hair = false, saree = false, bun = true } = {}) {
  ctx.save(); ctx.translate(x, y); const k = h / 600; ctx.scale(k, k); ctx.fillStyle = color; ctx.strokeStyle = color;
  const sw = Math.sin(walk) * 22;
  ctx.lineCap = 'round';
  ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(-20, -300); ctx.lineTo(-30 + sw, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(20, -300); ctx.lineTo(30 - sw, 0); ctx.stroke();
  if (!saree) { ctx.beginPath(); ctx.moveTo(-62, -310); ctx.lineTo(-78 + sw * 0.5, -120); ctx.lineTo(78 - sw * 0.5, -120); ctx.lineTo(62, -310); ctx.fill(); }   // dhoti flare
  if (saree) { ctx.beginPath(); ctx.moveTo(-60, -330); ctx.lineTo(-90, -10); ctx.lineTo(90, -10); ctx.lineTo(60, -330); ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(-70, -480); ctx.quadraticCurveTo(-80, -380, -55, -290); ctx.lineTo(55, -290); ctx.quadraticCurveTo(80, -380, 70, -480); ctx.quadraticCurveTo(0, -510, -70, -480); ctx.fill();
  ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(-68, -470); ctx.lineTo(-88 - sw * 0.5, -320); ctx.stroke(); ctx.beginPath(); ctx.moveTo(68, -470); ctx.lineTo(88 + sw * 0.5, -320); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -545, 52, 0, TAU); ctx.fill();
  if (hair) { ctx.beginPath(); ctx.moveTo(-30, -560); ctx.quadraticCurveTo(-10, -380, 10, -330); ctx.lineTo(30, -340); ctx.quadraticCurveTo(10, -400, 30, -560); ctx.fill(); }
  else if (bun) { ctx.beginPath(); ctx.arc(0, -598, 26, 0, TAU); ctx.fill(); }   // jata bun (bun:false = modern short hair)
  if (bow) { ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(-170, -420, 210, -0.55, 0.55); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-170 + Math.cos(-0.55) * 210, -420 + Math.sin(-0.55) * 210); ctx.lineTo(-170 + Math.cos(0.55) * 210, -420 + Math.sin(0.55) * 210); ctx.stroke();
    rr(28, -560, 34, 190, 10); ctx.fill(); }
  ctx.restore();
}
// Lakshman standing guard, front view. origin = chest. s:1 ≈ 1000 px tall. eyes 'wide' | 'open' | 'closed'
export function lakshman({ x = 540, y = 900, s = 1, t = 0, eyes = 'open', glowA = 0, skin = C.dskin, skinD = C.dskinD, dhoti = C.saffron, dhotiD = C.saffronD, cloth = C.yellow, smile = 0, blessing = 0 }) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glowA) glow(0, -100, 520, '#9DB4FF', glowA);
  // bow held upright at his right
  
  // quiver behind
  ctx.fillStyle = '#7A4A26'; ctx.save(); ctx.rotate(0.35); rr(-170, -260, 56, 260, 14); ctx.fill(); for (let i = 0; i < 4; i++) { line([[-160 + i * 12, -260], [-162 + i * 12, -300]], '#5A3A1E', 5); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.moveTo(-170 + i * 12, -300); ctx.lineTo(-162 + i * 12, -325); ctx.lineTo(-154 + i * 12, -300); ctx.fill(); } ctx.restore();
  // dhoti
  ctx.fillStyle = dhoti; ctx.beginPath(); ctx.moveTo(-120, 130); ctx.lineTo(-170, 560); ctx.lineTo(-30, 560); ctx.lineTo(0, 260); ctx.lineTo(30, 560); ctx.lineTo(170, 560); ctx.lineTo(120, 130); ctx.fill();
  ctx.fillStyle = dhotiD; ctx.fillRect(-125, 120, 250, 34);
  ell(-100, 575, 55, 20, skinD); ell(100, 575, 55, 20, skinD);
  // torso
  ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-130, -140); ctx.quadraticCurveTo(-140, 40, -115, 130); ctx.lineTo(115, 130); ctx.quadraticCurveTo(140, 40, 130, -140); ctx.quadraticCurveTo(0, -175, -130, -140); ctx.fill();
  ctx.strokeStyle = C.cream; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-100, -150); ctx.lineTo(110, 120); ctx.stroke();   // janeu
  ctx.fillStyle = cloth; ctx.beginPath(); ctx.moveTo(-135, -140); ctx.lineTo(-60, -160); ctx.lineTo(-150, 60); ctx.lineTo(-175, 40); ctx.fill();   // angavastram
  if (blessing > 0) { const hx = lerp(-120, -150, blessing), hy = lerp(140, -60, blessing); line([[-130, -120], [-195, lerp(50, 40, blessing)], [hx, hy]], skin, 60); ctx.fillStyle = skin; rr(hx - 30, hy - 70 * blessing - 20, 60, 70 * blessing + 40, 26); ctx.fill(); }
  else { line([[-130, -120], [-175, 50], [-120, 140]], skin, 60); circle(-120, 140, 30, skin); }
  line([[130, -120], [200, 30], [-0 + 300, -20]], skin, 60); circle(300, -20, 30, skin);   // right hand grips the bow
  for (const [ax, ay] of [[-160, 0], [185, 0]]) line([[ax - 20, ay], [ax + 20, ay + 8]], C.gold, 12);
  { const bx = 640, by = -30, br = 360, a0 = Math.PI - 0.85, a1 = Math.PI + 0.85;
    ctx.strokeStyle = C.cream; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx + Math.cos(a0) * br, by + Math.sin(a0) * br); ctx.lineTo(bx + Math.cos(a1) * br, by + Math.sin(a1) * br); ctx.stroke();
    ctx.strokeStyle = '#6B3E1E'; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(bx, by, br, a0, a1); ctx.stroke();
    circle(285, -25, 30, skin); }
  // neck + head
  ctx.fillStyle = skinD; rr(-38, -230, 76, 100, 20); ctx.fill();
  ctx.save(); ctx.translate(0, -320);
  ell(0, 20, 120, 132, skin);
  ctx.fillStyle = C.dhair; ctx.beginPath(); ctx.moveTo(-122, 10); ctx.quadraticCurveTo(-130, -110, 0, -118); ctx.quadraticCurveTo(130, -110, 122, 10); ctx.quadraticCurveTo(80, -70, 0, -72); ctx.quadraticCurveTo(-80, -70, -122, 10); ctx.fill();
  ctx.fillStyle = C.dhair; ctx.beginPath(); ctx.moveTo(-50, -100); ctx.quadraticCurveTo(0, -250, 50, -100); ctx.fill();   // jata top knot
  ctx.strokeStyle = C.gold; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-45, -120); ctx.lineTo(45, -120); ctx.stroke();
  ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(-8, -40); ctx.lineTo(0, -10); ctx.lineTo(8, -40); ctx.fill();   // tilak
  line([[0, -60], [0, -40]], C.cream, 4);
  ctx.strokeStyle = C.dhair; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-80, -18); ctx.lineTo(-24, -26); ctx.stroke(); ctx.beginPath(); ctx.moveTo(80, -18); ctx.lineTo(24, -26); ctx.stroke();
  for (const sx of [-1, 1]) {
    const ex = sx * 48, ey = 14, ry = eyes === 'wide' ? 22 : 17;
    if (eyes === 'closed') { ctx.strokeStyle = C.dhair; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(ex, ey - 4, 26, 12, 0, Math.PI * 0.1, Math.PI * 0.9); ctx.stroke(); continue; }
    ell(ex, ey, 28, ry, '#FFFFFF'); circle(ex, ey + 1, 14, '#3A2418'); circle(ex, ey + 1, 7, '#120B08'); circle(ex + 5, ey - 4, 4.5, '#FFF');
    ctx.strokeStyle = C.dhair; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(ex, ey, 29, ry, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  }
  ctx.strokeStyle = skinD; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-4, 34); ctx.quadraticCurveTo(-12, 62, 2, 66); ctx.stroke();
  ctx.strokeStyle = '#8E3A34'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-24, 94); ctx.quadraticCurveTo(0, 94 + smile * 16, 24, 94); ctx.stroke();
  ell(-120, 30, 16, 26, skinD); ell(120, 30, 16, 26, skinD); circle(-120, 62, 9, C.gold); circle(120, 62, 9, C.gold);
  ctx.restore();
  ctx.restore();
}

// Shri Ram in vanvas: shyam (blue-dark) skin, yellow pitambar dhoti, jata, bow. Same rig as lakshman().
export function ram(o) { return lakshman({ skin: '#4E6FA8', skinD: '#3F5C90', dhoti: '#F2C230', dhotiD: '#D9A520', cloth: C.saffron, smile: 1, ...o }); }
// a rishi teacher: white beard + jata bun, saffron robe, rudraksha. origin = chest. s:1 ≈ 900 px tall
export function sage({ x = 540, y = 900, s = 1, t = 0, eyes = 'open', glowA = 0, robe = C.saffron, robeD = C.saffronD, hand = 'bless' }) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glowA) glow(0, -150, 480, C.flame, glowA);
  ctx.fillStyle = robeD; ctx.beginPath(); ctx.moveTo(-130, -120); ctx.lineTo(-200, 560); ctx.lineTo(200, 560); ctx.lineTo(130, -120); ctx.fill();
  ctx.fillStyle = robe; ctx.beginPath(); ctx.moveTo(-130, -130); ctx.quadraticCurveTo(0, -165, 130, -130); ctx.lineTo(150, 120); ctx.lineTo(190, 560); ctx.lineTo(-40, 560); ctx.lineTo(-150, 140); ctx.fill();
  ell(-90, 572, 55, 18, C.dskinD); ell(90, 572, 55, 18, C.dskinD);
  for (let i = 0; i < 15; i++) { const a = lerp(0.15, 0.85, i / 14) * Math.PI; circle(Math.cos(a) * 80, -110 + Math.sin(a) * 130, 9, '#7A3E22'); }
  // arms
  line([[-125, -100], [-160, 60], [-60, 120]], C.dskin, 56); circle(-60, 120, 28, C.dskin);
  if (hand === 'bless') { line([[125, -100], [180, 30], [170, -110]], C.dskin, 56); ctx.fillStyle = C.dskin; rr(140, -200, 60, 100, 26); ctx.fill(); }
  else { line([[125, -100], [160, 60], [60, 120]], C.dskin, 56); circle(60, 120, 28, C.dskin); }
  // head
  ctx.fillStyle = C.dskinD; rr(-36, -220, 72, 90, 20); ctx.fill();
  ctx.save(); ctx.translate(0, -310);
  ell(0, -70, 70, 60, '#EDE6DA');   // jata bun
  ell(0, 10, 112, 124, '#EDE6DA'); ell(0, 22, 104, 120, C.dskin);
  ctx.fillStyle = '#F4EFE6'; ctx.beginPath(); ctx.moveTo(-100, 40); ctx.quadraticCurveTo(-90, 230, 0, 260); ctx.quadraticCurveTo(90, 230, 100, 40); ctx.quadraticCurveTo(60, 110, 0, 104); ctx.quadraticCurveTo(-60, 110, -100, 40); ctx.fill();   // beard
  ctx.fillStyle = '#E4DCCF'; ctx.beginPath(); ctx.moveTo(-50, 80); ctx.quadraticCurveTo(0, 60, 50, 80); ctx.quadraticCurveTo(0, 96, -50, 80); ctx.fill();   // moustache
  ctx.strokeStyle = '#E4DCCF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-76, -18); ctx.lineTo(-24, -26); ctx.moveTo(76, -18); ctx.lineTo(24, -26); ctx.stroke();
  ctx.fillStyle = C.cream; for (const k of [-10, 0, 10]) { ctx.fillRect(-46, -58 + k, 92, 5); }   // tripundra
  circle(0, -54, 6, C.red);
  for (const sx of [-1, 1]) {
    const ex = sx * 44, ey = 12;
    if (eyes === 'closed') { ctx.strokeStyle = '#4A3A30'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ex - 22, ey); ctx.quadraticCurveTo(ex, ey + 12, ex + 22, ey); ctx.stroke(); }
    else { ell(ex, ey, 24, 15, '#FFFFFF'); circle(ex, ey + 1, 12, '#3A2418'); circle(ex + 4, ey - 3, 4, '#FFF'); }
  }
  ctx.strokeStyle = C.dskinD; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-4, 30); ctx.quadraticCurveTo(-12, 56, 2, 60); ctx.stroke();
  ctx.restore();
  ctx.restore();
}

// ───────────────────────── places ─────────────────────────
export function palace(x, y, s = 1, { night = true, lit = 1, litWin = 1 } = {}) {   // origin = base centre
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const A = night ? C.palaceN : C.palace, B = night ? C.palaceN2 : C.palaceD, win = night ? '#141936' : '#8E6A3A';
  const dome = (cx, by, r, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx - r, by); ctx.quadraticCurveTo(cx - r, by - r * 1.3, cx, by - r * 1.75); ctx.quadraticCurveTo(cx + r, by - r * 1.3, cx + r, by); ctx.fill(); line([[cx, by - r * 1.75], [cx, by - r * 2.1]], C.gold, 6); circle(cx, by - r * 2.1, 9, C.gold); };
  // side towers
  for (const sx of [-1, 1]) { ctx.fillStyle = B; ctx.fillRect(sx * 360 - 60, -520, 120, 520); dome(sx * 360, -520, 70, A); ctx.fillStyle = A; ctx.fillRect(sx * 360 - 74, -540, 148, 22); }
  // main body
  ctx.fillStyle = A; ctx.fillRect(-300, -400, 600, 400); ctx.fillStyle = B; ctx.fillRect(-310, -420, 620, 28);
  dome(0, -420, 170, B); dome(-200, -420, 70, B); dome(200, -420, 70, B);
  // arches
  for (let i = -2; i <= 2; i++) { ctx.fillStyle = win; ctx.beginPath(); ctx.moveTo(i * 110 - 36, 0); ctx.lineTo(i * 110 - 36, -110); ctx.quadraticCurveTo(i * 110, -170, i * 110 + 36, -110); ctx.lineTo(i * 110 + 36, 0); ctx.fill(); }
  // upper windows; the centre-left one is Urmila's (lit)
  for (let i = -2; i <= 2; i++) {
    const isU = i === 1, wx = i * 110, wy = -300;
    ctx.fillStyle = isU && lit ? C.flame : win;
    if (isU && lit) { glow(wx, wy, 160 * litWin, C.flame, 0.2 * lit); ctx.globalAlpha = 1; }
    ctx.beginPath(); ctx.moveTo(wx - 28, wy + 40); ctx.lineTo(wx - 28, wy - 20); ctx.quadraticCurveTo(wx, wy - 66, wx + 28, wy - 20); ctx.lineTo(wx + 28, wy + 40); ctx.fill();
  }
  for (const sx of [-1, 1]) for (let j = 0; j < 3; j++) { ctx.fillStyle = win; rr(sx * 360 - 18, -440 + j * 140, 36, 70, 16); ctx.fill(); }
  ctx.restore();
}
export const URMILA_WIN = [110, -300];
export function ground(y, color = C.night3) { ctx.fillStyle = color; ctx.fillRect(-300, y, W + 600, H); }
export function tree(x, y, h, color = C.forest, t = 0) {   // stylised round-crown tree, origin = base
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = color;
  ctx.fillRect(-h * 0.035, -h * 0.45, h * 0.07, h * 0.45);
  const sw = Math.sin(t * 0.8 + x) * h * 0.01;
  for (const [dx, dy, r] of [[0, -0.72, 0.3], [-0.2, -0.55, 0.22], [0.2, -0.55, 0.22], [0, -0.95, 0.2]]) { ctx.beginPath(); ctx.arc(dx * h + sw, dy * h, r * h, 0, TAU); ctx.fill(); }
  ctx.restore();
}
export function forestNight(t, { moon = [270, 330] } = {}) {
  skyNight(t, { moon, band: false });
  for (let i = 0; i < 9; i++) tree(-60 + i * 150 + rnd(i) * 40, 1050, 520 + rnd(i + 4) * 200, '#1A2C46', t);
  ground(1000, '#14253C');
  for (let i = 0; i < 7; i++) tree(-100 + i * 220 + rnd(i + 9) * 50, 1320, 700 + rnd(i + 2) * 200, C.forest, t);
  ground(1250, C.forest);
  ctx.save(); for (let i = 0; i < 18; i++) { const fx = rnd(i * 3.3) * W + Math.sin(t * 0.7 + i) * 40, fy = 500 + rnd(i * 5.1) * 700 + Math.cos(t * 0.9 + i) * 30; ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 3 + i); circle(fx, fy, 5, '#E9F59A'); } ctx.restore();
}
export function hut(x, y, s = 1, lit = 0) {   // forest kutir
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#5A3A22'; ctx.fillRect(-140, -150, 280, 150);
  ctx.fillStyle = '#8A6A3A'; ctx.beginPath(); ctx.moveTo(-200, -140); ctx.lineTo(0, -320); ctx.lineTo(200, -140); ctx.fill();
  ctx.fillStyle = '#6E5230'; for (let i = 0; i < 6; i++) { ctx.fillRect(-180 + i * 64, -170, 6, 30); }
  ctx.fillStyle = lit ? C.saffron : '#2A1A10'; rr(-40, -110, 80, 110, 30); ctx.fill();
  ctx.restore();
}
export function sunsetSky(t) {
  const bands = ['#3B2F5C', '#6B3A64', '#A94F5E', '#D9725A', '#E8875B', '#F2B66D'];
  bands.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-300, -300 + i * 190 + (i ? 300 : 0), W + 600, 2400); });
  glow(540, 1050, 520, '#FFD98A', 0.22); circle(540, 1060, 150, '#FBD38A');
}

// ───────────────────────── modern home ─────────────────────────
export function wall(color = '#3A2E4A', floor = '#2A2236', fy = 1150) { ctx.fillStyle = color; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.fillStyle = floor; ctx.fillRect(-300, fy, W + 600, H); }
export function windowNight(x, y, w, h, t) {
  ctx.save(); rr(x - 14, y - 14, w + 28, h + 28, 10); ctx.fillStyle = '#5A4A3A'; ctx.fill();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.fillStyle = C.night; ctx.fillRect(x, y, w, h);
  for (let i = 0; i < 14; i++) circle(x + rnd(i * 3) * w, y + rnd(i * 5) * h * 0.7, 2.5, C.cream);
  circle(x + w * 0.72, y + h * 0.3, Math.min(w, h) * 0.12, C.moon); ctx.restore();
  line([[x + w / 2, y], [x + w / 2, y + h]], '#5A4A3A', 12); line([[x, y + h / 2], [x + w, y + h / 2]], '#5A4A3A', 12);
}
export function lampHang(x, y, t) { line([[x, -300], [x, y - 40]], '#1A1420', 6); ctx.fillStyle = C.saffronD; ctx.beginPath(); ctx.moveTo(x - 70, y + 10); ctx.lineTo(x - 30, y - 45); ctx.lineTo(x + 30, y - 45); ctx.lineTo(x + 70, y + 10); ctx.fill(); glow(x, y + 60, 420, C.flame, 0.14); }
export function table(x, y, w) { ctx.fillStyle = '#7A4E2E'; rr(x - w / 2, y, w, 34, 8); ctx.fill(); ctx.fillStyle = '#5E3A22'; ctx.fillRect(x - w / 2 + 30, y + 34, 26, 260); ctx.fillRect(x + w / 2 - 56, y + 34, 26, 260); }
export function plate(x, y, full = 0, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 0, 90, 26, '#C9CED6'); ell(0, -2, 70, 18, '#E4E8EE');
  if (full) { ctx.globalAlpha = full; ell(-26, -10, 24, 10, '#F2C14E'); ell(24, -8, 30, 11, '#E9DFC8'); circle(4, -16, 12, '#7DA453'); }
  ctx.restore();
}
export function clock(x, y, r, hh, mm) {
  circle(x, y, r + 10, '#5A4A3A'); circle(x, y, r, C.cream);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line([[x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82], [x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92]], C.ink, 4); }
  const ah = ((hh % 12) + mm / 60) / 12 * TAU - Math.PI / 2, am = mm / 60 * TAU - Math.PI / 2;
  line([[x, y], [x + Math.cos(ah) * r * 0.5, y + Math.sin(ah) * r * 0.5]], C.ink, 9); line([[x, y], [x + Math.cos(am) * r * 0.78, y + Math.sin(am) * r * 0.78]], C.ink, 6); circle(x, y, 8, C.red);
}
export function trunk(x, y, s = 1, open = 0) {   // wooden box for her dreams; open 0..1 lid
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#7A4E2E'; rr(-170, -110, 340, 160, 14); ctx.fill(); ctx.fillStyle = C.goldD; ctx.fillRect(-170, -60, 340, 16); rr(-22, -76, 44, 50, 8); ctx.fill();
  ctx.save(); ctx.translate(-170, -110); ctx.rotate(-open * 1.9); ctx.fillStyle = '#8E5E38'; rr(0, -60, 340, 64, 18); ctx.fill(); ctx.fillStyle = C.goldD; ctx.fillRect(0, -10, 340, 12); ctx.restore();
  ctx.restore();
}
export function icon(kind, x, y, s = 1, a = 1) {   // dream / chore icons in a soft round badge
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  circle(0, 0, 92, C.cream); circle(0, 0, 80, '#FFF8E6');
  if (kind === 'brush') { ctx.save(); ctx.rotate(-0.7); ctx.fillStyle = '#7A4E2E'; rr(-10, -10, 20, 90, 8); ctx.fill(); ctx.fillStyle = '#C9CED6'; ctx.fillRect(-12, -30, 24, 22); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(-12, -30); ctx.quadraticCurveTo(0, -80, 12, -30); ctx.fill(); ctx.restore(); circle(-36, 30, 10, C.blue); circle(30, -36, 9, C.yellow); }
  else if (kind === 'cap') { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.moveTo(-70, -10); ctx.lineTo(0, -40); ctx.lineTo(70, -10); ctx.lineTo(0, 20); ctx.fill(); ctx.fillRect(-34, 0, 68, 34); line([[50, -2], [56, 40]], C.gold, 5); circle(56, 44, 8, C.gold); }
  else if (kind === 'plane') { ctx.fillStyle = C.blue; ctx.save(); ctx.rotate(-0.5); rr(-62, -12, 124, 24, 12); ctx.fill(); ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-30, 54); ctx.lineTo(4, 54); ctx.lineTo(24, 0); ctx.fill(); ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-30, -54); ctx.lineTo(4, -54); ctx.lineTo(24, 0); ctx.fill(); ctx.beginPath(); ctx.moveTo(-58, 0); ctx.lineTo(-70, -30); ctx.lineTo(-50, -30); ctx.lineTo(-40, 0); ctx.fill(); ctx.restore(); }
  else if (kind === 'tiffin') { ctx.fillStyle = '#B9C2CC'; for (let i = 0; i < 3; i++) { rr(-44, -50 + i * 34, 88, 30, 8); ctx.fill(); } ctx.fillStyle = '#8E98A4'; ctx.fillRect(-50, -58, 8, 104); ctx.fillRect(42, -58, 8, 104); rr(-30, -76, 60, 14, 6); ctx.fill(); }
  else if (kind === 'clothes') { for (let i = 0; i < 3; i++) { ctx.fillStyle = [C.blue, C.red, C.teal][i]; rr(-56, 20 - i * 30, 112, 28, 6); ctx.fill(); } }
  else if (kind === 'tea') { ctx.fillStyle = '#F6F1E4'; rr(-42, -20, 74, 66, 14); ctx.fill(); ctx.strokeStyle = '#F6F1E4'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(36, 12, 18, -1.4, 1.4); ctx.stroke(); ell(-5, -20, 37, 10, '#B07A4A'); for (const k of [-1, 1]) { ctx.strokeStyle = '#C9CED6'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-5 + k * 14, -40); ctx.quadraticCurveTo(-5 + k * 26, -60, -5 + k * 12, -78); ctx.stroke(); } }
  ctx.restore();
}
export function house(x, y, s = 1, lit = 1) {   // simple home, origin = base centre
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#E8D3B0'; ctx.fillRect(-150, -220, 300, 220);
  ctx.fillStyle = C.maroon; ctx.beginPath(); ctx.moveTo(-190, -210); ctx.lineTo(0, -380); ctx.lineTo(190, -210); ctx.fill();
  ctx.fillStyle = '#6E4A2E'; rr(-40, -120, 80, 120, 30); ctx.fill();
  ctx.fillStyle = lit ? C.flame : '#4A3A5A'; ctx.fillRect(-120, -170, 60, 60); ctx.fillRect(60, -170, 60, 60);
  ctx.restore();
}
export function nameText(text, x, y, size, color, a = 1, font = 'Tiro') {
  ctx.save(); ctx.globalAlpha *= a; ctx.font = `${font === 'Tiro' ? 400 : 900} ${size}px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = color; ctx.fillText(text, x, y); ctx.restore();
}
export function frame(x, y, w, h, a = 1) {   // ornate folk-tale border
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = C.gold; ctx.lineWidth = 10; ctx.strokeRect(x, y, w, h); ctx.lineWidth = 4; ctx.strokeRect(x + 22, y + 22, w - 44, h - 44);
  for (const [cx, cy] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) { circle(cx, cy, 30, C.gold); circle(cx, cy, 15, C.maroon); }
  for (let i = 1; i < 8; i++) { circle(x + w * i / 8, y, 8, C.gold); circle(x + w * i / 8, y + h, 8, C.gold); }
  ctx.restore();
}
export function zzz(x, y, t, a = 1) {   // sleep particles: small stars drifting up
  ctx.save(); for (let i = 0; i < 5; i++) { const p = (t * 0.6 + i / 5) % 1; ctx.globalAlpha = a * Math.sin(p * Math.PI); star5(x + Math.sin(p * 6 + i) * 30 + p * 60, y - p * 220, 10 + p * 14, '#C9D6FF'); } ctx.restore();
}
export function star5(x, y, r, color) { ctx.fillStyle = color; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - Math.PI / 2, rad = i % 2 ? r * 0.45 : r; ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad); } ctx.closePath(); ctx.fill(); }
export function bed(x, y, s = 1) {   // palang
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#6E4A2E'; ctx.fillRect(-380, -40, 26, 200); ctx.fillRect(354, -40, 26, 200); rr(-400, -120, 60, 240, 20); ctx.fill();
  ctx.fillStyle = '#E8D3B0'; rr(-360, -40, 720, 70, 14); ctx.fill();
  ctx.fillStyle = C.maroonD; rr(-360, 0, 720, 40, 8); ctx.fill();
  ell(-270, -50, 90, 40, '#F6F1E4');
  ctx.restore();
}

// ───────────────────────── Shabari run (2026-12-06) ─────────────────────────
// woven basket of forest fruits (ber, mango), origin = basket rim centre. n = how many fruits are in (0..9)
export function basket(x, y, s = 1, n = 9) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const F = [[-60, -14, 24, '#C8402E'], [0, -22, 28, '#E9A23A'], [58, -12, 24, '#C8402E'], [-30, -40, 22, '#B8472A'], [30, -42, 24, '#D9852B'], [-84, -2, 20, '#A8382A'], [86, 0, 20, '#E9A23A'], [0, -56, 20, '#C8402E'], [-2, -6, 22, '#B8472A']];
  F.slice(0, Math.round(n)).forEach(([fx, fy, r, c]) => { circle(fx, fy, r, c); circle(fx - r * 0.35, fy - r * 0.35, r * 0.28, 'rgba(255,240,200,0.55)'); });
  ctx.fillStyle = '#A87A44'; ctx.beginPath(); ctx.moveTo(-110, 0); ctx.quadraticCurveTo(-100, 90, 0, 96); ctx.quadraticCurveTo(100, 90, 110, 0); ctx.fill();
  ctx.strokeStyle = '#7E5A30'; ctx.lineWidth = 5; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-110 + i * 4, i * 22); ctx.quadraticCurveTo(0, i * 22 + 24 - i * 2, 110 - i * 4, i * 22); ctx.stroke(); }
  ell(0, 0, 112, 14, '#8E643A');
  ctx.restore();
}
export function berTree(x, y, h, t = 0, fruits = 1) {   // fruit tree with red ber dots
  tree(x, y, h, '#2F5A3A', t);
  ctx.save(); ctx.globalAlpha *= fruits; for (let i = 0; i < 16; i++) circle(x + (rnd(i * 3.1) - 0.5) * h * 0.6, y - h * (0.5 + rnd(i * 5.7) * 0.45), h * 0.018, '#D9452E'); ctx.restore();
}
// Pampa lake at dawn: soft sky bands, water, lotuses, reeds. y0 = waterline
export function lakeDawn(t, y0 = 1000) {
  const bands = ['#3B2F5C', '#5E3D6A', '#9A5466', '#D9785C', '#F2B66D'];
  bands.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-300, -300 + i * 240 + (i ? 200 : 0), W + 600, 2400); });
  glow(700, y0 - 40, 420, '#FFD98A', 0.2); circle(700, y0 - 30, 110, '#FBD38A');
  ctx.fillStyle = '#2F6B7A'; ctx.fillRect(-300, y0, W + 600, H); ctx.fillStyle = '#3E8292'; for (let i = 0; i < 9; i++) { const yy = y0 + 30 + i * 55; ctx.globalAlpha = 0.6; rr(80 + rnd(i) * 600 + Math.sin(t + i) * 20, yy, 140 + rnd(i + 3) * 160, 8, 4); ctx.fill(); }
  ctx.globalAlpha = 1; ctx.fillStyle = '#F2C47A'; ctx.globalAlpha = 0.45; rr(640, y0 + 10, 120, 10, 5); ctx.fill(); rr(610, y0 + 50, 180, 10, 5); ctx.fill(); ctx.globalAlpha = 1;
  for (const [lx, ly, ls] of [[220, y0 + 160, 1], [420, y0 + 240, 0.8], [880, y0 + 190, 0.9]]) { ell(lx, ly + 18, 70 * ls, 16 * ls, '#2E5E3A'); lotusFlat(lx, ly, ls); }
}
export function lotusFlat(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const [a, c] of [[-0.9, '#E58FA5'], [0.9, '#E58FA5'], [-0.45, '#F2AFC0'], [0.45, '#F2AFC0'], [0, '#F6C6D2']]) { ctx.save(); ctx.rotate(a); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, 10); ctx.quadraticCurveTo(-24, -20, 0, -58); ctx.quadraticCurveTo(24, -20, 0, 10); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
// a doorway with warm light; open 0..1. origin = top-left
export function door(x, y, w, h, open = 0, lit = 1) {
  ctx.fillStyle = '#5A3E2E'; ctx.fillRect(x - 20, y - 20, w + 40, h + 20);
  ctx.fillStyle = lit ? '#F2C47A' : '#1A1626'; ctx.fillRect(x, y, w, h);
  if (lit) glow(x + w / 2, y + h * 0.5, w * 1.4, C.flame, 0.12 * lit);
  const dw = w * (1 - open * 0.8); ctx.fillStyle = '#7A4E2E'; ctx.fillRect(x, y, dw, h); ctx.fillStyle = '#6A4226'; ctx.fillRect(x + dw * 0.12, y + h * 0.06, dw * 0.76, h * 0.38); ctx.fillRect(x + dw * 0.12, y + h * 0.52, dw * 0.76, h * 0.4);
  circle(x + dw * 0.86, y + h * 0.52, Math.max(4, dw * 0.04), C.gold);
}
// smartphone; ring 0..1 shakes and shows rings; label text on screen (Deva)
export function phone(x, y, s = 1, t = 0, ring = 0, label = '') {
  ctx.save(); ctx.translate(x + Math.sin(t * 40) * 6 * ring, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 40) * 0.04 * ring);
  if (ring) { ctx.save(); ctx.globalAlpha *= ring; ctx.strokeStyle = C.flame; ctx.lineWidth = 8; for (let i = 0; i < 2; i++) { const p = (t * 1.4 + i * 0.5) % 1; ctx.globalAlpha = ring * (1 - p); ctx.beginPath(); ctx.arc(0, 0, 200 + p * 160, -0.6, 0.6); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 200 + p * 160, Math.PI - 0.6, Math.PI + 0.6); ctx.stroke(); } ctx.restore(); }
  ctx.fillStyle = '#1A1A24'; rr(-120, -230, 240, 460, 36); ctx.fill();
  ctx.fillStyle = '#2C3E6A'; rr(-104, -200, 208, 400, 22); ctx.fill();
  circle(0, -60, 60, C.cream); circle(0, -78, 24, C.dskinD); ctx.fillStyle = C.dskinD; ctx.beginPath(); ctx.arc(0, -24, 38, Math.PI, 0); ctx.fill();
  if (label) nameText(label, 0, 40, 58, C.cream, 1, 'Deva');
  circle(-50, 140, 30, '#3FB26B'); circle(50, 140, 30, '#D9452E');
  ctx.strokeStyle = '#FFF'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(-50, 140, 14, 0.3, 2.3); ctx.stroke();
  ctx.restore();
}
export function heart(x, y, r, color = C.red) { ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x, y + r * 0.9); ctx.bezierCurveTo(x - r * 1.6, y - r * 0.2, x - r * 0.6, y - r * 1.3, x, y - r * 0.45); ctx.bezierCurveTo(x + r * 0.6, y - r * 1.3, x + r * 1.6, y - r * 0.2, x, y + r * 0.9); ctx.fill(); }
// covered dish (thali with a lid), origin = base
export function coveredDish(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 0, 110, 24, '#C9CED6'); ctx.fillStyle = '#B9C2CC'; ctx.beginPath(); ctx.moveTo(-90, -4); ctx.quadraticCurveTo(-86, -100, 0, -104); ctx.quadraticCurveTo(86, -100, 90, -4); ctx.fill(); ctx.fillStyle = '#DCE2E8'; ctx.beginPath(); ctx.moveTo(-60, -30); ctx.quadraticCurveTo(-56, -80, -10, -88); ctx.lineTo(-14, -78); ctx.quadraticCurveTo(-50, -70, -52, -30); ctx.fill(); circle(0, -110, 14, '#8E98A4'); ctx.restore(); }
// steam curls
export function steam(x, y, t, a = 1) { ctx.save(); ctx.strokeStyle = '#E6E9EE'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const p = (t * 0.5 + i / 3) % 1; ctx.globalAlpha = a * Math.sin(p * Math.PI) * 0.7; const bx = x + (i - 1) * 34; ctx.beginPath(); ctx.moveTo(bx, y - p * 120); ctx.quadraticCurveTo(bx + 18, y - p * 120 - 30, bx, y - p * 120 - 60); ctx.stroke(); } ctx.restore(); }

// ───────────────────────── Dhruva run (2026-12-07) ─────────────────────────
// a child (boy). origin = chest centre. s:1 → head top ≈ -370, feet ≈ +400 (big head, small body).
// prince: dhoti + gold necklace + small mukut (crown false to drop it, e.g. in the forest) · modern: t-shirt + shorts
// hands: 'down' · 'reach' (arms up to be lifted) · 'fold' (namaste) · 'lap' (seated, jnana mudra) · 'hold' (prop at chest)
// eyes: 'open' · 'down' · 'closed' · 'cam' · 'up' · mouth: 'soft' · 'smile' · 'sad' · 'open' · tear 0..1 · seated (cross-legged)
export function child(o) {
  const { x = 540, y = 900, s = 1, t = 0, prince = false, crown = prince, shirt = C.blue, shirtD = C.blueD, shorts = '#2A3350',
    dhoti = C.saffron, dhotiD = C.saffronD, eyes = 'open', mouth = 'soft', look = 0, tear = 0, hands = 'down', seated = false,
    tilt = 0, ghost = 0, prop = null, glowA = 0, bob = 0 } = o;
  const skin = o.skin || C.dskin, skinD = o.skinD || C.dskinD;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s); ctx.rotate(tilt); if (ghost) ctx.globalAlpha *= ghost;
  if (glowA) glow(0, -120, 420, C.flame, glowA);
  const br = Math.sin(t * 1.8) * 2.5;
  // legs / lower garment
  if (seated) {
    ctx.fillStyle = prince ? dhoti : shorts; ell(0, 165, 205, 68); ctx.fillStyle = prince ? dhotiD : '#222A44'; ell(0, 140, 120, 30);
    ell(-150, 200, 48, 24, skin); ell(150, 200, 48, 24, skin); ell(-60, 205, 60, 22, skinD); ell(60, 205, 60, 22, skinD);
  } else {
    line([[-38, 110], [-44, 370]], skin, 50); line([[38, 110], [44, 370]], skin, 50);
    ell(-50, 392, 40, 18, prince ? skinD : '#F6F1E4'); ell(50, 392, 40, 18, prince ? skinD : '#F6F1E4');
    if (prince) { ctx.fillStyle = dhoti; ctx.beginPath(); ctx.moveTo(-92, 90); ctx.lineTo(-118, 300); ctx.lineTo(-10, 300); ctx.lineTo(0, 200); ctx.lineTo(10, 300); ctx.lineTo(118, 300); ctx.lineTo(92, 90); ctx.fill(); ctx.fillStyle = dhotiD; ctx.beginPath(); ctx.moveTo(-14, 140); ctx.lineTo(-24, 300); ctx.lineTo(24, 300); ctx.lineTo(14, 140); ctx.fill(); }
    else { ctx.fillStyle = shorts; ctx.beginPath(); ctx.moveTo(-92, 90); ctx.lineTo(-104, 240); ctx.lineTo(-8, 240); ctx.lineTo(0, 170); ctx.lineTo(8, 240); ctx.lineTo(104, 240); ctx.lineTo(92, 90); ctx.fill(); }
  }
  // torso
  if (prince) {
    ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-86, -120 + br); ctx.quadraticCurveTo(-100, 20, -90, 120); ctx.lineTo(90, 120); ctx.quadraticCurveTo(100, 20, 86, -120 + br); ctx.quadraticCurveTo(0, -140 + br, -86, -120 + br); ctx.fill();
    ctx.fillStyle = dhotiD; ctx.fillRect(-94, 90, 188, 30);
    ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(-90, -125 + br); ctx.lineTo(-40, -132 + br); ctx.lineTo(96, 80); ctx.lineTo(60, 100); ctx.fill();   // angavastra
    if (crown) { ctx.strokeStyle = C.gold; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, -120 + br, 56, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke(); circle(0, -64 + br, 9, C.red); }
    else if (o.gold) { ctx.strokeStyle = C.gold; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, -120 + br, 56, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke(); for (let i = 0; i < 5; i++) { const a = lerp(0.36, 0.64, i / 4) * Math.PI; circle(Math.cos(a) * 60, -120 + br + Math.sin(a) * 60 + 6, 6, i === 2 ? C.red : C.gold); } }
    else { for (let i = 0; i < 11; i++) { const a = lerp(0.22, 0.78, i / 10) * Math.PI; circle(Math.cos(a) * 54, -120 + br + Math.sin(a) * 54, 6, '#7A3E22'); } }
  } else {
    ctx.fillStyle = shirt; ctx.beginPath(); ctx.moveTo(-90, -122 + br); ctx.lineTo(-150, -60); ctx.lineTo(-120, -10); ctx.lineTo(-96, -30); ctx.lineTo(-96, 120); ctx.lineTo(96, 120); ctx.lineTo(96, -30); ctx.lineTo(120, -10); ctx.lineTo(150, -60); ctx.lineTo(90, -122 + br); ctx.quadraticCurveTo(0, -140 + br, -90, -122 + br); ctx.fill();
    ctx.fillStyle = shirtD; ctx.beginPath(); ctx.moveTo(-34, -128 + br); ctx.quadraticCurveTo(0, -96 + br, 34, -128 + br); ctx.fill(); ctx.fillRect(-96, 100, 192, 20);
  }
  // arms
  const armTo = (sx, sy, ex, ey, hx, hy) => { line([[sx, sy], [ex, ey], [hx, hy]], skin, 44); circle(hx, hy, 22, skin); };
  const sh = prince ? 0 : 1;   // short sleeves cover the shoulder on the modern boy
  if (hands === 'reach') { armTo(-80, -100, -150, -220, -110, -360); armTo(80, -100, 150, -220, 110, -360); }
  else if (hands === 'fold') { armTo(-80, -100, -100, 20, -10, -40); armTo(80, -100, 100, 20, 10, -40); ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-22, -20); ctx.quadraticCurveTo(0, -130, 22, -20); ctx.fill(); }
  else if (hands === 'lap') { armTo(-80, -100, -128, 40, -150, 160); armTo(80, -100, 128, 40, 150, 160); ctx.strokeStyle = skinD; ctx.lineWidth = 4; for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 150, 150, 10, 0, TAU); ctx.stroke(); } }
  else if (hands === 'hold') { armTo(-80, -100, -125, 20, -40, 50); armTo(80, -100, 125, 20, 40, 50); if (prop) prop(0, 40); }
  else { armTo(-80, -100, -110, 10, -104, 120); armTo(80, -100, 110, 10, 104, 120); }
  if (sh && hands !== 'fold') { ctx.fillStyle = shirt; for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 92, -86 + br, 34, 0, TAU); ctx.fill(); } }
  // neck + head
  ctx.fillStyle = skinD; rr(-28, -180 + br, 56, 70, 16); ctx.fill();
  ctx.save(); ctx.translate(0, -262 + br);
  ell(0, -8, 112, 112, C.dhair);   // hair back
  ell(-102, 10, 17, 25, skinD); ell(102, 10, 17, 25, skinD);
  if (prince && crown) { circle(-102, 36, 8, C.gold); circle(102, 36, 8, C.gold); }
  ell(0, 8, 100, 106, skin);
  ell(-52, 50, 20, 12, '#E58F7A'); ell(52, 50, 20, 12, '#E58F7A');
  // hair front: soft fringe
  ctx.fillStyle = C.dhair; ctx.beginPath(); ctx.moveTo(-106, 0); ctx.quadraticCurveTo(-112, -100, 0, -108); ctx.quadraticCurveTo(112, -100, 106, 0); ctx.quadraticCurveTo(96, -48, 60, -56); ctx.quadraticCurveTo(30, -36, 10, -60); ctx.quadraticCurveTo(-20, -38, -50, -58); ctx.quadraticCurveTo(-92, -50, -106, 0); ctx.fill();
  if (prince && crown) {   // small mukut
    ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-70, -84); ctx.lineTo(-74, -136); ctx.lineTo(-40, -116); ctx.lineTo(0, -168); ctx.lineTo(40, -116); ctx.lineTo(74, -136); ctx.lineTo(70, -84); ctx.quadraticCurveTo(0, -104, -70, -84); ctx.fill();
    ctx.fillStyle = C.goldD; ctx.fillRect(-70, -98, 140, 12); circle(0, -122, 10, C.red);
  } else if (prince) { ell(0, -112, 30, 24, C.dhair); }   // forest: simple top knot
  if (o.feather) peacockFeather(26, -118, 0.55, 0.35);   // child Krishna: mor pankh in the top knot
  if (prince) { ctx.fillStyle = C.cream; rr(-5, -50, 10, 26, 5); ctx.fill(); circle(0, -28, 5, C.red); }   // tilak
  // brows
  const sad = mouth === 'sad' || tear > 0;
  ctx.strokeStyle = C.dhair; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) { ctx.beginPath(); if (sad) { ctx.moveTo(sx * 66, -12); ctx.quadraticCurveTo(sx * 44, -22, sx * 18, -30); } else { ctx.moveTo(sx * 66, -18); ctx.quadraticCurveTo(sx * 42, -32, sx * 18, -22); } ctx.stroke(); }
  // eyes
  const blink = (t % 3.7) > 3.58;
  for (const sx of [-1, 1]) {
    const ex = sx * 40, ey = 16;
    if (eyes === 'closed' || blink) { ctx.strokeStyle = C.dhair; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ex - 22, ey); ctx.quadraticCurveTo(ex, ey + 13, ex + 22, ey); ctx.stroke(); continue; }
    const down = eyes === 'down', up = eyes === 'up';
    ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 25, down ? 12 : 20, 0, 0, TAU); ctx.clip();
    ell(ex, ey, 25, 20, '#FFFFFF');
    const px = ex + (eyes === 'cam' ? 0 : look * 8), py = ey + (down ? 7 : up ? -6 : 2);
    circle(px, py, 15, '#3A2418'); circle(px, py, 8, '#120B08'); circle(px + 5, py - 5, 5, '#FFFFFF');
    if (down) { ctx.fillStyle = skinD; ctx.fillRect(ex - 27, ey - 22, 54, 14); }
    ctx.restore();
    ctx.strokeStyle = C.dhair; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(ex, ey, 26, down ? 12 : 20, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  }
  ctx.strokeStyle = skinD; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-3, 36); ctx.quadraticCurveTo(-9, 56, 2, 58); ctx.stroke();
  ctx.fillStyle = '#B5443F';
  if (mouth === 'smile') { ctx.beginPath(); ctx.moveTo(-26, 72); ctx.quadraticCurveTo(0, 96, 26, 72); ctx.quadraticCurveTo(0, 82, -26, 72); ctx.fill(); }
  else if (mouth === 'sad') { ctx.beginPath(); ctx.moveTo(-20, 84); ctx.quadraticCurveTo(0, 70, 20, 84); ctx.quadraticCurveTo(0, 78, -20, 84); ctx.fill(); }
  else if (mouth === 'open') { ell(0, 80, 14, 12, '#7A2A2A'); }
  else { ctx.beginPath(); ctx.moveTo(-18, 76); ctx.quadraticCurveTo(0, 86, 18, 76); ctx.quadraticCurveTo(0, 80, -18, 76); ctx.fill(); }
  if (tear > 0) { ctx.save(); ctx.globalAlpha *= tear; ctx.fillStyle = '#BFE3F2'; for (const sx of [-1, 1]) { const ty = 38 + tear * 34 + (sx > 0 ? 6 : 0); ctx.beginPath(); ctx.moveTo(sx * 50, ty - 16); ctx.quadraticCurveTo(sx * 50 - 9, ty, sx * 50, ty + 5); ctx.quadraticCurveTo(sx * 50 + 9, ty, sx * 50, ty - 16); ctx.fill(); } ctx.restore(); }
  ctx.restore();
  ctx.restore();
}

// royal throne (simhasana), origin = seat centre. s:1 ≈ 760 wide
export function throne(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  glow(0, -260, 420, C.flame, 0.1);
  ctx.fillStyle = C.goldD; ctx.beginPath(); ctx.moveTo(-250, 40); ctx.lineTo(-250, -380); ctx.quadraticCurveTo(-250, -560, 0, -600); ctx.quadraticCurveTo(250, -560, 250, -380); ctx.lineTo(250, 40); ctx.fill();
  ctx.fillStyle = C.maroon; ctx.beginPath(); ctx.moveTo(-200, 20); ctx.lineTo(-200, -370); ctx.quadraticCurveTo(-200, -510, 0, -545); ctx.quadraticCurveTo(200, -510, 200, -370); ctx.lineTo(200, 20); ctx.fill();
  for (let i = 0; i < 9; i++) { const a = lerp(-0.85, 0.85, i / 8) - Math.PI / 2; circle(Math.cos(a) * 225, -380 + Math.sin(a) * 200, 9, C.gold); }
  circle(0, -600, 22, C.gold); circle(0, -600, 10, C.red);
  ctx.fillStyle = C.gold; rr(-330, -70, 120, 50, 20); ctx.fill(); rr(210, -70, 120, 50, 20); ctx.fill();   // arm rests
  ctx.fillStyle = C.goldD; ctx.fillRect(-300, -20, 40, 260); ctx.fillRect(260, -20, 40, 260);
  ctx.fillStyle = C.gold; rr(-300, 0, 600, 70, 16); ctx.fill(); ctx.fillStyle = '#C2453F'; rr(-260, -24, 520, 44, 18); ctx.fill();
  ctx.fillStyle = C.goldD; ctx.fillRect(-280, 70, 560, 170); ctx.fillStyle = C.gold; for (let i = -3; i <= 3; i++) circle(i * 76, 150, 14, C.gold);
  ctx.restore();
}
// seated king (Uttanapada): crown, moustache, maroon angavastra, gold ornaments. origin = chest; sits with knees at y≈+170
// eyes 'open' | 'down' | 'side' (looks away to his left) · arm: 'rest' | 'hold' (right arm curves round a child on his knee)
export function king({ x = 540, y = 900, s = 1, t = 0, eyes = 'open', arm = 'rest', robe = C.saffron, robeD = C.saffronD, cloth = C.maroon }) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const skin = C.dskin, skinD = C.dskinD, br = Math.sin(t * 1.4) * 2;
  // lap + shins
  ctx.fillStyle = robe; rr(-170, 110, 340, 110, 50); ctx.fill();
  ctx.fillStyle = robeD; ctx.fillRect(-150, 200, 110, 230); ctx.fillRect(40, 200, 110, 230);
  ell(-100, 440, 62, 22, skinD); ell(100, 440, 62, 22, skinD);
  // torso
  ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-135, -130 + br); ctx.quadraticCurveTo(-148, 40, -125, 130); ctx.lineTo(125, 130); ctx.quadraticCurveTo(148, 40, 135, -130 + br); ctx.quadraticCurveTo(0, -165 + br, -135, -130 + br); ctx.fill();
  ctx.fillStyle = robeD; ctx.fillRect(-132, 100, 264, 36);
  ctx.strokeStyle = C.gold; ctx.lineWidth = 12; for (const r of [70, 100]) { ctx.beginPath(); ctx.arc(0, -130 + br, r, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke(); }
  circle(0, -30 + br, 16, C.red);
  ctx.fillStyle = cloth; ctx.beginPath(); ctx.moveTo(-140, -128 + br); ctx.lineTo(-70, -150 + br); ctx.lineTo(-150, 80); ctx.lineTo(-185, 60); ctx.fill();
  // arms
  line([[-130, -110], [-190, 30], [-200, 120]], skin, 58); circle(-200, 126, 28, skin); line([[-200, 10], [-178, 40]], C.gold, 14);
  if (arm === 'hold') { line([[130, -110], [205, 10], [80, 90]], skin, 58); circle(80, 90, 28, skin); }
  else { line([[130, -110], [190, 30], [200, 120]], skin, 58); circle(200, 126, 28, skin); }
  line([[175, 0], [200, 30]], C.gold, 14);
  // neck + head
  ctx.fillStyle = skinD; rr(-38, -230 + br, 76, 100, 20); ctx.fill();
  ctx.save(); ctx.translate(0, -320 + br);
  ell(0, 10, 132, 126, C.dhair);   // hair to the shoulders
  ctx.fillStyle = C.dhair; ctx.beginPath(); ctx.moveTo(-130, 10); ctx.quadraticCurveTo(-150, 120, -110, 170); ctx.lineTo(110, 170); ctx.quadraticCurveTo(150, 120, 130, 10); ctx.fill();
  ell(0, 20, 116, 128, skin);
  ell(-116, 30, 16, 26, skinD); ell(116, 30, 16, 26, skinD); circle(-118, 66, 11, C.gold); circle(118, 66, 11, C.gold);
  // crown (kirita)
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-112, -70); ctx.lineTo(-100, -220); ctx.quadraticCurveTo(0, -260, 100, -220); ctx.lineTo(112, -70); ctx.quadraticCurveTo(0, -100, -112, -70); ctx.fill();
  ctx.fillStyle = C.goldD; ctx.beginPath(); ctx.moveTo(-60, -232); ctx.lineTo(0, -320); ctx.lineTo(60, -232); ctx.fill(); ctx.fillRect(-110, -96, 220, 18);
  circle(0, -160, 20, C.red); circle(-60, -150, 10, C.red); circle(60, -150, 10, C.red); circle(0, -300, 10, C.red);
  ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(-7, -46); ctx.lineTo(0, -16); ctx.lineTo(7, -46); ctx.fill();   // tilak
  ctx.strokeStyle = C.dhair; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-82, -16); ctx.lineTo(-24, -22); ctx.moveTo(82, -16); ctx.lineTo(24, -22); ctx.stroke();
  for (const sx of [-1, 1]) {
    const ex = sx * 46, ey = 16;
    if (eyes === 'down') { ctx.strokeStyle = C.dhair; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(ex - 24, ey); ctx.quadraticCurveTo(ex, ey + 12, ex + 24, ey); ctx.stroke(); continue; }
    ell(ex, ey, 27, 17, '#FFFFFF'); const px = ex + (eyes === 'side' ? 12 : 0); circle(px, ey + 1, 13, '#3A2418'); circle(px, ey + 1, 6, '#120B08'); circle(px + 4, ey - 3, 4, '#FFF');
    ctx.strokeStyle = C.dhair; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(ex, ey, 28, 17, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  }
  ctx.strokeStyle = skinD; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-4, 36); ctx.quadraticCurveTo(-12, 62, 2, 66); ctx.stroke();
  ctx.fillStyle = C.dhair; ctx.beginPath(); ctx.moveTo(-60, 92); ctx.quadraticCurveTo(-30, 70, 0, 82); ctx.quadraticCurveTo(30, 70, 60, 92); ctx.quadraticCurveTo(30, 84, 0, 90); ctx.quadraticCurveTo(-30, 84, -60, 92); ctx.fill();   // moustache
  ctx.strokeStyle = '#8E3A34'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-18, 106); ctx.lineTo(18, 106); ctx.stroke();
  ctx.restore();
  ctx.restore();
}
// warm palace hall interior: maroon wall, gold-capped pillars, arches, hanging lamps, carpet. fy = floor line
export function hall(t, fy = 1180) {
  ctx.fillStyle = '#5A2A36'; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = -1; i < 5; i++) { const ax = 30 + i * 280; ctx.fillStyle = '#6E3442'; ctx.beginPath(); ctx.moveTo(ax + 40, fy); ctx.lineTo(ax + 40, 420); ctx.quadraticCurveTo(ax + 140, 220, ax + 240, 420); ctx.lineTo(ax + 240, fy); ctx.fill(); }
  for (let i = -1; i < 6; i++) { const px = -110 + i * 280; ctx.fillStyle = C.palace; ctx.fillRect(px - 26, 300, 52, fy - 300); ctx.fillStyle = C.gold; ctx.fillRect(px - 40, 290, 80, 30); ctx.fillRect(px - 40, fy - 40, 80, 40); }
  ctx.fillStyle = C.maroonD; ctx.fillRect(-300, 200, W + 600, 90); for (let i = 0; i < 30; i++) circle(-200 + i * 50, 290, 10, C.gold);
  for (const lx of [170, 910]) { line([[lx, 200], [lx, 360]], C.goldD, 5); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(lx - 34, 360); ctx.lineTo(lx + 34, 360); ctx.lineTo(lx, 420); ctx.fill(); glow(lx, 400, 200, C.flame, 0.14); circle(lx, 400, 10, C.flame); }
  ctx.fillStyle = '#3E1C26'; ctx.fillRect(-300, fy, W + 600, H); ctx.fillStyle = '#9A2E3A'; ctx.beginPath(); ctx.moveTo(380, fy); ctx.lineTo(700, fy); ctx.lineTo(1100, H + 200); ctx.lineTo(-20, H + 200); ctx.fill();
  ctx.fillStyle = C.gold; ctx.fillRect(-300, fy, W + 600, 8);
}

// ── Shri Vishnu attributes ──
export function chakra(x, y, r, rot = 0, a = 1) {   // Sudarshana: gold disc, spokes, serrated rim, flame glow
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a; glow(0, 0, r * 2.2, C.flame, 0.22); ctx.rotate(rot);
  ctx.fillStyle = C.saffron; ctx.beginPath(); for (let i = 0; i < 48; i++) { const an = i / 48 * TAU, rad = i % 2 ? r * 1.02 : r * 1.18; ctx.lineTo(Math.cos(an) * rad, Math.sin(an) * rad); } ctx.closePath(); ctx.fill();
  circle(0, 0, r, C.gold); circle(0, 0, r * 0.8, C.goldD); circle(0, 0, r * 0.68, C.gold);
  for (let i = 0; i < 8; i++) { const an = i / 8 * TAU; line([[0, 0], [Math.cos(an) * r * 0.66, Math.sin(an) * r * 0.66]], C.goldD, r * 0.1); }
  circle(0, 0, r * 0.2, C.red); circle(0, 0, r * 0.1, C.flame);
  ctx.restore();
}
export function shankh(x, y, s = 1, rot = 0) {   // white conch (dakshinavarti), origin = centre, mouth to the left
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = '#F7F1E3'; ctx.beginPath(); ctx.moveTo(-80, 0); ctx.quadraticCurveTo(-70, -60, 10, -58); ctx.quadraticCurveTo(70, -52, 110, -10); ctx.lineTo(150, 0); ctx.lineTo(110, 12); ctx.quadraticCurveTo(70, 56, 10, 56); ctx.quadraticCurveTo(-70, 60, -80, 0); ctx.fill();
  ctx.fillStyle = '#F2C9B8'; ctx.beginPath(); ctx.moveTo(-80, 0); ctx.quadraticCurveTo(-40, -36, 20, -20); ctx.quadraticCurveTo(-30, 0, 20, 22); ctx.quadraticCurveTo(-40, 36, -80, 0); ctx.fill();
  ctx.strokeStyle = '#D9CDB4'; ctx.lineWidth = 5; for (const k of [30, 60, 88]) { ctx.beginPath(); ctx.moveTo(k, -48 + k * 0.3); ctx.quadraticCurveTo(k + 14, 0, k, 48 - k * 0.3); ctx.stroke(); }
  ctx.strokeStyle = C.gold; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-6, -58); ctx.quadraticCurveTo(10, 0, -6, 56); ctx.stroke();
  ctx.restore();
}
export function gadaFlat(x, y, s = 1, rot = 0) {   // mace, origin = foot of the shaft, head up
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = C.goldD; rr(-11, -330, 22, 330, 8); ctx.fill();
  ell(0, -400, 66, 84, C.gold); ctx.strokeStyle = C.goldD; ctx.lineWidth = 6; for (const k of [-34, 0, 34]) { ctx.beginPath(); ctx.ellipse(0, -400, Math.max(4, 66 - Math.abs(k)), 84, 0, 0, TAU); ctx.stroke(); }
  circle(0, -492, 14, C.gold); ell(0, -322, 30, 10, C.goldD);
  ctx.restore();
}
// Shri Vishnu, four-armed, standing. origin = chest. s:1 → crown top ≈ -660, feet ≈ +600.
// upper right hand (viewer's left) Sudarshana chakra · upper left shankha · lower right padma · lower left rests on the gada.
// eyes 'open' | 'soft' (half-lidded, compassionate) · bless 0..1 lifts the lower right hand towards abhaya
export function vishnu({ x = 540, y = 800, s = 1, t = 0, eyes = 'soft', glowA = 0.2, a = 1, bless = 0 }) {
  const skin = '#4E6FA8', skinD = '#3F5C90', pit = '#F2C230', pitD = '#D9A520';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  if (glowA) { glow(0, -200, 900, C.flame, glowA); glow(0, -360, 420, '#FFF3C4', glowA * 0.8); }
  mandala(0, -360, 300, t * 0.15, 0.35);
  circle(0, -360, 210, 'rgba(255,214,120,0.18)');
  ctx.strokeStyle = C.gold; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, -360, 214, 0, TAU); ctx.stroke();
  // pitambar
  ctx.fillStyle = pit; ctx.beginPath(); ctx.moveTo(-130, 120); ctx.lineTo(-190, 560); ctx.lineTo(190, 560); ctx.lineTo(130, 120); ctx.fill();
  ctx.fillStyle = pitD; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 26, 160); ctx.lineTo(i * 60 - 12, 560); ctx.lineTo(i * 60 + 12, 560); ctx.lineTo(i * 26 + 4, 160); ctx.fill(); }
  ctx.fillStyle = C.red; ctx.fillRect(-140, 110, 280, 30); ctx.fillStyle = C.gold; ctx.fillRect(-140, 118, 280, 10);
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-190, 540); ctx.lineTo(190, 540); ctx.lineTo(194, 566); ctx.lineTo(-194, 566); ctx.fill();
  ell(-80, 590, 56, 20, skinD); ell(80, 590, 56, 20, skinD);
  // torso
  ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-135, -140); ctx.quadraticCurveTo(-148, 30, -125, 125); ctx.lineTo(125, 125); ctx.quadraticCurveTo(148, 30, 135, -140); ctx.quadraticCurveTo(0, -175, -135, -140); ctx.fill();
  ctx.strokeStyle = pit; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-105, -150); ctx.lineTo(110, 115); ctx.stroke();   // yajnopavita
  ctx.strokeStyle = C.gold; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, -140, 72, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
  circle(0, -62, 20, C.red); circle(0, -62, 9, '#FF8A8A');   // kaustubha
  // arms (shoulders ±130,-110)
  const arm = (pts, w = 52) => { line(pts, skin, w); const [hx, hy] = pts[pts.length - 1]; circle(hx, hy, w * 0.5, skin); line([[lerp(pts[1][0], hx, 0.6) - 16, lerp(pts[1][1], hy, 0.6)], [lerp(pts[1][0], hx, 0.6) + 16, lerp(pts[1][1], hy, 0.6) + 6]], C.gold, 12); };
  arm([[-120, -120], [-250, -170], [-270, -330]]);   // upper right (viewer's left)
  arm([[120, -120], [250, -170], [270, -330]]);      // upper left (viewer's right)
  const bx = lerp(-190, -205, bless), by = lerp(80, -40, bless);
  arm([[-130, -90], [-215, 10], [bx, by]]);          // lower right with lotus
  arm([[130, -90], [215, 20], [240, 110]]);          // lower left on the gada
  chakra(-270, -400, 62, t * 2.2);
  shankh(270, -390, 0.62, -0.5);
  ctx.save(); ctx.strokeStyle = '#2F6B4F'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx - 20, by - 40, bx - 10, by - 80); ctx.stroke(); ctx.restore();
  lotusFlat(bx - 10, by - 80, 0.85);
  gadaFlat(270, 560, 0.95);
  circle(240, 110, 26, skin);   // hand over the gada head
  // garland (vaijayanti)
  for (let i = 0; i <= 22; i++) { const u = i / 22, an = Math.PI * (0.06 + 0.88 * u); circle(Math.cos(an) * 118, -150 + Math.sin(an) * 430, 13, i % 3 === 0 ? C.red : i % 3 === 1 ? C.saffron : '#F6F1E4'); }
  // neck + head
  ctx.fillStyle = skinD; rr(-40, -240, 80, 110, 20); ctx.fill();
  ctx.save(); ctx.translate(0, -340);
  // hair curls on shoulders
  ctx.fillStyle = C.dhair; for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) circle(sx * (112 + i * 6), 40 + i * 36, 30, C.dhair);
  ell(0, 20, 116, 128, skin);
  // makara kundala
  for (const sx of [-1, 1]) { ell(sx * 116, 30, 16, 26, skinD); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(sx * 118, 54); ctx.quadraticCurveTo(sx * 160, 80, sx * 130, 120); ctx.quadraticCurveTo(sx * 104, 96, sx * 118, 54); ctx.fill(); circle(sx * 128, 88, 7, C.red); }
  // kirita mukut
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-108, -60); ctx.lineTo(-92, -280); ctx.lineTo(-60, -300); ctx.lineTo(-40, -330); ctx.lineTo(0, -360); ctx.lineTo(40, -330); ctx.lineTo(60, -300); ctx.lineTo(92, -280); ctx.lineTo(108, -60); ctx.quadraticCurveTo(0, -96, -108, -60); ctx.fill();
  ctx.fillStyle = C.goldD; ctx.fillRect(-106, -96, 212, 20); ctx.fillRect(-96, -200, 192, 12); ctx.beginPath(); ctx.moveTo(-14, -360); ctx.lineTo(0, -410); ctx.lineTo(14, -360); ctx.fill();
  circle(0, -150, 24, C.red); circle(0, -150, 11, '#FF8A8A'); for (const k of [-56, 56]) circle(k, -140, 12, C.red); for (const k of [-66, -22, 22, 66]) circle(k, -240, 8, C.red);
  // urdhva pundra tilak
  ctx.strokeStyle = '#FFF6E0'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-14, -58); ctx.quadraticCurveTo(-14, -10, 0, -10); ctx.quadraticCurveTo(14, -10, 14, -58); ctx.stroke(); line([[0, -56], [0, -20]], C.red, 6);
  ctx.strokeStyle = C.dhair; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-84, -14); ctx.quadraticCurveTo(-54, -30, -26, -20); ctx.moveTo(84, -14); ctx.quadraticCurveTo(54, -30, 26, -20); ctx.stroke();
  for (const sx of [-1, 1]) {
    const ex = sx * 48, ey = 20;
    ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 30, eyes === 'soft' ? 13 : 19, 0, 0, TAU); ctx.clip();
    ell(ex, ey, 30, 19, '#FFFFFF'); circle(ex, ey + 4, 15, '#2A1E16'); circle(ex, ey + 4, 7, '#0E0906'); circle(ex + 5, ey, 4.5, '#FFF');
    if (eyes === 'soft') { ctx.fillStyle = skinD; ctx.fillRect(ex - 32, ey - 22, 64, 12); }
    ctx.restore();
    ctx.strokeStyle = C.dhair; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(ex, ey, 31, eyes === 'soft' ? 13 : 19, 0, Math.PI * 1.02, Math.PI * 1.98); ctx.stroke();
    line([[ex + sx * 28, ey - 4], [ex + sx * 44, ey - 12]], C.dhair, 5);
  }
  ctx.strokeStyle = skinD; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-4, 40); ctx.quadraticCurveTo(-12, 66, 2, 70); ctx.stroke();
  ctx.fillStyle = '#B5443F'; ctx.beginPath(); ctx.moveTo(-28, 94); ctx.quadraticCurveTo(0, 114, 28, 94); ctx.quadraticCurveTo(0, 102, -28, 94); ctx.fill();
  ctx.restore();
  ctx.restore();
}
// night sky turning round the pole star. (cx, cy) = the still star; rot = how far the sky has turned; trail 0..1 draws arcs
export function poleSky(t, { cx = 540, cy = 520, rot = 0, trail = 0, starA = 1, bright = 1 } = {}) {
  ctx.fillStyle = C.night; ctx.fillRect(-300, -300, W + 600, H + 600);
  glow(cx, cy, 900, C.night3, 0.5);
  ctx.save();
  for (let i = 0; i < 140; i++) {
    const r = 90 + rnd(i * 2.3) * 1400, a0 = rnd(i * 7.7) * TAU, a = a0 + rot, sz = 1.6 + rnd(i * 4.1) * 3.4;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    if (trail > 0) { ctx.globalAlpha = 0.28 * trail * starA; ctx.strokeStyle = C.cream; ctx.lineWidth = sz * 0.9; ctx.beginPath(); ctx.arc(cx, cy, r, a - Math.min(rot, 1.2) * trail, a); ctx.stroke(); }
    ctx.globalAlpha = starA * (0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * (1 + rnd(i) * 2) + i))); circle(x, y, sz, C.cream);
  }
  ctx.restore();
  if (bright > 0) {   // Dhruva tara
    ctx.save(); ctx.globalAlpha *= bright;
    glow(cx, cy, 300, C.flame, 0.3); glow(cx, cy, 120, '#FFF3C4', 0.5);
    const k = 1 + Math.sin(t * 2.5) * 0.06; ctx.fillStyle = '#FFF6DA';
    for (const [w, h] of [[10, 120], [120, 10]]) { ctx.beginPath(); ctx.ellipse(cx, cy, w * k, h * k, 0, 0, TAU); ctx.fill(); }
    star5(cx, cy, 34 * k, '#FFF6DA'); circle(cx, cy, 14, '#FFFFFF');
    ctx.restore();
  }
}
// adult silhouette (a parent's shadow on the wall), origin = feet. point 0..1 raises the arm to point left
export function adultShadow(x, y, h, point = 0, color = 'rgba(10,8,20,0.55)') {
  ctx.save(); ctx.translate(x, y); const k = h / 1000; ctx.scale(k, k); ctx.fillStyle = color; ctx.strokeStyle = color; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-90, -560); ctx.quadraticCurveTo(-110, -300, -80, 0); ctx.lineTo(80, 0); ctx.quadraticCurveTo(110, -300, 90, -560); ctx.quadraticCurveTo(0, -620, -90, -560); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -700, 90, 0, TAU); ctx.fill();
  ctx.lineWidth = 60; ctx.beginPath(); ctx.moveTo(100, -540); ctx.lineTo(130, -300); ctx.stroke();
  const ax = lerp(-130, -360, point), ay = lerp(-300, -620, point);
  ctx.beginPath(); ctx.moveTo(-100, -540); ctx.lineTo(lerp(-130, -240, point), lerp(-300, -580, point)); ctx.lineTo(ax, ay); ctx.stroke();
  if (point > 0.5) { ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax - 70, ay - 20); ctx.stroke(); }
  ctx.restore();
}
// sun with rays (heat), and drifting snowflakes (cold)
export function sunHot(x, y, r, t = 0, a = 1) { ctx.save(); ctx.globalAlpha *= a; glow(x, y, r * 3, '#FFB347', 0.25); ctx.translate(x, y); ctx.rotate(t * 0.3); ctx.fillStyle = C.saffron; for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(-14, -r * 1.15); ctx.lineTo(0, -r * 1.6); ctx.lineTo(14, -r * 1.15); ctx.fill(); } circle(0, 0, r, C.flame); circle(0, 0, r * 0.7, '#FFE48A'); ctx.restore(); }
export function snow(t, a = 1, n = 60) { ctx.save(); ctx.globalAlpha *= a; for (let i = 0; i < n; i++) { const x = rnd(i * 2.7) * W + Math.sin(t + i) * 30, y = ((rnd(i * 6.1) * 2000 + t * (60 + rnd(i) * 70)) % 2000) - 100; circle(x, y, 4 + rnd(i * 3.3) * 6, '#EAF2FF'); } ctx.restore(); }
export function report(x, y, s = 1, rot = 0) {   // a test paper with a red cross (no digits)
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = '#F7F3EA'; rr(-110, -140, 220, 280, 10); ctx.fill(); ctx.fillStyle = '#C9D3E8'; for (let i = 0; i < 7; i++) ctx.fillRect(-80, -90 + i * 32, i % 3 === 2 ? 100 : 160, 8);
  ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(30, -120); ctx.lineTo(90, -60); ctx.moveTo(90, -120); ctx.lineTo(30, -60); ctx.stroke();
  ctx.restore();
}
export function trophy(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); glow(0, -60, 160, C.flame, 0.2); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-60, -130); ctx.lineTo(60, -130); ctx.quadraticCurveTo(56, -30, 0, -20); ctx.quadraticCurveTo(-56, -30, -60, -130); ctx.fill(); ctx.strokeStyle = C.gold; ctx.lineWidth = 12; for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 64, -100, 26, k > 0 ? -1.5 : 1.6, k > 0 ? 1.5 : 4.7); ctx.stroke(); } ctx.fillRect(-10, -24, 20, 40); ctx.fillStyle = C.goldD; rr(-44, 12, 88, 26, 6); ctx.fill(); ctx.restore(); }
export function books(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); [[C.red, -90], [C.teal, -60], [C.blue, -30]].forEach(([c, yy], i) => { ctx.fillStyle = c; rr(-110 + i * 8, yy, 220 - i * 16, 30, 6); ctx.fill(); ctx.fillStyle = '#F6F1E4'; ctx.fillRect(90 - i * 8, yy + 6, 14, 18); }); ctx.restore(); }
export function cloud(x, y, s = 1, color = '#2A3360') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = color; for (const [cx, cy, r] of [[-120, 10, 70], [-40, -30, 95], [60, -20, 85], [140, 15, 60], [0, 30, 80]]) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); } ctx.restore(); }

// ───────────────────────── Sudama run (2026-12-08) ─────────────────────────
// mor pankh: origin = quill base, points up; s:1 ≈ 220 px long
export function peacockFeather(x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  line([[0, 0], [0, -210]], '#C9B27A', 5);
  ctx.fillStyle = '#3E8E5A'; ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(-70, -150, 0, -235); ctx.quadraticCurveTo(70, -150, 0, -40); ctx.fill();
  ell(0, -165, 40, 52, '#2FA08E'); ell(0, -170, 28, 36, C.gold); ell(0, -172, 20, 27, '#2B5DAE'); ell(0, -176, 10, 13, '#162A5A');
  ctx.restore();
}
// bansuri (flute), origin = centre
export function flute(x, y, len = 260, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = '#B9803E'; rr(-len / 2, -9, len, 18, 9); ctx.fill();
  ctx.fillStyle = C.maroon; ctx.fillRect(-len / 2 + 18, -9, 12, 18); ctx.fillRect(len / 2 - 30, -9, 12, 18);
  for (let i = 0; i < 6; i++) circle(-len * 0.12 + i * len * 0.07, 0, 3.5, '#5A3A1E'); circle(-len * 0.34, 0, 4, '#5A3A1E');
  ctx.restore();
}
// potli: a cloth bundle tied at the top. origin = bottom centre. s:1 ≈ 150 wide. open 0..1 (1 = flat cloth with rice)
export function potli(x, y, s = 1, open = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const cl = '#D9C9A6', clD = '#BFA982';
  if (open > 0.5) { ctx.fillStyle = cl; ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(-120, -60); ctx.lineTo(120, -60); ctx.lineTo(170, 0); ctx.fill(); ctx.strokeStyle = clD; ctx.lineWidth = 5; ctx.strokeRect(-130, -48, 260, 0.1); ctx.restore(); return; }
  ctx.fillStyle = cl; ctx.beginPath(); ctx.moveTo(-28, -120); ctx.quadraticCurveTo(-100, -100, -84, -40); ctx.quadraticCurveTo(-80, 4, 0, 6); ctx.quadraticCurveTo(80, 4, 84, -40); ctx.quadraticCurveTo(100, -100, 28, -120); ctx.fill();
  ctx.strokeStyle = clD; ctx.lineWidth = 6; for (const k of [-40, 0, 40]) { ctx.beginPath(); ctx.moveTo(k * 0.4, -112); ctx.quadraticCurveTo(k * 1.4, -60, k, -6); ctx.stroke(); }
  ctx.fillStyle = cl; ctx.beginPath(); ctx.moveTo(-10, -122); ctx.lineTo(-52, -168); ctx.lineTo(-20, -150); ctx.lineTo(0, -176); ctx.lineTo(20, -150); ctx.lineTo(52, -168); ctx.lineTo(10, -122); ctx.fill();
  ctx.fillStyle = '#A8543A'; rr(-34, -132, 68, 18, 8); ctx.fill();
  ctx.restore();
}
// pile of chivda (flattened rice) flakes; n flakes, r spread. origin = centre of pile
export function chivda(x, y, r = 60, n = 26, seed = 1) {
  for (let i = 0; i < n; i++) { const a = rnd(i * 3 + seed) * TAU, d = Math.sqrt(rnd(i * 5 + seed)) * r; ell(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.45 - (r - d) * 0.35, 11, 6, i % 3 ? '#F2E6C8' : '#E6D3A8', a); }
}
// a small gift packet (modern, plain paper, string). origin = centre
export function giftBox(x, y, s = 1, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#C9A77A'; rr(-60, -44, 120, 88, 8); ctx.fill(); ctx.fillStyle = '#B48E60'; ctx.fillRect(-60, -44, 120, 16);
  line([[0, -44], [0, 44]], C.maroon, 6); line([[-60, 0], [60, 0]], C.maroon, 6);
  ctx.restore();
}
// brass kalash for water, origin = base
export function kalash(x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = C.goldD; ctx.beginPath(); ctx.ellipse(0, -70, 82, 72, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.ellipse(-14, -80, 60, 52, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = C.goldD; rr(-34, -170, 68, 40, 10); ctx.fill(); ell(0, -170, 54, 14, C.gold); ell(0, -170, 36, 8, '#7A5A1E');
  ctx.restore();
}
// brass plate (thaal), origin = centre
export function thaal(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 8, 200, 52, C.goldD); ell(0, 0, 200, 50, C.gold); ell(0, 0, 164, 38, '#D9A63E'); ctx.restore(); }
// Dwarka: golden palace city by the sea at sunset. waterline yw
export function dwarka(t, yw = 1060) {
  sunsetSky(t);
  palace(540, yw - 30, 1.15, { night: false, lit: 0 });
  for (const sx of [-1, 1]) { ctx.save(); ctx.translate(540 + sx * 420, yw - 20); ctx.fillStyle = '#E2C08A'; ctx.fillRect(-60, -300, 120, 300); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-70, -300); ctx.quadraticCurveTo(0, -420, 70, -300); ctx.fill(); line([[0, -400], [0, -470]], C.goldD, 5); ctx.fillStyle = C.saffron; ctx.beginPath(); ctx.moveTo(0, -470); ctx.lineTo(54 + Math.sin(t * 3 + sx) * 6, -452); ctx.lineTo(0, -436); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = '#C9A06A'; ctx.fillRect(-300, yw - 40, W + 600, 40);
  ctx.fillStyle = '#2F5E86'; ctx.fillRect(-300, yw, W + 600, H); ctx.fillStyle = '#4A7FA6';
  for (let i = 0; i < 10; i++) { ctx.globalAlpha = 0.6; rr(((rnd(i) * 1300 + t * 30 * (i % 2 ? 1 : -1)) % 1300) - 150, yw + 30 + i * 50, 160 + rnd(i + 2) * 140, 8, 4); ctx.fill(); }
  ctx.globalAlpha = 0.5; ctx.fillStyle = '#F2C47A'; rr(470, yw + 20, 140, 10, 5); ctx.fill(); rr(440, yw + 60, 200, 10, 5); ctx.fill(); ctx.globalAlpha = 1;
}
// a grand palace gateway (torana) seen from the front; origin = base centre, s:1 ≈ 900 wide 1300 tall
export function gateway(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#E2C08A'; ctx.fillRect(-460, -1300, 920, 1300);
  ctx.fillStyle = C.palaceD; ctx.fillRect(-460, -1300, 920, 60); for (let i = 0; i < 12; i++) { ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(-440 + i * 80, -1240, 34, Math.PI, 0); ctx.fill(); }
  ctx.fillStyle = '#F2C47A'; ctx.beginPath(); ctx.moveTo(-260, 0); ctx.lineTo(-260, -760); ctx.quadraticCurveTo(0, -1120, 260, -760); ctx.lineTo(260, 0); ctx.fill();
  glow(0, -500, 420, C.flame, 0.14);
  ctx.strokeStyle = C.gold; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(-260, 0); ctx.lineTo(-260, -760); ctx.quadraticCurveTo(0, -1120, 260, -760); ctx.lineTo(260, 0); ctx.stroke();
  for (const sx of [-1, 1]) { ctx.fillStyle = C.goldD; ctx.fillRect(sx * 360 - 30, -900, 60, 900); circle(sx * 360, -930, 44, C.gold); }
  ctx.fillStyle = '#C9A06A'; ctx.fillRect(-560, 0, 1120, 30);
  ctx.restore();
}
// palm-leaf pothi on a cloth with a small stand; origin = centre
export function pothi(x, y, s = 1, open = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = C.maroon; ctx.beginPath(); ctx.moveTo(-300, 60); ctx.lineTo(-240, -40); ctx.lineTo(240, -40); ctx.lineTo(300, 60); ctx.fill(); ctx.fillStyle = C.gold; ctx.fillRect(-300, 52, 600, 10);
  for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#E6CFA3' : '#F0DDB4'; rr(-230 + i * 3, -60 - i * 12, 460, 30, 12); ctx.fill(); }
  ctx.fillStyle = '#F6E7C8'; rr(-235, -118 - open * 6, 470, 40, 14); ctx.fill();
  ctx.strokeStyle = '#8E6A3A'; ctx.lineWidth = 3; for (let r = 0; r < 3; r++) { ctx.beginPath(); ctx.moveTo(-200, -108 + r * 10 - open * 6); ctx.lineTo(200, -108 + r * 10 - open * 6); ctx.stroke(); }
  circle(-120, -98 - open * 6, 7, '#7A4E2E'); circle(120, -98 - open * 6, 7, '#7A4E2E');
  ctx.restore();
}
// forest ashram by day: soft sky, green trees, hut, ground. fy = ground line
export function ashramDay(t, fy = 1080) {
  ctx.fillStyle = '#F2D9A6'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.fillStyle = '#F6E3B8'; ctx.fillRect(-300, 500, W + 600, 1400);
  glow(820, 300, 300, '#FFE7A8', 0.25); circle(820, 300, 80, '#FFE7A8');
  for (let i = 0; i < 8; i++) tree(-80 + i * 160 + rnd(i) * 40, fy, 560 + rnd(i + 3) * 160, '#6E9A5A', t);
  hut(860, fy, 0.9, 0);
  ctx.fillStyle = '#C9A46A'; ctx.fillRect(-300, fy, W + 600, H); ctx.fillStyle = '#B8935A'; ctx.fillRect(-300, fy, W + 600, 14);
}

// a man, standing front view (same rig scale as lakshman: s:1 → head top ≈ -450, feet ≈ +575). origin = chest centre.
// look: 'krishna' (shyam blue, pitambar, mukut + mor pankh, vanamala, flute at the waist) · 'sudama' (thin, patched off-white
//   dhoti, worn angavastra, shaved head + shikha, chandan tilak, light beard) · 'modern' (shirt + trousers, short hair).
// hands: down | hold (prop at chest) | behind (hidden behind the back, prop peeks at the hip) | around (viewer-right arm over a
//   friend's far shoulder at aroundX) | open (arms wide, running to someone) | eat (prop to the mouth) | phone (at the ear) | fold
// eyes: open | down | closed | happy | cam | up · mouth: soft | smile | grin | sad | open · tear 0..1 · walk (phase) · seated · flip
export function hero(o) {
  const { x = 540, y = 900, s = 1, t = 0, look = 'modern', hands = 'down', eyes = 'open', mouth = 'soft', gaze = 0, tear = 0, walk = null,
    seated = false, flip = false, prop = null, aroundX = 330, shirt = C.teal, shirtD = '#225E60', pants = '#3A3550', moustache = false, glowA = 0, tilt = 0,
    kavach = false, crown = false, kundal = false, hairC = null, beard = null, longHair = false, skinC = null, skinDC = null, dhoti = null, dhotiD = null, clothC = null, big = 1, wrinkle = 0, shake = 0, janeu = true, bend = 0, bandage = false, draw: drawK = 1 } = o;
  const K = look === 'krishna', SU = look === 'sudama', MO = look === 'modern';
  const skin = skinC || (K ? '#4E6FA8' : C.dskin), skinD = skinDC || (K ? '#3F5C90' : C.dskinD);
  const wf = SU ? 0.86 : big;
  const dh = dhoti || (K ? '#F2C230' : SU ? '#E8DCC4' : pants), dhD = dhotiD || (K ? '#D9A520' : SU ? '#CDBE9F' : '#2E2A42');
  const HC = hairC || C.dhair;
  ctx.save(); ctx.translate(x + (shake ? Math.sin(t * 37) * shake : 0), y); ctx.scale(flip ? -s : s, s); ctx.rotate(tilt);
  if (glowA) glow(0, -200, 560, C.flame, glowA);
  if (hands === 'staff') { line([[205, -260], [215, 575]], '#7A4A26', 18); circle(205, -262, 12, '#5A3A1E'); }
  if (hands === 'bow') { const bx = -95, by = 110, rr0 = 300, a0 = Math.PI - 0.95, a1 = Math.PI + 0.95; ctx.strokeStyle = C.cream; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx + Math.cos(a0) * rr0, by + Math.sin(a0) * rr0); ctx.lineTo(bx + Math.cos(a1) * rr0, by + Math.sin(a1) * rr0); ctx.stroke();
    ctx.strokeStyle = '#6B3E1E'; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(bx, by, rr0, a0, a1); ctx.stroke(); ctx.strokeStyle = C.gold; ctx.lineWidth = 20; ctx.beginPath(); ctx.arc(bx, by, rr0, Math.PI - 0.1, Math.PI + 0.1); ctx.stroke(); }
  const br = Math.sin(t * 1.6) * 2.5, sw = walk == null ? 0 : Math.sin(walk) * 0.32;
  const arm = (pts, sleeve) => { if (!MO) { line(pts, skinD, 62); const [ox, oy] = pts[pts.length - 1]; circle(ox, oy, 31, skinD); } line(pts, skin, 54); const [hx, hy] = pts[pts.length - 1]; circle(hx, hy, 27, skin);
    if (sleeve) line([pts[0], [lerp(pts[0][0], pts[1][0], 0.55), lerp(pts[0][1], pts[1][1], 0.55)]], shirt, 64);
    if (K) { const [ex, ey] = pts[1]; line([[lerp(ex, hx, 0.7) - 14, lerp(ey, hy, 0.7)], [lerp(ex, hx, 0.7) + 14, lerp(ey, hy, 0.7) + 6]], C.gold, 12); line([[lerp(pts[0][0], ex, 0.5) - 16, lerp(pts[0][1], ey, 0.5)], [lerp(pts[0][0], ex, 0.5) + 16, lerp(pts[0][1], ey, 0.5) + 4]], C.gold, 10); } };
  const SL = MO;   // sleeves
  const L0 = [-125 * wf, -115], R0 = [125 * wf, -115];
  // ── arms that go behind the body
  if (hands === 'behind') { arm([L0, [-165 * wf, 30], [-80, 120]], SL); arm([R0, [165 * wf, 30], [80, 120]], SL); if (prop) prop(150, 150); }
  // ── lower body
  if (seated) {
    // cross-legged on the floor (sukhasana): knees out, shins crossed in front, one foot resting on top
    ctx.fillStyle = dh; rr(-165, 100, 330, 110, 50); ctx.fill();
    ctx.fillStyle = dhD; ctx.beginPath(); ctx.moveTo(-150, 130); ctx.quadraticCurveTo(-260, 170, -235, 235); ctx.quadraticCurveTo(-60, 262, 0, 215); ctx.quadraticCurveTo(60, 262, 235, 235); ctx.quadraticCurveTo(260, 170, 150, 130); ctx.fill();
    ctx.fillStyle = dh; ctx.beginPath(); ctx.moveTo(-145, 128); ctx.quadraticCurveTo(-245, 168, -222, 222); ctx.quadraticCurveTo(-60, 246, 0, 205); ctx.quadraticCurveTo(60, 246, 222, 222); ctx.quadraticCurveTo(245, 168, 145, 128); ctx.fill();
    ctx.strokeStyle = dhD; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-200, 205); ctx.quadraticCurveTo(-60, 170, 70, 222); ctx.stroke();
    if (SU) { ctx.fillStyle = '#BFA98A'; rr(-150, 170, 56, 40, 8); ctx.fill(); }
    ell(92, 212, 40, 17, skin); ell(92, 212, 40, 17, 'rgba(0,0,0,0)'); circle(124, 208, 12, skin);
  } else if (MO) {
    for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * 50, 120); ctx.rotate(k * sw * -1); ctx.fillStyle = k < 0 ? pants : '#34304A'; rr(-50, 0, 100, 440, 30); ctx.fill(); ell(k * 8, 455, 62, 24, '#2A1E1A'); ctx.restore(); }
  } else {
    ctx.save(); ctx.transform(1, 0, sw * 0.4, 1, 0, 0);
    ctx.fillStyle = dh; ctx.beginPath(); ctx.moveTo(-120 * wf, 110); ctx.lineTo(-165 * wf, 540); ctx.lineTo(-30, 540); ctx.lineTo(0, 260); ctx.lineTo(30, 540); ctx.lineTo(165 * wf, 540); ctx.lineTo(120 * wf, 110); ctx.fill();
    ctx.fillStyle = dhD; ctx.beginPath(); ctx.moveTo(-16, 150); ctx.lineTo(-30, 540); ctx.lineTo(30, 540); ctx.lineTo(16, 150); ctx.fill();
    if (K) { ctx.fillStyle = C.red; ctx.fillRect(-160 * wf, 520, 125, 20); ctx.fillRect(35, 520, 125 * wf, 20); }
    if (SU) { ctx.fillStyle = '#BFA98A'; rr(-120, 330, 56, 48, 8); ctx.fill(); rr(70, 220, 46, 40, 8); ctx.fill(); ctx.strokeStyle = '#9E8866'; ctx.lineWidth = 3; ctx.strokeRect(-116, 334, 48, 40); }
    ctx.restore();
    line([[-90 + sw * 120, 540], [-92 + sw * 160, 560]], skin, 46); line([[90 - sw * 120, 540], [92 - sw * 160, 560]], skin, 46);
    ell(-96 + sw * 170, 578, 56, 20, skinD); ell(96 - sw * 170, 578, 56, 20, skinD);
    if (K) for (const k of [-1, 1]) line([[k * 96 - 30 + (k < 0 ? sw : -sw) * 165, 560], [k * 96 + 30 + (k < 0 ? sw : -sw) * 165, 560]], C.gold, 8);
  }
  if (bend) { ctx.translate(0, 110); ctx.rotate(bend); ctx.translate(0, -110); }   // bow from the waist (upper body only)
  // ── torso
  if (MO) {
    ctx.fillStyle = shirt; ctx.beginPath(); ctx.moveTo(-130, -140 + br); ctx.quadraticCurveTo(-145, 40, -125, 150); ctx.lineTo(125, 150); ctx.quadraticCurveTo(145, 40, 130, -140 + br); ctx.quadraticCurveTo(0, -172 + br, -130, -140 + br); ctx.fill();
    ctx.fillStyle = shirtD; ctx.beginPath(); ctx.moveTo(-50, -158 + br); ctx.lineTo(0, -95 + br); ctx.lineTo(50, -158 + br); ctx.lineTo(20, -160 + br); ctx.lineTo(0, -125 + br); ctx.lineTo(-20, -160 + br); ctx.fill();
    ctx.fillStyle = '#F6F1E4'; for (let i = 0; i < 4; i++) circle(0, -80 + i * 55, 6, '#F6F1E4'); ctx.fillStyle = shirtD; ctx.fillRect(-60, -40, 50, 6);
  } else {
    ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-130 * wf, -140 + br); ctx.quadraticCurveTo(-145 * wf, 40, -120 * wf, 130); ctx.lineTo(120 * wf, 130); ctx.quadraticCurveTo(145 * wf, 40, 130 * wf, -140 + br); ctx.quadraticCurveTo(0, -172 + br, -130 * wf, -140 + br); ctx.fill();
    if (SU) { ctx.strokeStyle = skinD; ctx.lineWidth = 4; for (const k of [-40, -10, 20]) { ctx.beginPath(); ctx.moveTo(-70, k); ctx.quadraticCurveTo(-40, k + 8, -14, k); ctx.stroke(); ctx.beginPath(); ctx.moveTo(70, k); ctx.quadraticCurveTo(40, k + 8, 14, k); ctx.stroke(); } }
    if (janeu && !kavach) { ctx.strokeStyle = C.cream; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-100 * wf, -150); ctx.lineTo(110 * wf, 120); ctx.stroke(); }   // janeu
    if (kavach) {   // Karna's natural golden armour: breastplate with scales and a sun boss
      ctx.fillStyle = C.goldD; ctx.beginPath(); ctx.moveTo(-136 * wf, -132 + br); ctx.quadraticCurveTo(-150 * wf, 20, -126 * wf, 112); ctx.lineTo(126 * wf, 112); ctx.quadraticCurveTo(150 * wf, 20, 136 * wf, -132 + br); ctx.quadraticCurveTo(0, -168 + br, -136 * wf, -132 + br); ctx.fill();
      ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-124 * wf, -124 + br); ctx.quadraticCurveTo(-136 * wf, 20, -114 * wf, 100); ctx.lineTo(114 * wf, 100); ctx.quadraticCurveTo(136 * wf, 20, 124 * wf, -124 + br); ctx.quadraticCurveTo(0, -156 + br, -124 * wf, -124 + br); ctx.fill();
      ctx.strokeStyle = C.goldD; ctx.lineWidth = 4;
      for (let r = 0; r < 6; r++) for (let c = -4; c <= 4; c++) { const sx = c * 28 + (r % 2) * 14, sy = -100 + r * 34 + br * (1 - r / 6); if (Math.abs(sx) > 112 - (r > 3 ? 8 : 0)) continue; ctx.beginPath(); ctx.arc(sx, sy, 14, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke(); }
      circle(0, -40 + br, 34, '#FFE08A'); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line([[Math.cos(a) * 38, -40 + br + Math.sin(a) * 38], [Math.cos(a) * 52, -40 + br + Math.sin(a) * 52]], '#FFE08A', 6); } circle(0, -40 + br, 20, C.flame);
      ctx.fillStyle = C.goldD; ctx.beginPath(); ctx.ellipse(-128 * wf, -118 + br, 44, 30, -0.4, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(128 * wf, -118 + br, 44, 30, 0.4, 0, TAU); ctx.fill();   // pauldrons
    }
    ctx.fillStyle = dhD; ctx.fillRect(-124 * wf, 100, 248 * wf, 36);
    if (K) { ctx.fillStyle = C.red; ctx.fillRect(-124, 104, 248, 14); flute(60, 116, 250, -0.5); }
    const cloth = clothC || (K ? C.saffron : SU ? '#C99A62' : null);
    if (cloth) { ctx.fillStyle = cloth; ctx.beginPath(); ctx.moveTo(-135 * wf, -138 + br); ctx.lineTo(-60, -160 + br); ctx.lineTo(-150 * wf, 70); ctx.lineTo(-178 * wf, 50); ctx.fill(); if (SU) { ctx.fillStyle = '#A97E4C'; ctx.fillRect(-160, 10, 24, 30); } }
    if (K) { ctx.strokeStyle = C.gold; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, -140 + br, 72, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke(); circle(0, -62 + br, 18, C.red);
      for (let i = 0; i <= 20; i++) { const u = i / 20, an = Math.PI * (0.08 + 0.84 * u); circle(Math.cos(an) * 112, -150 + br + Math.sin(an) * 330, 12, i % 3 === 0 ? C.red : i % 3 === 1 ? C.saffron : '#F6F1E4'); } }   // vanamala
    if (SU) { for (let i = 0; i < 11; i++) { const a = lerp(0.22, 0.78, i / 10) * Math.PI; circle(Math.cos(a) * 60, -140 + br + Math.sin(a) * 60, 7, '#E8DCC4'); } }   // tulsi mala
  }
  if (o.belly) {   // round belly (Ganesha), waistband redrawn over it
    ell(0, 44, 170 * wf, 134, skinD); ell(0, 40, 163 * wf, 127, skin); ell(-30, -10, 60, 40, 'rgba(255,255,255,0.10)'); circle(0, 60, 7, skinD);
    ctx.fillStyle = dhD; ctx.beginPath(); ctx.moveTo(-150 * wf, 100); ctx.quadraticCurveTo(0, 150, 150 * wf, 100); ctx.lineTo(150 * wf, 136); ctx.quadraticCurveTo(0, 186, -150 * wf, 136); ctx.fill();
    if (janeu) { ctx.strokeStyle = C.cream; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-100 * wf, -150); ctx.quadraticCurveTo(40, 0, 130 * wf, 110); ctx.stroke(); }
  }
  if (bandage) {   // clean cloth dressings for a wounded warrior (no blood)
    line([[-122 * wf, -20], [118 * wf, 44]], '#CFC3A8', 40); line([[-122 * wf, -20], [118 * wf, 44]], '#F6EFDD', 32); line([[-112 * wf, -8], [108 * wf, 50]], '#D8CDB2', 3);
  }
  if (o.mala && !MO) { for (let i = 0; i < 17; i++) { const a = lerp(0.12, 0.88, i / 16) * Math.PI; circle(Math.cos(a) * 92 * wf, -146 + br + Math.sin(a) * 150, 9, '#7A3E22'); } circle(0, 12 + br, 13, '#6A3018'); }
  // ── arms in front
  const handAt = (hx, hy) => { if (prop) prop(hx, hy); };
  if (hands === 'hold') { arm([L0, [-160 * wf, 20], [-45, 60]], SL); arm([R0, [160 * wf, 20], [45, 60]], SL); handAt(0, 40); }
  else if (hands === 'around') { arm([L0, [-170 * wf, 40], [-150, 170]], SL); arm([R0, [aroundX * 0.55, -140], [aroundX, -92]], SL); }
  else if (hands === 'open') { arm([L0, [-270, -110], [-360, -250]], SL); arm([R0, [270, -110], [360, -250]], SL); }
  else if (hands === 'eat') { arm([L0, [-170 * wf, 40], [-150, 170]], SL); arm([R0, [210, 10], [70, -205]], SL); handAt(70, -200); }
  else if (hands === 'phone') { arm([R0, [170 * wf, 40], [150, 170]], SL); arm([L0, [-235, -50], [-128, -262]], SL); ctx.fillStyle = '#1A1A24'; rr(-160, -380, 50, 110, 12); ctx.fill(); circle(-128, -262, 27, skin); }
  else if (hands === 'fold' && !MO) { arm([L0, [-150 * wf, 70], [-16, -50]], SL); arm([R0, [150 * wf, 70], [16, -50]], SL); ctx.fillStyle = skinD; ctx.beginPath(); ctx.moveTo(-30, -30); ctx.quadraticCurveTo(-4, -190, 0, -190); ctx.quadraticCurveTo(4, -190, 30, -30); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(60,30,20,0.55)'; ctx.lineWidth = 5; ctx.stroke(); line([[0, -175], [0, -36]], 'rgba(60,30,20,0.55)', 4); }   // pranam: palms joined high at the sternum, shaded so they read on a bare chest
  else if (hands === 'fold') { arm([L0, [-130, 40], [-10, -40]], SL); arm([R0, [130, 40], [10, -40]], SL); ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-26, -20); ctx.quadraticCurveTo(0, -150, 26, -20); ctx.closePath(); ctx.fill(); if (!MO) { ctx.strokeStyle = skinD; ctx.lineWidth = 5; ctx.stroke(); line([[0, -112], [0, -26]], skinD, 4); } }
  else if (hands === 'bow') { arm([L0, [-200 * wf, 30], [-385, 120]], SL); arm([R0, [170 * wf, 40], [150, 170]], SL); circle(-385, 120, 29, skin); }
  else if (hands === 'sword') {   // draws a sword: drawK 0 = hand on the hilt at the waist, 1 = held upright beside him (never aimed at anyone)
    arm([L0, [-170 * wf, 40], [-150, 170]], SL); const k = drawK, hx = lerp(-70, 262, k), hy = lerp(120, -70, k), ex = lerp(110, 235, k), ey = lerp(60, 30, k);
    line([[-86, 104], [-250, 330]], '#5A2A22', 30); line([[-236, 311], [-250, 330]], C.gold, 32);   // scabbard at the left hip
    if (k > 0.02) talwar(hx, hy, 0.95, lerp(-2.52, 0.12, k), 1);
    else talwar(hx, hy, 0.95, -2.52, 1, true);
    arm([R0, [ex, ey], [hx, hy]], SL); }
  else if (hands === 'staff') { arm([L0, [-170 * wf, 40], [-150, 170]], SL); arm([R0, [200 * wf, 0], [208, -110]], SL); }
  else if (hands === 'vajra') { arm([L0, [-170 * wf, 40], [-150, 170]], SL); arm([R0, [200 * wf, 0], [208, -110]], SL); vajra(208, -110, 1.0, 0); circle(208, -110, 27, skin); }   // Indra holding the vajra upright in his right hand
  else if (hands === 'gada') { arm([L0, [-170 * wf, 40], [-150, 170]], SL); gadaFlat(250, 300, 1.0, 0.12); arm([R0, [215 * wf, 20], [272, 130]], SL); }
  else if (hands === 'point') { arm([L0, [-170 * wf, 40], [-150, 170]], SL); arm([R0, [250, -120], [390, -170]], SL); line([[400, -172], [440, -184]], skin, 18); }
  else if (hands === 'bless') { arm([L0, [-170 * wf, 40], [-150, 170]], SL); arm([R0, [250, -150], [300, -300]], SL); ctx.fillStyle = skin; rr(270, -380, 60, 96, 26); ctx.fill(); }
  else if (hands === 'down') { arm([L0, [-170 * wf, 40], [-150, 170 + sw * 30]], SL); arm([R0, [170 * wf, 40], [150, 170 - sw * 30]], SL); }
  else if (hands === 'head') { arm([L0, [-215 * wf, -300], [-88, -478]], SL); arm([R0, [215 * wf, -300], [88, -478]], SL); }   // both hands steady a prop on the head (prop drawn after the head)
  else if (hands === 'give') { arm([L0, [-170 * wf, 40], [-150, 170]], SL); arm([R0, [250, -40], [350, -40]], SL); handAt(372, -60); }   // offers a prop forward at shoulder height
  else if (hands === 'cup') { arm([L0, [-150 * wf, 40], [-34, -10]], SL); arm([R0, [150 * wf, 40], [34, -10]], SL); ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-62, -22); ctx.quadraticCurveTo(0, 40, 62, -22); ctx.quadraticCurveTo(0, 6, -62, -22); ctx.fill(); if (!MO) { ctx.strokeStyle = skinD; ctx.lineWidth = 4; ctx.stroke(); } handAt(0, -14); }   // cupped hands asking / receiving
  else if (hands === 'up') { arm([L0, [-200 * wf, -330], [-170, -590]], SL); arm([R0, [200 * wf, -330], [170, -590]], SL); }   // urdhvabahu: both arms raised in tapas
  else if (hands === 'stop') { arm([L0, [-170 * wf, 40], [-150, 170]], SL); arm([R0, [250, -60], [372, -120]], SL); ctx.fillStyle = skin; rr(344, -214, 60, 100, 26); ctx.fill(); }   // palm out: refusing
  else if (hands === 'chin') { arm([L0, [-150 * wf, 70], [20, 60]], SL); arm([R0, [205 * wf, 0], [88, -168]], SL); }   // thinking: right hand under the chin, left forearm across the lap
  if (bandage) { const k = -1; line([[k * 138 * wf, -62], [k * 176 * wf, -46]], '#CFC3A8', 46); line([[k * 138 * wf, -62], [k * 176 * wf, -46]], '#F6EFDD', 38); }
  if (!o.headless) {
  // ── neck + head
  ctx.fillStyle = skinD; rr(-38, -235 + br, 76, 100, 20); ctx.fill();
  ctx.save(); ctx.translate(0, -320 + br);
  if (K) { ctx.fillStyle = C.dhair; for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) circle(sx * (108 + i * 6), 40 + i * 34, 28, C.dhair); }
  if (MO) ell(0, -10, 124, 128, HC);
  if (longHair) { ell(0, 10, 132, 126, HC); ctx.fillStyle = HC; ctx.beginPath(); ctx.moveTo(-130, 10); ctx.quadraticCurveTo(-150, 120, -110, 170); ctx.lineTo(110, 170); ctx.quadraticCurveTo(150, 120, 130, 10); ctx.fill(); }
  const fw = SU ? 108 : 116;
  ell(-fw, 30, 16, 26, skinD); ell(fw, 30, 16, 26, skinD);
  ell(0, 20, fw, 128, skin);
  if (SU) { ctx.fillStyle = '#2E2420'; ctx.globalAlpha = 0.28; ctx.beginPath(); ctx.ellipse(0, -30, fw - 4, 96, 0, Math.PI * 1.04, Math.PI * 1.96); ctx.fill(); ctx.globalAlpha = 1;
    ctx.fillStyle = C.dhair; ctx.beginPath(); ctx.moveTo(30, -100); ctx.quadraticCurveTo(70, -150, 40, -175); ctx.quadraticCurveTo(80, -150, 52, -96); ctx.fill();   // shikha
    ctx.fillStyle = '#3A2A22'; ctx.globalAlpha = 0.38; ctx.beginPath(); ctx.moveTo(-96, 50); ctx.quadraticCurveTo(-86, 150, 0, 160); ctx.quadraticCurveTo(86, 150, 96, 50); ctx.quadraticCurveTo(60, 118, 0, 116); ctx.quadraticCurveTo(-60, 118, -96, 50); ctx.fill(); ctx.globalAlpha = 1;   // light beard
    ctx.fillStyle = C.cream; rr(-6, -66, 12, 40, 6); ctx.fill(); circle(0, -30, 6, C.red); }
  if (MO) { ctx.fillStyle = HC; ctx.beginPath(); ctx.moveTo(-122, 10); ctx.quadraticCurveTo(-130, -112, 0, -116); ctx.quadraticCurveTo(130, -112, 122, 10); ctx.quadraticCurveTo(110, -50, 60, -64); ctx.quadraticCurveTo(10, -44, -40, -70); ctx.quadraticCurveTo(-100, -60, -122, 10); ctx.fill();
    if (moustache && !beard) { ctx.fillStyle = HC; ctx.beginPath(); ctx.moveTo(-48, 86); ctx.quadraticCurveTo(0, 66, 48, 86); ctx.quadraticCurveTo(0, 82, -48, 86); ctx.fill(); } }
  if (K) {
    ctx.fillStyle = C.dhair; ctx.beginPath(); ctx.moveTo(-118, 20); ctx.quadraticCurveTo(-126, -96, 0, -104); ctx.quadraticCurveTo(126, -96, 118, 20); ctx.quadraticCurveTo(80, -50, 0, -56); ctx.quadraticCurveTo(-80, -50, -118, 20); ctx.fill();
    peacockFeather(40, -150, 0.95, 0.3);
    ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-104, -50); ctx.lineTo(-90, -190); ctx.lineTo(-50, -210); ctx.lineTo(0, -250); ctx.lineTo(50, -210); ctx.lineTo(90, -190); ctx.lineTo(104, -50); ctx.quadraticCurveTo(0, -84, -104, -50); ctx.fill();
    ctx.fillStyle = C.goldD; ctx.fillRect(-102, -84, 204, 18); circle(0, -140, 20, C.red); circle(0, -140, 9, '#FF8A8A'); for (const k of [-56, 56]) circle(k, -128, 10, C.red);
    for (const sx of [-1, 1]) { ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(sx * 118, 54); ctx.quadraticCurveTo(sx * 158, 80, sx * 130, 118); ctx.quadraticCurveTo(sx * 104, 96, sx * 118, 54); ctx.fill(); }
    ctx.strokeStyle = '#FFF6E0'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-14, -50); ctx.quadraticCurveTo(-14, -6, 0, -6); ctx.quadraticCurveTo(14, -6, 14, -50); ctx.stroke(); line([[0, -48], [0, -16]], C.red, 6);
  }
  if (!MO && !K && !SU) {   // epic hair cap (+ crown) for warriors, kings, elders
    ctx.fillStyle = HC; ctx.beginPath(); ctx.moveTo(-120, 14); ctx.quadraticCurveTo(-130, -110, 0, -116); ctx.quadraticCurveTo(130, -110, 120, 14); ctx.quadraticCurveTo(80, -66, 0, -68); ctx.quadraticCurveTo(-80, -66, -120, 14); ctx.fill();
    if (!crown && !o.jata) { ctx.beginPath(); ctx.moveTo(-46, -98); ctx.quadraticCurveTo(0, -200, 46, -98); ctx.fill(); }
    if (o.jata) {   // rishi's jata: rounded coiled bun on top with a rudraksha band (round, never pointed)
      ell(0, -150, 84, 62, HC); ell(0, -176, 60, 42, HC); ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 5; for (const k of [-160, -140]) { ctx.beginPath(); ctx.ellipse(0, k, 66, 22, 0, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
      for (let i = 0; i < 9; i++) circle(-64 + i * 16, -112 + Math.sin(i / 8 * Math.PI) * -6, 7, '#7A3E22');
    }
  }
  if (crown) {
    ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-110, -66); ctx.lineTo(-98, -200); ctx.quadraticCurveTo(0, -240, 98, -200); ctx.lineTo(110, -66); ctx.quadraticCurveTo(0, -96, -110, -66); ctx.fill();
    ctx.fillStyle = C.goldD; ctx.beginPath(); ctx.moveTo(-54, -212); ctx.lineTo(0, -290); ctx.lineTo(54, -212); ctx.fill(); ctx.fillRect(-108, -92, 216, 18);
    circle(0, -150, 19, C.red); circle(-58, -140, 9, C.red); circle(58, -140, 9, C.red); circle(0, -272, 9, C.red);
  }
  if (beard) {
    ctx.fillStyle = beard; ctx.beginPath(); ctx.moveTo(-104, 40); ctx.quadraticCurveTo(-96, 190, 0, 212); ctx.quadraticCurveTo(96, 190, 104, 40); ctx.quadraticCurveTo(64, 120, 0, 118); ctx.quadraticCurveTo(-64, 120, -104, 40); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-56, 90); ctx.quadraticCurveTo(-26, 66, 0, 78); ctx.quadraticCurveTo(26, 66, 56, 90); ctx.quadraticCurveTo(26, 84, 0, 88); ctx.quadraticCurveTo(-26, 84, -56, 90); ctx.fill();
  } else if (moustache && !MO) { ctx.fillStyle = HC; ctx.beginPath(); ctx.moveTo(-56, 88); ctx.quadraticCurveTo(-26, 68, 0, 80); ctx.quadraticCurveTo(26, 68, 56, 88); ctx.quadraticCurveTo(26, 82, 0, 87); ctx.quadraticCurveTo(-26, 82, -56, 88); ctx.fill(); }
  if (wrinkle) { ctx.strokeStyle = skinD; ctx.lineWidth = 4; for (const k of [-58, -44]) { ctx.beginPath(); ctx.moveTo(-50, k); ctx.quadraticCurveTo(0, k - 8, 50, k); ctx.stroke(); } for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 80, 26); ctx.lineTo(sx * 94, 18); ctx.stroke(); } }
  if (o.tripundra) { ctx.fillStyle = C.cream; for (const k of [-62, -50, -38]) rr(-50, k, 100, 6, 3), ctx.fill(); circle(0, -50, 6, C.red); }
  else if (!MO && !K && !SU) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(-7, -46); ctx.lineTo(0, -18); ctx.lineTo(7, -46); ctx.fill(); }
  if (kundal) for (const sx of [-1, 1]) { glow(sx * 120, 78, 60, C.flame, 0.25, 3); circle(sx * 120, 78, 24, C.gold); circle(sx * 120, 78, 12, '#FFE08A'); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; circle(sx * 120 + Math.cos(a) * 26, 78 + Math.sin(a) * 26, 5, C.gold); } }
  else if (!MO && !K && !SU) { circle(-118, 62, 9, C.gold); circle(118, 62, 9, C.gold); }
  // brows, eyes, nose, mouth
  const hc = HC, sad = mouth === 'sad', stern = mouth === 'smirk' || mouth === 'stern';
  ctx.strokeStyle = hc; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) { ctx.beginPath(); if (stern) { ctx.moveTo(sx * 82, -30); ctx.quadraticCurveTo(sx * 54, -24, sx * 22, -12); } else if (sad) { ctx.moveTo(sx * 80, -10); ctx.quadraticCurveTo(sx * 52, -22, sx * 24, -32); } else { ctx.moveTo(sx * 82, -14); ctx.quadraticCurveTo(sx * 54, -32, sx * 24, -22); } ctx.stroke(); }
  const blink = (t % 4.4) > 4.28;
  for (const sx of [-1, 1]) {
    const ex = sx * 48, ey = 18;
    if (eyes === 'closed' || (blink && eyes !== 'happy')) { ctx.strokeStyle = hc; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(ex - 24, ey); ctx.quadraticCurveTo(ex, ey + 13, ex + 24, ey); ctx.stroke(); continue; }
    if (eyes === 'happy') { ctx.strokeStyle = hc; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(ex - 24, ey + 6); ctx.quadraticCurveTo(ex, ey - 16, ex + 24, ey + 6); ctx.stroke(); continue; }
    const down = eyes === 'down', up = eyes === 'up';
    ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 28, down ? 12 : 19, 0, 0, TAU); ctx.clip();
    ell(ex, ey, 28, 19, '#FFFFFF');
    const px = ex + (eyes === 'cam' ? 0 : gaze * 10), py = ey + (down ? 7 : up ? -6 : 2);
    circle(px, py, 15, '#3A2418'); circle(px, py, 7, '#120B08'); circle(px + 5, py - 5, 4.5, '#FFFFFF');
    if (down) { ctx.fillStyle = skinD; ctx.fillRect(ex - 30, ey - 22, 60, 14); }
    ctx.restore();
    ctx.strokeStyle = hc; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(ex, ey, 29, down ? 12 : 19, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  }
  ctx.strokeStyle = skinD; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-4, 36); ctx.quadraticCurveTo(-12, 62, 2, 66); ctx.stroke();
  ctx.fillStyle = '#9E3A36';
  if (mouth === 'smile') { ctx.beginPath(); ctx.moveTo(-30, 92); ctx.quadraticCurveTo(0, 116, 30, 92); ctx.quadraticCurveTo(0, 102, -30, 92); ctx.fill(); }
  else if (mouth === 'grin') { ctx.beginPath(); ctx.moveTo(-38, 88); ctx.quadraticCurveTo(0, 132, 38, 88); ctx.quadraticCurveTo(0, 96, -38, 88); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.moveTo(-30, 92); ctx.quadraticCurveTo(0, 100, 30, 92); ctx.lineTo(26, 100); ctx.quadraticCurveTo(0, 106, -26, 100); ctx.fill(); }
  else if (mouth === 'sad') { ctx.beginPath(); ctx.moveTo(-22, 102); ctx.quadraticCurveTo(0, 88, 22, 102); ctx.quadraticCurveTo(0, 96, -22, 102); ctx.fill(); }
  else if (mouth === 'open') ell(0, 98, 16, 14, '#6B2A2A');
  else if (mouth === 'smirk') { ctx.beginPath(); ctx.moveTo(-26, 100); ctx.quadraticCurveTo(10, 104, 34, 86); ctx.quadraticCurveTo(10, 98, -26, 100); ctx.fill(); }
  else if (mouth === 'stern') { ctx.fillRect(-22, 96, 44, 6); }
  else { ctx.beginPath(); ctx.moveTo(-22, 94); ctx.quadraticCurveTo(0, 104, 22, 94); ctx.quadraticCurveTo(0, 98, -22, 94); ctx.fill(); }
  if (tear > 0) { ctx.save(); ctx.globalAlpha *= tear; ctx.fillStyle = '#BFE3F2'; for (const sx of [-1, 1]) { const ty = 44 + tear * 36; ctx.beginPath(); ctx.moveTo(sx * 58, ty - 18); ctx.quadraticCurveTo(sx * 58 - 10, ty, sx * 58, ty + 6); ctx.quadraticCurveTo(sx * 58 + 10, ty, sx * 58, ty - 18); ctx.fill(); } ctx.restore(); }
  ctx.restore();
  } else if (o.headFn) { ctx.save(); ctx.translate(0, -320 + br); o.headFn(); ctx.restore(); }
  if (hands === 'head' && prop) prop(0, -500 + br);
  if (hands === 'phone') { const skin2 = look === 'krishna' ? '#4E6FA8' : C.dskin; ctx.fillStyle = '#1A1A24'; rr(-178, -395 + br, 54, 116, 12); ctx.fill(); ctx.fillStyle = '#2C3E6A'; rr(-172, -385 + br, 42, 92, 8); ctx.fill(); circle(-140, -262 + br, 28, skin2); }
  ctx.restore();
}

// ───────────── added 2026-12-09 (Karna run) ─────────────
// tarazu (balance scale). origin = base centre; tilt -1..1 (positive = right pan down). left/right(x, y) draw in each pan
export function tarazu(x, y, s = 1, tilt = 0, left = null, right = null) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = C.goldD; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(120, 0); ctx.lineTo(70, -40); ctx.lineTo(-70, -40); ctx.fill();
  ctx.fillStyle = C.gold; rr(-14, -520, 28, 490, 8); ctx.fill(); circle(0, -530, 30, C.gold); circle(0, -530, 12, C.red);
  const a = tilt * 0.28;
  ctx.save(); ctx.translate(0, -520); ctx.rotate(a); ctx.fillStyle = C.gold; rr(-340, -12, 680, 24, 10); ctx.fill(); ctx.restore();
  for (const k of [-1, 1]) {
    const px = Math.cos(a) * 320 * k, py = -520 + Math.sin(a) * 320 * k;
    ctx.strokeStyle = C.goldD; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 120, py + 240); ctx.moveTo(px, py); ctx.lineTo(px + 120, py + 240); ctx.stroke();
    const f = k < 0 ? left : right; if (f) f(px, py + 236);
    ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(px - 150, py + 240); ctx.quadraticCurveTo(px, py + 330, px + 150, py + 240); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// archery target on a stand; hits = [[dx, dy, a]] arrows stuck in it (a = 0..1 appear)
export function target(x, y, s = 1, hits = []) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line([[-60, 80], [-90, 260]], '#6B3E1E', 14); line([[60, 80], [90, 260]], '#6B3E1E', 14);
  [[130, '#F6E7C8'], [100, C.red], [70, '#F6E7C8'], [40, C.red], [16, C.gold]].forEach(([r, c]) => circle(0, 0, r, c));
  for (const [dx, dy, a] of hits) { if (a <= 0) continue; ctx.save(); ctx.globalAlpha *= Math.min(1, a * 3); const L0 = 140 * a + 20; line([[dx, dy], [dx + L0, dy - L0 * 0.25]], '#5A3A1E', 7); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.moveTo(dx + L0 - 26, dy - L0 * 0.25 + 2); ctx.lineTo(dx + L0 + 6, dy - L0 * 0.25 - 22); ctx.lineTo(dx + L0 + 6, dy - L0 * 0.25 + 14); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
// rangabhumi: the tournament arena at golden hour (sky, galleries of spectators, banners, sand floor). fy = floor line
export function arena(t, fy = 1180, { crowdA = 1 } = {}) {
  sunsetSky(t);
  for (let tier = 0; tier < 3; tier++) {
    const yy = 640 + tier * 150;
    ctx.fillStyle = ['#6E2A3A', '#7E3444', '#8E3E4C'][tier]; ctx.fillRect(-300, yy, W + 600, 160);
    ctx.fillStyle = C.gold; ctx.fillRect(-300, yy, W + 600, 10);
    ctx.save(); ctx.globalAlpha *= crowdA;
    for (let i = 0; i < 16; i++) { const hx = -60 + i * 80 + (tier % 2) * 40, bob = Math.sin(t * 2 + i * 1.7 + tier) * 3; ell(hx, yy + 100 + bob, 34, 40, ['#3A2236', '#4A2A40', '#2E1C2C'][(i + tier) % 3]); circle(hx, yy + 50 + bob, 22, ['#3A2236', '#4A2A40', '#2E1C2C'][(i + tier) % 3]); }
    ctx.restore();
  }
  for (const px of [-20, 300, 780, 1100]) { ctx.fillStyle = C.palace; ctx.fillRect(px - 20, 440, 40, 220); ctx.fillStyle = C.gold; ctx.fillRect(px - 32, 430, 64, 20); line([[px, 430], [px, 330]], C.goldD, 6); ctx.fillStyle = px < 540 ? C.saffron : C.maroon; ctx.beginPath(); ctx.moveTo(px, 334); ctx.lineTo(px + 70 + Math.sin(t * 3 + px) * 8, 352); ctx.lineTo(px, 372); ctx.fill(); }
  ctx.fillStyle = '#C9965E'; ctx.fillRect(-300, fy, W + 600, H); ctx.fillStyle = '#B6844E'; ctx.fillRect(-300, fy, W + 600, 14);
}
// coiled charioteer's whip (chabuk)
export function chabuk(x, y, s = 1, rot = 0, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#6B3E1E'; rr(-16, 0, 32, 190, 12); ctx.fill(); ctx.fillStyle = C.goldD; ctx.fillRect(-18, 0, 36, 18);
  ctx.strokeStyle = '#3E2614'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(60, -120, 200, -60, 160, 40); ctx.bezierCurveTo(120, 130, 40, 60, 110, -10); ctx.stroke();
  ctx.restore();
}
// a row of spectator silhouettes (front row, shoulders up) at floor y
export function crowd(y, t, { n = 9, x0 = -40, dx = 140, color = '#2A1A28', turn = 0 } = {}) {
  for (let i = 0; i < n; i++) { const hx = x0 + i * dx, bob = Math.sin(t * 2.2 + i * 1.3) * 4, lean = turn * Math.sin(i * 2.1) * 10; ell(hx + lean, y + 40 + bob, 70, 80, color); circle(hx + lean * 1.6, y - 50 + bob, 46, color); }
}
// farm field at dawn (green furrows, sun) for an everyday vignette
export function farm(t, fy = 1000) {
  ctx.fillStyle = '#F2B66D'; ctx.fillRect(-300, -300, W + 600, H + 600); glow(540, fy - 120, 420, '#FFE08A', 0.35); circle(540, fy - 60, 90, '#FFD27A');
  ctx.fillStyle = '#4E8A4A'; ctx.fillRect(-300, fy, W + 600, H); ctx.strokeStyle = '#3E7440'; ctx.lineWidth = 10;
  for (let i = -8; i <= 8; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 40, fy); ctx.lineTo(540 + i * 260, H + 200); ctx.stroke(); }
}
// a building site: brick stacks and a scaffold, dusk
export function site(t, fy = 1000) {
  ctx.fillStyle = '#7E8AA8'; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.fillStyle = '#5E6A88'; ctx.fillRect(-300, fy, W + 600, H);
  ctx.strokeStyle = '#3A3A4A'; ctx.lineWidth = 10; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(140 + i * 260, fy); ctx.lineTo(140 + i * 260, 220); ctx.stroke(); } for (let j = 0; j < 4; j++) { ctx.beginPath(); ctx.moveTo(100, 300 + j * 180); ctx.lineTo(980, 300 + j * 180); ctx.stroke(); }
  for (const [bx, by] of [[160, fy], [880, fy]]) for (let r = 0; r < 5; r++) for (let c = 0; c < 4 - (r > 2 ? 1 : 0); c++) { ctx.fillStyle = (r + c) % 2 ? '#B5533C' : '#A0452F'; ctx.fillRect(bx - 110 + c * 56 + (r % 2) * 28, by - 30 - r * 30, 52, 26); }
}
// city at night behind a small village house (moving from the village to the city)
export function cityNight(t, fy = 1180) {
  skyNight(t, { moon: [860, 260], moonR: 50, band: false });
  for (let i = 0; i < 9; i++) { const bx = -40 + i * 135, bh = 380 + rnd(i * 3.1) * 420; ctx.fillStyle = i % 2 ? '#262E58' : '#20284E'; ctx.fillRect(bx, fy - bh, 120, bh);
    for (let r = 0; r < bh / 60 - 1; r++) for (let c = 0; c < 3; c++) if (rnd(i * 31 + r * 7 + c) > 0.45) { ctx.fillStyle = '#FFD27A'; ctx.fillRect(bx + 14 + c * 36, fy - bh + 30 + r * 60, 20, 26); } }
  ctx.fillStyle = '#1A1E40'; ctx.fillRect(-300, fy, W + 600, H);
}
// a king's mukut on its own (same as hero crown); origin = head centre of a s:1 figure
export function mukut(x, y, s = 1, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-110, -66); ctx.lineTo(-98, -200); ctx.quadraticCurveTo(0, -240, 98, -200); ctx.lineTo(110, -66); ctx.quadraticCurveTo(0, -96, -110, -66); ctx.fill();
  ctx.fillStyle = C.goldD; ctx.beginPath(); ctx.moveTo(-54, -212); ctx.lineTo(0, -290); ctx.lineTo(54, -212); ctx.fill(); ctx.fillRect(-108, -92, 216, 18);
  circle(0, -150, 19, C.red); circle(-58, -140, 9, C.red); circle(58, -140, 9, C.red); circle(0, -272, 9, C.red);
  ctx.restore();
}
// cloth travel bag (jhola) hanging from a hand at (x, y)
export function jhola(x, y, s = 1, color = '#8E5A3A') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#5A3A22'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-50, 40); ctx.quadraticCurveTo(0, -30, 50, 40); ctx.stroke(); ctx.fillStyle = color; rr(-80, 30, 160, 150, 24); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(-80, 90, 160, 14); ctx.restore(); }
// sparkle glint (4-point star)
export function glint(x, y, r, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = '#FFF6D8'; ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill(); ctx.restore(); }

// ───────────────────────── Yashoda / Damodara run (2026-12-10) ─────────────────────────
// Gokul home interior: mud wall with lime border and painted motifs, wooden beam, earthen floor. warm=1 day light, 0 dusk
export function gokulHome(t, fy = 1150, { warm = 1 } = {}) {
  ctx.fillStyle = warm ? '#C98D5A' : '#6E4A3A'; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.fillStyle = warm ? '#B57A4A' : '#5E3E30'; ctx.fillRect(-300, -300, W + 600, 300);
  ctx.fillStyle = '#5A3A22'; ctx.fillRect(-300, 0, W + 600, 46);   // beam
  ctx.fillStyle = '#F2E6CC'; ctx.fillRect(-300, fy - 70, W + 600, 18);   // lime band
  for (let i = 0; i < 12; i++) { const x = -40 + i * 100; ctx.fillStyle = '#F2E6CC'; ctx.beginPath(); ctx.moveTo(x, fy - 52); ctx.lineTo(x + 24, fy - 20); ctx.lineTo(x + 48, fy - 52); ctx.fill(); }
  // window niche with a small diya + a painted mandana motif
  ctx.fillStyle = '#4A2E1E'; rr(780, 300, 200, 260, 100); ctx.fill(); ctx.fillStyle = warm ? '#F6D78E' : '#2A2F5E'; rr(800, 320, 160, 230, 80); ctx.fill();
  if (warm) glow(880, 430, 260, '#FFE6A0', 0.18);
  ctx.save(); ctx.globalAlpha *= 0.55; ctx.strokeStyle = '#F2E6CC'; ctx.lineWidth = 6; for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; ctx.beginPath(); ctx.ellipse(170 + Math.cos(a) * 46, 420 + Math.sin(a) * 46, 26, 12, a, 0, TAU); ctx.stroke(); } circle(170, 420, 16, '#F2E6CC'); ctx.restore();
  ctx.fillStyle = warm ? '#8E5A34' : '#4A3024'; ctx.fillRect(-300, fy, W + 600, H);
  ctx.fillStyle = warm ? '#7E4E2C' : '#3E281E'; for (let i = 0; i < 6; i++) ctx.fillRect(-300, fy + 60 + i * 120, W + 600, 6);
}
// clay chulha (stove) with a milk pot; boil 0..1 = milk rising and spilling over. origin = base centre
export function chulha(x, y, s = 1, t = 0, boil = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  glow(0, -90, 200, '#FF9A3A', 0.2);
  ctx.fillStyle = '#A0603A'; ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(-130, -120); ctx.lineTo(130, -120); ctx.lineTo(150, 0); ctx.fill();
  ctx.fillStyle = '#2A1410'; rr(-60, -90, 120, 90, 40); ctx.fill();
  for (let i = 0; i < 4; i++) { const f = Math.sin(t * 9 + i * 2) * 8; ctx.fillStyle = i % 2 ? C.flame : '#FF8A3A'; ctx.beginPath(); ctx.moveTo(-40 + i * 26, 0); ctx.quadraticCurveTo(-30 + i * 26, -70 - f, -16 + i * 26, 0); ctx.fill(); }
  // pot
  ctx.fillStyle = '#B9C2CC'; ctx.beginPath(); ctx.moveTo(-120, -120); ctx.quadraticCurveTo(-140, -250, -86, -280); ctx.lineTo(86, -280); ctx.quadraticCurveTo(140, -250, 120, -120); ctx.fill();
  ctx.fillStyle = '#8E98A4'; ctx.fillRect(-96, -292, 192, 18);
  const r = boil * 70; ell(0, -292 - r * 0.4, 96 + r * 0.2, 20 + r * 0.25, '#FBF7EE');
  if (boil > 0.4) { const k = (boil - 0.4) / 0.6; ctx.fillStyle = '#FBF7EE'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 90, -300); ctx.quadraticCurveTo(sx * 130, -260, sx * 118, -260 + k * 120); ctx.quadraticCurveTo(sx * 104, -250, sx * 84, -280); ctx.fill(); } steam(0, -330, t, k); }
  ctx.restore();
}
// clay matki (pot of curd/butter). broken 0..1 flies the shards apart and spills white curd. origin = base centre
export function matki(x, y, s = 1, broken = 0, { butter = true } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (broken <= 0) {
    ctx.fillStyle = '#B5583A'; ctx.beginPath(); ctx.ellipse(0, -110, 120, 110, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#9A4630'; ctx.beginPath(); ctx.ellipse(0, -80, 120, 80, 0, 0.1, Math.PI - 0.1); ctx.fill();
    ctx.fillStyle = '#C8734A'; rr(-62, -236, 124, 30, 12); ctx.fill();
    ctx.strokeStyle = '#F2E6CC'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, -110, 96, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    for (let i = -2; i <= 2; i++) circle(i * 34, -120, 6, '#F2E6CC');
    if (butter) { ell(0, -238, 56, 14, '#FBF3D0'); }
  } else {
    const k = eo(clamp(broken));
    ell(0, 0, 60 + k * 170, 14 + k * 30, '#FBF7EE');   // curd spill
    ell(-30 * k, -4, 30 + k * 60, 8 + k * 12, '#F2EEDF');
    const sh = [[-1, -0.6, 0.5], [1, -0.7, -0.6], [-0.6, -1, 1.2], [0.7, -0.9, -1.1], [0, -1.1, 0.3]];
    sh.forEach(([dx, dy, rot], i) => { ctx.save(); ctx.translate(dx * 150 * k, -80 + dy * 60 * k + k * k * 70); ctx.rotate(rot * k * 2); ctx.fillStyle = i % 2 ? '#B5583A' : '#9A4630'; ctx.beginPath(); ctx.moveTo(-40, -30); ctx.lineTo(36, -36); ctx.lineTo(44, 20); ctx.lineTo(-10, 40); ctx.closePath(); ctx.fill(); ctx.restore(); });
  }
  ctx.restore();
}
// a lump of white butter (makhan)
export function makhan(x, y, r = 30) { ell(x, y, r, r * 0.78, '#FBF3D0'); ell(x - r * 0.3, y - r * 0.25, r * 0.35, r * 0.22, '#FFFFFF'); }
// wooden ulukhal (grinding mortar), upright or upturned (seat). origin = base centre
export function ulukhal(x, y, s = 1, { upturned = false } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (upturned) { ctx.translate(0, -300); ctx.scale(1, -1); }
  ctx.fillStyle = '#6E4428'; ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(-80, -120); ctx.quadraticCurveTo(-50, -150, -80, -190); ctx.lineTo(-115, -300); ctx.lineTo(115, -300); ctx.lineTo(80, -190); ctx.quadraticCurveTo(50, -150, 80, -120); ctx.lineTo(110, 0); ctx.fill();
  ctx.fillStyle = '#86542F'; ctx.fillRect(-60, -290, 26, 280);
  ctx.fillStyle = '#5A3620'; ell(0, -300, 115, 26, '#5A3620'); if (!upturned) ell(0, -300, 80, 16, '#2E1C10');
  ctx.strokeStyle = '#4A2C18'; ctx.lineWidth = 6; for (const yy of [-60, -250]) { ctx.beginPath(); ctx.moveTo(-100, yy); ctx.lineTo(100, yy); ctx.stroke(); }
  ctx.restore();
}
// coiled rope (on the floor or in the hand)
export function ropeCoil(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 4; i++) { ctx.strokeStyle = i % 2 ? '#C9A46A' : '#B38A52'; ctx.lineWidth = 16; ctx.beginPath(); ctx.ellipse(0, -i * 10, 70 - i * 6, 26 - i * 2, 0, 0, TAU); ctx.stroke(); } ctx.restore(); }
// rope round a child's waist: cx, cy = waist centre, rx = half width. gap = missing arc at the front (radians, 0 = closed);
// knots = how many joined pieces (small knots along the rope); tail = [x, y] to run a rope to (e.g. the mortar)
export function waistRope(cx, cy, rx, gap = 0, { knots = 0, tail = null, glowA = 0 } = {}) {
  const ry = rx * 0.26;
  if (glowA) glow(cx, cy, rx * 2.4, C.flame, glowA);
  const a0 = Math.PI / 2 + gap / 2, a1 = Math.PI / 2 + TAU - gap / 2;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 24; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, a0, a1); ctx.stroke();
  ctx.strokeStyle = '#D9B57A'; ctx.lineWidth = 15; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, a0, a1); ctx.stroke();
  ctx.strokeStyle = '#B38A52'; ctx.lineWidth = 3; ctx.setLineDash([10, 12]); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, a0, a1); ctx.stroke(); ctx.setLineDash([]);
  for (let k = 0; k < knots; k++) { const a = lerp(a0 + 0.5, a1 - 0.5, (k + 1) / (knots + 1)); if (Math.sin(a) < 0) continue; circle(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 16, '#A8824A'); }
  if (tail) { line([[cx + rx * 0.9, cy + ry * 0.4], [lerp(cx + rx, tail[0], 0.5), Math.max(cy, tail[1]) + 40], tail], '#B38A52', 14); }
  if (gap > 0) for (const a of [a0, a1]) circle(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 12, '#8A6A3A');
}
// thin cane stick (chhadi), from (x, y) along angle rot, length len
export function chhadi(x, y, len = 300, rot = -1.2) { line([[x, y], [x + Math.cos(rot) * len, y + Math.sin(rot) * len]], '#7A4E2E', 12); line([[x, y], [x + Math.cos(rot) * len * 0.5, y + Math.sin(rot) * len * 0.5]], '#8E5E38', 5); }
// a gentle langur monkey sitting (simple, friendly), origin = seat. look -1..1, eat 0..1 = hand to mouth
export function monkey(x, y, s = 1, t = 0, { flip = false, eat = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  ctx.strokeStyle = '#8E8A80'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(60, -20); ctx.quadraticCurveTo(170, -40, 150, -200 + Math.sin(t * 2) * 10); ctx.stroke();   // tail
  ell(0, -90, 80, 100, '#B9B4A8'); ell(0, -70, 50, 70, '#D6D1C4');   // body
  ell(-50, -4, 44, 22, '#9A958A'); ell(50, -4, 44, 22, '#9A958A');   // feet
  line([[-60, -140], [-80, -60], [-30 + eat * 10, -40 - eat * 120]], '#B9B4A8', 30); circle(-30 + eat * 10, -40 - eat * 120, 16, '#3A2E2A');
  if (eat > 0.5) makhan(-20, -160 - (eat - 0.5) * 20, 16);
  ell(0, -220, 74, 70, '#C9C4B8');   // head fur
  ell(0, -208, 48, 46, '#2E2622');   // black langur face
  circle(-16, -218, 7, '#F6F1E4'); circle(16, -218, 7, '#F6F1E4'); circle(-16, -217, 3.5, '#120B08'); circle(16, -217, 3.5, '#120B08');
  ctx.strokeStyle = '#6A5E58'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -192, 12, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.restore();
}
// sweat drops on a face (fx, fy = forehead centre in screen px, k = scale)
export function sweat(fx, fy, k = 1, t = 0, a = 1) { ctx.save(); ctx.globalAlpha *= a; for (const [dx, dy, p] of [[-112, -40, 0], [112, -30, 0.4], [-40, -70, 0.7]]) { const yy = fy + (dy + ((t * 0.6 + p) % 1) * 40) * k; ctx.fillStyle = '#CFEAF6'; ctx.beginPath(); ctx.moveTo(fx + dx * k, yy - 18 * k); ctx.quadraticCurveTo(fx + dx * k - 10 * k, yy, fx + dx * k, yy + 6 * k); ctx.quadraticCurveTo(fx + dx * k + 10 * k, yy, fx + dx * k, yy - 18 * k); ctx.fill(); } ctx.restore(); }
// white jasmine flowers falling from hair (start x, y), p 0..1 progress
export function fallingFlowers(x, y, t, a = 1, n = 6) { ctx.save(); for (let i = 0; i < n; i++) { const p = (t * 0.35 + i / n) % 1; ctx.globalAlpha = a * Math.sin(p * Math.PI); const fx = x + Math.sin(p * 5 + i) * 40 + i * 6, fy = y + p * 520; for (let k = 0; k < 5; k++) { const ang = k / 5 * TAU + t; ell(fx + Math.cos(ang) * 9, fy + Math.sin(ang) * 9, 8, 5, '#F6F1E4', ang); } circle(fx, fy, 4, C.flame); } ctx.restore(); }
// the cosmos (for "जिन्हें संसार नहीं बाँध सकता"): deep sky, slow galaxy swirl, planets on rings
export function cosmos(t, cx = 540, cy = 700) {
  ctx.fillStyle = '#0B0F2A'; ctx.fillRect(-300, -300, W + 600, H + 600);
  stars(t, 120, -200, 1900, 7);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(t * 0.05);
  for (let k = 0; k < 3; k++) { ctx.save(); ctx.rotate(k * TAU / 3); ctx.globalAlpha = 0.16; ctx.fillStyle = k % 2 ? '#7A6AD8' : '#E9B949'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(300, -60, 520, 140); ctx.quadraticCurveTo(260, 40, 0, 0); ctx.fill(); ctx.restore(); }
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.3; ctx.strokeStyle = C.gold; ctx.lineWidth = 3; for (const r of [260, 380, 500]) { ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.34, -0.2, 0, TAU); ctx.stroke(); } ctx.restore();
  [[260, '#E58F7A', 26, 0.3], [380, '#4FB0C6', 34, 1.7], [500, '#E9B949', 22, 3.6]].forEach(([r, c, pr, ph]) => { const a = ph + t * 0.25; const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r * 0.34; const rx = px - cx, ry = py - cy; const rot = -0.2; circle(cx + rx * Math.cos(rot) - ry * Math.sin(rot), cy + rx * Math.sin(rot) + ry * Math.cos(rot), pr, c); });
}

// ───────────── added 2026-12-11 (Bharata / paduka run) ─────────────
// Shri Ram's paduka: a pair of wooden sandals with gold rims and toe knobs (Valmiki: "hema-bhushite", gold-adorned).
// origin = centre of the pair, toes up; s:1 ≈ 250 wide x 230 tall. glowA = soft devotional glow behind.
export function paduka(x, y, s = 1, { a = 1, glowA = 0.2, rot = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  if (glowA) glow(0, 0, 260, C.flame, glowA);
  for (const sx of [-1, 1]) {
    ctx.save(); ctx.translate(sx * 62, 0); ctx.rotate(sx * 0.06);
    const sole = (w, h, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, -h); ctx.bezierCurveTo(w, -h, w * 1.05, -h * 0.25, w * 0.72, 0); ctx.bezierCurveTo(w * 0.62, h * 0.4, w * 1.0, h * 0.95, 0, h); ctx.bezierCurveTo(-w * 1.0, h * 0.95, -w * 0.62, h * 0.4, -w * 0.72, 0); ctx.bezierCurveTo(-w * 1.05, -h * 0.25, -w, -h, 0, -h); ctx.fill(); };
    ell(0, 12, 54, 118, 'rgba(10,6,14,0.35)');
    sole(52, 116, C.goldD); sole(44, 106, '#9A5E32'); sole(36, 96, '#B9773F');
    ctx.strokeStyle = C.gold; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, 40, 22, 40, 0, 0, TAU); ctx.stroke();   // heel inlay
    circle(0, -58, 15, C.goldD); circle(0, -60, 11, C.gold); circle(-3, -63, 4, '#FFF3C4');   // toe knob (khunti)
    ctx.restore();
  }
  ctx.restore();
}
// royal white umbrella (chhatra) canopy with gold scallops and finial. origin = top of its pole; s:1 ≈ 360 wide
export function chhatra(x, y, s = 1, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#F6F1E4'; ctx.beginPath(); ctx.moveTo(-180, 40); ctx.quadraticCurveTo(-170, -110, 0, -130); ctx.quadraticCurveTo(170, -110, 180, 40); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#E6DDC6'; ctx.beginPath(); ctx.moveTo(0, -130); ctx.quadraticCurveTo(60, -100, 70, 40); ctx.lineTo(0, 40); ctx.fill();
  for (let i = 0; i < 9; i++) { const sx = -180 + i * 45; ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(sx + 22.5, 40, 22.5, 0, Math.PI); ctx.fill(); circle(sx + 22.5, 66, 6, C.red); }
  ctx.fillStyle = C.gold; ctx.fillRect(-182, 30, 364, 14);
  circle(0, -140, 16, C.gold); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-8, -150); ctx.lineTo(0, -190); ctx.lineTo(8, -150); ctx.fill();
  ctx.restore();
}
// a steel plate of laddoos (mithai kept aside). origin = plate centre; s:1 ≈ 220 wide
export function mithai(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, 10, 112, 30, '#9AA3AE'); ell(0, 4, 112, 30, '#C9CED6'); ell(0, 4, 86, 20, '#B9C2CC');
  for (const [lx, ly] of [[-52, -14], [0, -14], [52, -14], [-26, -52], [26, -52], [0, -90]]) { circle(lx, ly, 30, '#E8952F'); circle(lx - 8, ly - 9, 9, '#F7C26B'); for (let k = 0; k < 4; k++) circle(lx + Math.cos(k * 1.7) * 16, ly + Math.sin(k * 1.7) * 16, 2.6, '#C9711E'); }
  ctx.restore();
}
// simple wooden dining chair, front view. origin = seat centre; s:1 ≈ 220 wide, back to -300, legs to +260
export function chair(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#6E4226'; ctx.fillRect(-100, -300, 26, 300); ctx.fillRect(74, -300, 26, 300); rr(-110, -320, 220, 40, 14); ctx.fill(); ctx.fillRect(-90, -200, 180, 22);
  ctx.fillStyle = '#5A3420'; ctx.fillRect(-100, 20, 24, 240); ctx.fillRect(76, 20, 24, 240);
  ctx.fillStyle = '#8A5634'; rr(-120, -10, 240, 40, 12); ctx.fill(); ctx.fillStyle = C.maroon; rr(-104, -26, 208, 26, 10); ctx.fill();
  ctx.restore();
}

// ───────────── added 2026-12-12 (Arjuna / Gita run) ─────────────
// Gandiva alone: Arjuna's bow (curved wood, gold grip, cream string). origin = grip, rot 0 = upright with the belly to the left
export function gandiva(x, y, s = 1, rot = 0, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  const R = 300, bx = 210, a0 = Math.PI - 0.95, a1 = Math.PI + 0.95;
  ctx.strokeStyle = C.cream; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(bx + Math.cos(a0) * R, Math.sin(a0) * R); ctx.lineTo(bx + Math.cos(a1) * R, Math.sin(a1) * R); ctx.stroke();
  ctx.lineCap = 'round'; ctx.strokeStyle = '#6B3E1E'; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(bx, 0, R, a0, a1); ctx.stroke();
  ctx.strokeStyle = C.gold; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(bx, 0, R, Math.PI - 0.1, Math.PI + 0.1); ctx.stroke();
  for (const an of [a0 + 0.05, a1 - 0.05]) circle(bx + Math.cos(an) * R, Math.sin(an) * R, 12, C.gold);
  ctx.restore();
}
// Hanuman emblem for the kapidhvaja (Arjuna's banner, Gita 1.20): dignified sindoor-orange face with gold mukut
export function hanumanEmblem(x, y, r = 40) {
  circle(x, y, r * 1.18, C.gold); circle(x, y, r * 1.08, '#E0562E');
  ell(x, y + r * 0.42, r * 0.62, r * 0.45, '#F3B07A');
  circle(x - r * 0.34, y - r * 0.1, r * 0.13, '#120B08'); circle(x + r * 0.34, y - r * 0.1, r * 0.13, '#120B08');
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(x - r * 0.6, y - r * 0.62); ctx.lineTo(x - r * 0.4, y - r * 1.1); ctx.lineTo(x, y - r * 1.3); ctx.lineTo(x + r * 0.4, y - r * 1.1); ctx.lineTo(x + r * 0.6, y - r * 0.62); ctx.fill();
  ctx.fillStyle = C.red; ctx.fillRect(x - r * 0.05, y - r * 0.55, r * 0.1, r * 0.3);
}
// a white horse in side view facing right. origin = ground under the body centre. trot = phase
export function horse(x, y, s = 1, t = 0, { trot = 0, shade = 0, toss = 0 } = {}) {
  const body = shade ? '#D8D4CC' : '#F4F1EA', dark = shade ? '#BDB8AE' : '#DAD5CB', mane = shade ? '#B9B3A6' : '#CFC8BA';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const legs = [[-120, 0], [-90, 1.6], [110, 3.1], [140, 4.7]];
  for (const [lx, p] of legs) { const sw = Math.sin(trot + p) * 18; line([[lx, -220], [lx + sw * 0.5, -110], [lx + sw, -12]], dark, 30); ell(lx + sw, -8, 22, 10, '#5A4A3A'); }
  ctx.strokeStyle = mane; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-160, -280); ctx.quadraticCurveTo(-240, -230 + Math.sin(t * 3) * 10, -220, -120); ctx.stroke();   // tail
  ell(0, -270, 175, 82, body);
  ctx.save(); ctx.translate(130, -300); ctx.rotate(-0.15 + toss * Math.sin(t * 2.4) * 0.05);
  ctx.fillStyle = body; ctx.beginPath(); ctx.moveTo(-40, 40); ctx.lineTo(10, -170); ctx.lineTo(90, -180); ctx.lineTo(60, 30); ctx.fill();   // neck
  ctx.save(); ctx.translate(90, -175); ctx.rotate(0.55); ell(40, 0, 78, 36, body); ell(100, 10, 22, 20, dark); ctx.restore();   // head + muzzle
  ctx.fillStyle = body; ctx.beginPath(); ctx.moveTo(40, -200); ctx.lineTo(48, -250); ctx.lineTo(66, -205); ctx.fill();   // ear
  circle(110, -165, 7, '#2A1E1A');
  ctx.fillStyle = mane; ctx.beginPath(); ctx.moveTo(-30, 30); ctx.quadraticCurveTo(-30, -100, 30, -200); ctx.lineTo(10, -170); ctx.quadraticCurveTo(-10, -80, -40, 40); ctx.fill();   // mane
  line([[0, -60], [70, -40]], C.gold, 12); line([[60, -150], [150, -130]], C.gold, 8);   // harness
  ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(30, -205); ctx.quadraticCurveTo(10, -270, 40, -300); ctx.quadraticCurveTo(52, -250, 50, -205); ctx.fill();   // plume
  ctx.restore();
  ctx.fillStyle = C.maroon; ctx.beginPath(); ctx.ellipse(-10, -320, 80, 26, 0, Math.PI, TAU); ctx.fill(); ctx.fillStyle = C.gold; ctx.fillRect(-90, -324, 160, 10);   // saddle cloth
  ctx.restore();
}
// Arjuna's chariot in side view (horses to the right). origin = ground under the wheel. riders(deckY) draws the people
// standing on the deck (local coords, deck floor at deckY); the carved side panel then hides their legs.
// opts: horses (count, 0 = none), flag (kapidhvaja), wheelRot, trot, panelA
export function chariot(x, y, s = 1, t = 0, { riders = null, horses = 4, flag = true, wheelRot = 0, trot = 0, flagA = 1 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const deckY = -300;
  if (flag) {
    ctx.save(); ctx.globalAlpha *= flagA;
    line([[-250, deckY - 120], [-250, -1180]], '#6B3E1E', 16); circle(-250, -1186, 14, C.gold);
    const wv = Math.sin(t * 3.2) * 14;
    ctx.fillStyle = C.saffron; ctx.beginPath(); ctx.moveTo(-250, -1170); ctx.quadraticCurveTo(-120, -1150 + wv, 10, -1090 + wv * 0.6); ctx.quadraticCurveTo(-120, -1040 - wv * 0.4, -250, -980); ctx.fill();
    hanumanEmblem(-150, -1075, 40);
    ctx.restore();
  }
  for (let i = horses - 1; i >= 0; i--) horse(560 + i * 44, -i * 16, 0.95, t, { trot: trot + i * 0.9, shade: i % 2 });
  if (horses) { ctx.strokeStyle = '#6B3E1E'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(200, deckY - 20); ctx.quadraticCurveTo(420, deckY - 60, 620, deckY - 30); ctx.stroke(); line([[600, deckY - 90], [640, deckY + 20]], C.goldD, 16); }
  // rear post + chhatri canopy rail
  ctx.fillStyle = C.maroonD; rr(-300, deckY - 30, 540, 50, 12); ctx.fill();   // deck floor
  if (riders) riders(deckY);
  // carved side panel
  ctx.fillStyle = C.maroon; ctx.beginPath(); ctx.moveTo(-300, deckY + 20); ctx.lineTo(-300, deckY - 150); ctx.quadraticCurveTo(-60, deckY - 190, 240, deckY - 120); ctx.lineTo(240, deckY + 20); ctx.fill();
  ctx.strokeStyle = C.gold; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-300, deckY - 150); ctx.quadraticCurveTo(-60, deckY - 190, 240, deckY - 120); ctx.stroke();
  ctx.fillStyle = C.gold; ctx.fillRect(-300, deckY + 8, 540, 14);
  for (let i = 0; i < 6; i++) { const px = -250 + i * 90; circle(px, deckY - 70, 20, C.gold); circle(px, deckY - 70, 9, C.red); }
  for (const px of [-300, 240]) { ctx.fillStyle = C.gold; rr(px - 14, deckY - 200, 28, 210, 8); ctx.fill(); circle(px, deckY - 210, 20, C.gold); }
  // wheel
  ctx.save(); ctx.translate(-30, -165); ctx.rotate(wheelRot);
  ctx.strokeStyle = '#5A3218'; ctx.lineWidth = 30; ctx.beginPath(); ctx.arc(0, 0, 150, 0, TAU); ctx.stroke();
  ctx.strokeStyle = C.gold; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, 166, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 134, 0, TAU); ctx.stroke();
  for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; line([[Math.cos(an) * 30, Math.sin(an) * 30], [Math.cos(an) * 136, Math.sin(an) * 136]], '#7A4A26', 12); }
  circle(0, 0, 38, C.gold); circle(0, 0, 16, C.goldD);
  ctx.restore();
  ctx.restore();
}
// distant army on the horizon: rows of warriors with spears and pennants. dir 1 faces right, -1 left
export function armyRow(x0, x1, y, t, { color = '#3A2440', h = 90, flags = C.maroon, step = 46, seed = 1, spears = true } = {}) {
  for (let x = x0, i = 0; x < x1; x += step, i++) {
    const bob = Math.sin(t * 1.6 + i * 0.9 + seed) * 2, hh = h * (0.9 + rnd(i * 3 + seed) * 0.2);
    ctx.fillStyle = color; rr(x - h * 0.22, y - hh * 0.75 + bob, h * 0.44, hh * 0.75, h * 0.15); ctx.fill(); circle(x, y - hh * 0.86 + bob, h * 0.16, color);
    if (spears && i % 2 === 0) line([[x + h * 0.25, y - hh * 0.3], [x + h * 0.32, y - hh * 1.7]], color, Math.max(3, h * 0.05));
    if (i % 5 === 2) { line([[x - h * 0.1, y - hh], [x - h * 0.1, y - hh * 2.4]], color, Math.max(3, h * 0.05)); ctx.fillStyle = flags; ctx.beginPath(); ctx.moveTo(x - h * 0.1, y - hh * 2.4); ctx.lineTo(x + h * 0.6 + Math.sin(t * 3 + i) * h * 0.06, y - hh * 2.25); ctx.lineTo(x - h * 0.1, y - hh * 2.05); ctx.fill(); }
  }
}
// Kurukshetra at dawn: banded sky, low sun, dusty plain, two armies on the horizon (Pandava saffron flags left, Kaurava maroon right)
export function kurukshetra(t, fy = 1120, { armiesA = 1, sun = true, dust = 0.5 } = {}) {
  const bands = ['#3B2F5C', '#5E3A64', '#8E4A5E', '#C26452', '#E08A55', '#F2B66D'];
  bands.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-300, -300 + i * 170 + (i ? 260 : 0), W + 600, 2400); });
  if (sun) { glow(540, fy - 40, 480, '#FFD98A', 0.22); circle(540, fy - 30, 120, '#FBD38A'); }
  ctx.save(); ctx.globalAlpha *= armiesA;
  armyRow(-120, 470, fy - 10, t, { color: '#4A2A44', h: 70, flags: C.saffron, seed: 2 });
  armyRow(620, 1220, fy - 10, t, { color: '#4A2A44', h: 70, flags: C.maroon, seed: 5 });
  ctx.restore();
  ctx.fillStyle = '#A8744E'; ctx.fillRect(-300, fy, W + 600, H); ctx.fillStyle = '#946344'; ctx.fillRect(-300, fy, W + 600, 16);
  for (let i = 0; i < 14; i++) ell(rnd(i * 7) * W, fy + 80 + rnd(i * 3) * 500, 60 + rnd(i) * 70, 10, '#946344');
  if (dust) glow(540, fy, 900, '#F2C99A', 0.12 * dust);
}
// a study desk at night: desk, lamp with a warm cone, books, open notebook (origin = desk top centre)
export function studyDesk(x, y, s = 1, t = 0, { lamp = 1 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (lamp) { ctx.save(); ctx.globalAlpha *= 0.16 * lamp; ctx.fillStyle = '#FFE3A0'; ctx.beginPath(); ctx.moveTo(-250, -330); ctx.lineTo(-460, 0); ctx.lineTo(60, 0); ctx.lineTo(-170, -330); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = '#7A4E2E'; rr(-480, 0, 960, 36, 8); ctx.fill(); ctx.fillStyle = '#5E3A22'; ctx.fillRect(-450, 36, 30, 300); ctx.fillRect(420, 36, 30, 300); ctx.fillRect(140, 36, 280, 150);
  ctx.fillStyle = '#4A4A5A'; rr(-300, -12, 120, 14, 6); ctx.fill(); line([[-240, -12], [-300, -200], [-210, -330]], '#4A4A5A', 14);
  ctx.fillStyle = C.saffronD; ctx.beginPath(); ctx.moveTo(-260, -360); ctx.lineTo(-150, -340); ctx.lineTo(-170, -290); ctx.lineTo(-250, -305); ctx.fill(); if (lamp) circle(-208, -308, 10, '#FFF3C4');
  books(260, 0, 0.9); ctx.save(); ctx.translate(250, -100); books(0, 0, 0.75); ctx.restore();
  ctx.fillStyle = '#F6F1E4'; ctx.beginPath(); ctx.moveTo(-80, -4); ctx.lineTo(0, -16); ctx.lineTo(80, -4); ctx.lineTo(80, 0); ctx.lineTo(-80, 0); ctx.fill();
  ctx.fillStyle = '#F6F1E4'; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(-110, -30); ctx.lineTo(0, -22); ctx.lineTo(110, -30); ctx.lineTo(120, 0); ctx.fill(); line([[0, -22], [0, 0]], '#C8C0B0', 3);
  for (let i = 0; i < 4; i++) { line([[-96, -22 + i * 5], [-16, -16 + i * 5]], '#9EB2D0', 2); line([[16, -16 + i * 5], [96, -22 + i * 5]], '#9EB2D0', 2); }
  ctx.restore();
}
// a ripe mango (the "fruit" of action): flat, with leaf
export function mango(x, y, s = 1, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = '#F2A33A'; ctx.beginPath(); ctx.moveTo(0, -80); ctx.bezierCurveTo(80, -80, 90, 40, 20, 80); ctx.bezierCurveTo(-40, 100, -80, 30, -60, -30); ctx.bezierCurveTo(-50, -60, -30, -80, 0, -80); ctx.fill();
  ctx.fillStyle = '#E8875B'; ctx.beginPath(); ctx.moveTo(30, -60); ctx.bezierCurveTo(80, -40, 70, 40, 20, 70); ctx.bezierCurveTo(50, 30, 50, -20, 30, -60); ctx.fill();
  line([[0, -80], [6, -104]], '#5A3A1E', 8); ctx.fillStyle = C.green; ctx.beginPath(); ctx.moveTo(6, -100); ctx.quadraticCurveTo(60, -140, 100, -104); ctx.quadraticCurveTo(50, -84, 6, -100); ctx.fill();
  ctx.restore();
}

// ───────────── added 2026-12-13 (Bhishma's vow run) ─────────────
// yamunaDusk(t, fy, {sun}): the Yamuna at dusk: banded sky, low sun, far bank trees, river with ripples + sun path, near bank + reeds.
//   fy = near-bank line (figures stand with feet ~fy+150). sun 0..1 (0 = after sunset, sky dims to indigo).
export function yamunaDusk(t, fy = 1150, { sun = 1, reeds = true } = {}) {
  const day = ['#3B2F5C', '#6B3A64', '#A94F5E', '#D9725A', '#E8875B', '#F2B66D'], eve = ['#141A3C', '#1E2650', '#2B3570', '#3B2F5C', '#4A3A6A', '#5A4472'];
  const bands = sun > 0.5 ? day : eve;
  bands.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-300, -300 + i * 150 + (i ? 200 : 0), W + 600, 2400); });
  if (sun > 0.5) { glow(760, 760, 380, '#FFD98A', 0.22); circle(760, 760, 105, '#FBD38A'); }
  else { stars(t, 50, -100, 700, 5); glow(820, 300, 200, C.moon, 0.12); circle(820, 300, 60, C.moon); }
  const ry = 840;   // far bank / river top
  for (let i = 0; i < 12; i++) tree(-80 + i * 110 + rnd(i * 2.1) * 40, ry + 10, 180 + rnd(i + 3) * 120, sun > 0.5 ? '#4A2E4A' : '#18203E', t);
  ctx.fillStyle = sun > 0.5 ? '#4A2E4A' : '#18203E'; ctx.fillRect(-300, ry - 6, W + 600, 24);
  ctx.fillStyle = sun > 0.5 ? '#6A4C78' : '#1E2A55'; ctx.fillRect(-300, ry + 18, W + 600, fy - ry);   // river
  ctx.fillStyle = sun > 0.5 ? '#7E5C86' : '#263468'; ctx.fillRect(-300, ry + 18 + (fy - ry) * 0.5, W + 600, (fy - ry) * 0.5);
  ctx.save();
  for (let i = 0; i < 9; i++) {   // sun path on the water
    const yy = ry + 40 + i * ((fy - ry - 60) / 9), w = 60 + i * 22 + Math.sin(t * 2 + i) * 14;
    ctx.globalAlpha = (sun > 0.5 ? 0.55 : 0.25) * (1 - i / 12); ctx.fillStyle = sun > 0.5 ? '#FBD38A' : C.moon; rr((sun > 0.5 ? 760 : 820) - w / 2 + Math.sin(t * 1.5 + i * 2) * 10, yy, w, 8, 4); ctx.fill();
  }
  ctx.globalAlpha = 0.35; for (let i = 0; i < 14; i++) { const xx = ((rnd(i * 4.3) * W + t * 18 * (0.5 + rnd(i))) % (W + 200)) - 100, yy = ry + 40 + rnd(i * 7.7) * (fy - ry - 60); line([[xx, yy], [xx + 50 + rnd(i) * 40, yy]], '#C9B8E0', 4); }
  ctx.restore();
  ctx.fillStyle = sun > 0.5 ? '#5A3A3A' : '#1C1E36'; ctx.beginPath(); ctx.moveTo(-300, fy + 20); ctx.quadraticCurveTo(540, fy - 30, W + 300, fy + 20); ctx.lineTo(W + 300, H + 300); ctx.lineTo(-300, H + 300); ctx.fill();   // near bank
  ctx.fillStyle = sun > 0.5 ? '#4A2E30' : '#15162A'; ctx.fillRect(-300, fy + 200, W + 600, H);
  if (reeds) { ctx.save(); for (let i = 0; i < 26; i++) { const xx = -40 + i * 45 + rnd(i * 9) * 20; if (xx > 200 && xx < 880) continue; const h = 90 + rnd(i * 3) * 110, sw = Math.sin(t * 1.2 + i) * 8; line([[xx, fy + 40], [xx + sw, fy + 40 - h]], sun > 0.5 ? '#3A2A2A' : '#101428', 7); ell(xx + sw, fy + 40 - h, 7, 22, sun > 0.5 ? '#7A4E3A' : '#1A2040'); } ctx.restore(); }
}
// nauka(x, y, s, t, {oar}): small wooden ferry boat in side view, bobbing; origin = waterline centre. s:1 ≈ 560 wide
export function nauka(x, y, s = 1, t = 0, { oar = true } = {}) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 1.6) * 5 * s); ctx.rotate(Math.sin(t * 1.3) * 0.02); ctx.scale(s, s);
  if (oar) { line([[120, -80], [260, 80]], '#6B4423', 12); ell(262, 86, 18, 42, '#7A4E2E', -0.6); }
  ctx.fillStyle = '#6B4423'; ctx.beginPath(); ctx.moveTo(-290, -70); ctx.quadraticCurveTo(-240, 40, 0, 46); ctx.quadraticCurveTo(240, 40, 290, -70); ctx.quadraticCurveTo(0, -20, -290, -70); ctx.fill();
  ctx.fillStyle = '#8E5E38'; ctx.beginPath(); ctx.moveTo(-270, -62); ctx.quadraticCurveTo(0, -14, 270, -62); ctx.quadraticCurveTo(0, -36, -270, -62); ctx.fill();
  ctx.strokeStyle = '#5A3A1E'; ctx.lineWidth = 4; for (const k of [-0.5, 0, 0.5]) { ctx.beginPath(); ctx.moveTo(k * 400 - 10, -30); ctx.lineTo(k * 400 - 6, 36); ctx.stroke(); }
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(-286, -74, 9, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(286, -74, 9, 0, TAU); ctx.fill();
  ctx.globalAlpha = 0.3; ell(0, 52, 300, 10, '#2A1E3A'); ctx.restore();
}
// jaal(x, y, s): fisherman's net hung to dry between two poles. origin = ground centre
export function jaal(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line([[-160, 0], [-160, -300]], '#5A3A1E', 12); line([[160, 0], [160, -300]], '#5A3A1E', 12);
  ctx.strokeStyle = '#C9B78E'; ctx.lineWidth = 3; ctx.globalAlpha = 0.85;
  for (let i = 0; i <= 8; i++) { const xx = -160 + i * 40; ctx.beginPath(); ctx.moveTo(xx, -290); ctx.quadraticCurveTo(xx + 6, -150, xx - 4 + (i - 4) * 4, -40); ctx.stroke(); }
  for (let j = 0; j < 7; j++) { const yy = -290 + j * 40; ctx.beginPath(); ctx.moveTo(-160, yy); ctx.quadraticCurveTo(0, yy + 30 + j * 3, 160, yy); ctx.stroke(); }
  ctx.globalAlpha = 1; for (let i = 0; i < 6; i++) circle(-150 + i * 60, -36 + Math.abs(i - 2.5) * 4, 8, '#8E98A4');
  ctx.restore();
}

// ───────────── added 2026-12-14 (Rantideva run) ─────────────
// friendly street dog, side view facing right (flip = left). origin = feet line centre. wag 0..1, eat 0..1 lowers the head
export function dog(x, y, s = 1, t = 0, { flip = false, color = '#C8925A', dark = '#A2703F', wag = 1, eat = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  const w = Math.sin(t * 9) * 0.5 * wag;
  ctx.save(); ctx.translate(-120, -150); ctx.rotate(-0.9 + w); ctx.fillStyle = dark; rr(-10, -70, 22, 80, 11); ctx.fill(); ctx.restore();   // tail
  for (const lx of [-95, -60, 60, 95]) { ctx.fillStyle = lx === -60 || lx === 95 ? dark : color; rr(lx - 13, -120, 26, 120, 10); ctx.fill(); }
  ell(0, -150, 135, 58, color); ell(10, -128, 100, 30, '#E3B98A');
  ctx.save(); ctx.translate(110, -180); ctx.rotate(eat * 0.9);
  ctx.fillStyle = color; rr(-20, -40, 50, 80, 20); ctx.fill();
  ell(40, -50, 56, 44, color); ell(92, -38, 34, 22, '#E3B98A'); circle(122, -44, 10, '#2A1A14');
  ctx.fillStyle = dark; ctx.beginPath(); ctx.moveTo(10, -80); ctx.quadraticCurveTo(0, -20, 26, -16); ctx.quadraticCurveTo(40, -60, 30, -86); ctx.fill();   // ear
  circle(52, -62, 8, '#2A1A14'); circle(54, -64, 3, '#FFFFFF');
  ctx.restore(); ctx.restore();
}
// roti (flatbread), origin = centre
export function roti(x, y, s = 1, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ell(0, 0, 70, 24, '#D9A35E'); ell(0, -3, 62, 19, '#EBC27E'); for (const [dx, dy, r] of [[-26, -4, 8], [18, -8, 6], [30, 2, 7], [-6, 4, 5]]) ell(dx, dy, r * 1.4, r * 0.6, '#B97C3E'); ctx.restore(); }
// pattal (leaf plate), origin = centre; food 0..1 (kheer + a little rice)
export function pattal(x, y, s = 1, food = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, 6, 120, 34, '#3E6B3A'); ell(0, 0, 118, 32, '#5E9A4E'); ctx.strokeStyle = '#4C8240'; ctx.lineWidth = 3; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 110, Math.sin(a) * 28); ctx.stroke(); }
  if (food > 0) { ctx.globalAlpha *= food; ell(-22, -8, 52, 16, '#F6EBD2'); ell(-30, -12, 26, 7, '#FFF8E8'); ell(46, -6, 34, 12, '#F2D9A0'); circle(-14, -14, 4, '#7DA453'); }
  ctx.restore();
}
// katori of kheer (ghee-milk food), origin = base centre
export function kheer(x, y, s = 1, steamT = null) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = C.goldD; ctx.beginPath(); ctx.moveTo(-70, -50); ctx.quadraticCurveTo(-60, 0, 0, 0); ctx.quadraticCurveTo(60, 0, 70, -50); ctx.fill(); ell(0, -50, 70, 16, C.gold); ell(0, -50, 58, 11, '#F7EEDA'); circle(-14, -52, 4, '#C9A04E'); circle(16, -50, 3, '#7DA453'); ctx.restore(); if (steamT != null) steam(x, y - 60 * s, steamT, 0.6); }
// lota (brass water pot), origin = base centre; water 0..1 shows a little water at the mouth; tilt in radians (pour)
export function lota(x, y, s = 1, { tilt = 0, water = 0, pour = 0, t = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s);
  ell(0, -60, 70, 62, C.goldD); ell(-12, -68, 50, 44, C.gold); ctx.fillStyle = C.goldD; rr(-28, -150, 56, 40, 8); ctx.fill(); ell(0, -150, 44, 12, C.gold); ell(0, -150, 30, 7, water ? '#6FB6D9' : '#7A5A1E');
  circle(-26, -80, 10, '#FFF3C4');
  ctx.restore();
  if (pour > 0) {   // stream from the mouth falling down
    const mx = x + Math.sin(tilt) * 150 * s, my = y - Math.cos(tilt) * 150 * s;
    ctx.save(); ctx.globalAlpha *= pour; ctx.strokeStyle = '#9FD4EE'; ctx.lineWidth = 12 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(mx, my); ctx.quadraticCurveTo(mx + 40 * s, my + 30 * s, mx + 50 * s, my + 220 * s); ctx.stroke();
    for (let i = 0; i < 4; i++) { const p = (t * 2 + i / 4) % 1; circle(mx + 50 * s + Math.sin(i * 3) * 12, my + 220 * s + p * 40, 6 * s, '#BFE3F2'); }
    ctx.restore();
  }
}
// a guest revealed as a deity: a soft golden form of light (no specific iconography), origin = chest centre
export function lightForm(x, y, s = 1, t = 0, a = 1, color = '#FFE7A0') {
  ctx.save(); ctx.globalAlpha *= a; glow(x, y - 120 * s, 520 * s, C.flame, 0.22, 6);
  const hy = y - 330 * s;
  ctx.save(); ctx.translate(x, hy); ctx.rotate(t * 0.2); for (let i = 0; i < 24; i++) { const an = i / 24 * TAU; line([[Math.cos(an) * 160 * s, Math.sin(an) * 160 * s], [Math.cos(an) * 200 * s, Math.sin(an) * 200 * s]], 'rgba(255,215,120,0.5)', 6 * s); } ctx.restore();
  ctx.strokeStyle = 'rgba(255,230,160,0.8)'; ctx.lineWidth = 8 * s; ctx.beginPath(); ctx.arc(x, hy, 145 * s, 0, TAU); ctx.stroke();   // halo ring
  // lotus seat
  for (let i = -3; i <= 3; i++) { ctx.fillStyle = i % 2 ? '#F2A6B4' : '#F7C3CC'; ctx.beginPath(); ctx.ellipse(x + i * 58 * s, y + 560 * s, 44 * s, 90 * s, i * 0.22, 0, TAU); ctx.fill(); }
  // robed body: head, neck, rounded shoulders, arms folded in namaste, flared robe
  ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x - 40 * s, hy + 90 * s); ctx.lineTo(x - 60 * s, y - 175 * s);
  ctx.quadraticCurveTo(x - 185 * s, y - 165 * s, x - 190 * s, y - 40 * s); ctx.quadraticCurveTo(x - 200 * s, y + 300 * s, x - 230 * s, y + 540 * s);
  ctx.lineTo(x + 230 * s, y + 540 * s); ctx.quadraticCurveTo(x + 200 * s, y + 300 * s, x + 190 * s, y - 40 * s); ctx.quadraticCurveTo(x + 185 * s, y - 165 * s, x + 60 * s, y - 175 * s);
  ctx.lineTo(x + 40 * s, hy + 90 * s); ctx.fill();
  circle(x, hy, 100 * s, color);

  ctx.restore();
}
// clay bowl (kulhad-like), origin = centre of the rim; water 0..1
export function bowl(x, y, s = 1, water = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#A0522D'; ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(-60, 70, 0, 72); ctx.quadraticCurveTo(60, 70, 70, 0); ctx.fill(); ell(0, 0, 70, 16, '#B8683E'); ell(0, 0, 58, 11, water ? '#6FB6D9' : '#5E2E18'); ctx.restore(); }
// many small diyas lighting up one by one across a dark ground (sorrow lifting). k 0..1
export function diyaField(t, k = 1, y0 = 1060, n = 22) { for (let i = 0; i < n; i++) { const x = 60 + rnd(i * 4.1) * 960, y = y0 + rnd(i * 7.7) * 170, at = rnd(i * 2.3) * 0.85; if (k > at) diya(x, y, 0.42 + rnd(i) * 0.15, t + i, clamp((k - at) * 6)); } }


// ───────────── added 2026-12-15 (Bhagiratha / Ganga's descent run) ─────────────
// himalaya(t, fy, {dawn, snowA}): layered snowy peaks under a night (dawn 0) or dawn (dawn 1) sky. fy = ground line.
export function himalaya(t, fy = 1150, { dawn = 0, starsA = 1, moon = [820, 260] } = {}) {
  if (dawn > 0.5) { ['#3B2F5C', '#6B3A64', '#A94F5E', '#D9725A', '#F2B66D'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-300, -300 + i * 190 + (i ? 120 : 0), W + 600, 2400); }); glow(540, 820, 360, '#FFD98A', 0.2); }
  else skyNight(t, { moon, moonR: 60, band: false, starsA });
  const range = (base, peaks, col, snow) => {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-300, fy + 40);
    peaks.forEach(([px, py]) => ctx.lineTo(px, py)); ctx.lineTo(W + 300, base); ctx.lineTo(W + 300, fy + 40); ctx.fill();
    ctx.fillStyle = snow;
    for (let i = 1; i < peaks.length - 1; i++) { const [px, py] = peaks[i], [ax, ay] = peaks[i - 1], [bx, by] = peaks[i + 1]; if (py > ay || py > by) continue;
      const k = 0.28; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(lerp(px, bx, k), lerp(py, by, k)); ctx.lineTo(lerp(px, bx, k * 0.6), lerp(py, by, k * 0.6) + 26); ctx.lineTo(px, py + 34); ctx.lineTo(lerp(px, ax, k * 0.6), lerp(py, ay, k * 0.6) + 18); ctx.lineTo(lerp(px, ax, k), lerp(py, ay, k)); ctx.fill(); }
  };
  const d = dawn > 0.5;
  range(700, [[-300, 760], [-60, 520], [120, 640], [330, 380], [520, 600], [700, 430], [900, 620], [1100, 470], [1380, 700]], d ? '#7A5A86' : '#2E3A72', d ? '#F6E2D6' : '#C9D3F0');
  range(900, [[-300, 950], [0, 760], [220, 880], [420, 700], [640, 900], [860, 760], [1080, 880], [1380, 820]], d ? '#5A3E68' : '#222C5E', d ? '#EBD3C8' : '#AFBCE4');
  ctx.fillStyle = d ? '#3E2A4A' : '#182046'; ctx.fillRect(-300, fy, W + 600, H);
  ctx.fillStyle = d ? '#E9D6CC' : '#8E9CCB'; ctx.beginPath(); ctx.moveTo(-300, fy + 10); ctx.quadraticCurveTo(540, fy - 40, W + 300, fy + 10); ctx.lineTo(W + 300, fy + 40); ctx.quadraticCurveTo(540, fy, -300, fy + 40); ctx.fill();   // snow line on the ground
}
// agni(x, y, s, t, a): a small flat sacrificial fire on a ring of stones. origin = base centre
export function agni(x, y, s = 1, t = 0, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  glow(0, -60, 220, C.saffron, 0.22);
  for (let i = 0; i < 5; i++) ell(-60 + i * 30, 0, 26, 16, i % 2 ? '#6A5A5A' : '#7E6E6A');
  const f = (w, h, c, ph) => { const k = 1 + Math.sin(t * 9 + ph) * 0.08; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-w, -6); ctx.quadraticCurveTo(-w * 1.1, -h * 0.5 * k, Math.sin(t * 6 + ph) * 8, -h * k); ctx.quadraticCurveTo(w * 1.1, -h * 0.5 * k, w, -6); ctx.fill(); };
  f(62, 170, C.saffronD, 0); f(46, 130, C.saffron, 1.3); f(28, 90, C.flame, 2.1); f(14, 50, C.flameCore, 3);
  ctx.restore();
}
// gangaStream(pts, w, t, {a, flow}): Ganga as a flowing ribbon of pale blue light along a polyline (dignified, no figure).
export function gangaStream(pts, w = 80, t = 0, { a = 1, flow = 1, sparkle = 1 } = {}) {
  if (pts.length < 2) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = () => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my); } ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); };
  for (const [k, c, al] of [[2.2, '#9FD8F0', 0.12], [1.6, '#9FD8F0', 0.18], [1, '#7FC4E6', 0.85], [0.62, '#B8E6F6', 0.9], [0.25, '#F2FBFF', 0.8]]) { ctx.globalAlpha = a * al; path(); ctx.strokeStyle = c; ctx.lineWidth = w * k; ctx.stroke(); }
  // moving foam dashes along the stream
  ctx.globalAlpha = a * 0.9; ctx.setLineDash([w * 0.5, w * 1.2]); ctx.lineDashOffset = -t * 260 * flow; path(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = w * 0.12; ctx.stroke(); ctx.setLineDash([]);
  if (sparkle) { ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 10; i++) { const u = (t * 0.35 * flow + i / 10) % 1, n = pts.length - 1, j = Math.min(n - 1, Math.floor(u * n)), f = u * n - j; const px = lerp(pts[j][0], pts[j + 1][0], f) + Math.sin(i * 3 + t * 4) * w * 0.4, py = lerp(pts[j][1], pts[j + 1][1], f); ctx.globalAlpha = a * sparkle * Math.sin(u * Math.PI); circle(px, py, 5 + (i % 3) * 2, '#FFFFFF'); } }
  ctx.restore();
}
// ashMound(x, y, s): a grey heap of ashes (Sagara's sons), with a faint ember glow (lit 0..1). origin = base centre
export function ashMound(x, y, s = 1, lit = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (lit) glow(0, -30, 160, C.flame, 0.2 * lit, 3);
  ctx.fillStyle = '#5E5A66'; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.quadraticCurveTo(-60, -90, 0, -96); ctx.quadraticCurveTo(60, -90, 120, 0); ctx.fill();
  ctx.fillStyle = '#7A7682'; ctx.beginPath(); ctx.moveTo(-70, -20); ctx.quadraticCurveTo(-30, -80, 10, -84); ctx.quadraticCurveTo(-10, -50, -70, -20); ctx.fill();
  ctx.restore();
}
// soulLights(x, y, t, k): small lights rising from a point into the sky (liberation). k 0..1 = how far they've risen
export function soulLights(x, y, t, k = 1, n = 6, seed = 1) {
  ctx.save();
  for (let i = 0; i < n; i++) { const d = clamp(k * 1.3 - rnd(i + seed) * 0.3); if (d <= 0) continue; const yy = y - d * (500 + rnd(i * 3 + seed) * 500), xx = x + Math.sin(t * 1.5 + i * 2) * 30 + (rnd(i * 5 + seed) - 0.5) * 160 * d;
    glow(xx, yy, 46, C.flame, 0.35 * (1 - d * 0.5), 3); circle(xx, yy, 9, C.flameCore); }
  ctx.restore();
}
// brahmaLotus(x, y, s, t, open): Brahma's boon shown as a great pink lotus of light with rays (Brahma is lotus-born; no figure drawn).
export function brahmaLotus(x, y, s = 1, t = 0, open = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  glow(0, -40, 520 * open, C.flame, 0.24, 6);
  ctx.save(); ctx.rotate(t * 0.15); for (let i = 0; i < 28; i++) { const an = i / 28 * TAU; ctx.globalAlpha = 0.35 * open; line([[Math.cos(an) * 220, Math.sin(an) * 220 - 40], [Math.cos(an) * (300 + (i % 2) * 60), Math.sin(an) * (300 + (i % 2) * 60) - 40]], '#FFE7A0', 8); } ctx.restore();
  ctx.globalAlpha = 1;
  const pet = (rot, len, wd, c) => { ctx.save(); ctx.rotate(rot); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-wd, -len * 0.5, 0, -len); ctx.quadraticCurveTo(wd, -len * 0.5, 0, 0); ctx.fill(); ctx.restore(); };
  const o = eo(clamp(open));
  for (const k of [-1, 1]) pet(k * lerp(0.2, 1.25, o), 230, 70, '#D9708E');
  for (const k of [-1, 1]) pet(k * lerp(0.1, 0.75, o), 250, 72, '#E58FA5');
  for (const k of [-1, 1]) pet(k * lerp(0.05, 0.35, o), 260, 70, '#F2AFC0');
  pet(0, 270, 70, '#F6C6D2');
  ell(0, 10, 150, 30, C.green); ell(0, 2, 120, 20, '#3D8A62');
  circle(0, -70, 34 * o, C.gold);
  ctx.restore();
}
// shiva(o): Mahadev on the hero rig. Ash-blue skin, nila-kantha (blue throat), jata with crescent moon and Ganga, serpent round the neck,
// rudraksha, tripundra + third eye, tiger-skin dhoti, trishul with damru planted at his side. o = hero options + { trishul, gangaA, eyes }.
// Default eyes 'closed' (meditation), hands 'bless' (abhaya). seated:true = cross-legged.
export function shiva(o) {
  const { x = 540, y = 900, s = 1, t = 0, trishul = true, gangaA = 1, glowA = 0.18 } = o;
  const skin = '#8FB0D4', skinD = '#7093BA';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glowA) glow(0, -260, 620, '#BFD7FF', glowA);
  if (trishul) {   // planted beside him (viewer's left)
    const tx = -330; line([[tx, 600], [tx, -760]], '#8A6A48', 20);
    ctx.fillStyle = '#D5DAE2'; ctx.beginPath(); ctx.moveTo(tx - 110, -830); ctx.quadraticCurveTo(tx - 100, -730, tx, -715); ctx.quadraticCurveTo(tx + 100, -730, tx + 110, -830); ctx.lineTo(tx + 88, -830); ctx.quadraticCurveTo(tx + 80, -755, tx + 14, -748); ctx.lineTo(tx + 14, -900); ctx.lineTo(tx, -945); ctx.lineTo(tx - 14, -900); ctx.lineTo(tx - 14, -748); ctx.quadraticCurveTo(tx - 80, -755, tx - 88, -830); ctx.closePath(); ctx.fill();
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(tx + k * 110, -830); ctx.lineTo(tx + k * 120, -872); ctx.lineTo(tx + k * 88, -830); ctx.fill(); }
    ctx.save(); ctx.translate(tx, -640); const sh = Math.sin(t * 2) * 0.05; ctx.rotate(sh);   // damru
    ctx.fillStyle = C.saffron; ctx.beginPath(); ctx.moveTo(-46, -54); ctx.lineTo(46, -54); ctx.lineTo(0, 0); ctx.fill(); ctx.beginPath(); ctx.moveTo(-46, 54); ctx.lineTo(46, 54); ctx.lineTo(0, 0); ctx.fill();
    ctx.fillStyle = C.maroon; ctx.fillRect(-48, -62, 96, 12); ctx.fillRect(-48, 50, 96, 12); line([[0, 0], [60, 34]], C.maroon, 5); circle(64, 38, 8, C.gold); ctx.restore();
  }
  // locks falling behind the shoulders
  ctx.fillStyle = C.dhair; ctx.beginPath(); ctx.moveTo(-120, -360); ctx.quadraticCurveTo(-175, -250, -185, -120); ctx.quadraticCurveTo(-160, -135, -140, -110); ctx.quadraticCurveTo(-130, -140, -110, -130); ctx.lineTo(110, -130); ctx.quadraticCurveTo(130, -140, 140, -110); ctx.quadraticCurveTo(160, -135, 185, -120); ctx.quadraticCurveTo(175, -250, 120, -360); ctx.fill();
  ctx.restore();
  hero({ ...o, glowA: 0, look: 'shiva', skinC: skin, skinDC: skinD, dhoti: '#D9933A', dhotiD: '#B8742A', janeu: false, clothC: null, crown: false, moustache: false, beard: null, eyes: o.eyes || 'closed', hands: o.hands || 'bless', mouth: o.mouth || 'soft' });
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const br = Math.sin(t * 1.6) * 2.5;
  // tiger-skin stripes on the lower cloth
  ctx.strokeStyle = '#5A3418'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  const stripes = o.seated ? [[-150, 160], [-90, 205], [60, 190], [140, 170], [-20, 140]] : [[-110, 200], [-130, 330], [-90, 460], [100, 220], [120, 360], [90, 480], [-40, 160], [40, 170]];
  for (const [sx, sy] of stripes) { ctx.beginPath(); ctx.moveTo(sx - 18, sy - 10); ctx.quadraticCurveTo(sx, sy + 6, sx + 18, sy - 8); ctx.stroke(); }
  // nila-kantha: blue throat
  ctx.fillStyle = '#3E5FA8'; rr(-34, -176 + br, 68, 40, 14); ctx.fill(); ctx.fillStyle = '#5577C2'; rr(-16, -170 + br, 22, 22, 8); ctx.fill();
  // rudraksha mala
  for (let i = 0; i <= 16; i++) { const an = Math.PI * (0.16 + 0.68 * i / 16); circle(Math.cos(an) * 104, -150 + br + Math.sin(an) * 150, 9, '#6B3A22'); }
  // serpent (Vasuki) round the neck, hood raised beside the right shoulder
  ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-118, -150 + br); ctx.quadraticCurveTo(0, -40 + br, 108, -150 + br); ctx.lineTo(118, -205 + br);
  ctx.strokeStyle = '#1E4A32'; ctx.lineWidth = 30; ctx.stroke(); ctx.strokeStyle = '#3F8A5A'; ctx.lineWidth = 22; ctx.stroke(); ctx.setLineDash([8, 12]); ctx.strokeStyle = '#7CC28E'; ctx.lineWidth = 6; ctx.stroke(); ctx.setLineDash([]); ctx.restore();
  ell(126, -228 + br, 30, 40, '#3F8A5A', 0.2); ell(126, -224 + br, 14, 24, '#7CC28E', 0.2); circle(118, -246 + br, 4, '#F2C14E'); circle(136, -244 + br, 4, '#F2C14E');
  // head-local overlays
  ctx.translate(0, -320 + br);
  // jata: tall bun of matted locks on top
  ctx.fillStyle = C.dhair; ctx.beginPath(); ctx.ellipse(0, -150, 78, 74, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -230, 56, 56, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, -290, 34, 32, 0, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#3A2A26'; ctx.lineWidth = 5; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(0, -150 - i * 46, 60 - i * 10, 1.1 * Math.PI, 1.9 * Math.PI); ctx.stroke(); }
  ctx.fillStyle = C.gold; for (const [bx, by] of [[0, -112], [0, -196]]) { ctx.fillRect(-60 + Math.abs(by + 112) * 0.2, by - 6, 120 - Math.abs(by + 112) * 0.4, 12); }
  // crescent moon (viewer's left of the jata)
  ctx.fillStyle = C.moon; ctx.beginPath(); ctx.arc(-74, -205, 42, 0.6 * Math.PI, 1.55 * Math.PI); ctx.arc(-58, -212, 34, 1.55 * Math.PI, 0.6 * Math.PI, true); ctx.closePath(); ctx.fill();
  // Ganga: a small stream springing from the jata (viewer's right)
  if (gangaA > 0) gangaStream([[34, -280], [80, -330], [120, -300], [150, -230], [160, -150]], 22, t, { a: gangaA, sparkle: 0.6 });
  // tripundra (three ash lines) + third eye
  ctx.strokeStyle = '#F4F1EA'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-62, -70 + i * 13); ctx.quadraticCurveTo(0, -78 + i * 13, 62, -70 + i * 13); ctx.stroke(); }
  ctx.fillStyle = C.red; ctx.beginPath(); ctx.ellipse(0, -60, 6, 13, 0, 0, TAU); ctx.fill();
  ctx.restore();
}

// ───────────────────────── Gajendra Moksha (2026-12-16) ─────────────────────────
// elephant(o): side view facing right (flip:true faces left). origin = ground under the body centre.
// s:1 → ~640 px tall (forehead top ≈ -630), body x -280..+300, trunk tip reaches ≈ x +420.
// trunkA 0 = hanging down (curled tip) … 1 = raised high and curled back (calling out); trunkA0/trunkK override angle/curl.
// eyes 'open' | 'wide' | 'closed' | 'up' | 'down' · tear 0..1 · king (gold forehead plate + maroon caparison) · lotus 0..1 (lotus in the trunk tip)
// shake px (struggling) · tilt (radians, + leans back) · ear flaps with t · color/dark/light override.
export function elephant(o) {
  const { x = 540, y = 1100, s = 1, t = 0, flip = false, trunkA = 0, trunkA0 = null, trunkK = null, eyes = 'open', tear = 0, king = true,
    lotus = 0, shake = 0, tilt = 0, color = '#8E93A8', dark = '#6F748A', light = '#A9AEC0', glowA = 0, legLift = 0, tusk = true } = o;
  ctx.save(); ctx.translate(x + (shake ? Math.sin(t * 31) * shake : 0), y); ctx.scale(flip ? -s : s, s); ctx.rotate(-tilt);
  if (glowA) glow(80, -380, 620, C.flame, glowA);
  const leg = (lx, c, lift = 0) => { ctx.fillStyle = c; rr(lx - 40, -300, 80, 300 - lift, 30); ctx.fill(); for (const k of [-22, 0, 22]) ell(lx + k, -8 - lift, 12, 8, '#E9E1CF'); };
  leg(-150, dark); leg(140, dark);
  // tail
  ctx.save(); ctx.translate(-268, -420); ctx.rotate(0.25 + Math.sin(t * 2) * 0.12); line([[0, 0], [-6, 170]], dark, 14); ell(-6, 182, 12, 22, '#3A3C4A'); ctx.restore();
  ell(0, -390, 285, 195, color);
  ell(-20, -300, 230, 70, dark);    // belly shade
  ell(-30, -520, 200, 50, light);    // back highlight
  if (king) {   // caparison (jhool)
    ctx.fillStyle = C.maroon; ctx.beginPath(); ctx.moveTo(-170, -560); ctx.quadraticCurveTo(-10, -600, 150, -560); ctx.lineTo(160, -380); ctx.quadraticCurveTo(-5, -330, -175, -380); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = C.gold; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(160, -380); ctx.quadraticCurveTo(-5, -330, -175, -380); ctx.stroke();
    ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-140, -545); ctx.quadraticCurveTo(-5, -580, 125, -545); ctx.stroke();
    for (let i = 0; i < 9; i++) { const u = i / 8, px = lerp(-165, 155, u), py = -372 + Math.sin(u * Math.PI) * 38; circle(px, py + 18, 9, C.flame); }
    for (const [mx, my] of [[-80, -460], [0, -470], [80, -460]]) { circle(mx, my, 20, C.gold); circle(mx, my, 9, C.red); }
  }
  leg(-205, color, legLift * 0.3); leg(195, color, legLift);
  // head
  const hx = 255, hy = -470;
  circle(hx, hy, 150, color); circle(hx + 40, hy - 80, 92, color); ell(hx + 70, hy - 120, 40, 26, light, -0.3);
  // mouth
  ctx.fillStyle = '#7A4A4E'; ctx.beginPath(); ctx.moveTo(hx + 50, hy + 112); ctx.quadraticCurveTo(hx + 80, hy + 150, hx + 112, hy + 108); ctx.fill();
  // trunk (chain of segments)
  const a0 = trunkA0 != null ? trunkA0 : lerp(1.3, -0.35, trunkA), kk = trunkK != null ? trunkK : lerp(-0.075, -0.2, trunkA);
  let px = hx + 112, py = hy + 20, an = a0; const pts = [[px, py]];
  for (let i = 0; i < 12; i++) { const sl = lerp(38, 26, i / 11); px += Math.cos(an) * sl; py += Math.sin(an) * sl; an += kk * (1 + i * 0.12); pts.push([px, py]); }
  for (let i = 0; i < pts.length - 1; i++) { const w = lerp(96, 30, i / (pts.length - 1)); line([pts[i], pts[i + 1]], color, w); }
  for (let i = 1; i < pts.length - 2; i += 2) { const [qx, qy] = pts[i], [rx, ry] = pts[i + 1], nx = -(ry - qy), ny = rx - qx, nl = Math.hypot(nx, ny) || 1, w = lerp(96, 30, i / (pts.length - 1)) * 0.38; line([[qx + nx / nl * w * 0.9, qy + ny / nl * w * 0.9], [qx + nx / nl * w * 0.3, qy + ny / nl * w * 0.3]], dark, 5); }
  const tip = pts[pts.length - 1];
  // tusk
  if (tusk) { ctx.fillStyle = '#F3ECDC'; ctx.beginPath(); ctx.moveTo(hx + 70, hy + 84); ctx.quadraticCurveTo(hx + 150, hy + 150, hx + 210, hy + 100); ctx.quadraticCurveTo(hx + 150, hy + 126, hx + 92, hy + 66); ctx.fill(); }
  // ear (flaps)
  const ef = Math.sin(t * 2.2) * 0.06;
  ctx.save(); ctx.translate(hx - 70, hy - 40); ctx.rotate(ef); ell(-10, 40, 100, 140, dark); ell(0, 30, 74, 108, '#B48A92'); ell(6, 26, 60, 90, light); ctx.restore();
  if (king) {   // gold forehead plate (mukha-patta)
    ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(hx + 30, hy - 142); ctx.quadraticCurveTo(hx + 100, hy - 175, hx + 160, hy - 122); ctx.lineTo(hx + 128, hy - 48); ctx.closePath(); ctx.fill();
    circle(hx + 112, hy - 108, 15, C.red); circle(hx + 112, hy - 108, 6, '#FF8A8A');
    for (let i = 0; i < 5; i++) circle(lerp(hx + 30, hx + 150, i / 4), lerp(hy - 132, hy - 112, i / 4) + Math.sin(i) * 4, 6, C.flame);
  }
  // eye
  const ex = hx + 62, ey = hy - 20;
  if (eyes === 'closed') { ctx.strokeStyle = '#2A2430'; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(ex, ey - 6, 18, 0.2, Math.PI - 0.2); ctx.stroke(); }
  else {
    const rh = eyes === 'wide' ? 17 : eyes === 'down' ? 9 : 13;
    ell(ex, ey, 22, rh, '#F6F1E4'); const dy = eyes === 'up' ? -5 : eyes === 'down' ? 3 : 0; circle(ex + 5, ey + dy, eyes === 'wide' ? 9 : 10, '#2A1E16'); circle(ex + 8, ey + dy - 3, 3.5, '#FFF');
    ctx.strokeStyle = '#3A3346'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(ex, ey, 23, rh + 1, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    if (eyes === 'down' || eyes === 'up') line([[ex - 24, ey - rh - 12], [ex + 20, ey - rh - (eyes === 'up' ? 22 : 8)]], '#4A4458', 6);
  }
  ctx.strokeStyle = dark; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(ex - 4, ey + 4, 34, 0.4, 1.6); ctx.stroke();   // eye fold
  if (tear) { ctx.save(); ctx.globalAlpha *= tear; ctx.fillStyle = '#CFEAF6'; const ty = ey + 26 + ((t * 0.5) % 1) * 40; ctx.beginPath(); ctx.moveTo(ex - 6, ty - 14); ctx.quadraticCurveTo(ex - 16, ty + 4, ex - 6, ty + 8); ctx.quadraticCurveTo(ex + 4, ty + 4, ex - 6, ty - 14); ctx.fill(); ctx.restore(); }
  if (lotus > 0) { ctx.save(); ctx.globalAlpha *= lotus; glow(tip[0], tip[1] - 30, 160, C.flame, 0.25); lotusFlat(tip[0], tip[1] - 6, 0.9); ctx.restore(); }
  ctx.restore();
  return tip;
}
// crocodile (graha) at the waterline, facing left (flip:true faces right). origin = jaw hinge on the waterline.
// open 0..1 lifts the upper jaw · body:true draws the scute ridge trailing behind on the water · a = alpha
export function croc(x, y, s = 1, t = 0, { open = 0, flip = false, a = 1, body = true } = {}) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 3); ctx.scale(flip ? -s : s, s); ctx.globalAlpha *= a;
  const G = '#466B3E', GD = '#2F4C2C', GL = '#6A8E52';
  if (body) for (let i = 0; i < 9; i++) { const bx = 120 + i * 62, bh = lerp(30, 12, i / 8); ell(bx, 4, 40, bh * 0.7, GD); ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(bx - 22, 0); ctx.lineTo(bx, -bh); ctx.lineTo(bx + 22, 0); ctx.fill(); }
  // lower jaw (just below the surface)
  ctx.fillStyle = GD; ctx.beginPath(); ctx.moveTo(40, 10); ctx.lineTo(-250, 18); ctx.quadraticCurveTo(-275, 26, -250, 36); ctx.lineTo(40, 34); ctx.fill();
  // upper jaw + head
  ctx.save(); ctx.rotate(-open * 0.35);
  ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(110, 6); ctx.quadraticCurveTo(100, -70, 30, -62); ctx.quadraticCurveTo(-120, -44, -255, -22); ctx.quadraticCurveTo(-292, -12, -268, 10); ctx.lineTo(110, 12); ctx.fill();
  ctx.fillStyle = '#F3ECDC'; for (let i = 0; i < 6; i++) { const tx = -230 + i * 40; ctx.beginPath(); ctx.moveTo(tx - 7, 9); ctx.lineTo(tx, 22); ctx.lineTo(tx + 7, 9); ctx.fill(); }
  ell(-240, -24, 14, 8, GD);   // nostril bump
  ell(40, -76, 34, 26, G); ell(46, -80, 18, 14, '#D9C24A'); ell(48, -80, 5, 12, '#1A1A10');   // eye bump
  ctx.fillStyle = GL; for (let i = 0; i < 5; i++) ell(-180 + i * 48, -32 + i * -5, 14, 6, GL);
  ctx.restore();
  ctx.restore();
}
// splash of water droplets around (x, y); k 0..1 burst progress
export function splash(x, y, k = 1, s = 1, seed = 1) {
  if (k <= 0 || k >= 1) return; ctx.save();
  for (let i = 0; i < 14; i++) { const an = -Math.PI * (0.1 + 0.8 * rnd(i * 3.3 + seed)), sp = (160 + rnd(i * 7.1 + seed) * 220) * s, dx = Math.cos(an) * sp * k, dy = Math.sin(an) * sp * k + 420 * s * k * k;
    ctx.globalAlpha = 1 - k; ell(x + dx, y + dy, 12 * s, 16 * s, i % 2 ? '#CFEAF6' : '#9FD0E4'); }
  ctx.restore();
}
// mountain lake (Trikuta): sky + soft hills + lotus water. dawn 0 = night (stars, moon), 1 = golden morning. y0 = waterline
export function trikutaLake(t, y0 = 1000, { dawn = 1, lotuses = true, moon = [800, 300] } = {}) {
  const DAY = ['#5E3D6A', '#9A5466', '#D9785C', '#F2B66D'], NIGHT = [C.night, C.night2, C.night2, C.night3];
  const mix = (a, b, k) => { const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16); const r = Math.round(lerp(pa >> 16, pb >> 16, k)), g = Math.round(lerp((pa >> 8) & 255, (pb >> 8) & 255, k)), bl = Math.round(lerp(pa & 255, pb & 255, k)); return `rgb(${r},${g},${bl})`; };
  DAY.forEach((c, i) => { ctx.fillStyle = mix(NIGHT[i], c, dawn); ctx.fillRect(-300, i === 0 ? -300 : 160 + i * 190, W + 600, 2400); });
  if (dawn < 1) stars(t, 70, -100, y0 - 300, 5, 1 - dawn);
  if (dawn < 0.6 && moon) { ctx.save(); ctx.globalAlpha = 1 - dawn / 0.6; glow(moon[0], moon[1], 240, C.moon, 0.12); circle(moon[0], moon[1], 70, C.moon); ctx.restore(); }
  if (dawn > 0.3) { ctx.save(); ctx.globalAlpha = (dawn - 0.3) / 0.7; glow(760, y0 - 260, 380, '#FFD98A', 0.2); circle(760, y0 - 250, 90, '#FBD38A'); ctx.restore(); }
  // Trikuta's three peaks
  ctx.fillStyle = mix('#1E2448', '#6A4A6E', dawn); ctx.beginPath(); ctx.moveTo(-300, y0); ctx.lineTo(80, y0 - 430); ctx.lineTo(260, y0 - 250); ctx.lineTo(500, y0 - 560); ctx.lineTo(720, y0 - 280); ctx.lineTo(900, y0 - 440); ctx.lineTo(1380, y0); ctx.fill();
  ctx.fillStyle = mix('#283058', '#7E5A78', dawn); ctx.beginPath(); ctx.moveTo(500, y0 - 560); ctx.lineTo(560, y0 - 470); ctx.lineTo(520, y0 - 480); ctx.lineTo(470, y0 - 520); ctx.fill();
  for (let i = 0; i < 9; i++) tree(-40 + i * 140, y0 + 6, 150 + rnd(i * 2.2) * 90, mix('#0F2A2A', '#3A5A3E', dawn), t);
  ctx.fillStyle = mix('#1E3E5A', '#2F6B7A', dawn); ctx.fillRect(-300, y0, W + 600, H);
  ctx.fillStyle = mix('#2B4E6E', '#3E8292', dawn); for (let i = 0; i < 10; i++) { ctx.globalAlpha = 0.6; rr(40 + rnd(i) * 800 + Math.sin(t + i) * 20, y0 + 30 + i * 60, 140 + rnd(i + 3) * 160, 8, 4); ctx.fill(); } ctx.globalAlpha = 1;
  if (lotuses) for (const [lx, ly, ls] of [[120, y0 + 380, 0.9], [960, y0 + 330, 0.8], [70, y0 + 120, 0.6], [1000, y0 + 110, 0.6]]) { ell(lx, ly + 18, 70 * ls, 16 * ls, '#2E5E3A'); lotusFlat(lx, ly, ls); }
}
// water surface drawn OVER figures standing in the lake (hides legs below y0); a = opacity
export function waterFront(t, y0, { a = 0.9, color = '#2F6B7A', hi = '#5AA2B0', x0 = -300, x1 = W + 300 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = color; ctx.fillRect(x0, y0, x1 - x0, H + 300 - y0); ctx.globalAlpha = 1;
  ctx.fillStyle = hi; for (let i = 0; i < 7; i++) { ctx.globalAlpha = 0.5; rr(x0 + 60 + rnd(i * 1.7) * (x1 - x0 - 300) + Math.sin(t * 1.3 + i) * 24, y0 + 6 + i * 40, 110 + rnd(i + 9) * 140, 7, 4); ctx.fill(); }
  ctx.restore();
}
// glass of chai (cutting chai), origin = base
export function chai(x, y, s = 1, steamT = null) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = 'rgba(230,240,245,0.7)'; ctx.beginPath(); ctx.moveTo(-34, -90); ctx.lineTo(34, -90); ctx.lineTo(26, 0); ctx.lineTo(-26, 0); ctx.fill(); ctx.fillStyle = '#B9733E'; ctx.beginPath(); ctx.moveTo(-31, -70); ctx.lineTo(31, -70); ctx.lineTo(26, -4); ctx.lineTo(-26, -4); ctx.fill(); ell(0, -70, 31, 6, '#D4925A'); ctx.restore(); if (steamT != null) steam(x, y - 100 * s, steamT, 0.6); }

// ───────────────────────── Kausalya's blessing (2026-12-17) ─────────────────────────
// akshat: unbroken rice grains falling from a blessing hand. (x,y) = where they leave the hand; k 0..1 progress; spread px.
export function akshat(x, y, t, k = 1, { n = 18, fall = 260, spread = 90, seed = 3, a = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const d = rnd(i * 3.1 + seed) * 0.5, p = clamp((k - d) / 0.5); if (p <= 0) continue;
    const gx = x + (rnd(i * 5.3 + seed) - 0.5) * spread * (0.4 + p), gy = y + p * fall * (0.6 + rnd(i * 1.7) * 0.6);
    ctx.save(); ctx.translate(gx, gy); ctx.rotate(rnd(i * 9.1) * 3 + t * 2 * (rnd(i) - 0.5)); ctx.globalAlpha *= (p < 0.92 ? 1 : (1 - p) / 0.08);
    ell(0, 0, 9, 4.5, '#FFF8E6'); ell(-2, -1, 4, 2, '#FFFFFF'); ctx.restore();
  }
  ctx.restore();
}
// close-up of a forearm (coming from the left) with a raksha thread being tied by a mother's two hands.
// k 0..1 = tying progress (thread wraps, knot, herb sprig appears). skin/skinD = forearm colours; sleeve = cuff colour or null (epic = gold bangle).
export function rakshaWrist(x, y, s = 1, t = 0, { k = 1, skin = '#4E6FA8', skinD = '#3F5C90', sleeve = null, herb = true, hands = 1, handSkin = C.dskin, handSkinD = C.dskinD, glowA = 0.2 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glowA) glow(0, 0, 420, C.flame, glowA);
  // forearm + hand (palm down, fingers to the right)
  ctx.fillStyle = skinD; rr(-700, -78, 690, 156, 70); ctx.fill();
  ctx.fillStyle = skin; rr(-700, -70, 680, 140, 66); ctx.fill();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-40, -70); ctx.quadraticCurveTo(120, -96, 230, -58); ctx.quadraticCurveTo(330, -40, 330, 0); ctx.quadraticCurveTo(330, 40, 230, 50); ctx.quadraticCurveTo(120, 86, -40, 70); ctx.fill();
  ctx.strokeStyle = skinD; ctx.lineWidth = 5; for (const fy of [-30, 0, 28]) { ctx.beginPath(); ctx.moveTo(200, fy); ctx.lineTo(318, fy * 0.7); ctx.stroke(); }
  ell(120, 72, 70, 26, skinD);   // thumb under
  if (sleeve) { ctx.fillStyle = sleeve; rr(-720, -100, 260, 200, 30); ctx.fill(); }
  else { ctx.fillStyle = C.gold; rr(-470, -82, 40, 164, 14); ctx.fill(); ctx.fillStyle = C.goldD; ctx.fillRect(-462, -82, 8, 164); }
  // thread wraps (red + gold) round the wrist at x ≈ -110
  const wraps = Math.floor(clamp(k * 1.4) * 3 + 0.001);
  for (let i = 0; i < wraps; i++) { const wx = -150 + i * 26; ctx.fillStyle = i % 2 ? C.gold : '#C8202E'; rr(wx - 8, -76, 16, 152, 8); ctx.fill(); }
  if (k > 0.72) {   // knot + tails + herb sprig
    const p = clamp((k - 0.72) / 0.28);
    circle(-124, -84, 16, '#C8202E'); line([[-124, -84], [-150, -84 - 60 * p], [-140, -84 - 110 * p]], '#C8202E', 7); line([[-124, -84], [-100, -84 - 55 * p], [-112, -84 - 100 * p]], C.gold, 6);
    if (herb) { ctx.save(); ctx.translate(-124, -96); ctx.scale(p, p);
      line([[0, 0], [0, -70]], '#3E7A3A', 6);
      for (const [lx, ly, r] of [[-26, -40, -0.6], [26, -52, 0.6], [-20, -78, -0.4], [18, -88, 0.4]]) { ctx.save(); ctx.translate(lx, ly); ctx.rotate(r); ell(0, 0, 26, 12, '#5BAE6A'); line([[-20, 0], [20, 0]], '#3E7A3A', 3); ctx.restore(); }
      ctx.restore(); }
  }
  // the mother's hands holding the thread ends (from above and below)
  if (hands) {
    ctx.save(); ctx.globalAlpha *= hands;
    const tug = Math.sin(t * 5) * 6 * (k < 0.72 ? 1 : 0);
    const arm = (x0, y0, x1, y1) => {   // forearm with a maroon sleeve edge + bangles, ending in a rounded hand
      line([[x0, y0], [x1, y1]], handSkinD, 96); line([[x0, y0], [x1, y1]], handSkin, 84);
      ell(x1, y1, 62, 44, handSkin);
      const bx = lerp(x0, x1, 0.38), by = lerp(y0, y1, 0.38), ang = Math.atan2(y1 - y0, x1 - x0) + Math.PI / 2;
      for (let i = 0; i < 4; i++) { const ox = Math.cos(ang) * 46, oy = Math.sin(ang) * 46, dx = (x1 - x0) * 0.025 * i, dy = (y1 - y0) * 0.025 * i;
        line([[bx + dx - ox, by + dy - oy], [bx + dx + ox, by + dy + oy]], i % 2 ? C.red : C.gold, 9); }
      line([[x0, y0], [lerp(x0, x1, 0.12), lerp(y0, y1, 0.12)]], C.maroon, 104);
    };
    arm(560, -820, 85, -150 + tug); line([[40, -150 + tug], [-90, -110]], '#C8202E', 6);
    arm(600, 800, 95, 145 - tug); line([[50, 150 - tug], [-100, 100]], C.gold, 5);
    ctx.restore();
  }
  ctx.restore();
}
// modern suitcase, origin = base centre; open 0..1 lifts the lid (back view inside shows clothes)
export function suitcase(x, y, s = 1, open = 0, color = '#3A5894') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#2A3E6A'; rr(-230, -150, 460, 150, 20); ctx.fill();
  ctx.fillStyle = color; rr(-222, -144, 444, 136, 16); ctx.fill();
  if (open > 0) { for (const [cx, cw, c] of [[-120, 170, C.red], [70, 190, C.teal], [-20, 150, C.cream]]) { ctx.fillStyle = c; rr(cx - cw / 2, -150 - 20, cw, 40, 10); ctx.fill(); } }
  ctx.save(); ctx.translate(-230, -150); ctx.rotate(-open * 1.55); ctx.fillStyle = '#2A3E6A'; rr(0, -40, 460, 46, 16); ctx.fill(); ctx.fillStyle = color; rr(6, -36, 448, 36, 12); ctx.fill(); ctx.restore();
  ctx.fillStyle = '#1E2A44'; for (const sx of [-110, 110]) ctx.fillRect(sx - 6, -144, 12, 136);
  ctx.restore();
}
// glass jar of mango pickle (achaar) with a red cloth lid tied with string
export function achaar(x, y, s = 1, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
  ctx.fillStyle = 'rgba(230,240,245,0.55)'; rr(-62, -150, 124, 150, 26); ctx.fill();
  ctx.fillStyle = '#D9822B'; rr(-54, -110, 108, 104, 20); ctx.fill();
  for (const [px, py] of [[-24, -80], [18, -64], [-10, -36], [28, -28], [-34, -22]]) ell(px, py, 14, 10, '#F2B33A');
  ctx.fillStyle = '#B5443F'; ctx.beginPath(); ctx.moveTo(-74, -150); ctx.quadraticCurveTo(0, -196, 74, -150); ctx.lineTo(84, -126); ctx.quadraticCurveTo(0, -140, -84, -126); ctx.fill();
  line([[-66, -146], [66, -146]], C.cream, 5);
  ell(-30, -120, 10, 30, 'rgba(255,255,255,0.35)');
  ctx.restore();
}

// ───────────────────────── added 2026-12-18 (Nala-Damayanti run) ─────────────────────────
// pasa: one long four-sided ivory gaming die (Mahabharata dice), origin = centre. pips are dots, no digits.
export function pasa(x, y, s = 1, rot = 0, face = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ell(6, 40, 120, 18, 'rgba(0,0,0,0.25)');
  ctx.fillStyle = '#F3E6C4'; rr(-110, -30, 220, 60, 16); ctx.fill();
  ctx.fillStyle = '#D9C69A'; rr(-110, 8, 220, 22, 10); ctx.fill();
  const n = [1, 2, 3, 4][((face % 4) + 4) % 4];
  for (let i = 0; i < n; i++) circle(-((n - 1) * 34) / 2 + i * 34, -6, 9, C.maroonD);
  ctx.restore();
}
// chaupar: cross-shaped cloth gaming board seen from above at a slant, origin = centre. roll 0..1 tumbles two pasa.
export function chaupar(x, y, s = 1, t = 0, roll = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s * 0.36);
  ctx.fillStyle = C.maroonD; ctx.fillRect(-150, -440, 300, 880); ctx.fillRect(-440, -150, 880, 300);
  ctx.fillStyle = C.maroon; ctx.fillRect(-135, -425, 270, 850); ctx.fillRect(-425, -135, 850, 270);
  ctx.strokeStyle = C.gold; ctx.lineWidth = 5;
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(-135, i * 60); ctx.lineTo(135, i * 60); ctx.stroke(); ctx.beginPath(); ctx.moveTo(i * 60, -135); ctx.lineTo(i * 60, 135); ctx.stroke(); }
  for (let k = 1; k <= 6; k++) { for (const sg of [-1, 1]) { ctx.beginPath(); ctx.moveTo(-135, sg * (135 + k * 48)); ctx.lineTo(135, sg * (135 + k * 48)); ctx.stroke(); ctx.beginPath(); ctx.moveTo(sg * (135 + k * 48), -135); ctx.lineTo(sg * (135 + k * 48), 135); ctx.stroke(); } }
  circle(0, 0, 70, C.gold); circle(0, 0, 50, C.maroonD);
  ctx.restore();
  // pieces (gotis)
  [[-300, -40, C.red], [-240, 30, C.red], [250, -30, C.gold], [310, 40, C.teal], [40, -180, C.teal], [-30, 170, C.gold]].forEach(([px, py, c]) => { ell(x + px * s, y + py * s * 0.36 + 10 * s, 26 * s, 12 * s, 'rgba(0,0,0,0.3)'); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(x + px * s - 22 * s, y + py * s * 0.36 + 8 * s); ctx.quadraticCurveTo(x + px * s, y + py * s * 0.36 - 60 * s, x + px * s + 22 * s, y + py * s * 0.36 + 8 * s); ctx.fill(); });
  // two tumbling dice
  const r = clamp(roll);
  for (const [i, dx] of [[0, -90], [1, 110]]) {
    const k = eo(seg(r, i * 0.1, 0.8 + i * 0.1)), hop = Math.abs(Math.sin(k * Math.PI * 3)) * (1 - k) * 160 * s;
    pasa(x + lerp(dx * s - 260 * s, dx * s, k), y - 40 * s - hop, 0.85 * s, lerp(-2.5 + i, 0.15 * (i ? 1 : -1), k), Math.floor(k * 9) + i);
  }
}
// shopFront: a small modern shop with a rolling shutter. shutter 0 open … 1 fully down; lit = shop light inside. origin = base centre.
export function shopFront(x, y, s = 1, shutter = 1, lit = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#5A4A6A'; ctx.fillRect(-300, -560, 600, 560);
  ctx.fillStyle = C.maroon; ctx.fillRect(-320, -600, 640, 90);   // signboard (no text)
  for (let i = 0; i < 5; i++) circle(-200 + i * 100, -555, 12, C.gold);
  ctx.fillStyle = lit ? '#F6D58A' : '#2A2236'; ctx.fillRect(-250, -490, 500, 490);
  if (lit) { glow(0, -260, 380, C.flame, 0.22 * lit); ctx.fillStyle = '#C89A5A'; for (let j = 0; j < 3; j++) ctx.fillRect(-230, -440 + j * 140, 460, 14); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) { ctx.fillStyle = ['#C8734A', '#4C6FB5', '#E9B949', '#2C7A7B'][(i + j) % 4]; rr(-215 + i * 75, -510 + j * 140, 50, 66, 8); ctx.fill(); } }
  const h = 490 * clamp(shutter);
  ctx.fillStyle = '#8E98A4'; ctx.fillRect(-255, -490, 510, h);
  ctx.strokeStyle = '#6E7884'; ctx.lineWidth = 6; for (let yy = -490 + 24; yy < -490 + h; yy += 24) { ctx.beginPath(); ctx.moveTo(-255, yy); ctx.lineTo(255, yy); ctx.stroke(); }
  if (shutter > 0.05) { ctx.fillStyle = '#5E6874'; ctx.fillRect(-255, -490 + h - 16, 510, 16); if (shutter > 0.95) { ctx.fillStyle = '#C9A13A'; rr(-22, -40, 44, 34, 8); ctx.fill(); } }
  ctx.fillStyle = '#3A2E4A'; ctx.fillRect(-300, -530, 600, 40);
  ctx.restore();
}
// rain: soft slanted streaks over the frame
export function rain(t, a = 0.5, n = 90, seed = 2) {
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = '#A9C3E8'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const x = rnd(i * 1.7 + seed) * (W + 300) - 150, sp = 900 + rnd(i * 2.3) * 500, y = ((rnd(i * 3.1) * H + t * sp) % (H + 200)) - 100; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14, y + 46); ctx.stroke(); }
  ctx.restore();
}
// umbrella: open umbrella, origin = top of the handle shaft (canopy centre), handle hangs down by len
export function umbrella(x, y, s = 1, color = C.maroon, len = 380, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  line([[0, -10], [0, len]], '#2A1E1A', 10); ctx.strokeStyle = '#2A1E1A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(-22, len, 22, 0, Math.PI); ctx.stroke();
  ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(-300, 40); ctx.quadraticCurveTo(-280, -170, 0, -190); ctx.quadraticCurveTo(280, -170, 300, 40);
  for (let i = 5; i >= 0; i--) { const x0 = -300 + i * 100; ctx.quadraticCurveTo(x0 + 50, 0, x0, 40); }
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 5; for (const xx of [-200, -100, 0, 100, 200]) { ctx.beginPath(); ctx.moveTo(0, -186); ctx.quadraticCurveTo(xx * 0.7, -120, xx, 28); ctx.stroke(); }
  circle(0, -194, 10, C.gold);
  ctx.restore();
}
// sharedCloth: one pale cloth draped over two people's shoulders (Nala and Damayanti sharing her single garment).
// (x1,y1) and (x2,y2) are the two shoulder tops (outer ends), drawn over the figures.
export function sharedCloth(x1, y1, x2, y2, t = 0, color = '#EFE3C8', shade = '#D8C8A4') {
  // a shawl band lying over both pairs of shoulders, hanging down the two outer arms
  const sw = Math.sin(t * 1.3) * 5, mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 30, th = 54, hang = 230;
  ctx.fillStyle = shade; ctx.beginPath();
  ctx.moveTo(x1 - 46, y1 + hang + sw); ctx.lineTo(x1 - 40, y1); ctx.quadraticCurveTo(mx, my, x2 + 40, y2); ctx.lineTo(x2 + 46, y2 + hang - sw);
  ctx.lineTo(x2 + 46 - th, y2 + hang - sw); ctx.lineTo(x2 + 40 - th, y2 + th * 0.8); ctx.quadraticCurveTo(mx, my + th * 1.1, x1 - 40 + th, y1 + th * 0.8); ctx.lineTo(x1 - 46 + th, y1 + hang + sw); ctx.closePath(); ctx.fill();
  ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(x1 - 42, y1 + hang - 8 + sw); ctx.lineTo(x1 - 36, y1 + 4); ctx.quadraticCurveTo(mx, my + 4, x2 + 36, y2 + 4); ctx.lineTo(x2 + 42, y2 + hang - 8 - sw);
  ctx.lineTo(x2 + 42 - th + 12, y2 + hang - 8 - sw); ctx.lineTo(x2 + 36 - th + 12, y2 + th * 0.7); ctx.quadraticCurveTo(mx, my + th * 0.95, x1 - 36 + th - 12, y1 + th * 0.7); ctx.lineTo(x1 - 42 + th - 12, y1 + hang - 8 + sw); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = C.goldD; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x1 - 34, y1 + 14); ctx.quadraticCurveTo(mx, my + 14, x2 + 34, y2 + 14); ctx.stroke();
}

// ───────────────────────── Parvati's tapas (2026-12-19) ─────────────────────────
// leafFall(t, {x0,x1,y0,y1,n,a,seed,green}): dry leaves drifting down and turning (giving up even leaves → Aparna).
export function leafFall(t, { x0 = 0, x1 = W, y0 = -100, y1 = 1250, n = 16, a = 1, seed = 5, green = 0.4 } = {}) {
  ctx.save();
  for (let i = 0; i < n; i++) {
    const sp = 0.12 + rnd(i * 3.1 + seed) * 0.1, p = (t * sp + rnd(i * 1.7 + seed)) % 1;
    const x = lerp(x0, x1, rnd(i * 5.3 + seed)) + Math.sin(t * 1.3 + i) * 50, y = lerp(y0, y1, p);
    const col = rnd(i * 2.2 + seed) < green ? ['#5E9A4E', '#3E6B3A'] : ['#C98A3A', '#9A5E26'];
    ctx.globalAlpha = a * Math.min(1, Math.sin(p * Math.PI) * 2);
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * (1 + rnd(i) * 1.5) + i); ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(t * 2 + i)));
    const r = 26 + rnd(i * 9.1 + seed) * 14;
    ctx.fillStyle = col[0]; ctx.beginPath(); ctx.moveTo(-r, 0); ctx.quadraticCurveTo(0, -r * 0.7, r, 0); ctx.quadraticCurveTo(0, r * 0.7, -r, 0); ctx.fill();
    ctx.strokeStyle = col[1]; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}
// kneelLap(x, y, s, color, shade): folded saree lap for a kneeling woman({showLegs:false}); origin = the woman's x,y.
export function kneelLap(x, y, s = 1, color = C.maroon, shade = C.maroonD) {
  ell(x, y + 0.2 * s * 1000, 250 * s, 95 * s, shade); ell(x, y + 0.185 * s * 1000, 236 * s, 82 * s, color);
}
// rockSeat(x, y, w): flat Himalayan rock (origin = top centre) for a seated figure.
export function rockSeat(x, y, w = 360) {
  ctx.fillStyle = '#5A5470'; ctx.beginPath(); ctx.moveTo(x - w / 2, y + 10); ctx.quadraticCurveTo(x - w / 2 - 30, y + 120, x - w / 2 + 20, y + 170); ctx.lineTo(x + w / 2 - 10, y + 170); ctx.quadraticCurveTo(x + w / 2 + 30, y + 90, x + w / 2, y + 5); ctx.quadraticCurveTo(x, y - 20, x - w / 2, y + 10); ctx.fill();
  ctx.fillStyle = '#E9EEF6'; ctx.beginPath(); ctx.moveTo(x - w / 2, y + 10); ctx.quadraticCurveTo(x, y - 24, x + w / 2, y + 5); ctx.quadraticCurveTo(x, y + 16, x - w / 2, y + 10); ctx.fill();
}


// ── Added 2026-12-20 (Trijata run) ─────────────────────────────
// Ashoka tree of the Ashoka vatika: dark trunk, drooping leaf masses with orange-red flower clusters. origin = trunk base.
export function ashokaTree(x, y, h, t = 0, { flowers = 1, a = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  ctx.fillStyle = '#3A2420'; ctx.beginPath(); ctx.moveTo(-h * 0.05, 0); ctx.quadraticCurveTo(-h * 0.02, -h * 0.5, -h * 0.03, -h * 0.72); ctx.lineTo(h * 0.03, -h * 0.72); ctx.quadraticCurveTo(h * 0.03, -h * 0.5, h * 0.06, 0); ctx.fill();
  line([[0, -h * 0.5], [-h * 0.22, -h * 0.72]], '#3A2420', h * 0.025); line([[0, -h * 0.55], [h * 0.24, -h * 0.76]], '#3A2420', h * 0.025);
  const sw = Math.sin(t * 0.8) * h * 0.006;
  const masses = [[-0.26, -0.74, 0.2], [0.26, -0.78, 0.2], [0, -0.92, 0.24], [-0.14, -0.62, 0.15], [0.16, -0.64, 0.15], [-0.36, -0.6, 0.12], [0.38, -0.62, 0.12]];
  masses.forEach(([mx, my, mr], i) => { ell(mx * h + sw, my * h, mr * h, mr * h * 0.8, i % 2 ? '#1E3A2A' : '#24432F'); });
  masses.forEach(([mx, my, mr], i) => { for (let k = 0; k < 6; k++) { const ang = rnd(i * 9 + k) * TAU, rr0 = mr * h * 0.75 * Math.sqrt(rnd(i * 13 + k + 3));
    const fx = mx * h + sw + Math.cos(ang) * rr0, fy = my * h + Math.sin(ang) * rr0 * 0.8;
    if (flowers) { ctx.globalAlpha = a * flowers; for (let j = 0; j < 5; j++) circle(fx + Math.cos(j * 1.26) * h * 0.012, fy + Math.sin(j * 1.26) * h * 0.012, h * 0.011, j % 2 ? '#F08A24' : '#E0452C'); circle(fx, fy, h * 0.008, '#FFD27A'); ctx.globalAlpha = a; } } });
  ctx.restore();
}
// Pushpaka vimana: Kubera's golden flying palace-chariot taken by Ravana. riders(deckY) drawn inside the pavilion, behind the front rail.
// origin = deck centre. s 1 ≈ 900 px wide.
export function pushpaka(x, y, s = 1, t = 0, { riders = null, a = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y + Math.sin(t * 1.4) * 8); ctx.scale(s, s);
  glow(0, 40, 560, C.flame, 0.16);
  for (const [cx, cy, r] of [[-360, 150, 90], [-220, 175, 110], [0, 185, 130], [220, 175, 110], [360, 150, 90]]) ell(cx, cy, r, r * 0.45, 'rgba(246,231,200,0.55)');
  // pavilion back: pillars + shikhara
  ctx.fillStyle = '#B8862A'; for (const px of [-300, -120, 120, 300]) rr(px - 16, -330, 32, 330, 6), ctx.fill();
  ctx.fillStyle = '#E9B949'; ctx.beginPath(); ctx.moveTo(-340, -330); ctx.lineTo(340, -330); ctx.lineTo(300, -380); ctx.lineTo(-300, -380); ctx.fill();
  ctx.fillStyle = '#D9A520'; ctx.beginPath(); ctx.moveTo(-200, -380); ctx.quadraticCurveTo(-170, -560, 0, -640); ctx.quadraticCurveTo(170, -560, 200, -380); ctx.fill();
  ctx.strokeStyle = '#B8862A'; ctx.lineWidth = 6; for (let i = 1; i <= 4; i++) { const yy = -380 - i * 52; ctx.beginPath(); ctx.moveTo(-200 + i * 36, yy); ctx.lineTo(200 - i * 36, yy); ctx.stroke(); }
  circle(0, -652, 22, '#F2C230'); line([[0, -670], [0, -740]], '#8E5A3A', 6); ctx.fillStyle = C.saffron; ctx.beginPath(); ctx.moveTo(0, -740); ctx.lineTo(70 + Math.sin(t * 4) * 8, -722); ctx.lineTo(0, -700); ctx.fill();
  for (const fx of [-330, 330]) { line([[fx, -380], [fx, -450]], '#8E5A3A', 5); ctx.fillStyle = C.maroon; ctx.beginPath(); ctx.moveTo(fx, -450); ctx.lineTo(fx + 44 + Math.sin(t * 4 + fx) * 6, -438); ctx.lineTo(fx, -424); ctx.fill(); }
  if (riders) riders(0);
  // hull: boat body with lotus-petal trim and a swan prow
  ctx.fillStyle = '#C89A2E'; ctx.beginPath(); ctx.moveTo(-470, -20); ctx.lineTo(470, -20); ctx.quadraticCurveTo(430, 120, 300, 130); ctx.lineTo(-300, 130); ctx.quadraticCurveTo(-430, 120, -470, -20); ctx.fill();
  ctx.fillStyle = '#E9B949'; ctx.fillRect(-440, -110, 880, 100);   // front rail panel
  ctx.fillStyle = '#B8862A'; ctx.fillRect(-440, -118, 880, 14); ctx.fillRect(-440, -20, 880, 12);
  for (let i = -5; i <= 5; i++) { ctx.fillStyle = i % 2 ? C.maroon : '#8E2C3A'; ctx.beginPath(); ctx.moveTo(i * 80 - 26, -28); ctx.quadraticCurveTo(i * 80, -100, i * 80 + 26, -28); ctx.fill(); circle(i * 80, -64, 8, '#F2C230'); }
  for (let i = -6; i <= 6; i++) { ctx.fillStyle = '#F6E7C8'; ctx.beginPath(); ctx.moveTo(i * 70 - 28, 60); ctx.quadraticCurveTo(i * 70, 130, i * 70 + 28, 60); ctx.fill(); }
  // swan prow (right)
  ctx.fillStyle = '#F6F1E4'; ctx.beginPath(); ctx.moveTo(440, -10); ctx.quadraticCurveTo(560, -40, 540, -170); ctx.quadraticCurveTo(530, -230, 580, -240); ctx.quadraticCurveTo(630, -235, 620, -200); ctx.lineTo(650, -190); ctx.lineTo(612, -180); ctx.quadraticCurveTo(570, -190, 580, -150); ctx.quadraticCurveTo(600, 0, 470, 60); ctx.fill();
  circle(592, -214, 6, C.ink);
  ctx.restore();
}
// Indrajit's binding arrows (sharabandha): glowing golden-green shafts lying across and around a figure. No wounds or blood.
export function bindArrows(x, y, len, t = 0, { n = 6, rot = 0, a = 1, seed = 2 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot);
  for (let i = 0; i < n; i++) { const yy = lerp(-len * 0.42, len * 0.42, i / Math.max(1, n - 1)), an = 0.5 + (rnd(seed + i) - 0.5) * 0.4, L = 120 + rnd(seed + i * 3) * 40;
    ctx.save(); ctx.translate(yy, (rnd(seed + i * 7) - 0.5) * 40); ctx.rotate(Math.PI / 2 + an);
    ctx.strokeStyle = 'rgba(180,255,160,0.25)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(-L, 0); ctx.lineTo(L, 0); ctx.stroke();
    line([[-L, 0], [L, 0]], '#E9D58A', 7);
    ctx.fillStyle = '#9FD08A'; ctx.beginPath(); ctx.moveTo(L + 26, 0); ctx.lineTo(L - 6, -12); ctx.lineTo(L - 6, 12); ctx.fill();
    ctx.fillStyle = '#F6E7C8'; for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(-L, 0); ctx.lineTo(-L - 22, k * 16); ctx.lineTo(-L + 18, 0); ctx.fill(); }
    ctx.restore(); }
  ctx.restore();
}
// Soft dream cloud (thought bubble) in the night look. contents() drawn clipped inside.
export function dreamCloud(x, y, r, a = 1, contents = null) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  glow(x, y, r * 1.5, C.flame, 0.2);
  const path = () => { ctx.beginPath(); for (let i = 0; i < 9; i++) { const an = i / 9 * TAU; ctx.moveTo(x + Math.cos(an) * r * 0.78 + r * 0.32, y + Math.sin(an) * r * 0.7); ctx.arc(x + Math.cos(an) * r * 0.78, y + Math.sin(an) * r * 0.7, r * 0.32, 0, TAU); } ctx.moveTo(x + r * 0.85, y); ctx.ellipse(x, y, r * 0.85, r * 0.75, 0, 0, TAU); };
  path(); ctx.fillStyle = '#2C2F66'; ctx.fill();
  ctx.save(); path(); ctx.clip(); if (contents) contents(); ctx.restore();
  ctx.strokeStyle = 'rgba(246,231,200,0.6)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(x, y, r * 0.98, r * 0.88, 0, 0, TAU); ctx.stroke();
  ctx.restore();
}
// Modern hospital corridor at night: pale wall, red-cross sign, ward door with round window, tube light, floor. Figures stand ~fy.
export function hospital(t, fy = 1180) {
  ctx.fillStyle = '#2E4A52'; ctx.fillRect(-300, -300, W + 600, fy + 300);
  ctx.fillStyle = '#3B5A62'; ctx.fillRect(-300, 620, W + 600, fy - 620);
  ctx.fillStyle = '#25393F'; ctx.fillRect(-300, fy, W + 600, H);
  ctx.fillStyle = '#3E585E'; for (let i = 0; i < 8; i++) ctx.fillRect(-300 + i * 220, fy + 80 + i % 2 * 10, 160, 6);
  glow(540, 120, 420, '#DDF4FF', 0.12); ctx.fillStyle = '#E8F6FF'; rr(380, 100, 320, 26, 10); ctx.fill();
  // ward door
  ctx.fillStyle = '#5E7A80'; ctx.fillRect(760, 330, 300, fy - 330); ctx.fillStyle = '#7A969C'; ctx.fillRect(780, 350, 260, fy - 350);
  circle(910, 520, 52, '#CFE9F2'); circle(910, 520, 40, '#A8D4E2'); line([[800, 760], [840, 760]], '#C8D8DC', 10);
  // red cross sign
  ctx.fillStyle = '#F6F1E4'; rr(120, 260, 180, 180, 20); ctx.fill(); ctx.fillStyle = C.red; ctx.fillRect(185, 290, 50, 120); ctx.fillRect(150, 325, 120, 50);
}
// Hospital waiting bench (steel, two seats). origin = seat top centre.
export function bench(x, y, w = 560) {
  ctx.fillStyle = '#5A6E78'; rr(x - w / 2, y - 150, w, 100, 14); ctx.fill();
  ctx.fillStyle = '#8A9EA8'; rr(x - w / 2 - 10, y - 14, w + 20, 34, 10); ctx.fill();
  ctx.fillStyle = '#3A4A52'; for (const lx of [-w / 2 + 30, w / 2 - 30]) ctx.fillRect(x + lx - 8, y + 20, 16, 200);
}
// Train compartment at night: window with passing lights, berth backs, fold table. Window centre (wx, wy).
export function trainInside(t, { wx = 540, wy = 520 } = {}) {
  ctx.fillStyle = '#3A4A6A'; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.fillStyle = '#2A3656'; ctx.fillRect(-300, 200, W + 600, 40);
  ctx.save(); rr(wx - 300, wy - 190, 600, 380, 40); ctx.clip();
  ctx.fillStyle = '#121838'; ctx.fillRect(wx - 300, wy - 190, 600, 380); stars(t, 20, wy - 190, wy + 60, 4, 0.7);
  for (let i = 0; i < 8; i++) { const px = ((i * 170 - t * 420) % 1360 + 1360) % 1360 - 340 + wx - 340; circle(px, wy + 60 + (i % 3) * 30, 6 + (i % 2) * 4, i % 2 ? '#FFD27A' : '#F2A65A'); }
  ctx.fillStyle = '#1A2244'; for (let i = 0; i < 6; i++) { const px = ((i * 230 - t * 260) % 1380 + 1380) % 1380 - 340 + wx - 340; ctx.beginPath(); ctx.moveTo(px, wy + 190); ctx.lineTo(px + 60, wy + 80 - (i % 3) * 30); ctx.lineTo(px + 120, wy + 190); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = '#8A9AB8'; ctx.lineWidth = 18; rr(wx - 300, wy - 190, 600, 380, 40); ctx.stroke(); line([[wx - 300, wy], [wx + 300, wy]], '#8A9AB8', 10);
  glow(540, 120, 380, '#FFE9C0', 0.1);
}

// ───────────── added 2026-12-21 (Arjuna's anger run) ─────────────
// a straight khadga / talwar. origin = grip, rot 0 = blade up. hilt:true draws only the hilt (blade in the scabbard)
export function talwar(x, y, s = 1, rot = 0, a = 1, hilt = false) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
  if (!hilt) { ctx.fillStyle = '#AEB9C6'; ctx.beginPath(); ctx.moveTo(-19, -40); ctx.lineTo(-22, -350); ctx.quadraticCurveTo(-14, -400, 6, -428); ctx.quadraticCurveTo(24, -390, 22, -350); ctx.lineTo(19, -40); ctx.fill();
    ctx.fillStyle = '#E8EEF4'; ctx.beginPath(); ctx.moveTo(-19, -40); ctx.lineTo(-22, -350); ctx.quadraticCurveTo(-14, -400, 6, -428); ctx.lineTo(0, -40); ctx.fill(); }
  ctx.fillStyle = C.gold; rr(-54, -52, 108, 22, 10); ctx.fill(); ctx.fillStyle = '#6E1F2C'; rr(-13, -32, 26, 74, 8); ctx.fill(); circle(0, 50, 20, C.gold); circle(0, 50, 8, C.red);
  ctx.restore();
}
// harsh words: a jagged red speech burst (origin = centre). text optional; tail [dx, dy] points at the speaker; scribble lines if no text
export function harshWords(x, y, w, h, t = 0, { text = '', tail = null, a = 1, color = '#B8323A', sc = 1 } = {}) {
  if (a <= 0.01) return;
  ctx.save(); ctx.translate(x + Math.sin(t * 31) * 2.5, y + Math.cos(t * 27) * 2.5); ctx.scale(sc, sc); ctx.globalAlpha *= a;
  const N = 26, path = (g) => { ctx.beginPath(); for (let i = 0; i < N; i++) { const an = i / N * TAU, k = (i % 2 ? 0.8 : 1) + rnd(i * 3.7) * 0.08; ctx.lineTo(Math.cos(an) * (w / 2 * k + g), Math.sin(an) * (h / 2 * k + g)); } ctx.closePath(); };
  if (tail) { ctx.fillStyle = color; const L0 = Math.hypot(...tail), nx = -tail[1] / L0 * 34, ny = tail[0] / L0 * 34; ctx.beginPath(); ctx.moveTo(nx + tail[0] * 0.2, ny + tail[1] * 0.2); ctx.lineTo(tail[0], tail[1]); ctx.lineTo(-nx + tail[0] * 0.2, -ny + tail[1] * 0.2); ctx.fill(); }
  path(0); ctx.fillStyle = '#7E1F2A'; ctx.fill(); path(-14); ctx.fillStyle = color; ctx.fill();
  if (text) nameText(text, 0, h * 0.03, h * 0.5, C.cream, 1, 'Deva');
  else { ctx.strokeStyle = C.cream; ctx.lineWidth = Math.max(6, h * 0.045); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (let j = -1; j <= 1; j++) { const ww = w * (j ? 0.24 : 0.3); ctx.beginPath(); for (let i = 0; i <= 8; i++) ctx.lineTo(-ww + i * ww / 4, j * h * 0.17 + (i % 2 ? 1 : -1) * h * 0.035); ctx.stroke(); } }
  ctx.restore();
}
// royal war tent (shivir) at night: striped cloth walls, scalloped valance, centre pole-lamps, carpet. openX = doorway onto the night camp
export function shivir(t, fy = 1180, { openX = 760, openW = 260, dim = 0, camp = true } = {}) {
  ctx.fillStyle = '#3B3058'; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = -4; i < 20; i++) { ctx.fillStyle = i % 2 ? '#463A68' : '#3B3058'; ctx.beginPath(); ctx.moveTo(540 + (i - 8) * 60, -300); ctx.lineTo(540 + (i - 7) * 60, -300); ctx.lineTo(540 + (i - 7) * 130, fy); ctx.lineTo(540 + (i - 8) * 130, fy); ctx.fill(); }
  if (openW) {   // doorway flap
    const top = 430; ctx.save(); ctx.beginPath(); ctx.moveTo(openX, top); ctx.quadraticCurveTo(openX + openW * 0.55, top + 260, openX + openW * 0.6, fy); ctx.lineTo(openX - openW * 0.6, fy); ctx.quadraticCurveTo(openX - openW * 0.55, top + 260, openX, top); ctx.clip();
    ctx.fillStyle = C.night; ctx.fillRect(openX - openW, top, openW * 2, fy - top); stars(t, 40, top, fy - 200, 7);
    if (camp) for (let i = 0; i < 3; i++) { const cx = openX - openW * 0.45 + i * openW * 0.45; ctx.fillStyle = '#2B3570'; ctx.beginPath(); ctx.moveTo(cx - 90, fy - 40); ctx.lineTo(cx, fy - 190); ctx.lineTo(cx + 90, fy - 40); ctx.fill(); circle(cx, fy - 70, 9, C.flame); glow(cx, fy - 70, 60, C.flame, 0.2, 3); }
    ctx.fillStyle = '#1E2650'; ctx.fillRect(openX - openW, fy - 44, openW * 2, 60); ctx.restore();
    ctx.strokeStyle = C.gold; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(openX - openW * 0.6, fy); ctx.quadraticCurveTo(openX - openW * 0.55, top + 260, openX, top); ctx.quadraticCurveTo(openX + openW * 0.55, top + 260, openX + openW * 0.6, fy); ctx.stroke();
  }
  ctx.fillStyle = C.maroon; ctx.fillRect(-300, -300, W + 600, 480); for (let i = -3; i < 14; i++) { ctx.beginPath(); ctx.arc(i * 110 + 20, 180, 55, 0, Math.PI); ctx.fillStyle = i % 2 ? C.saffronD : C.maroon; ctx.fill(); } ctx.fillStyle = C.gold; ctx.fillRect(-300, 172, W + 600, 10);
  for (const lx of [110, 970]) { line([[lx, 180], [lx, 330]], C.goldD, 5); ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(lx - 34, 330); ctx.lineTo(lx + 34, 330); ctx.lineTo(lx, 384); ctx.fill(); glow(lx, 330, 220, C.flame, 0.14); ell(lx, 312, 10, 20 + Math.sin(t * 8 + lx) * 2, C.flame); }
  ctx.fillStyle = '#2C2038'; ctx.fillRect(-300, fy, W + 600, H); ctx.fillStyle = '#7E2A3A'; ctx.beginPath(); ctx.moveTo(140, fy + 24); ctx.lineTo(940, fy + 24); ctx.lineTo(1300, H + 200); ctx.lineTo(-220, H + 200); ctx.fill(); ctx.fillStyle = C.goldD; ctx.fillRect(130, fy + 18, 820, 12);
  if (dim) { ctx.fillStyle = `rgba(10,8,24,${dim})`; ctx.fillRect(-300, -300, W + 600, H + 600); }
}
// low royal divan (seat for a cross-legged figure). origin = seat top centre
export function divan(x, y, w = 560, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = C.goldD; for (const k of [-1, 1]) { rr(k * (w / 2 - 40) - 24, 60, 48, 130, 12); ctx.fill(); }
  ctx.fillStyle = C.gold; rr(-w / 2, 40, w, 60, 16); ctx.fill(); ctx.fillStyle = '#C9A46A'; rr(-w / 2 + 14, -6, w - 28, 56, 26); ctx.fill(); ctx.fillStyle = '#F2E3C2'; rr(-w / 2 + 14, -10, w - 28, 36, 18); ctx.fill();
  ctx.fillStyle = C.saffronD; rr(-w / 2 - 6, -76, 110, 84, 36); ctx.fill(); rr(w / 2 - 104, -76, 110, 84, 36); ctx.fill();
  ctx.restore();
}
// a man bowing with his head at someone's feet (side view, facing right; flip for left). origin = ground just under the head
export function charanSparsh(x, y, s = 1, t = 0, { flip = false, skin = '#A8724F', skinD = '#8A5A3C', dhoti = '#F6F1E4', dhotiD = '#D8CDB2', cloth = C.saffron, k = 1 } = {}) {
  const sob = Math.sin(t * 5) * 3; ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  ctx.save(); ctx.translate(-420, -60); ctx.rotate((1 - k) * -0.6); ctx.translate(420, 60);
  ell(-250, 6, 330, 18, 'rgba(0,0,0,0.22)');
  ell(-610, -26, 60, 24, skinD); ctx.fillStyle = dhotiD; rr(-610, -78, 380, 78, 36); ctx.fill();   // shin on the ground
  ctx.fillStyle = dhoti; ctx.beginPath(); ctx.moveTo(-590, -50); ctx.quadraticCurveTo(-620, -270, -440, -290); ctx.quadraticCurveTo(-330, -270, -235, -70); ctx.quadraticCurveTo(-230, -20, -300, -22); ctx.lineTo(-560, -22); ctx.fill();
  ctx.strokeStyle = dhotiD; ctx.lineWidth = 7; for (const q of [0, 1, 2]) { ctx.beginPath(); ctx.moveTo(-500 + q * 50, -262 + q * 14); ctx.quadraticCurveTo(-450 + q * 50, -150, -420 + q * 52, -50); ctx.stroke(); }
  ctx.fillStyle = skin; ctx.beginPath(); ctx.moveTo(-480, -270); ctx.quadraticCurveTo(-330, -340 + sob, -170, -262 + sob); ctx.quadraticCurveTo(-90, -210 + sob, -70, -120); ctx.lineTo(-150, -70); ctx.quadraticCurveTo(-260, -110, -330, -120); ctx.fill();   // back
  ctx.strokeStyle = skinD; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-390, -262); ctx.quadraticCurveTo(-290, -285 + sob, -190, -235 + sob); ctx.stroke();
  ctx.fillStyle = cloth; ctx.beginPath(); ctx.moveTo(-300, -306 + sob); ctx.quadraticCurveTo(-240, -302 + sob, -205, -280 + sob); ctx.quadraticCurveTo(-240, -170, -330, -40); ctx.lineTo(-390, -50); ctx.quadraticCurveTo(-310, -180, -300, -306 + sob); ctx.fill();
  line([[-485, -262], [-335, -112]], C.goldD, 24);   // waistband
  // head: forehead down, hair and top knot
  ctx.save(); ctx.translate(-20, -104 + sob * 0.4); ctx.rotate(0.95); ell(0, 0, 100, 112, skin); ctx.fillStyle = C.dhair; ctx.beginPath(); ctx.arc(0, -6, 106, Math.PI * 0.92, Math.PI * 2.06); ctx.quadraticCurveTo(60, 10, 10, 6); ctx.quadraticCurveTo(-50, 40, -92, 34); ctx.fill(); ell(-30, -122, 42, 36, C.dhair); line([[-62, -104], [-4, -112]], C.gold, 12); ell(-46, 34, 16, 24, skinD); circle(-46, 62, 9, C.gold); ctx.restore();
  // arm reaching to the feet
  line([[-150, -190 + sob], [-110, -46], [96, -34]], skinD, 62); line([[-150, -190 + sob], [-110, -46], [96, -34]], skin, 52); circle(104, -34, 27, skin); line([[-150, -130], [-104, -118]], C.gold, 12); line([[44, -62], [44, -10]], C.gold, 12);
  ctx.restore(); ctx.restore();
}

// ───────────────────────── Ganesha circles his parents (2026-12-22) ─────────────────────────
// modak(x,y,s): sweet dumpling (pleated, pointed top). origin = base centre, s:1 ≈ 70 wide.
export function modak(x, y, s = 1, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#F3E6C4'; ctx.beginPath(); ctx.moveTo(-36, 0); ctx.quadraticCurveTo(-44, -40, 0, -78); ctx.quadraticCurveTo(44, -40, 36, 0); ctx.quadraticCurveTo(0, 10, -36, 0); ctx.fill();
  ctx.strokeStyle = '#D8C49A'; ctx.lineWidth = 3; for (const k of [-22, -8, 8, 22]) { ctx.beginPath(); ctx.moveTo(k, 2); ctx.quadraticCurveTo(k * 0.7, -40, 0, -74); ctx.stroke(); }
  ctx.restore();
}
// ganeshaHead(o): elephant head in front view, drawn in hero head-local space (origin = face centre, ~ hero head scale).
// ears flap with t · trunk curls to the viewer's right (vamamukhi) · broken tusk on his right (viewer's left) · gold mukut · red tilak.
// eyes open|closed|down|happy|up · trunkUp 0..1 lifts the curl · modak 0..1 a modak at the trunk tip.
export function ganeshaHead({ t = 0, eyes = 'open', skin = '#E7A36C', skinD = '#C9844F', crown = true, trunkUp = 0, modakA = 0, tilakA = 1 } = {}) {
  const flap = Math.sin(t * 2.2) * 0.07;
  for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * 120, -10); ctx.rotate(sx * flap);
    ell(sx * 80, 10, 120, 150, skinD); ell(sx * 78, 8, 112, 142, skin); ell(sx * 86, 14, 76, 104, '#E9A7A4'); ell(sx * 92, 20, 50, 72, '#F0BDB8');
    ctx.restore(); }
  ell(0, -20, 140, 150, skin);
  ell(-58, -118, 74, 54, skin); ell(58, -118, 74, 54, skin);   // forehead lobes
  if (crown) {
    ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-104, -134); ctx.lineTo(-92, -268); ctx.lineTo(-48, -236); ctx.lineTo(0, -330); ctx.lineTo(48, -236); ctx.lineTo(92, -268); ctx.lineTo(104, -134); ctx.quadraticCurveTo(0, -168, -104, -134); ctx.fill();
    ctx.fillStyle = C.goldD; ctx.beginPath(); ctx.moveTo(-108, -128); ctx.quadraticCurveTo(0, -168, 108, -128); ctx.lineTo(108, -152); ctx.quadraticCurveTo(0, -190, -108, -152); ctx.fill();
    circle(0, -214, 20, C.red); circle(0, -214, 9, '#FF9A8A'); circle(-62, -196, 9, C.red); circle(62, -196, 9, C.red); circle(0, -312, 9, C.red);
    for (let i = -4; i <= 4; i++) circle(i * 24, -146 + Math.abs(i) * 2, 5, '#FFF3C4');
  }
  if (tilakA) { ctx.save(); ctx.globalAlpha *= tilakA; ctx.fillStyle = C.red; ctx.beginPath(); ctx.ellipse(0, -80, 10, 26, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#F6F1E4'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-30, -112); ctx.quadraticCurveTo(0, -60, 30, -112); ctx.stroke(); ctx.restore(); }
  // eyes (small, kind)
  ctx.strokeStyle = '#3A2418'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 88, -34); ctx.quadraticCurveTo(sx * 64, -50, sx * 36, -40); ctx.stroke(); }
  const blink = (t % 4.1) > 3.98;
  for (const sx of [-1, 1]) {
    const ex = sx * 60, ey = -6;
    if (eyes === 'closed' || (blink && eyes !== 'happy')) { ctx.strokeStyle = '#3A2418'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(ex - 20, ey); ctx.quadraticCurveTo(ex, ey + 12, ex + 20, ey); ctx.stroke(); continue; }
    if (eyes === 'happy') { ctx.strokeStyle = '#3A2418'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(ex - 20, ey + 6); ctx.quadraticCurveTo(ex, ey - 14, ex + 20, ey + 6); ctx.stroke(); continue; }
    const down = eyes === 'down', up = eyes === 'up';
    ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 22, down ? 10 : 16, 0, 0, TAU); ctx.clip(); ell(ex, ey, 22, 16, '#FFFFFF');
    const py = ey + (down ? 6 : up ? -5 : 1); circle(ex, py, 12, '#3A2418'); circle(ex, py, 6, '#120B08'); circle(ex + 4, py - 4, 4, '#FFFFFF'); ctx.restore();
    ctx.strokeStyle = skinD; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(ex, ey, 23, down ? 10 : 16, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  }
  // tusks: his right (viewer's left) broken, his left whole
  ctx.fillStyle = '#FBF6EA'; ctx.beginPath(); ctx.moveTo(-58, 62); ctx.quadraticCurveTo(-74, 82, -70, 104); ctx.lineTo(-48, 98); ctx.quadraticCurveTo(-44, 80, -40, 66); ctx.fill();
  ctx.beginPath(); ctx.moveTo(58, 62); ctx.quadraticCurveTo(84, 120, 70, 172); ctx.quadraticCurveTo(64, 120, 40, 70); ctx.fill();
  // trunk: tapered, curling to the viewer's right
  const P = [[0, 10], [-24, 150 - trunkUp * 30], [30, 250 - trunkUp * 90], [120, 214 - trunkUp * 120]], pt = (u) => { const m = 1 - u; return [m * m * m * P[0][0] + 3 * m * m * u * P[1][0] + 3 * m * u * u * P[2][0] + u * u * u * P[3][0], m * m * m * P[0][1] + 3 * m * m * u * P[1][1] + 3 * m * u * u * P[2][1] + u * u * u * P[3][1]]; };
  for (const [c, add] of [[skinD, 8], [skin, 0]]) for (let i = 0; i < 24; i++) { const u0 = i / 24, u1 = (i + 1) / 24, w = lerp(74, 28, u0) + add; line([pt(u0), pt(u1)], c, w); }
  ctx.strokeStyle = skinD; ctx.lineWidth = 4; for (const u of [0.32, 0.42, 0.52, 0.62, 0.72]) { const [px, py] = pt(u), [qx, qy] = pt(u + 0.02), ang = Math.atan2(qy - py, qx - px) + Math.PI / 2, w = lerp(74, 28, u) * 0.42; ctx.beginPath(); ctx.moveTo(px - Math.cos(ang) * w, py - Math.sin(ang) * w); ctx.quadraticCurveTo(px + Math.cos(ang - 0.5) * 2, py + 6, px + Math.cos(ang) * w, py + Math.sin(ang) * w); ctx.stroke(); }
  const [tx, ty] = pt(1); circle(tx + 6, ty - 8, 14, skin); circle(tx + 8, ty - 10, 6, skinD);
  if (modakA) modak(tx + 14, ty - 14, 0.62, modakA);
  // smile beside the trunk base
  ctx.strokeStyle = '#9E3A36'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-58, 108); ctx.quadraticCurveTo(-42, 122, -28, 110); ctx.stroke();
}
// ganesha(o): Shri Ganesha on the hero rig (round belly, yellow dhoti, red angavastra, elephant head). Takes hero options
// (hands fold|hold|bless|down|give…, seated, walk, flip, s) + head options (eyes, trunkUp, modakA). Same scale as hero.
export function ganesha(o) {
  const skin = '#E7A36C', skinD = '#C9844F';
  hero({ look: 'epic', dhoti: '#F2C230', dhotiD: '#D9A520', clothC: '#C8323A', big: 1.12, janeu: true, ...o, skinC: skin, skinDC: skinD, belly: true, headless: true, crown: false, moustache: false, beard: null,
    headFn: () => ganeshaHead({ t: o.t || 0, eyes: o.eyes || 'open', skin, skinD, trunkUp: o.trunkUp ?? (o.hands === 'fold' ? 0.5 : 0), modakA: o.modakA || 0 }) });
}
// vel(x,y,s,rot,a): Kartikeya's spear head (leaf blade) on a shaft; origin = blade base.
export function vel(x, y, s = 1, rot = 0, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  glow(0, -70, 120, C.flame, 0.14, 3);
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-54, -60, 0, -170); ctx.quadraticCurveTo(54, -60, 0, 0); ctx.fill();
  ctx.fillStyle = '#FFE48A'; ctx.beginPath(); ctx.moveTo(0, -10); ctx.quadraticCurveTo(-24, -60, 0, -140); ctx.quadraticCurveTo(8, -70, 0, -10); ctx.fill();
  ctx.fillStyle = C.goldD; rr(-20, -6, 40, 18, 6); ctx.fill(); circle(0, -70, 7, C.red);
  ctx.restore();
}
// kartikeya(o): Kumara Kartikeya (young, crowned, red dhoti, gold angavastra, vel). Hero options. hands 'staff' holds the vel.
export function kartikeya(o) {
  const { x = 540, y = 900, s = 1, flip = false } = o, hs = o.hands || 'staff';
  hero({ look: 'epic', crown: true, moustache: false, dhoti: '#C8323A', dhotiD: '#9E2430', clothC: C.gold, kundal: false, ...o, hands: hs });
  if (hs === 'staff') vel(x + (flip ? -205 : 205) * s, y - 268 * s, s * 0.9);
}
// peacock(x,y,s,t,{fly,flip,rider,a}): Kartikeya's peacock (Paravani) in side view facing right. origin = body centre.
// fly 0 = standing (legs, train on the ground) · 1 = flying (wings beating, train streaming back). rider(x,y) draws on its back.
export function peacock(x, y, s = 1, t = 0, { fly = 0, flip = false, rider = null, a = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  const flapA = fly ? Math.sin(t * 7) : 0, trainDrop = lerp(120, 30, fly);
  // train (long tail) with eyespots
  ctx.fillStyle = '#2F7A4E'; ctx.beginPath(); ctx.moveTo(-60, -20); ctx.quadraticCurveTo(-300, -10 + trainDrop * 0.4, -560, trainDrop); ctx.lineTo(-540, trainDrop + 90); ctx.quadraticCurveTo(-280, 70 + trainDrop * 0.3, -40, 40); ctx.fill();
  ctx.fillStyle = '#3E9A5E'; ctx.beginPath(); ctx.moveTo(-60, -6); ctx.quadraticCurveTo(-300, 10 + trainDrop * 0.4, -540, trainDrop + 30); ctx.lineTo(-520, trainDrop + 70); ctx.quadraticCurveTo(-280, 56 + trainDrop * 0.3, -40, 28); ctx.fill();
  for (let i = 0; i < 9; i++) { const u = 0.25 + (i % 5) * 0.17, ex = lerp(-60, -540, u), ey = lerp(10, trainDrop + 45, u) + (i > 4 ? 28 : -10); ell(ex, ey, 22, 15, C.gold); ell(ex, ey, 15, 10, '#2FA08E'); ell(ex, ey, 8, 6, '#162A5A'); }
  // far wing
  ctx.save(); ctx.translate(10, -40); ctx.rotate(-0.4 - flapA * 0.7 * fly); ctx.fillStyle = '#8A5A34'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-120, -160, -60, -260 * Math.max(0.35, fly)); ctx.quadraticCurveTo(40, -120, 60, 0); ctx.fill(); ctx.restore();
  // legs
  if (fly < 0.5) { line([[-10, 60], [-20, 190]], '#B88A5A', 12); line([[30, 60], [40, 190]], '#B88A5A', 12); line([[-36, 192], [0, 192]], '#B88A5A', 8); line([[24, 192], [60, 192]], '#B88A5A', 8); }
  // body
  ell(0, 10, 120, 80, '#1F4E9A'); ell(10, 0, 100, 66, '#2B5DAE');
  // neck + head
  ctx.fillStyle = '#2B5DAE'; ctx.beginPath(); ctx.moveTo(40, -40); ctx.quadraticCurveTo(70, -140, 110, -200); ctx.lineTo(150, -190); ctx.quadraticCurveTo(110, -110, 110, -10); ctx.fill();
  circle(130, -200, 34, '#2B5DAE'); ell(138, -204, 13, 9, '#FFFFFF'); circle(140, -204, 5, '#120B08');
  ctx.fillStyle = '#5A4A3A'; ctx.beginPath(); ctx.moveTo(160, -206); ctx.lineTo(196, -194); ctx.lineTo(160, -188); ctx.fill();
  for (const k of [-0.3, 0, 0.3]) { const cx = 124 + Math.sin(k) * 60, cy = -236 - Math.cos(k) * 60; line([[124, -230], [cx, cy]], '#2B5DAE', 3); circle(cx, cy, 8, '#2FA08E'); }
  // near wing (over the body)
  ctx.save(); ctx.translate(0, -10); ctx.rotate(fly ? -0.2 - flapA * 0.6 : 0.15); ctx.fillStyle = '#B07A4A'; ctx.beginPath(); ctx.moveTo(60, 0); ctx.quadraticCurveTo(0, -30 - fly * 120, -140, -20 - fly * 150); ctx.quadraticCurveTo(-100, 40, 40, 40); ctx.fill(); ctx.fillStyle = '#8A5A34'; for (let i = 0; i < 4; i++) { ctx.fillRect(-100 + i * 30, 6 - fly * (40 - i * 8), 18, 26); } ctx.restore();
  ctx.restore();
  if (rider) rider(x + (flip ? 10 : -10) * s, y - 70 * s);
}
// mushak(x,y,s,t,{flip,modakA}): Ganesha's little mouse, side view facing right. origin = ground under the body.
export function mushak(x, y, s = 1, t = 0, { flip = false, modakA = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  ctx.strokeStyle = '#8E7E78'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-80, -30); ctx.quadraticCurveTo(-170, -10, -190, -70 + Math.sin(t * 3) * 10); ctx.stroke();
  ell(-6, -48, 92, 56, '#7E6E6A'); ell(0, -54, 80, 46, '#9A8A84');
  ell(80, -66, 50, 38, '#9A8A84'); ctx.fillStyle = '#9A8A84'; ctx.beginPath(); ctx.moveTo(100, -90); ctx.lineTo(160, -58 + Math.sin(t * 9) * 2); ctx.lineTo(100, -40); ctx.fill();
  circle(162, -58 + Math.sin(t * 9) * 2, 8, '#D98A8A'); circle(56, -106, 26, '#7E6E6A'); circle(56, -106, 16, '#E8A7A4'); circle(100, -76, 7, '#120B08'); circle(102, -78, 2.5, '#FFF');
  ell(-40, -2, 18, 8, '#E8A7A4'); ell(40, -2, 18, 8, '#E8A7A4');
  ctx.fillStyle = C.maroon; ctx.beginPath(); ctx.moveTo(-50, -100); ctx.quadraticCurveTo(-10, -112, 30, -98); ctx.lineTo(20, -60); ctx.lineTo(-40, -62); ctx.fill(); ctx.fillStyle = C.gold; ctx.fillRect(-46, -70, 64, 8);   // small saddle cloth
  if (modakA) modak(150, -40, 0.5, modakA);
  ctx.restore();
}
// asana(x,y,s,a,color): a small square seat mat seen at a slant (maroon with gold border + tassels). origin = centre.
export function asana(x, y, s = 1, a = 1, color = C.maroon) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  const q = (w, h, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-w + 30, -h); ctx.lineTo(w - 30, -h); ctx.lineTo(w, h); ctx.lineTo(-w, h); ctx.closePath(); ctx.fill(); };
  ell(0, 52, 230, 26, 'rgba(0,0,0,0.25)'); q(210, 46, C.goldD); q(200, 40, C.gold); q(176, 30, color);
  ctx.fillStyle = C.gold; for (const [k, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) circle(k * (v < 0 ? 170 : 200), v * 40, 10, C.flame);
  ctx.strokeStyle = C.gold; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, 70, 16, 0, 0, TAU); ctx.stroke();
  ctx.restore();
}
// prithvi(x,y,r,t,a): the earth as a flat round globe (blue sea, green lands turning), soft glow. origin = centre.
export function prithvi(x, y, r, t = 0, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; glow(x, y, r * 1.8, '#9FC3FF', 0.14);
  circle(x, y, r, '#2F63A8'); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
  const off = (t * 0.06 % 1) * r * 4;
  for (const [u, v, w, h] of [[0.2, -0.3, 0.55, 0.35], [1.1, 0.2, 0.45, 0.5], [1.9, -0.45, 0.4, 0.25], [2.6, 0.35, 0.6, 0.3], [3.3, -0.1, 0.35, 0.45]]) for (const k of [0, -4]) ell(x - r * 2 + ((u + k) * r + off) % (r * 4) + (u + k < 0 ? r * 4 : 0) - r * 0.0, y + v * r, w * r, h * r, '#4E9A5E');
  ell(x - r * 0.35, y - r * 0.4, r * 0.4, r * 0.22, 'rgba(255,255,255,0.12)');
  ctx.restore(); ctx.strokeStyle = '#BFD7FF'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  ctx.restore();
}
// orbit(cx,cy,rx,ry,k,{a,width,part}): golden pradakshina ring, k 0..1 progress (starts at the front, runs clockwise on screen).
// part 'back' = only the half behind the figures (y < cy), 'front' = the near half; draw back before them and front after.
export function orbit(cx, cy, rx, ry, k = 1, { a = 1, width = 10, part = 'all' } = {}) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round';
  if (part !== 'all') { ctx.beginPath(); if (part === 'back') ctx.rect(-400, -400, W + 800, cy + 400); else ctx.rect(-400, cy, W + 800, H + 400); ctx.clip(); }
  const a0 = Math.PI / 2, a1 = a0 + Math.min(1, k) * TAU;
  for (const [c, w] of [['rgba(255,201,74,0.25)', width * 3], [C.flame, width]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, a0, a1); ctx.stroke(); }
  ctx.restore();
}
// orbitPt(cx,cy,rx,ry,u): point on the ring at progress u (same parametrisation as orbit); back = true when behind.
export function orbitPt(cx, cy, rx, ry, u) { const an = Math.PI / 2 + u * TAU; return { x: cx + Math.cos(an) * rx, y: cy + Math.sin(an) * ry, back: Math.sin(an) < 0, depth: Math.sin(an) }; }


// ───────────── added 2026-12-23 (Vishwamitra run) ─────────────
// wallCalendar(x, y, s, ticks, {cross, crossK, fall, t}): a month grid on the wall; ticks = how many days have a gold tick (0..28);
// cross 0..1 draws one big red cross over the last ticked day; fall 0..1 makes the ticks drop away (effort "scattered"). No digits.
export function wallCalendar(x, y, s = 1, ticks = 0, { cross = 0, fall = 0, t = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#5A4A3A'; rr(-180, -230, 360, 470, 14); ctx.fill(); ctx.fillStyle = '#F7F3EA'; rr(-168, -200, 336, 430, 10); ctx.fill();
  ctx.fillStyle = C.maroon; rr(-168, -200, 336, 70, 10); ctx.fill(); ctx.fillRect(-168, -150, 336, 20);
  for (const k of [-90, 90]) { circle(k, -214, 14, '#3A2E2A'); line([[k, -232], [k, -196]], '#B9C2CC', 8); }
  const cell = (i) => [-126 + (i % 7) * 42, -96 + Math.floor(i / 7) * 74];
  ctx.strokeStyle = '#D8CDB2'; ctx.lineWidth = 2; for (let i = 0; i < 28; i++) { const [cx, cy] = cell(i); ctx.strokeRect(cx - 19, cy - 30, 38, 60); }
  for (let i = 0; i < Math.floor(ticks); i++) {
    const [cx, cy] = cell(i), f = clamp(fall * 1.6 - rnd(i * 3.3) * 0.6), dy = f * f * (900 + rnd(i) * 300), rot = f * (rnd(i * 5.1) - 0.5) * 6;
    ctx.save(); ctx.globalAlpha *= 1 - f * 0.8; ctx.translate(cx + f * (rnd(i * 2.2) - 0.5) * 200, cy + dy); ctx.rotate(rot);
    ctx.strokeStyle = C.goldD; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(-3, 10); ctx.lineTo(13, -12); ctx.stroke(); ctx.restore();
  }
  if (cross > 0) { const [cx, cy] = cell(Math.max(0, Math.floor(ticks) - 1)); ctx.save(); ctx.translate(cx, cy); ctx.scale(lerp(2.4, 1, eo(clamp(cross))), lerp(2.4, 1, eo(clamp(cross)))); ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-34, -40); ctx.lineTo(34, 40); ctx.moveTo(34, -40); ctx.lineTo(-34, 40); ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
// paper(x, y, s, rot, a): one loose notebook sheet (lines, no text) for scattering papers.
export function paper(x, y, s = 1, rot = 0, a = 1) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.fillStyle = '#F7F3EA'; rr(-70, -90, 140, 180, 6); ctx.fill(); ctx.fillStyle = '#C9D3E8'; for (let i = 0; i < 6; i++) ctx.fillRect(-50, -60 + i * 24, i % 2 ? 70 : 100, 6); ctx.fillStyle = '#E6A0A0'; ctx.fillRect(-56, -90, 3, 180); ctx.restore(); }
// tapasAura(x, y, r, t, {a, shatter, seed}): the glow of tapas around a seated rishi: gold rings + rays; shatter 0..1 breaks it into
// shards of light that fall and fade (tapas lost in a moment). Draw BEFORE the figure.
export function tapasAura(x, y, r, t = 0, { a = 1, shatter = 0, seed = 2 } = {}) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  if (shatter < 0.02) {
    glow(x, y, r * 1.4, C.flame, 0.22, 6);
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.1); for (let i = 0; i < 36; i++) { const an = i / 36 * TAU; ctx.globalAlpha = a * 0.38; line([[Math.cos(an) * r * 0.78, Math.sin(an) * r * 0.78], [Math.cos(an) * r * (0.95 + (i % 2) * 0.12), Math.sin(an) * r * (0.95 + (i % 2) * 0.12)]], '#FFE7A0', 7); } ctx.restore();
    ctx.globalAlpha = a * 0.6; ctx.strokeStyle = C.gold; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(x, y, r * 0.72, 0, TAU); ctx.stroke();
  } else {
    const k = clamp(shatter);
    glow(x, y, r * 1.4 * (1 - k), C.flame, 0.22 * (1 - k), 5);
    for (let i = 0; i < 26; i++) {
      const an = i / 26 * TAU + rnd(i + seed) * 0.2, rad = r * (0.72 + rnd(i * 2 + seed) * 0.3) + k * 120 * rnd(i * 4 + seed);
      const sx = x + Math.cos(an) * rad, sy = y + Math.sin(an) * rad + k * k * (500 + rnd(i * 7 + seed) * 600);
      ctx.save(); ctx.globalAlpha = a * (1 - k) * 0.9; ctx.translate(sx, sy); ctx.rotate(an + k * (rnd(i) - 0.5) * 8);
      ctx.fillStyle = i % 3 ? C.gold : '#FFE7A0'; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(0, -8); ctx.lineTo(22, 2); ctx.lineTo(2, 9); ctx.fill(); ctx.restore();
    }
  }
  ctx.restore();
}
// morningPark(t, fy, {sun}): an early-morning city park: dawn sky bands, low sun, soft trees, railing, walking path. Figures' feet ~fy+120.
export function morningPark(t, fy = 1080, { sun = 1 } = {}) {
  ['#5A4A7A', '#8A5C82', '#C9787A', '#EBA07A', '#F4C58A', '#F8DDA6'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-300, -300 + i * 170 + (i ? 200 : 0), W + 600, 2400); });
  glow(760, 760, 420, '#FFE7A0', 0.22 * sun); circle(760, 770, 110, '#FFE7B0');
  ctx.fillStyle = '#7A6A8E'; for (const [bx, bw, bh] of [[-60, 140, 260], [110, 120, 340], [260, 160, 220], [880, 130, 300], [1020, 150, 240]]) ctx.fillRect(bx, fy - 120 - bh, bw, bh);   // far buildings
  for (const [tx, th] of [[60, 420], [300, 360], [900, 400], [1060, 330]]) tree(tx, fy - 60, th, '#4E7A5A', t);
  ctx.fillStyle = '#6E9A6A'; ctx.fillRect(-300, fy - 80, W + 600, H);
  ctx.strokeStyle = '#3E4A4E'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-300, fy - 150); ctx.lineTo(W + 300, fy - 150); ctx.stroke(); for (let i = -6; i < 30; i++) line([[i * 46, fy - 150], [i * 46, fy - 80]], '#3E4A4E', 5);
  ctx.fillStyle = '#D9C3A0'; ctx.beginPath(); ctx.moveTo(-300, fy + 60); ctx.quadraticCurveTo(540, fy - 20, W + 300, fy + 60); ctx.lineTo(W + 300, fy + 260); ctx.quadraticCurveTo(540, fy + 180, -300, fy + 260); ctx.fill();
}

// ── Added 2026-12-24 (Draupadi's akshaya patra run) ─────────────────────────────
// akshayaPatra: the sun-given copper vessel (Vana Parva). origin = base centre; s 1 ≈ 300 px wide, 190 px tall.
// full 0..1 heaps rice + saag above the rim (with steam); grain 0..1 shows ONE rice grain + a saag bit on the rim (glint);
// sun = gold sun emblem on the belly; glowA soft golden aura; tilt radians.
export function akshayaPatra(x, y, s = 1, t = 0, { full = 0, grain = 0, sun = 1, glowA = 0, tilt = 0, a = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s);
  if (glowA) glow(0, -110, 330, C.flame, glowA);
  ell(0, 6, 140, 22, 'rgba(0,0,0,0.22)');
  ctx.fillStyle = '#8E4A2A'; ctx.beginPath(); ctx.moveTo(-118, -150); ctx.quadraticCurveTo(-190, -60, -110, -4); ctx.quadraticCurveTo(0, 18, 110, -4); ctx.quadraticCurveTo(190, -60, 118, -150); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#B5653A'; ctx.beginPath(); ctx.moveTo(-108, -150); ctx.quadraticCurveTo(-170, -64, -100, -14); ctx.quadraticCurveTo(-10, 4, 60, -10); ctx.quadraticCurveTo(140, -60, 100, -150); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#D9874F'; ctx.beginPath(); ctx.ellipse(-80, -92, 22, 44, 0.25, 0, TAU); ctx.fill();
  ctx.fillStyle = C.gold; ctx.fillRect(-150, -66, 300, 10); ctx.fillStyle = C.goldD; ctx.fillRect(-150, -56, 300, 4);
  if (sun) { ctx.save(); ctx.globalAlpha *= sun; ctx.translate(30, -104); ctx.fillStyle = C.gold; for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(-6, -22); ctx.lineTo(0, -36); ctx.lineTo(6, -22); ctx.fill(); } circle(0, 0, 22, C.gold); circle(0, 0, 13, C.saffron); ctx.restore(); }
  // rim + mouth
  ell(0, -152, 128, 26, C.goldD); ell(0, -156, 122, 22, C.gold); ell(0, -154, 102, 15, '#4A2414');
  if (full > 0) {
    ctx.save(); ctx.globalAlpha *= clamp(full * 1.5); const hgt = 70 * full;
    ctx.fillStyle = '#F6EBD2'; ctx.beginPath(); ctx.moveTo(-104, -156); ctx.quadraticCurveTo(-70, -156 - hgt * 1.2, 0, -156 - hgt * 1.3); ctx.quadraticCurveTo(70, -156 - hgt * 1.2, 104, -156); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFF8E8'; ell(-30, -156 - hgt * 0.95, 34, 10 * full + 2, '#FFF8E8');
    for (const [gx, gy] of [[-60, 0.45], [40, 0.7], [70, 0.35], [-20, 0.85]]) ell(gx, -156 - hgt * gy, 16, 7, '#5E8A3E');
    ctx.restore();
    steam(0, -170 - 70 * full, t, full);
  }
  if (grain > 0) {
    ctx.save(); ctx.globalAlpha *= grain;
    glow(74, -162, 60, '#FFF3C4', 0.5);
    ctx.save(); ctx.translate(70, -162); ctx.rotate(0.4); ell(0, 0, 9, 4.5, '#FFFDF4'); ctx.restore();
    ctx.save(); ctx.translate(88, -158); ctx.rotate(-0.3); ell(0, 0, 9, 5, '#4E8A3A'); ctx.restore();
    ctx.restore();
  }
  ctx.restore();
}
// pateela: modern steel cooking pot. origin = base centre (s 1 ≈ 220 px wide). lid 0 on … 1 lifted off and tilted;
// inside shows empty (scrape marks) when lifted; dal 0..1 fills it with yellow dal.
export function pateela(x, y, s = 1, { lid = 0, dal = 0, scrape = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#8E98A4'; rr(-112, -150, 224, 150, 16); ctx.fill();
  ctx.fillStyle = '#B9C2CC'; rr(-112, -150, 176, 150, 16); ctx.fill();
  ctx.fillStyle = '#DCE2E8'; ctx.fillRect(-90, -136, 16, 120);
  line([[-112, -120], [-140, -126]], '#6E7884', 12); line([[112, -120], [140, -126]], '#6E7884', 12);
  ell(0, -150, 114, 24, '#C9D0D8'); ell(0, -150, 102, 19, '#3E4652');
  if (dal > 0) ell(0, -150 + 6 * (1 - dal), 100 * (0.8 + 0.2 * dal), 17 * (0.8 + 0.2 * dal), '#E9B949');
  if (scrape) { ctx.save(); ctx.globalAlpha *= scrape; for (let i = 0; i < 3; i++) line([[-60 + i * 40, -150], [-30 + i * 40, -144]], '#6E7884', 3); ctx.restore(); }
  if (lid < 1) { ctx.save(); ctx.translate(lerp(0, 150, lid), lerp(-152, -300, lid)); ctx.rotate(lid * 0.5); ell(0, 0, 118, 22, '#A6B0BC'); ell(0, -4, 112, 18, '#C9D0D8'); circle(0, -14, 14, '#6E7884'); ctx.restore(); }
  ctx.restore();
}
// rishiLine: many small saffron-robed disciples walking in a line (ten thousand implied). Points from (x0,y0,s0) far to
// (x1,y1,s1) near; n figures; walk phase t; leave 0..1 slides them along toward the far end (going to bathe / leaving).
export function rishiLine(x0, y0, s0, x1, y1, s1, n, t, { walk = 1, leave = 0, a = 1, dir = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = n - 1; i >= 0; i--) {
    let u = i / (n - 1) - leave * 1.2; if (u < -0.05) continue; u = Math.max(0, u);
    const x = lerp(x0, x1, u) + Math.sin(i * 2.3) * 22, y = lerp(y0, y1, u), s = lerp(s0, s1, u);
    const bob = Math.abs(Math.sin(t * 5 * walk + i)) * 6 * s * walk;
    ctx.save(); ctx.translate(x, y - bob); ctx.scale(s * dir, s);
    ctx.fillStyle = C.saffronD; ctx.beginPath(); ctx.moveTo(-60, -260); ctx.lineTo(-90, 0); ctx.lineTo(90, 0); ctx.lineTo(60, -260); ctx.fill();
    ctx.fillStyle = C.saffron; ctx.beginPath(); ctx.moveTo(-58, -262); ctx.quadraticCurveTo(0, -280, 58, -262); ctx.lineTo(70, 0); ctx.lineTo(-20, 0); ctx.fill();
    ctx.fillStyle = C.dskinD; rr(-16, -300, 32, 44, 10); ctx.fill();
    circle(0, -330, 44, C.dskin); circle(0, -376, 26, '#2A1C18'); ell(0, -352, 46, 16, '#2A1C18');
    line([[-4, -318], [4, -318]], '#F6F1E4', 3);
    line([[66, -250], [78, 10]], '#7A4A26', 8);
    ctx.restore();
  }
  ctx.restore();
}
// lightRipple: golden rings of contentment spreading from (x,y); k 0..1 progress; n rings.
export function lightRipple(x, y, k, { n = 4, r = 900, a = 0.6, color = '#FFE7A0', sy = 1 } = {}) {
  ctx.save(); ctx.strokeStyle = color;
  for (let i = 0; i < n; i++) { const p = k * 1.3 - i * 0.18; if (p <= 0 || p >= 1) continue; ctx.globalAlpha = a * (1 - p); ctx.lineWidth = 14 * (1 - p) + 3; ctx.beginPath(); ctx.ellipse(x, y, r * p, r * p * sy, 0, 0, TAU); ctx.stroke(); }
  ctx.restore();
}
// kitchenModern: a modern Indian kitchen at evening (tiles, counter, shelf with steel dabbas, window, hanging lamp).
// counter top at cy; draw figures after it and call kitchenCounter(cy) to put the counter in front of them.
export function kitchenModern(t, { cy = 1080, lamp = true, win = true } = {}) {
  ctx.fillStyle = '#3A2E4A'; ctx.fillRect(-300, -300, W + 600, H + 600);
  ctx.fillStyle = '#433556'; for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) if ((r + c) % 2) ctx.fillRect(-60 + c * 140, cy - 440 + r * 70, 140, 70);
  if (win) windowNight(80, 230, 300, 360, t);
  ctx.fillStyle = '#5A4A6A'; ctx.fillRect(600, 330, 420, 22);
  ['#B9C2CC', '#C8734A', '#B9C2CC', '#E9B949'].forEach((c, i) => { ctx.fillStyle = c; rr(630 + i * 95, 250, 66, 80, 10); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(630 + i * 95 + 46, 250, 20, 80); });
  if (lamp) lampHang(540, 140, t);
}
export function kitchenCounter(cy = 1080) {
  ctx.fillStyle = '#5E4A3A'; ctx.fillRect(-300, cy, W + 600, H); ctx.fillStyle = '#7A5E48'; ctx.fillRect(-300, cy - 14, W + 600, 26);
}


// ───────────── added 2026-12-25 (Hanuman speaks softly to Sita run) ─────────────
// hanumanHead(): Shri Hanuman's vanara head in head-local space (origin = face centre, like hero's head): saffron-orange fur,
// light heart-shaped face with a rounded muzzle, small kind eyes, gold mukut, kundal, red urdhva tilak. Draws its own neck.
export function hanumanHead({ t = 0, eyes = 'open', mouth = 'soft', skin = '#D9772E', skinD = '#B45A1E', face = '#F4C28C', faceD = '#D49A62', crown = true, gaze = 0 } = {}) {
  ctx.fillStyle = skinD; rr(-42, 80, 84, 110, 22); ctx.fill();   // neck
  for (const sx of [-1, 1]) { ell(sx * 124, 14, 32, 38, skinD); ell(sx * 124, 14, 19, 25, faceD); }   // ears
  ell(0, 4, 128, 134, skin);
  ctx.fillStyle = skin; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 110, 40); ctx.lineTo(sx * 146, 70); ctx.lineTo(sx * 112, 92); ctx.fill(); }   // cheek fur tufts (round head, no pointed top)
  // face mask + muzzle
  ell(0, 8, 96, 84, face); ell(-40, -30, 46, 40, face); ell(40, -30, 46, 40, face);
  ell(0, 84, 80, 60, faceD); ell(0, 80, 76, 56, face);
  // brow ridge
  ctx.strokeStyle = skinD; ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 78, -22); ctx.quadraticCurveTo(sx * 48, -40, sx * 14, -26); ctx.stroke(); }
  // eyes
  const blink = (t % 4.3) > 4.18;
  for (const sx of [-1, 1]) {
    const ex = sx * 44, ey = 4;
    if (eyes === 'closed' || (blink && eyes !== 'happy')) { ctx.strokeStyle = '#3A2418'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(ex - 20, ey); ctx.quadraticCurveTo(ex, ey + 11, ex + 20, ey); ctx.stroke(); continue; }
    if (eyes === 'happy') { ctx.strokeStyle = '#3A2418'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(ex - 20, ey + 6); ctx.quadraticCurveTo(ex, ey - 13, ex + 20, ey + 6); ctx.stroke(); continue; }
    const down = eyes === 'down', up = eyes === 'up';
    ctx.save(); ctx.beginPath(); ctx.ellipse(ex, ey, 23, down ? 10 : 16, 0, 0, TAU); ctx.clip(); ell(ex, ey, 23, 16, '#FFFFFF');
    const px = ex + (eyes === 'cam' ? 0 : gaze * 9), py = ey + (down ? 6 : up ? -5 : 1); circle(px, py, 12, '#4A2A14'); circle(px, py, 6, '#120B08'); circle(px + 4, py - 4, 4, '#FFFFFF'); ctx.restore();
    ctx.strokeStyle = faceD; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(ex, ey, 24, down ? 10 : 16, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  }
  // nose + nostrils on the muzzle
  ctx.strokeStyle = faceD; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-14, 30); ctx.quadraticCurveTo(0, 40, 14, 30); ctx.stroke();
  ell(-12, 58, 7, 5, '#6E3A22'); ell(12, 58, 7, 5, '#6E3A22');
  // mouth
  ctx.fillStyle = '#9E3A36';
  if (mouth === 'smile') { ctx.beginPath(); ctx.moveTo(-34, 94); ctx.quadraticCurveTo(0, 122, 34, 94); ctx.quadraticCurveTo(0, 106, -34, 94); ctx.fill(); }
  else if (mouth === 'open') { ell(0, 102, 18, 13, '#6B2A2A'); }
  else if (mouth === 'sad') { ctx.beginPath(); ctx.moveTo(-24, 108); ctx.quadraticCurveTo(0, 94, 24, 108); ctx.quadraticCurveTo(0, 101, -24, 108); ctx.fill(); }
  else { ctx.strokeStyle = '#8E3A30'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-30, 96); ctx.quadraticCurveTo(0, 112, 30, 96); ctx.stroke(); }
  // kundal
  for (const sx of [-1, 1]) { circle(sx * 126, 66, 15, C.gold); circle(sx * 126, 66, 7, '#FFE08A'); }
  // mukut
  if (crown) {
    ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(-112, -84); ctx.lineTo(-100, -214); ctx.quadraticCurveTo(0, -252, 100, -214); ctx.lineTo(112, -84); ctx.quadraticCurveTo(0, -116, -112, -84); ctx.fill();
    ctx.fillStyle = C.goldD; ctx.beginPath(); ctx.moveTo(-54, -226); ctx.lineTo(0, -300); ctx.lineTo(54, -226); ctx.fill(); ctx.fillRect(-110, -110, 220, 18);
    circle(0, -168, 19, C.red); circle(-58, -156, 9, C.red); circle(58, -156, 9, C.red); circle(0, -282, 9, C.red);
  }
  // red urdhva tilak (U + centre line)
  ctx.strokeStyle = '#F6F1E4'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-12, -78); ctx.quadraticCurveTo(-12, -44, 0, -44); ctx.quadraticCurveTo(12, -44, 12, -78); ctx.stroke(); line([[0, -76], [0, -50]], C.red, 7);
}
// hanuman(o): Shri Hanuman on the hero rig: saffron-orange vanara, red dhoti, gold-yellow angavastra, janeu, tail curling up behind
// (viewer's right), gold armbands. Takes hero options (hands 'gada' | 'fold' | 'chin' | 'down' | 'bless' | 'open', seated, flip, s, walk)
// + head options (eyes, mouth, gaze, crown). tail:false hides the tail. Same scale as hero (origin = chest).
export function hanuman(o) {
  const skin = '#D9772E', skinD = '#B45A1E', { x = 540, y = 900, s = 1, t = 0, flip = false, tail = true } = o;
  if (tail) { ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
    const sw = Math.sin(t * 1.3) * 10, P = [[70, o.seated ? 190 : 140], [300, o.seated ? 220 : 190], [380 + sw, -60], [270 + sw, -300]];
    const pt = (u) => { const m = 1 - u; return [m * m * m * P[0][0] + 3 * m * m * u * P[1][0] + 3 * m * u * u * P[2][0] + u * u * u * P[3][0], m * m * m * P[0][1] + 3 * m * m * u * P[1][1] + 3 * m * u * u * P[2][1] + u * u * u * P[3][1]]; };
    for (const [c, w] of [[skinD, 62], [skin, 50]]) { for (let i = 0; i < 26; i++) line([pt(i / 26), pt((i + 1) / 26)], c, w * lerp(1, 0.8, i / 26));
      const [tx, ty] = pt(1); ctx.strokeStyle = c; ctx.lineWidth = w * 0.8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(tx - 62, ty, 62, 0, -Math.PI * 1.75, true); ctx.stroke(); }
    const [tx, ty] = pt(1); ell(tx - 62 + Math.cos(-Math.PI * 1.75) * 62, ty + Math.sin(-Math.PI * 1.75) * 62, 30, 30, skinD);   // tuft at the tip
    ctx.restore(); }
  hero({ look: 'epic', dhoti: '#C8323A', dhotiD: '#9E2430', clothC: '#F2C230', big: 1.08, janeu: true, ...o, skinC: skin, skinDC: skinD, headless: true, crown: false, moustache: false, beard: null,
    headFn: () => hanumanHead({ t, eyes: o.eyes || 'open', mouth: o.mouth || 'soft', gaze: o.gaze || 0, crown: o.crown !== false, skin, skinD }) });
}
// lankaNight(t, fy, {towers, moon}): night garden of the Ashoka vatika: indigo sky + stars, far golden Lanka towers, dark lawn. Figures sit ~fy.
export function lankaNight(t, fy = 1180, { towers = 1, moon = [860, 230] } = {}) {
  skyNight(t, { moon, moonR: 62 });
  if (towers) { ctx.save(); ctx.globalAlpha *= towers;
    for (const [x, h, w] of [[90, 380, 90], [210, 300, 70], [360, 460, 110], [700, 340, 80], [820, 420, 100], [990, 300, 80]]) {
      ctx.fillStyle = '#3A3266'; rr(x - w / 2, fy - 360 - h, w, h + 40, 8); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x - w * 0.6, fy - 360 - h + 4); ctx.quadraticCurveTo(x, fy - 360 - h - w * 1.2, x + w * 0.6, fy - 360 - h + 4); ctx.fill();
      ctx.fillStyle = C.gold; ctx.globalAlpha = towers * 0.55; for (let k = 0; k < 3; k++) rr(x - 10, fy - 330 - h + k * 70, 20, 30, 6), ctx.fill(); ctx.globalAlpha = towers;
      circle(x, fy - 360 - h - w * 0.62, 7, C.gold); }
    ctx.restore(); }
  ctx.fillStyle = '#17243A'; ctx.beginPath(); ctx.moveTo(-300, fy - 300); ctx.quadraticCurveTo(540, fy - 380, W + 300, fy - 300); ctx.lineTo(W + 300, H + 300); ctx.lineTo(-300, H + 300); ctx.fill();
  ctx.fillStyle = '#1C2E2A'; ctx.fillRect(-300, fy - 40, W + 600, H);
  for (let i = 0; i < 26; i++) { const gx = rnd(i * 7 + 1) * W, gy = fy - 20 + rnd(i * 5 + 2) * 300; line([[gx, gy], [gx - 8, gy - 26]], '#2A4A3A', 5); line([[gx, gy], [gx + 8, gy - 22]], '#2A4A3A', 5); }
}
// branchCanopy(x, y, s, t, {front}): a big tree branch with leaf clusters + Ashoka flowers, for a figure sitting on it.
// origin = sitting point on the branch. Draw once with front:false before the figure and once with front:true after it
// (front clusters stay below / beside the sitter: never over the face).
export function branchCanopy(x, y, s = 1, t = 0, { front = false, a = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  const sw = Math.sin(t * 0.9) * 6;
  if (!front) {
    ctx.fillStyle = '#3A2420'; ctx.beginPath(); ctx.moveTo(-900, 70); ctx.quadraticCurveTo(-300, -10, 420, 10); ctx.quadraticCurveTo(560, 14, 700, -40); ctx.lineTo(710, -10); ctx.quadraticCurveTo(560, 54, 420, 56); ctx.quadraticCurveTo(-300, 60, -900, 150); ctx.fill();
    for (const [cx, cy, r, c] of [[-520, -260, 260, '#1E3A2A'], [-120, -380, 300, '#24432F'], [330, -330, 260, '#1E3A2A'], [620, -190, 200, '#24432F'], [-760, -60, 200, '#24432F']]) ell(cx + sw, cy, r, r * 0.72, c);
  } else {
    for (const [cx, cy, r, c] of [[-430, 120, 170, '#24432F'], [430, 130, 180, '#1E3A2A'], [-760, 160, 160, '#1E3A2A'], [740, 40, 150, '#24432F']]) ell(cx + sw, cy, r, r * 0.6, c);
  }
  const pts = front ? [[-470, 90], [-380, 150], [420, 100], [500, 160], [720, 30], [-720, 150]] : [[-560, -300], [-420, -200], [-160, -420], [-40, -300], [300, -380], [420, -260], [600, -220], [-700, -60]];
  pts.forEach(([fx, fy], i) => { for (let j = 0; j < 5; j++) circle(fx + sw + Math.cos(j * 1.26) * 16, fy + Math.sin(j * 1.26) * 16, 14, j % 2 ? '#F08A24' : '#E0452C'); circle(fx + sw, fy, 10, '#FFD27A'); });
  ctx.restore();
}
// soundRipple(x, y, t, {a, color, dir, n}): soft arcs of gentle speech spreading from a mouth toward dir (radians).
export function soundRipple(x, y, t, { a = 0.7, color = '#FFE7A0', dir = Math.PI * 0.75, n = 4, r = 260 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const k = ((t * 0.55 + i / n) % 1), rr0 = 30 + k * r; ctx.globalAlpha = a * (1 - k) * 0.9; ctx.lineWidth = 8 * (1 - k) + 2; ctx.beginPath(); ctx.arc(x, y, rr0, dir - 0.45, dir + 0.45); ctx.stroke(); }
  ctx.restore();
}
// rakshasiGuard(x, y, s, t, {a, spear}): a rakshasi guard as a dark faceless silhouette with a spear (menace without faces or violence).
export function rakshasiGuard(x, y, s = 0.6, t = 0, { a = 1, flip = false, spear = true, sleep = 0 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.filter = 'brightness(0.16)';
  woman({ x, y, s, t, unmarried: true, saree: '#3A2A3A', sareeD: '#2A1E2A', blouse: '#3A2A3A', hands: 'down', eyes: 'closed', mouth: 'soft', flip, knots: 3, tilt: sleep * (flip ? -0.25 : 0.25) });
  ctx.filter = 'none';
  if (spear) { const sx = x + (flip ? -1 : 1) * 160 * s; line([[sx, y - 520 * s], [sx, y + 640 * s]], '#0E0A14', 14 * s + 2); ctx.fillStyle = '#0E0A14'; ctx.beginPath(); ctx.moveTo(sx - 18 * s, y - 520 * s); ctx.lineTo(sx, y - 600 * s); ctx.lineTo(sx + 18 * s, y - 520 * s); ctx.fill(); }
  ctx.restore();
}
// ravanaShadow(x, y, s, a): Ravana as a huge dark shadow with ten crowned heads (fear / suspicion, no face, no weapon).
export function ravanaShadow(x, y, s = 1, a = 0.7) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  glow(0, 250, 900, '#C0392B', 0.3); ctx.fillStyle = '#07050C';
  ctx.beginPath(); ctx.moveTo(-260, 900); ctx.quadraticCurveTo(-300, 300, -200, 120); ctx.quadraticCurveTo(0, 60, 200, 120); ctx.quadraticCurveTo(300, 300, 260, 900); ctx.fill();
  const heads = [[0, 0, 1], [-170, 30, 0.82], [170, 30, 0.82], [-320, 80, 0.7], [320, 80, 0.7], [-450, 140, 0.6], [450, 140, 0.6], [-560, 210, 0.52], [560, 210, 0.52], [-650, 290, 0.46]];
  for (const [hx, hy, k] of heads) { circle(hx, hy, 95 * k, '#07050C'); ctx.beginPath(); ctx.moveTo(hx - 80 * k, hy - 60 * k); ctx.lineTo(hx - 70 * k, hy - 170 * k); ctx.lineTo(hx, hy - 230 * k); ctx.lineTo(hx + 70 * k, hy - 170 * k); ctx.lineTo(hx + 80 * k, hy - 60 * k); ctx.fill(); }
  ctx.restore();
}

// ───────────────────────── Kunti / Karna run (2026-12-26) ─────────────────────────
// babyKarna(x,y,s,t,{eyes,glowA,kavach,kundal,wrap}): swaddled newborn, front view; origin = bundle centre. s:1 ≈ 300 wide, head top ≈ -160.
// kavach 0..1 shows Karna's natural golden scale mail at the chest; kundal 0..1 his golden sun earrings (both with soft glints).
export function babyKarna(x, y, s = 1, t = 0, { eyes = 'closed', glowA = 0.25, kavach = 1, kundal = 1, wrap = C.cream, wrapD = C.creamD, mouth = 'soft' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glowA) glow(0, -40, 330, C.flame, glowA);
  ell(0, -78, 104, 100, wrapD); ell(0, -80, 96, 92, wrap);   // hood behind the head
  ell(0, 44, 152, 122, wrapD); ell(0, 36, 142, 112, wrap);   // bundle
  ctx.strokeStyle = wrapD; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-128, 30); ctx.quadraticCurveTo(-10, 110, 128, 10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-60, 120); ctx.quadraticCurveTo(10, 80, 70, 128); ctx.stroke();
  if (kavach > 0) {   // golden scale mail on the chest, just under the chin
    ctx.save(); ctx.globalAlpha *= kavach;
    glow(0, -2, 150, C.flame, 0.18);
    ctx.fillStyle = C.goldD; ctx.beginPath(); ctx.moveTo(-84, -18); ctx.quadraticCurveTo(0, -40, 84, -18); ctx.lineTo(70, 38); ctx.quadraticCurveTo(0, 62, -70, 38); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip();
    for (let r = 0; r < 4; r++) for (let c = -5; c <= 5; c++) { const sx = c * 18 + (r % 2 ? 9 : 0), sy = -24 + r * 17; ctx.fillStyle = r % 2 ? C.gold : '#F2CC62'; ctx.beginPath(); ctx.arc(sx, sy, 10, 0, Math.PI); ctx.fill(); }
    ctx.restore();
    circle(0, 10, 15, C.flame); circle(0, 10, 8, C.flameCore);
    glint(-40 + ((t * 0.6) % 1) * 80, -6, 14, 0.8);
    ctx.restore();
  }
  // head
  ell(-86, -70, 16, 22, C.dskinD); ell(86, -70, 16, 22, C.dskinD);   // ears
  ell(0, -76, 80, 76, C.dskin);
  ctx.fillStyle = C.dhair; ctx.beginPath(); ctx.moveTo(-58, -128); ctx.quadraticCurveTo(0, -168, 58, -128); ctx.quadraticCurveTo(20, -140, 4, -116); ctx.quadraticCurveTo(-20, -142, -58, -128); ctx.fill();
  ell(-40, -46, 16, 10, '#E58F7A'); ell(40, -46, 16, 10, '#E58F7A');
  for (const sx of [-1, 1]) {
    const ex = sx * 30, ey = -72;
    if (eyes === 'closed') { ctx.strokeStyle = C.dhair; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(ex - 14, ey); ctx.quadraticCurveTo(ex, ey + 9, ex + 14, ey); ctx.stroke(); }
    else { ell(ex, ey, 13, 12, '#FFFFFF'); circle(ex, ey + 1, 9, '#2A1810'); circle(ex + 3, ey - 3, 3, '#FFFFFF'); }
  }
  ctx.strokeStyle = C.dskinD; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-4, -56); ctx.quadraticCurveTo(-7, -44, 2, -42); ctx.stroke();
  ctx.fillStyle = '#B5443F'; ctx.beginPath();
  if (mouth === 'smile') { ctx.moveTo(-16, -30); ctx.quadraticCurveTo(0, -16, 16, -30); ctx.quadraticCurveTo(0, -24, -16, -30); } else { ctx.moveTo(-10, -28); ctx.quadraticCurveTo(0, -22, 10, -28); ctx.quadraticCurveTo(0, -26, -10, -28); }
  ctx.fill();
  if (kundal > 0) {   // golden earrings
    ctx.save(); ctx.globalAlpha *= kundal;
    for (const sx of [-1, 1]) { glow(sx * 90, -42, 60, C.flame, 0.3); ctx.strokeStyle = C.gold; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(sx * 90, -38, 15, 0, TAU); ctx.stroke(); circle(sx * 90, -38, 6, C.flame); }
    ctx.restore();
  }
  ctx.restore();
}

// pitari(x,y,s,t,{bed,baby,babyY,wax,glowA,a}): Kunti's wicker basket-box, seen slightly from above; origin = bottom centre. s:1 ≈ 420 wide, 190 tall.
// bed 0..1 soft sheet + pillow inside · baby 0..1 the baby lying in it (babyY lifts him above, for lowering) · wax 0..1 waxed sheen + a sweeping glint.
export function pitari(x, y, s = 1, t = 0, { bed = 1, baby = 0, babyY = 0, wax = 1, glowA = 0, a = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  if (glowA) glow(0, -150, 360, C.flame, glowA);
  const topY = -190, rx = 210, ry = 58;
  ell(0, topY, rx, ry, '#7A4E2A'); ell(0, topY + 6, rx - 18, ry - 14, '#4A2E18');   // rim + dark inside
  if (bed > 0) { ctx.save(); ctx.globalAlpha *= bed; ell(0, topY + 8 + (1 - bed) * -40, rx - 26, ry - 20, C.cream); ell(-110, topY + 2 + (1 - bed) * -40, 62, 26, '#FFF6E2'); ctx.strokeStyle = C.creamD; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-60, topY + 20); ctx.quadraticCurveTo(40, topY + 34, 150, topY + 12); ctx.stroke(); ctx.restore(); }
  if (baby > 0) { ctx.save(); ctx.globalAlpha *= baby; ctx.translate(-10, topY - 8 - babyY); ctx.rotate(-Math.PI / 2); babyKarna(0, 0, 0.5, t, { glowA: 0.3 }); ctx.restore(); }
  // front wall (woven body)
  ctx.save(); ctx.beginPath(); ctx.moveTo(-rx, topY); ctx.lineTo(-rx + 26, 0); ctx.quadraticCurveTo(0, 30, rx - 26, 0); ctx.lineTo(rx, topY); ctx.quadraticCurveTo(0, topY + ry * 1.1, -rx, topY); ctx.closePath();
  ctx.fillStyle = '#A8723E'; ctx.fill(); ctx.clip();
  for (let r = 0; r < 7; r++) { const yy = topY + 20 + r * 28; ctx.fillStyle = r % 2 ? '#94612F' : '#B88248'; ctx.fillRect(-rx, yy, rx * 2, 14); }
  ctx.strokeStyle = '#7A4E2A'; ctx.lineWidth = 6; for (let i = -9; i <= 9; i++) { ctx.beginPath(); ctx.moveTo(i * 24, topY); ctx.lineTo(i * 22, 30); ctx.stroke(); }
  if (wax > 0) { ctx.globalAlpha = 0.22 * wax * a; ctx.fillStyle = '#FFF3D0'; ctx.fillRect(-rx, topY, rx * 2, 60); ctx.globalAlpha = 0.5 * wax * a; const gx = -rx + ((t * 0.45) % 1.4) * rx * 2; ctx.fillStyle = '#FFFBEA'; ctx.beginPath(); ctx.moveTo(gx, topY); ctx.lineTo(gx + 40, topY); ctx.lineTo(gx - 20, 30); ctx.lineTo(gx - 60, 30); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = '#6A4022'; ctx.lineWidth = 16; ctx.beginPath(); ctx.ellipse(0, topY, rx, ry, 0, 0.05 * Math.PI, 0.95 * Math.PI); ctx.stroke();   // front rim
  ctx.strokeStyle = C.maroon; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(0, topY + 8, rx - 4, ry, 0, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();   // rich cloth band
  ctx.restore();
}

// bus(x,y,s,t,{move,lit,rider}): modern intercity bus in side view facing right; origin = ground under the middle. s:1 ≈ 940 long, 420 tall.
// move = distance travelled (wheels turn) · rider(wx,wy) draws a passenger inside the 3rd window (clipped; window centre in bus-local px).
export function bus(x, y, s = 1, t = 0, { move = 0, lit = 1, rider = null, color = '#C8473A', colorD = '#9E3328' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const L = -470, R = 470, top = -420, bot = -70;
  if (lit) glow(R + 40, -150, 220, '#FFE7A0', 0.25 * lit);   // headlight beam
  ctx.fillStyle = colorD; rr(L, top + 8, R - L, bot - top, 40); ctx.fill();
  ctx.fillStyle = color; rr(L, top, R - L - 6, bot - top - 14, 40); ctx.fill();
  ctx.fillStyle = C.cream; ctx.fillRect(L + 10, -170, R - L - 30, 26); ctx.fillStyle = C.gold; ctx.fillRect(L + 10, -140, R - L - 30, 10);
  const wins = [-380, -250, -120, 10, 140, 270];
  wins.forEach((wx, i) => {
    ctx.save(); rr(wx, -370, 110, 150, 14); ctx.fillStyle = lit ? '#F2D79A' : '#2A3050'; ctx.fill(); ctx.clip();
    if (i === 2 && rider) rider(wx + 55, -295);
    ctx.globalAlpha = 0.18; ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(wx + 10, -370); ctx.lineTo(wx + 50, -370); ctx.lineTo(wx, -260); ctx.fill();
    ctx.restore();
  });
  ctx.fillStyle = '#2A3050'; rr(390, -380, 64, 210, 16); ctx.fill();   // windscreen
  circle(458, -120, 18, lit ? '#FFF3C4' : '#8E8E8E'); ctx.fillStyle = '#3A2A2A'; rr(L + 20, -230, 70, 140, 8); ctx.fill();   // light + door
  for (const wx of [-300, 300]) { circle(wx, -70, 72, '#1A1A24'); circle(wx, -70, 36, '#8E98A4'); ctx.save(); ctx.translate(wx, -70); ctx.rotate(move / 72); for (let k = 0; k < 5; k++) { ctx.rotate(TAU / 5); line([[0, 0], [0, -32]], '#5A6270', 6); } ctx.restore(); }
  ctx.restore();
}

// busStand(t, fy): city bus stand at night (cityNight skyline, platform, shelter roof on two posts, street lamp). Figures stand with feet ~fy.
export function busStand(t, fy = 1180) {
  cityNight(t, fy - 120);
  ctx.fillStyle = '#2E3358'; ctx.fillRect(-300, fy - 120, W + 600, 130); ctx.fillStyle = '#5A5E80'; ctx.fillRect(-300, fy, W + 600, 30); ctx.fillStyle = '#3A3E60'; ctx.fillRect(-300, fy + 30, W + 600, H);
  for (let i = 0; i < 10; i++) { ctx.fillStyle = '#C9C2A0'; ctx.fillRect(-80 + i * 140, fy - 56, 70, 10); }   // lane marks
  line([[60, fy], [60, 360]], '#8E98A4', 14); glow(60, 380, 260, '#FFE7A0', 0.22); ctx.fillStyle = '#B9C2CC'; rr(20, 350, 120, 30, 12); ctx.fill();   // lamp
}

// kusha grass mat spread on the earth (a forest bed), origin = mat centre; w/h in px at s 1
export function kushaMat(x, y, s = 1, { w = 1350, h = 260, k = 1, n = 70 } = {}) {
  const mw = w * s, mh = h * s;
  ell(x, y, mw / 2, mh / 2, '#2A4A30');
  for (let i = 0; i < n; i++) {
    const u = rnd(i * 1.3), v = rnd(i * 3.7) - 0.5; if (u > k) continue;
    const gx = x - mw * 0.42 + u * mw * 0.84, gy = y + v * mh * 0.8;
    line([[gx - 40 * s, gy + 10 * s], [gx + 40 * s, gy - 8 * s]], i % 3 ? '#8FA85A' : '#C9B76A', 10 * s);
  }
}

// ── Added 2026-12-28 (Sukanya and Chyavana run) ─────────────────────────────
// valmika (anthill) that has grown over a rishi in tapas. origin = ground centre; h 0..1 = how much of the mound stands
// (crumbling reveals what is drawn before it); glints 0..1 = two small shining points near the top (the rishi's eyes).
export function anthill(x, y, s = 1, t = 0, { h = 1, glints = 0, seed = 3 } = {}) {
  if (h <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const top = -560 * h;
  ctx.fillStyle = '#9A6A44'; ctx.beginPath(); ctx.moveTo(-300, 0);
  ctx.bezierCurveTo(-280, top * 0.45, -170, top * 0.95, -60, top); ctx.quadraticCurveTo(0, top - 40 * h, 60, top);
  ctx.bezierCurveTo(170, top * 0.95, 280, top * 0.45, 300, 0); ctx.closePath(); ctx.fill();
  ctx.save(); ctx.clip();
  ctx.fillStyle = '#82573A'; for (let i = 0; i < 7; i++) { const yy = -40 - i * 78 * h; rr(-280 + rnd(i * seed) * 120, yy, 240 + rnd(i + 5) * 200, 16, 8); ctx.fill(); }
  ctx.fillStyle = '#B5845A'; for (let i = 0; i < 12; i++) circle(-220 + rnd(i * 1.7) * 440, -30 - rnd(i * 3.1) * 520 * h, 8 + rnd(i) * 8, '#B5845A');
  ctx.restore();
  ell(0, 6, 330, 30, 'rgba(110,74,46,0.5)');
  if (glints > 0.01 && h > 0.7) { const p = 0.7 + Math.sin(t * 5) * 0.3; for (const gx of [-34, 34]) { glow(gx, top + 150, 50, '#FFE7A0', 0.35 * glints * p, 3); circle(gx, top + 150, 9, `rgba(255,240,190,${glints})`); } }
  ctx.restore();
}
// dust crumbs falling from a crumbling anthill (k 0..1 progress)
export function crumbs(x, y, w, k, { n = 18, seed = 4, a = 1 } = {}) {
  ctx.save(); for (let i = 0; i < n; i++) { const p = clamp(k * 1.4 - rnd(i * seed) * 0.4); if (p <= 0) continue; ctx.globalAlpha = a * (1 - p);
    circle(x - w / 2 + rnd(i * 2.3) * w, y + p * 260 + rnd(i) * 30, 6 + rnd(i + 7) * 6, '#9A6A44'); } ctx.restore();
}
// close-up of two clasped hands: his hand from the right (sleeve), hers from the left on top (bangles). origin = clasp centre.
export function handsHold(x, y, s = 1, t = 0, { his = '#C99572', hisD = '#A8774F', hers = C.dskin, hersD = C.dskinD, sleeve = '#8E6A4A', sareeC = '#8E2F5A', wrinkle = 0.6, glowA = 0.2, bangles = true } = {}) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 1.4) * 4); ctx.scale(s, s);
  if (glowA) glow(0, 0, 420, C.flame, glowA);
  // his forearm + sleeve from the right
  ctx.fillStyle = his; ctx.beginPath(); ctx.moveTo(700, 40); ctx.lineTo(120, 70); ctx.lineTo(110, 170); ctx.lineTo(700, 200); ctx.fill();
  ctx.fillStyle = sleeve; ctx.fillRect(430, 10, 400, 230); ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(430, 10, 30, 230);
  // his palm under, fingers curling round her hand (seen below)
  ctx.fillStyle = his; rr(-120, 50, 280, 150, 70); ctx.fill();
  for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? his : hisD; rr(-170 + i * 8, 70 + i * 30, 120, 36, 18); ctx.fill(); }
  // her forearm from the left with bangles
  ctx.fillStyle = hers; ctx.beginPath(); ctx.moveTo(-700, -20); ctx.lineTo(-150, 30); ctx.lineTo(-150, 150); ctx.lineTo(-700, 130); ctx.fill();
  ctx.fillStyle = sareeC; ctx.beginPath(); ctx.moveTo(-760, -70); ctx.lineTo(-470, -50); ctx.lineTo(-460, 180); ctx.lineTo(-760, 180); ctx.fill();
  if (bangles) for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? C.red : C.gold; rr(-440 + i * 30, -30 + i * 1.5, 22, 176, 10); ctx.fill(); }
  // her hand resting over his, fingers wrapping across the back of his hand
  ctx.fillStyle = hers; rr(-190, 20, 250, 135, 62); ctx.fill();
  for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? hers : hersD; rr(10, 34 + i * 30, 200 - Math.abs(i - 1.5) * 22, 32, 16); ctx.fill(); }
  ctx.fillStyle = hers; rr(-60, -6, 120, 44, 22); ctx.fill();   // thumb over the top
  ctx.strokeStyle = hersD; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-60, 60); ctx.quadraticCurveTo(-10, 50, 20, 60); ctx.stroke();
  // age lines on both
  if (wrinkle) { ctx.strokeStyle = `rgba(110,70,45,${0.45 * wrinkle})`; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(220 + i * 40, 100); ctx.quadraticCurveTo(235 + i * 40, 120, 225 + i * 40, 150); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-300 + i * 40, 10); ctx.quadraticCurveTo(-290 + i * 40, 30, -300 + i * 40, 60); ctx.stroke(); } }
  ctx.restore();
}
// reading glasses (round lenses, gold rim). origin = bridge centre; open 0..1 unfolds the temples.
export function chashma(x, y, s = 1, rot = 0, { a = 1, open = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (const cx of [-62, 62]) { circle(cx, 0, 50, 'rgba(200,230,245,0.35)'); ctx.strokeStyle = C.goldD; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(cx, 0, 50, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, 0, 34, -2.4, -1.6); ctx.stroke(); }
  ctx.strokeStyle = C.goldD; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-14, -6); ctx.quadraticCurveTo(0, -18, 14, -6); ctx.stroke();
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-110, -8); ctx.lineTo(-110 - 90 * open, -8 + 30 * (1 - open)); ctx.moveTo(110, -8); ctx.lineTo(110 + 90 * open, -8 + 30 * (1 - open)); ctx.stroke();
  ctx.restore();
}
// varmala: marigold-and-rose wedding garland hanging in a U from (x1,y1) to (x2,y2), dropping `drop` px at the middle.
export function varmala(x1, y1, x2, y2, drop = 200, { a = 1, n = 22, r = 16 } = {}) {
  ctx.save(); ctx.globalAlpha *= a;
  const mx = (x1 + x2) / 2, my = Math.max(y1, y2) + drop;
  for (let i = 0; i <= n; i++) { const u = i / n, x = (1 - u) * (1 - u) * x1 + 2 * u * (1 - u) * mx + u * u * x2, y = (1 - u) * (1 - u) * y1 + 2 * u * (1 - u) * (my + drop * 0.6) + u * u * y2;
    circle(x, y, r, i % 3 === 0 ? '#C8323A' : i % 3 === 1 ? '#F2A33A' : '#FFC94A'); circle(x - r * 0.3, y - r * 0.3, r * 0.35, 'rgba(255,240,200,0.6)'); }
  ctx.restore();
}
// photo frame on a wall (wooden, gold inner rim). contents() drawn clipped inside, in frame-local coords (0,0 = centre).
export function photoFrame(x, y, w, h, contents = null, { a = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; rr(-w / 2 + 10, -h / 2 + 14, w, h, 10); ctx.fill();
  ctx.fillStyle = '#6E4A2E'; rr(-w / 2, -h / 2, w, h, 10); ctx.fill(); ctx.fillStyle = C.goldD; ctx.fillRect(-w / 2 + 26, -h / 2 + 26, w - 52, h - 52);
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2 + 34, -h / 2 + 34, w - 68, h - 68); ctx.clip(); ctx.fillStyle = '#E6CFA3'; ctx.fillRect(-w, -h, 2 * w, 2 * h); if (contents) contents(); ctx.restore();
  ctx.restore();
}
// hospital bed (steel frame, white sheet, pillow) seen from the front-side. origin = mattress top centre. Draw a lying figure
// before blanket(); blanket covers from bx0 to the foot.
export function hospitalBed(x, y, s = 1, { blanketX = -60 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#8A9EA8'; ctx.fillRect(-440, 40, 880, 26); ctx.fillStyle = '#5A6E78'; for (const lx of [-420, 400]) ctx.fillRect(lx, 40, 22, 260);
  ctx.fillStyle = '#A8B8C0'; rr(-470, -180, 34, 480, 12); ctx.fill(); rr(436, -80, 34, 380, 12); ctx.fill();
  ctx.fillStyle = '#F2F6F8'; rr(-430, -10, 860, 60, 18); ctx.fill(); ell(-320, -24, 100, 40, '#FFFFFF');
  ctx.restore();
}
export function bedBlanket(x, y, s = 1, x0 = -60) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#7FA8C8'; rr(x0, -70, 430 - x0, 120, 30); ctx.fill(); ctx.fillStyle = '#9CC0DA'; rr(x0, -70, 40, 120, 20); ctx.fill(); ctx.restore(); }

// ───────────────────────── Kunti's prayer run (2026-12-29) ─────────────────────────
// oneRoom(t, fy, {bulb, diyaGlow}): old one-room rented home at night during a power cut: bare lime wall, small barred
// window, dead bulb on a wire, tin trunk, rolled bedding, clay floor. bulb 0 = off (power cut), 1 = on. Figures sit on fy.
export function oneRoom(t, fy = 1150, { bulb = 0, diyaGlow = 1, dx = 540 } = {}) {
  ctx.fillStyle = '#5E4B3E'; ctx.fillRect(-300, -300, W + 600, fy + 300);
  ctx.fillStyle = '#6A5546'; ctx.fillRect(-300, 160, W + 600, 30);
  for (let i = 0; i < 6; i++) ell(rnd(i * 3.3) * W, 300 + rnd(i * 5.1) * 700, 60 + rnd(i) * 50, 22 + rnd(i * 2) * 20, 'rgba(40,28,22,0.25)');   // damp patches
  ctx.fillStyle = '#4A3A30'; ctx.fillRect(-300, fy, W + 600, H); ctx.fillStyle = '#56443A'; ctx.fillRect(-300, fy, W + 600, 14);
  // small barred window with night sky
  ctx.save(); ctx.fillStyle = '#3A2C24'; ctx.fillRect(96, 286, 248, 228); ctx.fillStyle = C.night; ctx.fillRect(110, 300, 220, 200);
  for (let i = 0; i < 8; i++) circle(120 + rnd(i * 7) * 200, 310 + rnd(i * 9) * 150, 2.5, C.cream); circle(270, 350, 22, C.moon);
  for (let i = 1; i < 5; i++) line([[110 + i * 44, 300], [110 + i * 44, 500]], '#2A201A', 8); ctx.restore();
  // dead bulb on a wire
  line([[760, -300], [760, 250]], '#1E1612', 5); ctx.fillStyle = '#3A3A3A'; rr(744, 246, 32, 30, 6); ctx.fill();
  ell(760, 300, 34, 40, bulb ? '#FFF3C4' : 'rgba(210,210,200,0.35)'); if (bulb) glow(760, 300, 260, C.flame, 0.2 * bulb);
  // tin trunk + rolled bedding by the wall
  ctx.fillStyle = '#3E5A6A'; rr(800, fy - 150, 230, 150, 10); ctx.fill(); ctx.fillStyle = '#2E4A5A'; ctx.fillRect(800, fy - 120, 230, 12); circle(915, fy - 85, 12, C.goldD);
  ell(900, fy - 190, 120, 42, '#8E4A5E'); ell(900, fy - 190, 120, 42, 'rgba(0,0,0,0)'); line([[850, fy - 225], [850, fy - 155]], '#6E3A48', 8); line([[950, fy - 225], [950, fy - 155]], '#6E3A48', 8);
  // warm diya light pooled on the floor and wall
  if (diyaGlow) { glow(dx, fy - 60, 640, C.flame, 0.14 * diyaGlow); ell(dx, fy + 40, 420, 70, `rgba(255,201,74,${0.12 * diyaGlow})`); }
}
// bigHouse(x, y, s, t, {lit, rooms}): modern two-storey house at night (flat roof, big windows, gate, car-porch light).
// lit 0..1 lights the windows; rooms(i, wx, wy, ww, wh) draws a silhouette or a phone glow in window i (0..3). origin = ground centre.
export function bigHouse(x, y, s = 1, t = 0, { lit = 1, rooms = null } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#D8CBB4'; ctx.fillRect(-380, -760, 760, 760); ctx.fillStyle = '#C2B49A'; ctx.fillRect(-380, -400, 760, 24);
  ctx.fillStyle = '#5A5060'; ctx.fillRect(-410, -790, 820, 40); ctx.fillRect(-410, -430, 820, 32);
  const WIN = [[-320, -720, 260, 250], [60, -720, 260, 250], [-320, -350, 260, 230], [60, -350, 260, 230]];
  WIN.forEach(([wx, wy, ww, wh], i) => {
    ctx.fillStyle = '#4A4050'; ctx.fillRect(wx - 12, wy - 12, ww + 24, wh + 24);
    ctx.fillStyle = lit > 0 ? `rgba(255,${200 + i * 8},${110 + i * 20},${0.35 + 0.6 * lit})` : '#2A2F5E'; ctx.fillRect(wx, wy, ww, wh);
    if (rooms) { ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip(); rooms(i, wx, wy, ww, wh); ctx.restore(); }
    line([[wx + ww / 2, wy], [wx + ww / 2, wy + wh]], '#4A4050', 8);
  });
  ctx.fillStyle = '#6E4A2E'; rr(-60, -170, 120, 170, 10); ctx.fill(); circle(40, -85, 7, C.gold);
  glow(-200, -40, 160, C.flame, 0.15); ctx.fillStyle = '#FFE7A0'; rr(-220, -160, 40, 14, 6); ctx.fill();
  ctx.fillStyle = '#3A3346'; ctx.fillRect(-520, -110, 140, 110); ctx.fillRect(380, -110, 140, 110);   // boundary wall
  ctx.restore();
}
// featherLight(x, y, s, t, a): Krishna's presence as a glowing peacock feather with soft rings (no figure). Origin = feather centre.
export function featherLight(x, y, s = 1, t = 0, a = 1) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; glow(x, y, 300 * s, '#8FB8FF', 0.2); glow(x, y, 160 * s, C.flame, 0.18);
  peacockFeather(x, y + 110 * s, 1.1 * s, Math.sin(t * 1.3) * 0.08); ctx.restore();
}


// ───────────── added 2026-12-30 (Yudhishthira and the dog run) ─────────────
// vajra(x, y, s, rot, a): Indra's thunderbolt, gold, held at the grip (origin = grip centre, upright). s 1 ≈ 300 px tall.
export function vajra(x, y, s = 1, rot = 0, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  glow(0, 0, 150, C.flame, 0.16, 3);
  for (const k of [-1, 1]) {
    ctx.save(); ctx.scale(1, k);
    ell(0, -42, 26, 16, C.goldD); ell(0, -46, 22, 12, C.gold);   // lotus collar
    ctx.strokeStyle = C.goldD; ctx.lineWidth = 15; ctx.lineCap = 'round';
    for (const px of [-1, 1]) { ctx.beginPath(); ctx.moveTo(px * 14, -56); ctx.bezierCurveTo(px * 62, -80, px * 52, -128, 0, -150); ctx.stroke(); }
    ctx.strokeStyle = C.gold; ctx.lineWidth = 9;
    for (const px of [-1, 1]) { ctx.beginPath(); ctx.moveTo(px * 14, -56); ctx.bezierCurveTo(px * 62, -80, px * 52, -128, 0, -150); ctx.stroke(); }
    line([[0, -56], [0, -150]], C.gold, 12); circle(0, -152, 10, '#FFF3C4');
    ctx.restore();
  }
  ctx.fillStyle = C.goldD; rr(-15, -36, 30, 72, 10); ctx.fill(); ctx.fillStyle = C.gold; rr(-10, -32, 12, 64, 6); ctx.fill();
  ctx.restore();
}
// footprints(pts, t, {k, paws, a, glowA}): a trail of human footprints (and paw prints beside them) in snow along a polyline
// from far (first point, small) to near (last point, big). k 0..1 = how much of the trail is drawn (near end first appears last).
export function footprints(pts, t = 0, { k = 1, paws = true, a = 1, glowA = 0.5, s0 = 0.35, s1 = 1.2, n = 18 } = {}) {
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1); if (u > k) break;
    const m = pts.length - 1, j = Math.min(m - 1, Math.floor(u * m)), f = u * m - j;
    const x = lerp(pts[j][0], pts[j + 1][0], f), y = lerp(pts[j][1], pts[j + 1][1], f), sc = lerp(s0, s1, u);
    const side = i % 2 ? 1 : -1;
    if (glowA) glow(x, y, 60 * sc, C.flame, glowA * 0.2, 2);
    ell(x + side * 22 * sc, y, 14 * sc, 26 * sc, '#5E6CA6', side * 0.1); ell(x + side * 22 * sc, y - 3 * sc, 11 * sc, 21 * sc, '#3E4A82', side * 0.1);
    if (paws) { const px = x + 70 * sc, py = y + (i % 2 ? 8 : -8) * sc; ell(px, py, 11 * sc, 9 * sc, '#3E4A82'); for (const [dx, dy] of [[-10, -12], [-3, -16], [5, -16], [11, -11]]) circle(px + dx * sc, py + dy * sc, 3.6 * sc, '#3E4A82'); }
  }
  ctx.restore();
}

// ── Added 2026-12-31 (Uddalaka teaches Shvetaketu with salt, Chandogya 6.13) ──
// namak(x,y,s,a): a green leaf cup (dona) with a small white heap of salt crystals; origin = cup centre. salt 0..1 heap size.
export function namak(x, y, s = 1, { a = 1, salt = 1, tilt = 0 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s);
  ctx.fillStyle = '#4E8A3E'; ctx.beginPath(); ctx.moveTo(-90, -10); ctx.quadraticCurveTo(-70, 50, 0, 52); ctx.quadraticCurveTo(70, 50, 90, -10); ctx.fill();
  ell(0, -10, 90, 20, '#6FAE58'); ell(0, -10, 76, 14, '#3E7232');
  for (let i = -3; i <= 3; i++) line([[i * 22, 6], [i * 26, 44]], 'rgba(40,80,30,0.5)', 3);
  if (salt > 0) { ctx.fillStyle = '#FBFBF6'; ctx.beginPath(); ctx.moveTo(-62 * salt, -10); ctx.quadraticCurveTo(0, -10 - 70 * salt, 62 * salt, -10); ctx.fill();
    for (let i = 0; i < 9; i++) { const px = (rnd(i * 3.1) - 0.5) * 90 * salt, py = -14 - rnd(i * 5.3) * 40 * salt; ctx.fillStyle = i % 2 ? '#FFFFFF' : '#E4E8EC'; ctx.fillRect(px - 5, py - 5, 10, 10); } }
  ctx.restore();
}
// saltFall(x,y,k,{n,fall,spread,seed,a}): white crystals falling in a stream (k 0..1 progress)
export function saltFall(x, y, k, { n = 22, fall = 260, spread = 40, seed = 5, a = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = 0; i < n; i++) { const st = rnd(i * seed) * 0.6, p = clamp((k - st) / 0.4); if (p <= 0 || p >= 1) continue;
    const px = x + (rnd(i * 7.3) - 0.5) * spread, py = y + p * p * fall; ctx.fillStyle = i % 2 ? '#FFFFFF' : '#E4E8EC'; ctx.fillRect(px - 5, py - 5, 10, 10); }
  ctx.restore();
}
// jalPatra(x,y,s,t,{salt,dissolve,cut,level,marks,sparkle}): a wide clay water vessel, origin = bottom centre (~250*s tall).
//   salt 0..1 crystals resting on the water, dissolve 0..1 shrinks them away; cut 0..1 = cutaway view showing the water inside
//   (front of the pot becomes a window), level 0|1|2 = top/middle/bottom gold dip-ring highlighted, marks = array of levels already
//   tasted (a small white sparkle tick), sparkle 0..1 = salt shown as twinkling points spread through all the water.
export function jalPatra(x, y, s = 1, t = 0, { salt = 0, dissolve = 0, cut = 0, level = -1, marks = [], sparkle = 0, ripple = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const body = () => { ctx.beginPath(); ctx.moveTo(-200, -230); ctx.bezierCurveTo(-270, -150, -230, -10, -110, 0); ctx.lineTo(110, 0); ctx.bezierCurveTo(230, -10, 270, -150, 200, -230); ctx.closePath(); };
  ell(0, 6, 190, 22, 'rgba(0,0,0,0.25)');
  body(); ctx.fillStyle = '#A0522D'; ctx.fill();
  ctx.save(); body(); ctx.clip(); ctx.fillStyle = '#8A4424'; ctx.fillRect(60, -260, 260, 280); ctx.fillStyle = '#C0713F'; ctx.fillRect(-190, -200, 40, 150);
  ctx.fillStyle = '#E9B949'; ctx.fillRect(-300, -175, 600, 12); ctx.fillStyle = '#7E3F22'; ctx.fillRect(-300, -160, 600, 6);
  if (cut > 0) {   // cutaway: water inside
    ctx.globalAlpha *= cut; ctx.fillStyle = '#5FA8D0'; ctx.fillRect(-300, -222, 600, 240); ctx.fillStyle = '#7FC0E0'; ctx.fillRect(-300, -222, 600, 26);
    for (let i = 0; i < 5; i++) { const yy = -200 + i * 40 + Math.sin(t * 1.5 + i) * 4; ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(-240 + rnd(i) * 80, yy, 160 + rnd(i * 2) * 120, 6); }
    if (sparkle > 0) for (let i = 0; i < 60; i++) { const px = -200 + rnd(i * 1.7) * 400, py = -210 + rnd(i * 4.9) * 200, tw = 0.5 + 0.5 * Math.sin(t * 4 + i * 1.3);
      ctx.fillStyle = `rgba(255,255,255,${0.9 * sparkle * tw})`; ctx.beginPath(); ctx.arc(px, py, 3 + tw * 3, 0, TAU); ctx.fill(); }
    [-200, -120, -40].forEach((yy, li) => { const on = li === level, done = marks.includes(li);
      ctx.setLineDash([18, 12]); ctx.strokeStyle = on ? C.flame : 'rgba(255,240,200,0.35)'; ctx.lineWidth = on ? 8 : 4; ctx.beginPath(); ctx.moveTo(-230, yy); ctx.lineTo(230, yy); ctx.stroke(); ctx.setLineDash([]);
      if (on) glow(0, yy, 160, C.flame, 0.14);
      if (done) { ctx.save(); ctx.translate(250, yy); ctx.rotate(t); ctx.fillStyle = '#FFFFFF'; for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, -22); ctx.lineTo(6, 0); ctx.lineTo(-6, 0); ctx.fill(); } ctx.restore(); } });
  }
  ctx.restore();
  // rim + water surface
  ell(0, -230, 205, 42, '#B8683E'); ell(0, -230, 182, 32, '#6E3418'); ell(0, -226, 176, 28, '#5FA8D0'); ell(-40, -232, 90, 10, 'rgba(255,255,255,0.35)');
  if (ripple > 0) for (let i = 0; i < 3; i++) { const p = (ripple + i / 3) % 1; ctx.strokeStyle = `rgba(255,255,255,${0.5 * (1 - p)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, -226, 30 + p * 140, 6 + p * 22, 0, 0, TAU); ctx.stroke(); }
  const sv = salt * (1 - dissolve);
  if (sv > 0) for (let i = 0; i < 16; i++) { const px = (rnd(i * 2.3) - 0.5) * 160, py = -226 + (rnd(i * 6.1) - 0.5) * 30, r = 6 * sv + 1; ctx.fillStyle = `rgba(255,255,255,${Math.min(1, sv * 1.5)})`; ctx.fillRect(px - r, py - r, r * 2, r * 2); }
  if (dissolve > 0 && dissolve < 1) for (let i = 0; i < 10; i++) { const p = (dissolve * 2 + rnd(i)) % 1; ctx.fillStyle = `rgba(255,255,255,${0.5 * (1 - p)})`; circle((rnd(i * 3) - 0.5) * 140, -226 + p * 20, 3, ctx.fillStyle); }
  ctx.restore();
}
// waterDrop(x,y,r,t,{sparkle,a}): a big single drop of water (teardrop) with salt as twinkling points inside ("हर बूँद में")
export function waterDrop(x, y, r, t = 0, { sparkle = 1, a = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
  glow(0, 0, r * 1.8, '#8FD3FF', 0.12);
  const P = () => { ctx.beginPath(); ctx.moveTo(0, -r * 1.55); ctx.bezierCurveTo(r * 0.35, -r * 0.9, r, -r * 0.45, r, r * 0.1); ctx.arc(0, r * 0.1, r, 0, Math.PI); ctx.bezierCurveTo(-r, -r * 0.45, -r * 0.35, -r * 0.9, 0, -r * 1.55); ctx.closePath(); };
  P(); ctx.fillStyle = '#5FA8D0'; ctx.fill(); ctx.save(); P(); ctx.clip(); ctx.fillStyle = '#4A90B8'; ctx.fillRect(r * 0.2, -r * 2, r * 2, r * 4);
  ell(-r * 0.4, -r * 0.3, r * 0.16, r * 0.42, 'rgba(255,255,255,0.55)', -0.4);
  if (sparkle > 0) for (let i = 0; i < 46; i++) { const an = rnd(i * 2.1) * TAU, rad = Math.sqrt(rnd(i * 5.7)) * r * 0.9, px = Math.cos(an) * rad, py = r * 0.1 + Math.sin(an) * rad, tw = 0.5 + 0.5 * Math.sin(t * 4 + i);
    ctx.fillStyle = `rgba(255,255,255,${sparkle * (0.35 + 0.65 * tw)})`; ctx.beginPath(); ctx.arc(px, py, 3 + tw * 4, 0, TAU); ctx.fill(); }
  ctx.restore(); ctx.restore();
}
// trolley(x,y,s,color): a modern upright trolley bag with handle (origin = bottom centre)
export function trolley(x, y, s = 1, color = '#3A5894') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line([[-40, -330], [-40, -470], [40, -470], [40, -330]], '#2A2E3A', 12);
  ctx.fillStyle = color; rr(-100, -340, 200, 320, 26); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,0.18)'; rr(30, -340, 70, 320, 26); ctx.fill();
  for (const k of [-50, 0, 50]) { ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(k - 4, -320, 8, 280); }
  circle(-60, -8, 16, '#1A1A24'); circle(60, -8, 16, '#1A1A24');
  ctx.restore();
}
// laptop(x,y,s,glowA): open laptop on a table (origin = base front centre)
export function laptop(x, y, s = 1, glowA = 0.2) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glowA) glow(0, -120, 260, '#BFD7FF', glowA);
  ctx.fillStyle = '#2A2E3A'; ctx.beginPath(); ctx.moveTo(-150, -200); ctx.lineTo(150, -200); ctx.lineTo(140, -20); ctx.lineTo(-140, -20); ctx.fill();
  ctx.fillStyle = '#9FC3FF'; ctx.beginPath(); ctx.moveTo(-132, -186); ctx.lineTo(132, -186); ctx.lineTo(124, -34); ctx.lineTo(-124, -34); ctx.fill();
  for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(40,60,120,0.35)'; ctx.fillRect(-100, -160 + i * 30, 120 + rnd(i) * 80, 10); }
  ctx.fillStyle = '#3A3E4C'; ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(170, 0); ctx.lineTo(150, -20); ctx.lineTo(-150, -20); ctx.fill();
  ctx.restore();
}
// sofa(x,y,w): living-room sofa (origin = seat top centre)
export function sofa(x, y, w = 620, color = '#5A4A6A', shade = '#4A3A5A') {
  ctx.fillStyle = shade; rr(x - w / 2, y - 170, w, 190, 40); ctx.fill(); ctx.fillStyle = color; rr(x - w / 2 - 30, y, w + 60, 120, 36); ctx.fill();
  ctx.fillStyle = shade; rr(x - w / 2 - 50, y - 60, 90, 200, 30); ctx.fill(); rr(x + w / 2 - 40, y - 60, 90, 200, 30); ctx.fill();
}

// ───────────── added 2027-01-01 (Sita's chudamani run) ─────────────
// chudamani(x,y,s,t,{glowA,a,spin}): Sita's divine head-jewel: round gold ornament of petals, pearl ring, central ruby,
// a pearl drop below and a small hook above. origin = centre; s 1 ≈ 240 px wide.
export function chudamani(x, y, s = 1, t = 0, { glowA = 0.25, a = 1, spin = 0 } = {}) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  if (glowA) glow(0, 0, 260, C.flame, glowA);
  line([[0, -104], [0, -140]], C.goldD, 10); ctx.strokeStyle = C.gold; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, -152, 14, 0, TAU); ctx.stroke();
  ctx.save(); ctx.rotate(spin);
  for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; ctx.save(); ctx.rotate(an); ctx.fillStyle = i % 2 ? C.goldD : C.gold; ctx.beginPath(); ctx.moveTo(-22, -70); ctx.quadraticCurveTo(0, -128, 22, -70); ctx.closePath(); ctx.fill(); ctx.restore(); }
  ctx.restore();
  circle(0, 0, 82, C.goldD); circle(0, 0, 74, C.gold);
  for (let i = 0; i < 16; i++) { const an = i / 16 * TAU; circle(Math.cos(an) * 60, Math.sin(an) * 60, 9, '#FBF4E6'); circle(Math.cos(an) * 60 - 3, Math.sin(an) * 60 - 3, 3, '#FFFFFF'); }
  circle(0, 0, 44, C.goldD); circle(0, 0, 38, '#B0182E'); ell(0, 6, 30, 26, '#8E1024');
  ell(-12, -14, 13, 8, 'rgba(255,220,220,0.75)', -0.5); circle(14, 12, 4, 'rgba(255,200,200,0.5)');
  // pearl drop
  line([[0, 82], [0, 118]], C.goldD, 6); ell(0, 140, 18, 24, '#FBF4E6'); circle(-6, 132, 5, '#FFFFFF');
  for (let i = 0; i < 3; i++) { const an = t * 0.9 + i * 2.1; glint(Math.cos(an) * 70, Math.sin(an) * 70, 16 + 8 * Math.max(0, Math.sin(t * 3 + i * 2)), 0.5 + 0.5 * Math.sin(t * 2 + i)); }
  ctx.restore();
}

// dabba(x,y,s,{open,ladoo,a}): round steel tiffin box seen at a slant with laddoos inside; open 0..1 lifts the lid.
// origin = bottom centre; s 1 ≈ 300 px wide.
export function dabba(x, y, s = 1, { open = 0, ladoo = 4, a = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#8E98A4'; ctx.beginPath(); ctx.moveTo(-150, -150); ctx.lineTo(-150, 0); ctx.ellipse(0, 0, 150, 44, 0, Math.PI, 0, true); ctx.lineTo(150, -150); ctx.fill();
  ctx.fillStyle = '#B9C2CC'; ctx.fillRect(-150, -150, 60, 150); ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-110, -140, 16, 140);
  ctx.fillStyle = '#6E7884'; ctx.fillRect(-150, -60, 300, 8);
  ell(0, -150, 150, 44, '#5E6874'); ell(0, -146, 140, 38, '#4A525C');
  if (open > 0.05) for (let i = 0; i < ladoo; i++) { const lx = [-70, 0, 70, -35, 35][i] ?? 0, ly = [-150, -156, -150, -182, -182][i] ?? -160; circle(lx, ly, 36, '#E9962E'); circle(lx - 10, ly - 10, 12, '#F6C06A'); for (let k = 0; k < 5; k++) circle(lx + Math.cos(k * 1.7) * 20, ly + Math.sin(k * 2.3) * 18, 3, '#B86A1E'); }
  ctx.save(); ctx.translate(0, -150 - open * 150); ctx.rotate(-open * 0.35); ctx.translate(open * 90, 0);
  ell(0, 0, 156, 46, '#8E98A4'); ell(0, -10, 150, 42, '#B9C2CC'); ell(-40, -18, 60, 14, 'rgba(255,255,255,0.35)'); rr(-30, -40, 60, 24, 10); ctx.fillStyle = '#6E7884'; ctx.fill();
  ctx.restore();
  ctx.restore();
}

// palm(x,y,s,rot,{skin,skinD,sleeve,bangles,cup}): a hand seen from above, palm up, forearm coming from -x (rotate to aim).
// origin = palm centre; s 1 ≈ 170 px palm. cup curls the fingers.
export function palm(x, y, s = 1, rot = 0, { skin = C.dskin, skinD = C.dskinD, sleeve = null, bangles = false, cup = 0.3 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  line([[-520, 20], [-90, 0]], skinD, 124); line([[-520, 20], [-90, 0]], skin, 112);
  if (sleeve) { ctx.fillStyle = sleeve; rr(-640, -76, 240, 160, 30); ctx.fill(); }
  if (bangles) for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#C8323A' : C.gold; rr(-250 + i * 24, -66, 16, 136, 8); ctx.fill(); }
  ell(0, 0, 100, 86, skinD); ell(0, 0, 94, 80, skin);
  for (let i = 0; i < 4; i++) { const fy = -54 + i * 36, fl = [120, 140, 132, 106][i] * (1 - cup * 0.5); line([[70, fy], [70 + fl, fy + cup * 30]], skinD, 38); line([[70, fy], [70 + fl, fy + cup * 30]], skin, 30); }
  line([[10, -70], [70, -130]], skinD, 44); line([[10, -70], [70, -130]], skin, 36);
  ctx.strokeStyle = 'rgba(120,70,50,0.35)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-50, 30); ctx.quadraticCurveTo(0, 0, 50, 20); ctx.stroke();
  ctx.restore();
}

// aanchalKnot(x,y,s,t,{k,saree,sareeD,border}): close-up of the end of a saree (aanchal) with a small knot tied in it,
// two hands with bangles untying it; k 0..1 opens the knot and reveals the chudamani. origin = knot centre.
export function aanchalKnot(x, y, s = 1, t = 0, { k = 0, saree = '#D9A520', sareeD = '#B8862E', border = C.maroon } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // cloth panel
  ctx.fillStyle = sareeD; ctx.beginPath(); ctx.moveTo(-620, 120); ctx.quadraticCurveTo(0, 40, 620, 140); ctx.lineTo(620, 1300); ctx.lineTo(-620, 1300); ctx.fill();
  ctx.fillStyle = saree; ctx.beginPath(); ctx.moveTo(-620, 150); ctx.quadraticCurveTo(0, 70, 620, 170); ctx.lineTo(620, 1300); ctx.lineTo(-620, 1300); ctx.fill();
  ctx.strokeStyle = border; ctx.lineWidth = 36; ctx.beginPath(); ctx.moveTo(-620, 190); ctx.quadraticCurveTo(0, 110, 620, 210); ctx.stroke();
  ctx.strokeStyle = C.gold; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-620, 214); ctx.quadraticCurveTo(0, 134, 620, 234); ctx.stroke();
  for (let i = 0; i < 6; i++) { ctx.strokeStyle = 'rgba(120,80,20,0.25)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-500 + i * 190, 260); ctx.quadraticCurveTo(-470 + i * 190, 450, -520 + i * 190, 700); ctx.stroke(); }
  // the knot: a gathered bundle that opens into four flaps
  const o = eo(clamp(k));
  if (o > 0.02) glow(0, 0, lerp(80, 300, o), C.flame, 0.3 * o);
  for (let i = 0; i < 4; i++) { const an = -Math.PI / 2 + i * Math.PI / 2 + 0.6, r = lerp(40, 105, o); ctx.save(); ctx.rotate(an + o * 0.3); ctx.globalAlpha *= lerp(1, 0.55, o); ctx.fillStyle = i % 2 ? sareeD : saree; ctx.beginPath(); ctx.moveTo(-50, 0); ctx.quadraticCurveTo(0, -r * 0.2, 50, 0); ctx.lineTo(lerp(30, 70, o), r); ctx.quadraticCurveTo(0, r + 40, lerp(-30, -70, o), r); ctx.closePath(); ctx.fill(); ctx.restore(); }
  if (o < 0.6) { ctx.save(); ctx.globalAlpha *= 1 - o / 0.6; ell(0, 0, 90, 80, sareeD); ell(-10, -10, 80, 70, saree); ctx.strokeStyle = border; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(0, 0, 60, 0.4, 2.6); ctx.stroke(); line([[-20, -60], [-60, -140], [-10, -170]], sareeD, 34); line([[30, -60], [80, -130]], saree, 34); ctx.restore(); }
  if (o > 0.35) chudamani(0, -20, lerp(0.3, 0.8, o), t, { glowA: 0.2, a: seg(o, 0.35, 0.8) });
  // hands pulling the knot open
  const hx = lerp(150, 330, o);
  palm(-hx, 120, 0.9, -0.5, { bangles: true, cup: 0.6 });
  ctx.save(); ctx.scale(-1, 1); palm(-hx, 120, 0.9, -0.5, { bangles: true, cup: 0.6 }); ctx.restore();
  ctx.restore();
}

// cow(x,y,s,t,{flip,calf,headRot,walk,tail}): gentle Indian cow (hump, dewlap, short curved horns) in side view facing right;
// calf:true = a small calf (big head, long legs, no hump or horns). origin = ground under the body centre; s 1 ≈ 620 px long.
export function cow(x, y, s = 1, t = 0, { flip = false, calf = false, headRot = 0, walk = null, color = '#EFE8DC', shade = '#D6CCBC' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  const bw = calf ? 180 : 250, bh = calf ? 95 : 125, by = calf ? -290 : -330, leg = calf ? 230 : 250;
  const sw = walk == null ? 0 : Math.sin(walk) * 0.35;
  const legLen = -by - bh * 0.5;
  const L2 = (lx, ph, far) => { ctx.save(); ctx.translate(lx, by + bh * 0.5); ctx.rotate(ph); ctx.fillStyle = far ? shade : color; rr(-20, -10, 40, legLen + 10, 16); ctx.fill(); ctx.fillStyle = '#4A3A30'; rr(-22, legLen - 24, 44, 26, 8); ctx.fill(); ctx.restore(); };
  L2(-bw * 0.62, -sw, true); L2(bw * 0.55, sw, true);
  // tail
  const tw = Math.sin(t * 2.2) * 0.15;
  ctx.save(); ctx.translate(-bw * 0.95, by - bh * 0.35); ctx.rotate(0.25 + tw); line([[0, 0], [-30, 90], [-24, 190]], shade, 14); ell(-24, 205, 14, 26, '#4A3A30'); ctx.restore();
  ell(0, by, bw, bh, color); ell(0, by + bh * 0.45, bw * 0.92, bh * 0.45, shade);
  if (!calf) { ell(bw * 0.52, by - bh * 0.78, 80, 56, color); }
  L2(-bw * 0.5, sw, false); L2(bw * 0.66, -sw, false);
  // neck + head
  ctx.save(); ctx.translate(bw * 0.78, by - bh * 0.35); ctx.rotate(headRot);
  ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(-60, -50); ctx.quadraticCurveTo(80, -90, 140, -40); ctx.lineTo(170, 60); ctx.quadraticCurveTo(60, 110, -40, 90); ctx.fill();
  if (!calf) { ctx.fillStyle = shade; ctx.beginPath(); ctx.moveTo(0, 80); ctx.quadraticCurveTo(70, 200, 130, 90); ctx.fill(); }
  const hs = calf ? 1.05 : 1;
  ctx.save(); ctx.translate(150, -10); ctx.scale(hs, hs);
  ell(40, 30, 62, 86, color, -0.35); ell(78, 100, 40, 32, '#E7B9A8', -0.35); circle(86, 100, 6, '#8A5A50'); circle(70, 110, 5, '#8A5A50');
  ell(-24, -28, 48, 20, shade, -0.5); ell(-22, -28, 30, 11, '#E7B9A8', -0.5);
  if (!calf) { line([[10, -46], [4, -92], [28, -120]], '#D9C8A8', 16); line([[36, -44], [48, -90], [76, -106]], '#CDB890', 14); }
  circle(38, 6, 11, '#2A1E1A'); circle(35, 3, 4, '#FFFFFF'); ctx.strokeStyle = '#2A1E1A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(38, 4, 17, Math.PI * 1.1, Math.PI * 1.7); ctx.stroke();
  if (!calf) { ctx.fillStyle = '#C8323A'; ctx.beginPath(); ctx.moveTo(14, -30); ctx.lineTo(30, -6); ctx.lineTo(44, -34); ctx.fill(); }
  ctx.restore(); ctx.restore();
  ctx.restore();
}

// kameez(x,y,s,{color,check}): a son's old shirt, folded neatly (collar on top). origin = centre; s 1 ≈ 300 px wide.
export function kameez(x, y, s = 1, { color = '#7FA6D6', shade = '#5F86B8', check = true, rot = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = shade; rr(-150, -100, 300, 210, 18); ctx.fill(); ctx.fillStyle = color; rr(-144, -94, 288, 196, 14); ctx.fill();
  if (check) { ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 5; for (let i = -120; i <= 120; i += 40) { ctx.beginPath(); ctx.moveTo(i, -94); ctx.lineTo(i, 102); ctx.stroke(); } for (let j = -70; j <= 90; j += 40) { ctx.beginPath(); ctx.moveTo(-144, j); ctx.lineTo(144, j); ctx.stroke(); } }
  ctx.fillStyle = '#F6F1E4'; ctx.beginPath(); ctx.moveTo(-70, -96); ctx.lineTo(0, -40); ctx.lineTo(70, -96); ctx.lineTo(40, -110); ctx.lineTo(0, -80); ctx.lineTo(-40, -110); ctx.fill();
  ctx.fillStyle = shade; ctx.fillRect(-8, -40, 16, 140); for (let i = 0; i < 3; i++) circle(0, -10 + i * 40, 7, '#F6F1E4');
  ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(-144, 60, 288, 8);
  ctx.restore();
}

// yarnBall(x,y,s,a): a ball of red wool with two knitting needles (a mother's hand-knit sweater). origin = centre.
export function yarnBall(x, y, s = 1, a = 1, color = '#B8323A') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
  line([[-120, 90], [110, -110]], '#C8A46A', 12); line([[-100, -100], [120, 60]], '#C8A46A', 12); circle(110, -110, 12, C.goldD); circle(120, 60, 12, C.goldD);
  circle(0, 0, 80, color); ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 7;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(0, 0, 80, 30 + i * 10, -0.6 + i * 0.35, 0, TAU); ctx.stroke(); }
  line([[70, 40], [150, 110], [230, 100]], color, 9);
  ctx.restore();
}

// knit(x,y,w,h,color): V-stitch knit texture over a rectangle (sweater close-up / patch on a torso).
export function knit(x, y, w, h, color = 'rgba(255,255,255,0.16)') {
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 5;
  for (let cx = x + 14; cx < x + w; cx += 28) for (let cy = y + 10; cy < y + h; cy += 26) { ctx.beginPath(); ctx.moveTo(cx - 10, cy); ctx.lineTo(cx, cy + 12); ctx.lineTo(cx + 10, cy); ctx.stroke(); }
  ctx.restore();
}

// ── Added 2027-01-02 (Bhima carries his family out of the lac house) ─────────────
// blaze(x, y, w, h, t, {a, n, seed}): flat layered fire (maroon-red, saffron, gold tongues) with glow + rising sparks. origin = base centre.
export function blaze(x, y, w, h, t = 0, { a = 1, n = 9, seed = 3, sparks = 14 } = {}) {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha *= a;
  glow(x, y - h * 0.45, Math.max(w, h) * 0.9, '#FF8A3A', 0.16);
  const tongue = (cx, bw, th, ph, col) => {
    const f = Math.sin(t * 7 + ph) * 0.12, sway = Math.sin(t * 4.3 + ph * 1.7) * bw * 0.35;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx - bw, y);
    ctx.quadraticCurveTo(cx - bw * 0.9, y - th * 0.55, cx + sway, y - th * (1 + f));
    ctx.quadraticCurveTo(cx + bw * 0.9, y - th * 0.55, cx + bw, y); ctx.fill();
  };
  for (const [col, hk, wk] of [['#B8323A', 1, 1], [C.saffron, 0.72, 0.7], [C.flame, 0.45, 0.45]])
    for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, cx = x - w / 2 + u * w, th = h * hk * (0.55 + 0.45 * rnd(seed + i * 3.1)) * (1 - Math.abs(u - 0.5) * 0.8); tongue(cx, (w / n) * 0.9 * wk + 6, th, seed + i * 2.3, col); }
  for (let i = 0; i < sparks; i++) { const p = (t * 0.5 + rnd(seed * 7 + i)) % 1; ctx.globalAlpha = a * (1 - p) * 0.9; circle(x - w / 2 + rnd(i * 5.3 + seed) * w + Math.sin(t * 3 + i) * 20, y - h * 0.3 - p * h * 1.1, 5 * (1 - p) + 2, i % 2 ? C.flame : C.flameCore); }
  ctx.restore();
}
// lacPalace(x, y, s, t, {fire, night}): the house of lac at Varanavata (palace() in warm lac-red tones) with fire 0..1 climbing it. origin = base centre.
export function lacPalace(x, y, s = 1, t = 0, { fire = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const A = '#8A3A34', B = '#6E2A28', D = '#4E1C1E', win = '#2A0E12';
  // two-storey haveli: flat roofs, jharokha balconies, chhatri pavilions with small curved shikhara tops (no onion domes)
  ctx.fillStyle = B; ctx.fillRect(-420, -430, 840, 430); ctx.fillStyle = A; ctx.fillRect(-380, -400, 760, 400);
  ctx.fillStyle = D; ctx.fillRect(-440, -450, 880, 26); ctx.fillRect(-440, -220, 880, 20);
  for (let i = -3; i <= 3; i++) { ctx.fillStyle = win; ctx.beginPath(); ctx.moveTo(i * 105 - 30, 0); ctx.lineTo(i * 105 - 30, -110); ctx.quadraticCurveTo(i * 105, -150, i * 105 + 30, -110); ctx.lineTo(i * 105 + 30, 0); ctx.fill(); }
  for (let i = -3; i <= 3; i++) { const wx = i * 105; ctx.fillStyle = D; rr(wx - 44, -330, 88, 90, 8); ctx.fill(); ctx.fillStyle = win; rr(wx - 30, -320, 60, 64, 20); ctx.fill(); ctx.fillStyle = B; ctx.fillRect(wx - 50, -246, 100, 14); }
  const chhatri = (cx, by, w) => { ctx.fillStyle = D; ctx.fillRect(cx - w / 2, by - 12, w, 12); for (const px of [-w / 2 + 8, w / 2 - 16]) ctx.fillRect(cx + px, by - 90, 8, 80);
    ctx.fillStyle = B; ctx.fillRect(cx - w / 2 - 10, by - 104, w + 20, 16); ctx.fillStyle = A; ctx.beginPath(); ctx.moveTo(cx - w / 2, by - 104); ctx.quadraticCurveTo(cx - w * 0.3, by - 160, cx, by - 190); ctx.quadraticCurveTo(cx + w * 0.3, by - 160, cx + w / 2, by - 104); ctx.fill();
    circle(cx, by - 196, 8, C.goldD); };
  ctx.fillStyle = B; ctx.fillRect(-160, -560, 320, 110); ctx.fillStyle = D; ctx.fillRect(-176, -574, 352, 20);
  for (let i = -1; i <= 1; i++) { ctx.fillStyle = win; rr(i * 90 - 24, -540, 48, 70, 16); ctx.fill(); }
  chhatri(-330, -450, 110); chhatri(330, -450, 110); chhatri(0, -574, 140);
  if (fire > 0) { ctx.fillStyle = `rgba(255,140,60,${0.22 * fire})`; ctx.fillRect(-440, -600, 880, 600);
    blaze(0, 0, 900, lerp(150, 700, fire), t, { a: Math.min(1, fire * 2), n: 14, seed: 5, sparks: 20 });
    blaze(-330, -450, 200, 240 * fire, t + 1, { a: fire, n: 5, seed: 9, sparks: 4 }); blaze(330, -450, 200, 240 * fire, t + 2, { a: fire, n: 5, seed: 13, sparks: 4 }); }
  ctx.restore();
}
// tunnelCut(t, {k, fire, walkers}): cross-section at night: the burning lac house on the left at ground level, earth below, and the
// secret suranga running under it to an exit in the forest on the right. k 0..1 = progress of the family along the tunnel (a diya leads).
export function tunnelCut(t, { k = 0.5, fire = 1, fy = 640 } = {}) {
  skyNight(t, { moon: [860, 200], moonR: 60, band: false });
  for (let i = 0; i < 5; i++) tree(760 + i * 90, fy + 6, 260 + rnd(i) * 120, '#14253C', t);
  lacPalace(260, fy, 0.5, t, { fire });
  ctx.fillStyle = '#4A3226'; ctx.fillRect(-300, fy, W + 600, H); ctx.fillStyle = '#5A3E2E'; ctx.fillRect(-300, fy, W + 600, 18);
  for (let i = 0; i < 4; i++) { ctx.fillStyle = ['#3E2A20', '#452F24', '#3A261C', '#42291F'][i]; ctx.fillRect(-300, fy + 120 + i * 150, W + 600, 70); }
  for (let i = 0; i < 24; i++) ell(rnd(i * 3.7) * W, fy + 80 + rnd(i * 1.9) * 560, 14 + rnd(i) * 16, 9, '#2E1E16');
  // tunnel path
  const P = [[150, fy + 40], [180, fy + 330], [420, fy + 400], [760, fy + 360], [940, fy + 40]];
  ctx.save(); ctx.strokeStyle = '#1A100C'; ctx.lineWidth = 150; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(...P[0]); for (const p of P.slice(1)) ctx.lineTo(...p); ctx.stroke();
  ctx.strokeStyle = '#2A1A12'; ctx.lineWidth = 120; ctx.stroke(); ctx.restore();
  // walkers along it
  const pt = (u) => { const segs = P.length - 1, f = clamp(u) * segs, i = Math.min(segs - 1, Math.floor(f)), r = f - i; return [lerp(P[i][0], P[i + 1][0], r), lerp(P[i][1], P[i + 1][1], r)]; };
  const order = [[0, 1.25, 'bhima'], [-0.05, 0.9, 'kunti'], [-0.09, 1, 'm'], [-0.13, 1, 'm'], [-0.17, 0.95, 'm'], [-0.21, 0.95, 'm']];
  for (const [du, hs, who] of order) { const u = k + du; if (u < 0.02 || u > 0.98) continue; const [px, py] = pt(u); if (who === 'bhima') { glow(px + 30, py + 35 - 100, 160, C.flame, 0.22); diya(px + 26, py + 10 - 60, 0.32, t, 1); }
    walker(px, py + 55, 118 * hs, t * 6 + du * 20, { bow: false, color: '#0C0810', hair: who === 'kunti', saree: who === 'kunti', bun: true }); }
}
// wetCloth(x, y, s, t, {drip, color}): a soaked angavastra twisted into a bundle, dripping water. origin = bundle centre.
export function wetCloth(x, y, s = 1, t = 0, { drip = 1, color = C.saffron, wet = '#B8722A' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(-90, -30); ctx.quadraticCurveTo(0, -70, 90, -30); ctx.quadraticCurveTo(110, 30, 60, 70); ctx.quadraticCurveTo(0, 95, -60, 70); ctx.quadraticCurveTo(-110, 30, -90, -30); ctx.fill();
  ctx.fillStyle = wet; ell(-20, 30, 55, 30, wet); ell(40, 10, 30, 20, wet);
  ctx.strokeStyle = 'rgba(90,50,20,0.5)'; ctx.lineWidth = 6; for (const dx of [-50, -10, 30, 60]) { ctx.beginPath(); ctx.moveTo(dx, -40); ctx.quadraticCurveTo(dx + 10, 10, dx - 5, 70); ctx.stroke(); }
  ell(-30, -30, 22, 8, 'rgba(255,255,255,0.35)');
  if (drip) for (let i = 0; i < 5; i++) { const p = (t * 1.1 + i / 5) % 1, dx = -50 + i * 25; ctx.globalAlpha = drip * (1 - p); ell(dx, 80 + p * 240, 7, 11, '#9FD3FF'); }
  ctx.restore();
}
// banyan(x, y, h, t): wide vat-vriksha with hanging aerial roots (the family rests under it). origin = trunk base.
export function banyan(x, y, h = 700, t = 0, { color = '#143232', root = '#1C3A34', trunk = '#3A2A24' } = {}) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = trunk; ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(-40, -h * 0.4, -60, -h * 0.62); ctx.lineTo(60, -h * 0.62); ctx.quadraticCurveTo(40, -h * 0.4, 70, 0); ctx.fill();
  for (let i = 0; i < 9; i++) { const rx = -h * 0.75 + i * h * 0.19, top = -h * (0.62 + rnd(i) * 0.08); line([[rx, top], [rx + Math.sin(t * 0.6 + i) * 6, -h * (0.05 + rnd(i * 3) * 0.35)]], root, 7); }
  ctx.fillStyle = color; for (const [dx, dy, r] of [[0, -0.8, 0.36], [-0.45, -0.7, 0.3], [0.45, -0.7, 0.3], [-0.78, -0.62, 0.2], [0.78, -0.62, 0.2], [-0.2, -1.0, 0.24], [0.25, -1.0, 0.24]]) { ctx.beginPath(); ctx.arc(dx * h + Math.sin(t * 0.7 + dx) * 4, dy * h, r * h, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// BHIMA / family presets
export const BHIMA = { look: 'epic', big: 1.22, moustache: true, dhoti: '#3E6B4A', dhotiD: '#2F5438', clothC: C.saffron };
export const KUNTI = { unmarried: true, ascetic: true, saree: '#F2EDE2', sareeD: '#D8CDB2', blouse: '#E6D8BC', border: C.goldD, wrinkle: 0.25 };
export const BRO = {
  yudh: { look: 'epic', moustache: true, beard: '#2A1C18', dhoti: C.maroon, dhotiD: C.maroonD, clothC: '#F2E3C2' },
  arjuna: { look: 'epic', moustache: true, skinC: '#A8724F', skinDC: '#8A5A3C', dhoti: '#F6F1E4', dhotiD: '#D8CDB2', clothC: C.saffron },
  nakula: { look: 'epic', moustache: true, dhoti: C.blue, dhotiD: C.blueD, clothC: C.gold },
  sahadeva: { look: 'epic', moustache: true, dhoti: C.teal, dhotiD: '#225E60', clothC: C.cream },
};
// bhimaCarry({x, y, s, t, stage, run, sleepy}): Bhima carrying his family (Adi Parva CL): stage 1 = mother on his shoulder, 2 = + the twins on his
// sides, 3 = + Yudhishthira and Arjuna on his arms. run 0..1 bobs the whole group. origin = Bhima's chest.
export function bhimaCarry({ x = 540, y = 760, s = 1, t = 0, stage = 3, run = 0, eyes = 'open', mouth = 'soft', k1 = 1, k2 = 1, k3 = 1 } = {}) {
  const bob = run ? Math.abs(Math.sin(t * 9)) * -18 * run : 0;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(s, s);
  const held = (pre, hx, hy, hs, tilt, k) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha *= Math.min(1, k * 2); hero({ ...pre, x: hx, y: lerp(hy + 60, hy, eo(k)), s: hs, t, tilt, eyes: 'closed', mouth: 'soft', hands: 'down' }); ctx.restore(); };
  // twins behind the arms, lower at the hips
  if (stage >= 2) { held(BRO.nakula, -235, 430, 0.44, 0.2, k2); held(BRO.sahadeva, 235, 430, 0.44, -0.2, k2); }
  hero({ ...BHIMA, x: 0, y: 0, s: 1, t, eyes, mouth, hands: 'down', walk: run ? t * 9 : null });
  if (stage >= 3) { held(BRO.yudh, -310, 20, 0.44, 0.32, k3); held(BRO.arjuna, 310, 20, 0.44, -0.32, k3); }
  // forearms wrapped round the held brothers (drawn over them)
  if (stage >= 3) for (const sx of [-1, 1]) { line([[sx * 150, -100], [sx * 205, 110], [sx * 345, 100]], C.dskinD, 66); line([[sx * 150, -100], [sx * 205, 110], [sx * 345, 100]], C.dskin, 54); }
  // mother seated on his left shoulder (viewer's left), her hand on his head
  if (stage >= 1 && k1 > 0) { ctx.save(); ctx.globalAlpha *= Math.min(1, k1 * 2); const ky = lerp(-20, -222, eo(k1));
    woman({ ...KUNTI, x: -150, y: ky, s: 0.42, t, showLegs: false, hands: 'down', eyes: eyes === 'closed' ? 'closed' : 'down', mouth: 'soft' });
    ell(-150, ky + 86, 74, 20, KUNTI.sareeD); ell(-150, ky + 80, 68, 16, KUNTI.saree); line([[-205, ky + 86], [-215, ky + 150]], KUNTI.saree, 22); ctx.restore(); }
  ctx.restore();
}
