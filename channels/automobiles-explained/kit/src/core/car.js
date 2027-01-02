// Automobiles Explained: car components for the Inside Out look (flat fills, one darker shade, one light highlight).
// Cars face RIGHT; origin = ground point under the car's centre; at s = 1 a car is ~760 px long, ~330 px tall.
import { ctx, C, W, H, TAU, lerp, clamp, eo, rnd, rr, circle, ell, line, fillAll, bigText } from './lib.js';

export const CC = {
  blue: C.shirt, blueShade: C.shirtShade, old: '#E59A3B', oldShade: '#C27A26', chrome: '#C9CED8', tire: '#23262E',
  hub: '#B8BCC6', glass: '#A9D8EC', glassHi: '#E6F6FC', snow: '#FFFFFF', snowShade: '#DCE8EE', skyW: '#D7EAF2',
  road: '#7E8597', roadLine: '#F4F1EA', smoke: '#D8DCE2', smokeDark: '#6E7280', oil: '#C98A1E', oilHi: '#E0A93A',
  houseA: '#E9D3B0', houseB: '#CFE0E8', houseC: '#F0C9B8', roof: '#8C6A58', ice: '#EAF4F8', iceLine: '#C3DCE7',
};

// ═════════════ CAR ═════════════
function bodyModern() {
  ctx.beginPath(); ctx.moveTo(-380, -60); ctx.lineTo(-380, -170); ctx.quadraticCurveTo(-378, -196, -340, -200);
  ctx.lineTo(-300, -202); ctx.lineTo(-245, -318); ctx.quadraticCurveTo(-238, -330, -220, -330); ctx.lineTo(100, -330);
  ctx.quadraticCurveTo(122, -330, 135, -316); ctx.lineTo(232, -210); ctx.lineTo(340, -190); ctx.quadraticCurveTo(384, -180, 386, -140);
  ctx.lineTo(386, -60); ctx.quadraticCurveTo(386, -44, 370, -44); ctx.lineTo(-364, -44); ctx.quadraticCurveTo(-380, -44, -380, -60); ctx.closePath();
}
function bodyOld() {
  ctx.beginPath(); ctx.moveTo(-370, -60); ctx.quadraticCurveTo(-392, -150, -330, -190); ctx.lineTo(-250, -196);
  ctx.bezierCurveTo(-220, -330, 90, -340, 140, -205); ctx.lineTo(300, -192); ctx.quadraticCurveTo(388, -180, 384, -60);
  ctx.quadraticCurveTo(384, -44, 368, -44); ctx.lineTo(-354, -44); ctx.quadraticCurveTo(-370, -44, -370, -60); ctx.closePath();
}
function wheel(x, rot, xr) {
  if (xr) { ctx.beginPath(); ctx.arc(x, -52, 74, 0, TAU); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, -52, 40, 0, TAU); ctx.lineWidth = 6; ctx.stroke();
    for (let k = 0; k < 5; k++) { const a = rot + k * TAU / 5; line([[x, -52], [x + Math.cos(a) * 40, -52 + Math.sin(a) * 40]], C.cyan, 5); } return; }
  circle(x, -52, 76, CC.tire); circle(x, -52, 42, CC.hub); circle(x, -52, 14, CC.tire);
  for (let k = 0; k < 5; k++) { const a = rot + k * TAU / 5; circle(x + Math.cos(a) * 28, -52 + Math.sin(a) * 28, 6, '#8E939E'); }
}
/** o = { x, y, s, old, xray, color, shade, rot (wheel angle), frost 0..1, bob, lights, flip, t } */
export function car(o) {
  const s = o.s || 1, old = !!o.old, xr = !!o.xray;
  const col = o.color || (old ? CC.old : CC.blue), sh = o.shade || (old ? CC.oldShade : CC.blueShade);
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(o.flip ? -s : s, s);
  ell(0, -4, 400, 22, 'rgba(26,26,30,0.18)');
  ctx.save(); ctx.translate(0, o.bob || 0);
  if (o.pitch) { ctx.translate(0, -52); ctx.rotate(o.pitch); ctx.translate(0, 52); }
  const body = old ? bodyOld : bodyModern;
  if (xr) {
    body(); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.lineJoin = 'round'; ctx.stroke();
    ctx.save(); body(); ctx.clip();
    ctx.globalAlpha = 0.18; ctx.fillStyle = C.cyan; ctx.fillRect(-400, -340, 800, 300); ctx.globalAlpha = 1;
    line([[-60, -318], [-60, -60]], C.cyan, 4); line([[-300, -200], [232, -200]], C.cyan, 4);
    ctx.restore();
    // driver (cyan stick) + engine bay
    circle(-30, -262, 26, C.cyan); line([[-34, -236], [-60, -150], [20, -150], [60, -100]], C.cyan, 12); line([[-20, -220], [70, -205]], C.cyan, 10);
    ctx.beginPath(); ctx.arc(85, -210, 26, 0, TAU); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
    if (o.ev) evGuts(o); else engineBay(250, -130, 0.9, o.t || 0, o.inject ?? 1);
  } else {
    body(); ctx.fillStyle = col; ctx.fill();
    ctx.save(); body(); ctx.clip(); ctx.fillStyle = sh; ctx.fillRect(-400, -112, 800, 70); ctx.restore();
    // windows
    ctx.fillStyle = CC.glass;
    if (old) { ctx.beginPath(); ctx.moveTo(-226, -204); ctx.bezierCurveTo(-200, -300, -40, -312, -40, -300); ctx.lineTo(-40, -204); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-14, -300); ctx.bezierCurveTo(60, -296, 100, -260, 116, -204); ctx.lineTo(-14, -204); ctx.closePath(); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(-282, -204); ctx.lineTo(-234, -304); ctx.lineTo(-60, -304); ctx.lineTo(-60, -204); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-36, -304); ctx.lineTo(98, -304); ctx.lineTo(196, -204); ctx.lineTo(-36, -204); ctx.closePath(); ctx.fill(); }
    ctx.globalAlpha = 0.8; line([[old ? -150 : -200, -280], [old ? -120 : -170, -220]], CC.glassHi, 12); line([[40, -290], [80, -220]], CC.glassHi, 12); ctx.globalAlpha = 1;
    // door line, handle
    ctx.strokeStyle = sh; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-48, -196); ctx.lineTo(-48, -60); ctx.stroke();
    rr(-24, -170, 46, 12, 6); ctx.fillStyle = sh; ctx.fill();
    // lights
    if (old) { circle(360, -150, 26, CC.chrome); circle(360, -150, 18, C.yellow); rr(-386, -84, 780, 18, 9); ctx.fillStyle = CC.chrome; ctx.fill(); }
    else { rr(350, -172, 38, 34, 10); ctx.fillStyle = C.yellow; ctx.fill(); }
    rr(-386, -168, 18, 46, 6); ctx.fillStyle = C.red; ctx.fill();
    if (o.lights) { ctx.save(); ctx.globalAlpha = 0.35 * o.lights; ctx.beginPath(); ctx.moveTo(380, -160); ctx.lineTo(760, -260); ctx.lineTo(760, -40); ctx.closePath(); ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore(); }
    // frost / snow on roof
    if (o.frost > 0) {
      ctx.save(); ctx.globalAlpha = clamp(o.frost);
      ctx.beginPath(); if (old) { ctx.moveTo(-200, -262); ctx.bezierCurveTo(-140, -360, 60, -360, 100, -262); ctx.quadraticCurveTo(-50, -300, -200, -262); }
      else { ctx.moveTo(-250, -324); ctx.quadraticCurveTo(-240, -370, -150, -366); ctx.lineTo(60, -366); ctx.quadraticCurveTo(130, -362, 118, -324); ctx.closePath(); }
      ctx.fillStyle = CC.snow; ctx.fill();
      ctx.globalAlpha = 0.65 * clamp(o.frost); ctx.fillStyle = CC.ice;
      if (old) { ctx.beginPath(); ctx.moveTo(-226, -204); ctx.bezierCurveTo(-200, -300, -40, -312, -40, -300); ctx.lineTo(-40, -204); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-14, -300); ctx.bezierCurveTo(60, -296, 100, -260, 116, -204); ctx.lineTo(-14, -204); ctx.closePath(); ctx.fill(); }
      else { ctx.beginPath(); ctx.moveTo(-282, -204); ctx.lineTo(-234, -304); ctx.lineTo(-60, -304); ctx.lineTo(-60, -204); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(-36, -304); ctx.lineTo(98, -304); ctx.lineTo(196, -204); ctx.lineTo(-36, -204); ctx.closePath(); ctx.fill(); }
      ctx.restore();
    }
  }
  if (o.glow > 0 && !xr) { ctx.save(); ctx.globalAlpha = 0.5 * clamp(o.glow); circle(-384, -145, 50, C.red); ctx.globalAlpha = 0.9 * clamp(o.glow); circle(-384, -145, 22, '#FF6B6B'); ctx.restore(); }
  ctx.restore();
  if (o.springs) carSprings(o);
  wheel(-240, o.rot || 0, xr); wheel(240, o.rot || 0, xr);
  ctx.restore();
}
/** body point (local) after bob + pitch, for springs between the pitched body and the wheels */
function bodyPt(o, px, py) { const p = o.pitch || 0, dy = py + 52, c = Math.cos(p), sn = Math.sin(p); return [px * c - dy * sn, -52 + px * sn + dy * c + (o.bob || 0)]; }
function carSprings(o) {
  const sp = o.springs, hl = sp.hl || '';
  for (const [wx, key] of [[240, 'front'], [-240, 'rear']]) {
    const top = bodyPt(o, wx, -205), bot = [wx, -100];
    const col = hl === key || hl === 'both' ? C.yellow : (sp.red === key ? C.red : C.cyan);
    coil(bot[0], bot[1], top[0], top[1], 62, 5, col, 9);
  }
}

/** exhaust puffs behind a car at (x, y) (tailpipe in screen px), t = film time, a = strength 0..1, dark = coughing smoke */
export function exhaust(x, y, t, a = 1, dark = false, s = 1) {
  if (a <= 0) return;
  for (let i = 0; i < 7; i++) {
    const ph = (t * 0.9 + i / 7) % 1, r = (18 + ph * 70) * s;
    ctx.save(); ctx.globalAlpha = a * (1 - ph) * 0.85;
    circle(x - ph * 260 * s - rnd(i) * 20, y - ph * 140 * s + Math.sin(t * 3 + i) * 8, r, dark ? CC.smokeDark : CC.smoke);
    ctx.restore();
  }
}

// ═════════════ SCENES ═════════════
/** snowy street: pale sky, pastel houses, snow banks, grey road (top of road at gy) */
export function snowStreet(t, gy = 1120, flakes = 1) {
  fillAll(CC.skyW);
  const hs = [[-60, 300, CC.houseA], [230, 360, CC.houseB], [560, 280, CC.houseC], [830, 340, CC.houseA]];
  for (const [x, h, c] of hs) {
    const top = gy - 140 - h;
    ctx.beginPath(); ctx.moveTo(x - 10, top); ctx.lineTo(x + 140, top - 110); ctx.lineTo(x + 290, top); ctx.closePath(); ctx.fillStyle = CC.roof; ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 10, top); ctx.lineTo(x + 140, top - 110); ctx.lineTo(x + 290, top); ctx.lineTo(x + 250, top - 12); ctx.lineTo(x + 140, top - 84); ctx.lineTo(x + 30, top - 12); ctx.closePath(); ctx.fillStyle = CC.snow; ctx.fill();
    ctx.fillStyle = c; ctx.fillRect(x, top, 280, h + 20);
    for (let r = 0; r < Math.floor(h / 120); r++) for (let k = 0; k < 3; k++) { rr(x + 30 + k * 85, top + 40 + r * 120, 50, 70, 6); ctx.fillStyle = '#5B7FA3'; ctx.fill(); rr(x + 30 + k * 85, top + 40 + r * 120, 50, 14, [6, 6, 0, 0]); ctx.fillStyle = CC.snow; ctx.fill(); }
  }
  // snow bank, road, kerb
  ctx.fillStyle = CC.snow; ctx.fillRect(-300, gy - 150, W + 600, 160);
  ctx.fillStyle = CC.snowShade; ctx.fillRect(-300, gy - 20, W + 600, 20);
  ctx.fillStyle = CC.road; ctx.fillRect(-300, gy, W + 600, 900);
  ctx.fillStyle = CC.snow; ctx.globalAlpha = 0.5; for (let i = 0; i < 9; i++) ell(rnd(i) * W, gy + 30 + rnd(i + 4) * 500, 90 + rnd(i + 2) * 80, 14, CC.snow); ctx.globalAlpha = 1;
  if (flakes) snowfall(t, flakes);
}
export function snowfall(t, a = 1, n = 60) {
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < n; i++) {
    const sp = 90 + rnd(i) * 120, y = ((rnd(i + 7) * (H + 200) + t * sp) % (H + 200)) - 100;
    const x = rnd(i + 3) * (W + 200) - 100 + Math.sin(t * 1.3 + i) * 26;
    circle(x, y, 5 + rnd(i + 11) * 9, CC.snow);
  }
  ctx.restore();
}
/** scrolling road for a driving car: lane dashes move by offset */
export function driveRoad(t, gy, speed) {
  snowStreet(t, gy, 0.8);
  ctx.fillStyle = CC.roadLine; for (let k = -2; k < 8; k++) { const x = ((k * 260 - t * speed) % 1560 + 1560) % 1560 - 300; rr(x, gy + 160, 150, 18, 9); ctx.fill(); }
}

// ═════════════ GAUGES & ICONS ═════════════
/** thermometer: level 0..1, label under it */
export function thermometer(x, y, s, level, label) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-62, -420, 124, 520, 62); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.stroke();
  circle(0, 150, 110, C.ink); circle(0, 150, 96, C.red);
  const top = lerp(80, -360, clamp(level)); rr(-30, top, 60, 140 - top, 30); ctx.fillStyle = C.red; ctx.fill();
  for (let k = 0; k < 7; k++) line([[40, -340 + k * 60], [62, -340 + k * 60]], C.ink, 8);
  ell(-26, 130, 22, 34, '#E9576A', 0.3);
  ctx.restore();
  if (label) bigText(label, x + 230 * s, y - 150 * s, 120 * s, C.white);
}
/** dial gauge: v 0..1, labels [left, right], hot = which end is red */
export function gauge(x, y, s, v, labels = ['C', 'H'], title = '', redEnd = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, 250, C.watch); circle(0, 0, 214, C.white);
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  ctx.lineWidth = 34; ctx.lineCap = 'butt';
  ctx.beginPath(); ctx.arc(0, 0, 170, a0, a1); ctx.strokeStyle = '#E4DCCB'; ctx.stroke();
  const ra = redEnd ? [lerp(a0, a1, 0.8), a1] : [a0, lerp(a0, a1, 0.2)];
  ctx.beginPath(); ctx.arc(0, 0, 170, ra[0], ra[1]); ctx.strokeStyle = C.red; ctx.stroke();
  for (let k = 0; k <= 8; k++) { const a = lerp(a0, a1, k / 8); line([[Math.cos(a) * 130, Math.sin(a) * 130], [Math.cos(a) * 150, Math.sin(a) * 150]], C.watch, 8); }
  ctx.fillStyle = C.ink; ctx.font = '900 64px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(labels[0], Math.cos(a0) * 105 + 8, Math.sin(a0) * 105 + 18); ctx.fillText(labels[1], Math.cos(a1) * 105 - 8, Math.sin(a1) * 105 + 18);
  const a = lerp(a0, a1, clamp(v)); ctx.save(); ctx.rotate(a); rr(-10, -12, 170, 24, 12); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
  circle(0, 0, 30, C.watch);
  ctx.restore();
  if (title) { ctx.save(); ctx.font = `900 ${Math.round(60 * s)}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(title, x, y + 300 * s); ctx.restore(); }
}
/** horizontal progress bar with label (for the idle vs drive race) */
export function bar(x, y, w, v, label, fill) {
  rr(x, y, w, 110, 55); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke();
  const fw = Math.max(110, (w - 20) * clamp(v)); rr(x + 10, y + 10, fw - (v <= 0 ? 0 : 0), 90, 45); ctx.fillStyle = fill; ctx.fill();
  ctx.font = '900 64px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(label, x, y - 60);
}
export function check(x, y, s, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a;
  circle(0, 0, 120, C.ink); circle(0, 0, 104, C.yellow);
  line([[-50, 4], [-12, 44], [56, -40]], C.ink, 30); ctx.restore();
}
export function snowflake(x, y, s, rot = 0, col = C.white) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (let k = 0; k < 6; k++) { ctx.rotate(Math.PI / 3); line([[0, 0], [0, -60]], col, 10); line([[0, -36], [-16, -50]], col, 8); line([[0, -36], [16, -50]], col, 8); }
  ctx.restore();
}

// ═════════════ X-RAY ENGINE PARTS (cyan on navy) ═════════════
/** small engine bay used inside the x-ray car: 3 cylinders with pumping pistons and injector sprays */
export function engineBay(x, y, s, t, inject = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-120, -110, 240, 190, 16); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (let k = 0; k < 3; k++) {
    const cx = -72 + k * 72, py = 10 + Math.sin(t * 14 + k * 2.1) * 26;
    rr(cx - 26, -90, 52, 150, 8); ctx.lineWidth = 5; ctx.strokeStyle = C.cyan; ctx.stroke();
    rr(cx - 22, py - 18, 44, 30, 6); ctx.fillStyle = C.cyan; ctx.fill(); line([[cx, py + 10], [cx, 66]], C.cyan, 6);
    rr(cx - 7, -122, 14, 34, 5); ctx.fillStyle = C.yellow; ctx.fill();
    if (inject > 0) { const on = Math.sin(t * 14 + k * 2.1) > 0.3; if (on) { ctx.globalAlpha = inject; for (let d = 0; d < 6; d++) circle(cx + (rnd(d + k * 9) - 0.5) * 28, -80 + rnd(d + 3) * 40, 4, C.yellow); ctx.globalAlpha = 1; } }
  }
  ctx.restore();
}
/** carburetor close-up (x-ray): venturi throat + float bowl. air 0..1 arrows, fuel 0..1 flow, cold 0..1 (big drops, frost) */
export function carburetor(x, y, s, t, air = 1, fuel = 1, cold = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // throat (hourglass)
  const throat = () => { ctx.beginPath(); ctx.moveTo(-200, -360); ctx.quadraticCurveTo(-70, -40, -200, 360); ctx.lineTo(200, 360); ctx.quadraticCurveTo(70, -40, 200, -360); ctx.closePath(); };
  throat(); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = C.cyan; ctx.stroke();
  // float bowl on the right + nozzle
  rr(230, -60, 220, 260, 20); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
  ctx.save(); rr(240, 40, 200, 150, 14); ctx.clip(); ctx.fillStyle = C.yellow; ctx.globalAlpha = 0.85; ctx.fillRect(240, 40 + Math.sin(t * 3) * 6, 200, 160); ctx.restore();
  line([[300, 150], [140, 150], [60, 30]], C.cyan, 16); line([[300, 150], [140, 150], [60, 30]], C.xnavy, 6);
  // air arrows down the throat
  if (air > 0) { ctx.save(); ctx.globalAlpha = air; for (let k = 0; k < 4; k++) { const ph = (t * 0.9 + k / 4) % 1, yy = -380 + ph * 560, sp = lerp(110, 40, Math.sin(ph * Math.PI));
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * sp - 26, yy - 30); ctx.lineTo(sd * sp, yy); ctx.lineTo(sd * sp + 26, yy - 30); ctx.strokeStyle = C.cyan; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); } } ctx.restore(); }
  // fuel: fine mist when warm, fat drops sliding down when cold
  if (fuel > 0) { ctx.save(); ctx.globalAlpha = fuel;
    for (let i = 0; i < 40; i++) { const ph = (t * 0.8 + rnd(i)) % 1;
      const mx = 50 - ph * 60 + (rnd(i + 5) - 0.5) * 160 * ph, my = 30 + ph * 330;
      if (rnd(i + 9) > cold) circle(mx, my, 5 + rnd(i + 2) * 4, C.yellow);
    }
    if (cold > 0) for (let i = 0; i < 6; i++) { const ph = (t * 0.45 + i / 6) % 1; const yy = 40 + ph * 300, xx = lerp(60, -70 - i * 6, clamp(ph * 3));
      ctx.globalAlpha = cold * fuel; ctx.beginPath(); ctx.ellipse(xx, yy, 22, 30, 0, 0, TAU); ctx.fillStyle = C.yellow; ctx.fill(); }
    ctx.restore(); }
  if (cold > 0) { ctx.save(); ctx.globalAlpha = cold; for (const [fx, fy, fs] of [[-330, -260, 1.1], [330, -300, 0.9], [-340, 220, 0.8], [360, 300, 1.2]]) snowflake(fx, fy, fs, t * 0.5, C.white); ctx.restore(); }
  ctx.restore();
}
/** engine computer chip (ECU). act 0..1 makes the core glow */
export function chip(x, y, s, act = 0, label = 'ECU') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let k = -3; k <= 3; k++) for (const sd of [-1, 1]) { rr(k * 40 - 8, sd * 150 - 20 + (sd > 0 ? 10 : -10), 16, 40, 4); ctx.fillStyle = C.cyan; ctx.fill(); rr(sd * 150 - 20 + (sd > 0 ? 10 : -10), k * 40 - 8, 40, 16, 4); ctx.fill(); }
  rr(-150, -150, 300, 300, 24); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
  rr(-80, -80, 160, 160, 14); ctx.fillStyle = act > 0 ? C.yellow : C.xnavy; ctx.globalAlpha = act > 0 ? 0.35 + 0.65 * act : 1; ctx.fill(); ctx.globalAlpha = 1; ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = act > 0.5 ? C.ink : C.cyan; ctx.font = '900 60px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, 0, 4);
  ctx.restore();
}
/** temperature sensor probe (x-ray): reads a value */
export function sensor(x, y, s, text, a = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a;
  rr(-40, -120, 80, 200, 20); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke();
  rr(-14, 80, 28, 90, 10); ctx.fillStyle = C.cyan; ctx.fill(); circle(0, 175, 24, C.cyan);
  rr(-120, -260, 240, 110, 20); ctx.fillStyle = C.cyan; ctx.fill();
  ctx.fillStyle = C.xnavy; ctx.font = '900 76px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, -202);
  ctx.restore();
}
/** cylinder close-up (x-ray): walls x ±w, head at top, piston at py. oil 0..1 film thickness on the walls */
export function cylinder(x, y, s, py, oil = 0, wash = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-260, -420, 520, 840, 20); ctx.fillStyle = C.xnavy; ctx.fill();
  // walls
  ctx.fillStyle = C.cyan; ctx.fillRect(-300, -420, 40, 840); ctx.fillRect(260, -420, 40, 840); rr(-300, -470, 600, 60, 14); ctx.fill();
  // oil film on inner walls; washed away from the top down by `wash`
  if (oil > 0) { const wy = lerp(-410, 420, clamp(wash)); ctx.fillStyle = CC.oil;
    for (const sd of [-1, 1]) { const x0 = sd < 0 ? -260 : 260 - 22 * oil; ctx.fillRect(x0, wy, 22 * oil, 420 - wy); ctx.fillStyle = CC.oilHi; ctx.fillRect(sd < 0 ? x0 + 12 * oil : x0, wy, 6 * oil, 420 - wy); ctx.fillStyle = CC.oil; } }
  // piston + rod
  rr(-252, py, 504, 150, 14); ctx.fillStyle = C.cyan; ctx.globalAlpha = 0.25; ctx.fill(); ctx.globalAlpha = 1; ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (let k = 0; k < 3; k++) line([[-252, py + 30 + k * 22], [252, py + 30 + k * 22]], C.cyan, 5);
  line([[0, py + 150], [0, 520]], C.cyan, 30); circle(0, py + 90, 26, C.cyan);
  // injector nozzle at the top centre
  rr(-36, -540, 72, 110, 14); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, -430); ctx.lineTo(20, -430); ctx.lineTo(8, -400); ctx.lineTo(-8, -400); ctx.closePath(); ctx.fillStyle = C.yellow; ctx.fill();
  ctx.restore();
}
/** fine mist cone from the injector: amt 0..1 (in cylinder() local units, use same x, y, s) */
export function spray(x, y, s, t, amt = 1, spread = 1) {
  if (amt <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = amt;
  for (let i = 0; i < 70; i++) { const ph = (t * 1.6 + rnd(i)) % 1, a = (rnd(i + 3) - 0.5) * 1.0 * spread, d = ph * 380;
    circle(Math.sin(a) * d, -400 + Math.cos(a) * d, 4 + rnd(i + 8) * 4 * (1 - ph * 0.5), C.yellow); }
  ctx.restore();
}

// ═════════════ WINDSHIELD ═════════════
/** first-person windshield: road view inside, ice 0..1 coverage, clearR = radius of a cleared hole at (hx, hy) (screen), t */
export function windshield(t, ice = 1, clear = 0, hx = 540, hy = 760) {
  fillAll('#2A2F3A');
  const glass = () => { ctx.beginPath(); ctx.moveTo(110, 360); ctx.quadraticCurveTo(540, 300, 970, 360); ctx.lineTo(1040, 1120); ctx.quadraticCurveTo(540, 1170, 40, 1120); ctx.closePath(); };
  ctx.save(); glass(); ctx.clip();
  // road view
  ctx.fillStyle = CC.skyW; ctx.fillRect(0, 300, W, 400);
  ctx.fillStyle = CC.snow; ctx.fillRect(0, 640, W, 600);
  ctx.beginPath(); ctx.moveTo(470, 640); ctx.lineTo(610, 640); ctx.lineTo(1000, 1200); ctx.lineTo(80, 1200); ctx.closePath(); ctx.fillStyle = CC.road; ctx.fill();
  for (let k = 0; k < 5; k++) { const ph = ((t * 0.6 + k / 5) % 1), yy = lerp(650, 1150, ph * ph), ww = lerp(6, 40, ph * ph), hh = lerp(14, 110, ph * ph); rr(540 - ww / 2, yy, ww, hh, ww / 2); ctx.fillStyle = CC.roadLine; ctx.fill(); }
  for (let i = 0; i < 4; i++) { const tx = i < 2 ? 200 + i * 120 : 760 + (i - 2) * 130; ctx.beginPath(); ctx.moveTo(tx, 640 - 160); ctx.lineTo(tx - 60, 650); ctx.lineTo(tx + 60, 650); ctx.closePath(); ctx.fillStyle = '#5E8F6A'; ctx.fill(); }
  // ice layer with a cleared area
  if (ice > 0) {
    ctx.save(); ctx.globalAlpha = ice;
    ctx.beginPath(); ctx.rect(0, 280, W, 900); if (clear > 0) { ctx.moveTo(hx + clear, hy); ctx.ellipse(hx, hy, clear, clear * 0.75, 0, 0, TAU, true); }
    ctx.fillStyle = CC.ice; ctx.fill('evenodd');
    ctx.strokeStyle = CC.iceLine; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = 0; i < 14; i++) { const cx = rnd(i) * W, cy = 380 + rnd(i + 5) * 700; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + i; const ex = cx + Math.cos(a) * (40 + rnd(i + k) * 50), ey = cy + Math.sin(a) * (40 + rnd(i + k) * 50);
      if (clear > 0 && Math.hypot((cx - hx) / clear, (cy - hy) / (clear * 0.75)) < 1.05) continue; line([[cx, cy], [ex, ey]], CC.iceLine, 6); } }
    ctx.restore();
  }
  ctx.restore();
  // frame + dashboard
  glass(); ctx.lineWidth = 34; ctx.strokeStyle = '#1F232C'; ctx.stroke();
  ctx.fillStyle = '#1F232C'; ctx.beginPath(); ctx.moveTo(-300, 1130); ctx.quadraticCurveTo(540, 1080, 1380, 1130); ctx.lineTo(1380, 2300); ctx.lineTo(-300, 2300); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 40; ctx.strokeStyle = '#3A404D'; ctx.beginPath(); ctx.arc(540, 1420, 260, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
}
/** ice scraper: yellow handle, ink blade, angle a */
export function scraper(x, y, s, a = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
  rr(-30, 0, 60, 260, 26); ctx.fillStyle = C.yellow; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-110, -60); ctx.lineTo(110, -60); ctx.lineTo(50, 10); ctx.lineTo(-50, 10); ctx.closePath(); ctx.fillStyle = C.ink; ctx.fill();
  ctx.restore();
}
/** winter accessories drawn over K.man at the same x, y, s: beanie + scarf */
export function winterWear(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // scarf
  rr(-70, -246, 140, 54, 26); ctx.fillStyle = C.pink; ctx.fill(); rr(20, -210, 44, 120, 18); ctx.fill(); rr(20, -210, 44, 120, 18); ctx.fillStyle = C.pinkDark; ctx.globalAlpha = 0.5; ctx.fill(); ctx.globalAlpha = 1;
  // beanie
  ctx.beginPath(); ctx.moveTo(-112, -416); ctx.quadraticCurveTo(-110, -540, 0, -546); ctx.quadraticCurveTo(110, -540, 112, -416); ctx.closePath(); ctx.fillStyle = C.pink; ctx.fill();
  rr(-120, -436, 240, 46, 22); ctx.fillStyle = C.pinkDark; ctx.fill(); circle(0, -552, 30, C.white);
  ctx.restore();
}

/** label + pointer line for dark (x-ray) backgrounds: cyan line instead of ink */
export function xtag(text, x, y, tx, ty, size, sc, pill) {
  if (sc <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(sc); line([[x, y], [tx, ty]], C.cyan, 8); circle(tx, ty, 14, C.cyan); ctx.restore();
  pill(text, x, y, size, C.cyan, C.ink, sc);
}

// ═════════════ HILLS, CLUTCH & CONTROLS (added for "Stop Holding Your Car on the Clutch") ═════════════
/** sunny hill scene: sky, flat city skyline, a road rising to the right at angle ang (rad) through (px, py).
 *  o = { ang, px, py, fly (flyover on pillars), scroll (px the skyline slides) }. Returns yAt(x) = road top at screen x. */
export function hill(t, o = {}) {
  const ang = o.ang ?? 0.2, px = o.px ?? 540, py = o.py ?? 1000, k = Math.tan(ang), sc = o.scroll || 0;
  const yAt = (x) => py - k * (x - px);
  fillAll(C.sky);
  circle(880, 260, 80, '#FFE58A');
  const sk = [[-80, 360, CC.houseA], [120, 470, CC.houseB], [300, 300, CC.houseC], [470, 520, CC.houseA], [650, 380, CC.houseB], [840, 450, CC.houseC], [1010, 330, CC.houseA]];
  const base = o.fly ? 1500 : 1180;
  for (const [x0, h, c] of sk) { const x = x0 - sc * 0.3; ctx.fillStyle = c; ctx.fillRect(x, base - h, 170, h + 600);
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; for (let r = 0; r < Math.floor(h / 90); r++) for (let q = 0; q < 2; q++) ctx.fillRect(x + 30 + q * 70, base - h + 30 + r * 90, 40, 46); }
  ctx.fillStyle = '#9CCB8A'; ctx.fillRect(-300, base, W + 600, 900);
  const x0 = -300, x1 = W + 300, th = o.fly ? 90 : 900;
  if (o.fly) { // pillars + far railing
    for (let x = -200 + ((-sc) % 360 + 360) % 360; x < W + 200; x += 360) { rr(x - 40, yAt(x) + 60, 80, 2000, 8); ctx.fillStyle = '#C9CED8'; ctx.fill(); ctx.fillStyle = '#AEB4C0'; ctx.fillRect(x + 14, yAt(x) + 60, 26, 2000); }
    line([[x0, yAt(x0) - 70], [x1, yAt(x1) - 70]], '#AEB4C0', 10);
    for (let x = -260 + ((-sc) % 90 + 90) % 90; x < W + 260; x += 90) line([[x, yAt(x) - 70], [x, yAt(x)]], '#AEB4C0', 6);
  }
  ctx.beginPath(); ctx.moveTo(x0, yAt(x0)); ctx.lineTo(x1, yAt(x1)); ctx.lineTo(x1, yAt(x1) + th); ctx.lineTo(x0, yAt(x0) + th); ctx.closePath(); ctx.fillStyle = CC.road; ctx.fill();
  line([[x0, yAt(x0) + 4], [x1, yAt(x1) + 4]], '#969DAE', 10);
  if (o.fly) { ctx.beginPath(); ctx.moveTo(x0, yAt(x0) + th - 26); ctx.lineTo(x1, yAt(x1) + th - 26); ctx.lineTo(x1, yAt(x1) + th); ctx.lineTo(x0, yAt(x0) + th); ctx.closePath(); ctx.fillStyle = '#C9CED8'; ctx.fill(); }
  return yAt;
}
/** draw fn() in a frame sitting on the slope at screen x (origin = road surface, x axis along the road) */
export function onSlope(x, yAt, ang, fn, lift = 0) { ctx.save(); ctx.translate(x, yAt(x)); ctx.rotate(-ang - lift); fn(); ctx.restore(); }
/** brake-light glow at the back of a V.car (call inside the same frame as the car: same x, y, s) */
export function brakeGlow(x, y, s, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = 0.45 * a; circle(x - 384 * s, y - 145 * s, 46 * s, C.red); ctx.restore(); }

/** x-ray clutch pack, side cross-section (axis horizontal). Engine left, gearbox right. ~700 x 640 at s 1.
 *  o = { clamp 0..1 (0 = pedal down, gaps open; 1 = fully engaged), fw flywheel spin speed, ds disc spin speed,
 *        heat 0..1 (red linings + heat waves), wear 0..1 (1 = new lining), dust 0..1, hi: 'disc'|'fly'|'plate' } */
export function clutchPack(x, y, s, t, o = {}) {
  const cl = clamp(o.clamp ?? 1), wear = o.wear ?? 1, Lw = 24 * wear, heat = o.heat || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const stripes = (x0, w, h, spd, col) => { ctx.save(); rr(x0, -h, w, 2 * h, 10); ctx.clip(); for (let k = 0; k < 9; k++) { const yy = ((k * (2 * h / 9) + t * spd * 220) % (2 * h)) - h; ctx.fillStyle = col; ctx.globalAlpha = 0.55; ctx.fillRect(x0, yy, w, 14); } ctx.restore(); };
  // crankshaft from the engine (left)
  rr(-420, -30, 200, 60, 12); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
  // flywheel
  const fx = -250, fw = 110, fh = 310, face = fx + fw;
  rr(fx, -fh, fw, 2 * fh, 14); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = o.hi === 'fly' ? 12 : 9; ctx.strokeStyle = o.hi === 'fly' ? C.yellow : C.cyan; ctx.stroke();
  stripes(fx, fw, fh, o.fw ?? 1, C.cyan);
  // disc: lining | core | lining
  const gap = (1 - cl) * 34, dx = face + gap, dh = 255, coreW = 14;
  const lin = (lx) => { rr(lx, -dh, Lw, 2 * dh, 6); ctx.fillStyle = heat > 0 ? C.red : C.yellow; ctx.globalAlpha = heat > 0 ? 0.55 + 0.45 * heat : 1; ctx.fill(); ctx.globalAlpha = 1; if (heat <= 0) { ctx.fillStyle = C.yellow; } };
  if (Lw > 1) lin(dx);
  rr(dx + Lw, -dh - 10, coreW, 2 * dh + 20, 6); ctx.fillStyle = C.cyan; ctx.fill();
  if (Lw > 1) lin(dx + Lw + coreW);
  stripes(dx, Lw * 2 + coreW, dh, o.ds ?? 1, C.xnavy);
  if (o.hi === 'disc') { rr(dx - 12, -dh - 22, Lw * 2 + coreW + 24, 2 * dh + 44, 14); ctx.lineWidth = 8; ctx.strokeStyle = C.yellow; ctx.stroke(); }
  // hub + input shaft to the gearbox (right)
  const hubX = dx + Lw + coreW / 2;
  rr(hubX - 30, -70, 60, 140, 12); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
  rr(hubX + 30, -24, 460 - hubX, 48, 10); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.stroke();
  // pressure plate + diaphragm spring + cover
  const px = dx + 2 * Lw + coreW + gap * 0.8, pw = 80, ph = 270;
  rr(px, -ph, pw, 2 * ph, 12); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = o.hi === 'plate' ? 12 : 9; ctx.strokeStyle = o.hi === 'plate' ? C.yellow : C.cyan; ctx.stroke();
  stripes(px, pw, ph, o.fw ?? 1, C.cyan);
  ctx.strokeStyle = C.cyan; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(face, -fh + 10); ctx.lineTo(face + 0, -fh - 30); ctx.lineTo(260, -fh - 30); ctx.lineTo(260, -90); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(face, fh - 10); ctx.lineTo(face + 0, fh + 30); ctx.lineTo(260, fh + 30); ctx.lineTo(260, 90); ctx.stroke();
  const sp = 40 + gap * 1.2; ctx.lineWidth = 12; ctx.strokeStyle = C.cyan;
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(px + pw, sd * 150); ctx.quadraticCurveTo(px + pw + sp, sd * 120, 250, sd * 210); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(250, sd * 210); ctx.quadraticCurveTo(220, sd * 120, 200 + gap * 0.6, sd * 40); ctx.stroke(); }
  // heat waves
  if (heat > 0) { ctx.save(); ctx.globalAlpha = heat; ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.lineCap = 'round';
    for (let k = 0; k < 3; k++) { const xx = dx - 40 + k * 60, ph2 = (t * 1.2 + k / 3) % 1; ctx.globalAlpha = heat * (1 - ph2);
      ctx.beginPath(); for (let j = 0; j <= 12; j++) { const yy = -dh - 40 - ph2 * 120 - j * 10; const xw = xx + Math.sin(j * 0.9 + t * 8 + k) * 14; j ? ctx.lineTo(xw, yy) : ctx.moveTo(xw, yy); } ctx.stroke(); }
    ctx.restore(); }
  // lining dust flying off
  if (o.dust > 0) { ctx.save(); for (let i = 0; i < 26; i++) { const ph2 = (t * 0.9 + rnd(i)) % 1; ctx.globalAlpha = o.dust * (1 - ph2);
    circle(dx + Lw + (rnd(i + 4) - 0.5) * 60 + (rnd(i + 2) - 0.5) * 220 * ph2, (rnd(i + 7) - 0.5) * 480 - ph2 * 160, 6 + rnd(i + 1) * 6, rnd(i + 3) > 0.5 ? C.yellow : C.red); } ctx.restore(); }
  ctx.restore();
  return { discX: x + (hubX - 10) * s, flyX: x + (fx + fw / 2) * s, plateX: x + (px + pw / 2) * s };
}

/** footwell pedals, front view: press = [clutch, brake, gas] 0..1, hl = index to outline yellow, labels on/off */
export function pedals(x, y, s, press = [0, 0, 0], hl = -1, labels = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const P = [[-250, 170, 'CLUTCH'], [0, 170, 'BRAKE'], [250, 110, 'GAS']];
  P.forEach(([px, w, lab], i) => {
    const p = clamp(press[i] || 0), py = p * 150, sq = 1 - p * 0.12;
    line([[px, -420], [px, py - 40]], '#6E7280', 26);
    ctx.save(); ctx.translate(px, py); ctx.scale(sq, sq);
    rr(-w / 2, -60, w, i === 2 ? 220 : 130, 22); ctx.fillStyle = '#3A404D'; ctx.fill();
    if (hl === i) { ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.stroke(); }
    for (let k = 0; k < (i === 2 ? 6 : 3); k++) { rr(-w / 2 + 22, -36 + k * 32, w - 44, 12, 6); ctx.fillStyle = '#23262E'; ctx.fill(); }
    ctx.restore();
    if (labels) { ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = hl === i ? C.yellow : C.white; ctx.fillText(lab, px, 330); }
  });
  ctx.restore();
}
/** footwell background: dark interior panel + floor mat */
export function footwell() { fillAll('#2A2F3A'); rr(-300, 1100, W + 600, 900, 0); ctx.fillStyle = '#1F232C'; ctx.fill(); }

/** handbrake lever, side view (front of car = right). up 0..1, pivot at (x, y). ~560 px wide at s 1 */
export function handbrake(x, y, s, up = 0, hl = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-150, -10, 420, 150, 30); ctx.fillStyle = '#3A404D'; ctx.fill();
  ctx.save(); ctx.rotate(lerp(-0.08, -0.62, clamp(up)));
  rr(-30, -26, 460, 52, 26); ctx.fillStyle = '#6E7280'; ctx.fill();
  rr(190, -36, 260, 72, 36); ctx.fillStyle = '#1F232C'; ctx.fill(); if (hl) { ctx.lineWidth = 10; ctx.strokeStyle = C.yellow; ctx.stroke(); }
  for (let k = 0; k < 5; k++) line([[220 + k * 45, -26], [220 + k * 45, 26]], '#3A404D', 6);
  circle(452, 0, 30, CC.chrome); circle(452, 0, 16, '#8E939E');
  ctx.restore();
  // ratchet teeth around the pivot
  for (let k = 0; k < 7; k++) { const a = -0.1 - k * 0.09; ctx.save(); ctx.rotate(a); rr(52, -8, 26, 16, 4); ctx.fillStyle = '#8E939E'; ctx.fill(); ctx.restore(); }
  circle(0, 0, 40, '#8E939E'); circle(0, 0, 18, '#3A404D');
  ctx.restore();
}
/** gear selector plate, top view. from/to = 'N','1'..'5','R'; k 0..1 moves the knob; the target gear lights yellow at k = 1 */
export const GEARPOS = { N: [0, 0], 1: [-130, -140], 2: [-130, 140], 3: [0, -140], 4: [0, 140], 5: [130, -140], R: [130, 140] };
export function gearPlate(x, y, s, from = 'N', to = 'N', k = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-250, -330, 500, 660, 50); ctx.fillStyle = '#3A404D'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#6E7280'; ctx.stroke();
  line([[-130, -170], [-130, 170]], '#6E7280', 30); line([[0, -170], [0, 170]], '#6E7280', 30); line([[130, -170], [130, 170]], '#6E7280', 30); line([[-130, 0], [130, 0]], '#6E7280', 30);
  ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const g of ['1', '2', '3', '4', '5', 'R']) { const [gx, gy] = GEARPOS[g]; ctx.fillStyle = g === to && k >= 1 ? C.yellow : '#C9CED8'; ctx.fillText(g, gx, gy + (gy < 0 ? -265 : 265)); }
  // knob path: from -> neutral line -> to
  const a = GEARPOS[from], b = GEARPOS[to], m1 = [a[0], 0], m2 = [b[0], 0];
  const pts = [a, m1, m2, b], q = clamp(k) * 3, i = Math.min(2, Math.floor(q)), f = q - i;
  const kx = lerp(pts[i][0], pts[i + 1][0], f), ky = lerp(pts[i][1], pts[i + 1][1], f);
  circle(kx + 8, ky + 12, 78, 'rgba(0,0,0,0.35)'); circle(kx, ky, 78, '#1F232C'); circle(kx - 18, ky - 20, 30, '#3A404D');
  ctx.restore();
}
/** owner's manual booklet. ~400 x 520 at s 1 */
export function manualBook(x, y, s, rot = 0) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-190, -250, 400, 520, 26); ctx.fillStyle = C.white; ctx.fill();
  rr(-200, -260, 400, 520, 26); ctx.fillStyle = C.shirt; ctx.fill(); rr(-200, -260, 60, 520, [26, 0, 0, 26]); ctx.fillStyle = C.shirtShade; ctx.fill();
  ctx.fillStyle = C.white; ctx.font = '900 58px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText("OWNER'S", 30, -150); ctx.fillText('MANUAL', 30, -84);
  ctx.restore();
  car({ x: x + 30 * s, y: y + 150 * s, s: 0.36 * s, color: C.white, shade: '#DCE8EE' });
}

// ═════════════ WINTER MORNING INDIA (added for "Stop Warming Up Your Car Like This") ═════════════
const FOG = { sky: '#DCE3E8', sun: '#FFF1C2', block: ['#E9D3B0', '#CFDCE3', '#F0C9B8', '#DDE3C8'], tank: '#3A404D', path: '#CFC8BA', fog: '#FFFFFF' };
/** foggy north-Indian winter morning: pale sky, low sun, flat-roof apartment blocks with water tanks, footpath, road (top at gy).
 *  fog 0..1 = drifting haze bands. No snow. */
export function fogStreet(t, gy = 1080, fog = 1) {
  fillAll(FOG.sky);
  circle(820, 300, 90, FOG.sun);
  const bl = [[-80, 420, 0], [170, 540, 1], [420, 380, 2], [640, 500, 3], [880, 440, 0]];
  for (const [x, h, c] of bl) {
    const top = gy - 120 - h; ctx.fillStyle = FOG.block[c]; ctx.fillRect(x, top, 230, h + 140);
    rr(x + 150, top - 50, 56, 50, 8); ctx.fillStyle = FOG.tank; ctx.fill();
    ctx.fillStyle = 'rgba(26,26,30,0.08)'; ctx.fillRect(x + 190, top, 40, h + 140);
    for (let r = 0; r < Math.floor(h / 110); r++) for (let k = 0; k < 2; k++) { rr(x + 34 + k * 90, top + 40 + r * 110, 56, 62, 6); ctx.fillStyle = '#7F93A6'; ctx.fill(); ctx.fillStyle = '#A8B4BE'; ctx.fillRect(x + 28 + k * 90, top + 102 + r * 110, 68, 10); }
  }
  // lamp post + small tree
  rr(70, gy - 470, 14, 450, 6); ctx.fillStyle = '#5A606C'; ctx.fill(); rr(70, gy - 470, 90, 14, 6); ctx.fill(); rr(130, gy - 462, 40, 18, 8); ctx.fillStyle = C.yellow; ctx.fill();
  rr(990, gy - 240, 22, 230, 8); ctx.fillStyle = '#8C6A58'; ctx.fill(); circle(1000, gy - 300, 95, '#7FAF78'); circle(960, gy - 250, 60, '#6E9E68');
  ctx.fillStyle = FOG.path; ctx.fillRect(-300, gy - 120, W + 600, 130); ctx.fillStyle = '#B9B2A4'; ctx.fillRect(-300, gy - 14, W + 600, 14);
  ctx.fillStyle = CC.road; ctx.fillRect(-300, gy, W + 600, 900);
  fogBands(t, fog, gy);
}
/** flat translucent haze bands drifting sideways (draw last in a real-world shot) */
export function fogBands(t, a = 1, gy = 1080) {
  if (a <= 0) return; ctx.save();
  for (let i = 0; i < 7; i++) { const y = 260 + i * ((gy - 100) / 7), w = 700 + rnd(i) * 500, x = ((rnd(i + 3) * 1600 + t * (18 + rnd(i + 5) * 22)) % 1900) - 500;
    ctx.globalAlpha = a * (0.22 + rnd(i + 9) * 0.18); rr(x, y, w, 70 + rnd(i + 1) * 60, 60); ctx.fillStyle = FOG.fog; ctx.fill(); }
  ctx.restore();
}
/** polyline partially drawn up to fraction k of its length */
function partial(pts, k) {
  const seglen = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seglen.push(d); tot += d; }
  let rem = clamp(k) * tot; const out = [pts[0]];
  for (let i = 1; i < pts.length && rem > 0; i++) { const d = seglen[i - 1], f = Math.min(1, rem / d); out.push([lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]); rem -= d; }
  return out;
}
/** x-ray engine front cross-section with the lubrication circuit. k 0..1 = how far the oil has travelled
 *  (sump → pump → crank → gallery → camshafts). ~640 x 860 at s 1, origin = block centre. Returns screen points for tags. */
export function oilCircuit(x, y, s, t, k = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // block + head + sump
  rr(-320, -440, 640, 640, 30); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
  rr(-280, 200, 560, 220, [0, 0, 40, 40]); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.stroke();
  ctx.save(); rr(-270, 300, 540, 110, [0, 0, 34, 34]); ctx.clip(); ctx.fillStyle = CC.oil; ctx.fillRect(-280, 318 + Math.sin(t * 3) * 5, 560, 120); ctx.restore();
  // cylinder + piston + crank
  const ca = t * 5, pinx = Math.cos(ca) * 60, piny = 140 + Math.sin(ca) * 60, py = -150 + Math.sin(ca) * 60;
  ctx.fillStyle = C.cyan; ctx.fillRect(-150, -300, 22, 330); ctx.fillRect(128, -300, 22, 330);
  rr(-124, py - 60, 248, 110, 12); ctx.fillStyle = 'rgba(79,209,232,0.25)'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke();
  line([[0, py], [pinx, piny]], C.cyan, 22); circle(0, 140, 70, C.xnavy); ctx.beginPath(); ctx.arc(0, 140, 70, 0, TAU); ctx.lineWidth = 9; ctx.stroke(); circle(pinx, piny, 20, C.cyan);
  // camshafts in the head
  for (const cx of [-90, 90]) { ctx.beginPath(); ctx.ellipse(cx, -380, 44, 34, ca * 0.5, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke(); }
  // pump
  rr(-230, 220, 110, 80, 14); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke();
  ctx.save(); ctx.translate(-175, 260); ctx.rotate(t * 6 * (k > 0 ? 1 : 0)); for (let q = 0; q < 4; q++) { ctx.rotate(Math.PI / 2); line([[0, 0], [0, -28]], C.cyan, 8); } ctx.restore();
  // oil channel + fill
  const path = [[-175, 330], [-175, 220], [-175, 140], [-260, 140], [-260, -380], [-90, -380], [90, -380]];
  const branch = [[-175, 140], [-70, 140]];
  line(path, C.cyan, 30); line(path, C.xnavy, 16); line(branch, C.cyan, 30); line(branch, C.xnavy, 16);
  if (k > 0) {
    const p = partial(path, k), b = partial(branch, clamp((k - 0.2) * 4));
    line(p, CC.oil, 16); if (k > 0.2) line(b, CC.oil, 16);
    const head = p[p.length - 1]; circle(head[0], head[1], 16, CC.oilHi);
    if (k >= 1) for (const cx of [-90, 90]) { ctx.save(); ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.ellipse(cx, -380, 50, 40, ca * 0.5, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = CC.oilHi; ctx.stroke(); ctx.restore(); }
  }
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { pump: P(-175, 260), crank: P(0, 140), cams: P(0, -380), sump: P(0, 360) };
}
/** measuring jug with fuel. level 0..1 of its 200 ml scale; ~360 x 460 at s 1, origin = base centre */
export function jug(x, y, s, level = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const body = () => { ctx.beginPath(); ctx.moveTo(-150, -420); ctx.lineTo(150, -420); ctx.lineTo(130, 0); ctx.quadraticCurveTo(130, 20, 110, 20); ctx.lineTo(-110, 20); ctx.quadraticCurveTo(-130, 20, -130, 0); ctx.closePath(); };
  body(); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill();
  ctx.save(); body(); ctx.clip(); const top = lerp(20, -400, clamp(level)); ctx.fillStyle = C.yellow; ctx.fillRect(-160, top + Math.sin(t * 4) * 4, 320, 500); ctx.fillStyle = '#E8BE2A'; ctx.fillRect(-160, top + Math.sin(t * 4) * 4, 320, 16); ctx.restore();
  body(); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(150, -360); ctx.quadraticCurveTo(250, -340, 230, -230); ctx.quadraticCurveTo(220, -170, 140, -150); ctx.lineWidth = 22; ctx.stroke();
  ctx.fillStyle = C.ink; ctx.font = '900 40px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  for (let m = 1; m <= 4; m++) { const yy = lerp(20, -400, m / 4); line([[-130 + (m % 2 ? 0 : 0), yy], [-70, yy]], C.ink, 8); if (m % 2 === 0) ctx.fillText(`${m * 50}`, -60, yy); }
  ctx.restore();
}
/** dashboard warning lamp panel: glow-plug coil icon. on 0..1 (amber when lit). ~300 x 220 at s 1 */
export function glowLight(x, y, s, on = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-170, -130, 340, 260, 40); ctx.fillStyle = '#1F232C'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#3A404D'; ctx.stroke();
  const col = on > 0.5 ? '#FFB020' : '#4A505C';
  if (on > 0.5) { ctx.save(); ctx.globalAlpha = 0.25; rr(-150, -110, 300, 220, 32); ctx.fillStyle = '#FFB020'; ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-110, 0);
  for (let i = 0; i < 3; i++) { const cx = -50 + i * 50; ctx.lineTo(cx - 20, 0); ctx.arc(cx, -10, 26, Math.PI * 0.8, Math.PI * 2.2 + 0.0001, false); }
  ctx.lineTo(110, 0); ctx.stroke();
  line([[-110, 60], [110, 60]], col, 10);
  ctx.restore();
}
/** first-person windscreen on a foggy Indian road, misted inside. mist 0..1, clear 0..1 = how far the demister
 *  has cleared it from the bottom up. vent 0..1 draws warm-air lines rising from the dash. */
export function mistShield(t, mist = 1, clear = 0, vent = 0) {
  fillAll('#2A2F3A');
  const glass = () => { ctx.beginPath(); ctx.moveTo(110, 360); ctx.quadraticCurveTo(540, 300, 970, 360); ctx.lineTo(1040, 1120); ctx.quadraticCurveTo(540, 1170, 40, 1120); ctx.closePath(); };
  ctx.save(); glass(); ctx.clip();
  ctx.fillStyle = FOG.sky; ctx.fillRect(0, 300, W, 400);
  circle(760, 480, 60, FOG.sun);
  ctx.fillStyle = '#C9C2A0'; ctx.fillRect(0, 640, W, 600);
  ctx.beginPath(); ctx.moveTo(470, 640); ctx.lineTo(610, 640); ctx.lineTo(1000, 1200); ctx.lineTo(80, 1200); ctx.closePath(); ctx.fillStyle = CC.road; ctx.fill();
  for (let k = 0; k < 5; k++) { const ph = ((t * 0.6 + k / 5) % 1), yy = lerp(650, 1150, ph * ph), ww = lerp(6, 40, ph * ph), hh = lerp(14, 110, ph * ph); rr(540 - ww / 2, yy, ww, hh, ww / 2); ctx.fillStyle = CC.roadLine; ctx.fill(); }
  for (let i = 0; i < 4; i++) { const tx = i < 2 ? 200 + i * 120 : 760 + (i - 2) * 130; rr(tx - 8, 560, 16, 90, 4); ctx.fillStyle = '#8C6A58'; ctx.fill(); circle(tx, 540, 56, '#7FAF78'); }
  fogBands(t, 0.8, 700);
  if (mist > 0) {
    const cy = lerp(1180, 280, clamp(clear));
    ctx.save(); ctx.beginPath(); ctx.rect(0, 260, W, cy - 260); ctx.clip();
    ctx.globalAlpha = 0.86 * mist; ctx.fillStyle = '#E6ECEF'; ctx.fillRect(0, 260, W, 960);
    ctx.globalAlpha = mist; for (let i = 0; i < 90; i++) circle(rnd(i) * W, 300 + rnd(i + 4) * 860, 4 + rnd(i + 8) * 7, '#FFFFFF');
    ctx.restore();
    if (clear > 0 && clear < 1) { ctx.save(); ctx.globalAlpha = 0.9 * mist; rr(0, cy - 12, W, 24, 12); ctx.fillStyle = '#F4F7F8'; ctx.fill(); ctx.restore(); }
  }
  ctx.restore();
  glass(); ctx.lineWidth = 34; ctx.strokeStyle = '#1F232C'; ctx.stroke();
  ctx.fillStyle = '#1F232C'; ctx.beginPath(); ctx.moveTo(-300, 1130); ctx.quadraticCurveTo(540, 1080, 1380, 1130); ctx.lineTo(1380, 2300); ctx.lineTo(-300, 2300); ctx.closePath(); ctx.fill();
  for (const vx of [300, 540, 780]) { rr(vx - 80, 1112, 160, 22, 11); ctx.fillStyle = '#3A404D'; ctx.fill(); }
  if (vent > 0) { ctx.save(); ctx.globalAlpha = vent * 0.8; ctx.strokeStyle = C.pinkLight; ctx.lineWidth = 10; ctx.lineCap = 'round';
    for (const vx of [300, 540, 780]) for (let k = 0; k < 3; k++) { const ph = (t * 1.2 + k / 3) % 1, yy = 1100 - ph * 260; ctx.beginPath(); ctx.moveTo(vx - 30, yy); ctx.quadraticCurveTo(vx, yy - 30, vx + 30, yy); ctx.stroke(); } ctx.restore(); }
}

// ═════════════ CLIMATE CONTROL / AC (added for "Your AC Clears a Foggy Windscreen Faster") ═════════════
const AC = { panel: '#1F232C', rim: '#3A404D', btn: '#2E3440', btnHi: '#3A4250', off: '#4A505C', icon: '#C9CED8', warm: '#F29AA7', cold: '#4FD1E8' };
function iconCar(lw) { // little side-view car outline used in the air-intake icons (centred, ~120 wide)
  ctx.beginPath(); ctx.moveTo(-60, 20); ctx.lineTo(-60, 0); ctx.lineTo(-36, -2); ctx.lineTo(-20, -30); ctx.lineTo(24, -30); ctx.lineTo(42, -2); ctx.lineTo(60, 2); ctx.lineTo(60, 20); ctx.closePath();
  ctx.lineWidth = lw; ctx.stroke();
}
function arrowHead(x, y, ang, sz) { ctx.beginPath(); ctx.moveTo(x + Math.cos(ang) * sz, y + Math.sin(ang) * sz); ctx.lineTo(x + Math.cos(ang + 2.4) * sz, y + Math.sin(ang + 2.4) * sz); ctx.lineTo(x + Math.cos(ang - 2.4) * sz, y + Math.sin(ang - 2.4) * sz); ctx.closePath(); ctx.fill(); }
/** dashboard climate panel, ~900 x 470 at s 1, origin = panel centre.
 *  o = { ac, def, fresh, recirc: lamp 0..1, temp: -1 (full cold, cyan) .. 1 (full warm, pink), hl: key to outline in yellow, press: {key, k} button pushed in }
 *  keys: 'ac','def','fresh','recirc'. Returns screen centres { ac, def, fresh, recirc, knob }. */
export function acPanel(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-450, -235, 900, 510, 48); ctx.fillStyle = AC.panel; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = AC.rim; ctx.stroke();
  const keys = ['ac', 'def', 'fresh', 'recirc'], pos = {}, names = { ac: 'A/C', def: 'DEFROST', fresh: 'FRESH', recirc: 'RECIRC' };
  keys.forEach((k, i) => {
    const bx = -330 + i * 220, by = -90; pos[k] = [bx, by];
    const lit = clamp(o[k] || 0), pr = o.press && o.press.key === k ? clamp(o.press.k) : 0;
    ctx.save(); ctx.translate(0, pr * 8);
    rr(bx - 90, by - 80, 180, 160, 26); ctx.fillStyle = pr > 0 ? AC.btn : AC.btnHi; ctx.fill();
    rr(bx - 90, by + 60, 180, 20, [0, 0, 26, 26]); ctx.fillStyle = AC.btn; ctx.fill();
    if (o.hl === k) { rr(bx - 98, by - 88, 196, 176, 32); ctx.lineWidth = 10; ctx.strokeStyle = C.yellow; ctx.stroke(); }
    // lamp
    rr(bx - 40, by - 64, 80, 14, 7); ctx.fillStyle = lit > 0.5 ? C.yellow : AC.off; ctx.fill();
    if (lit > 0.5) { ctx.save(); ctx.globalAlpha = 0.3; rr(bx - 56, by - 74, 112, 34, 17); ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore(); }
    // icon
    const col = lit > 0.5 ? C.white : AC.icon;
    ctx.save(); ctx.translate(bx, by + 10); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (k === 'ac') { ctx.font = '900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('A/C', 0, 0); }
    else if (k === 'def') { ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-56, 26); ctx.quadraticCurveTo(0, -40, 56, 26); ctx.stroke();
      for (const dx of [-22, 0, 22]) { ctx.beginPath(); ctx.moveTo(dx, 30); ctx.quadraticCurveTo(dx - 10, 18, dx, 6); ctx.quadraticCurveTo(dx + 10, -6, dx, -16); ctx.lineWidth = 6; ctx.stroke(); } }
    else if (k === 'fresh') { ctx.save(); ctx.scale(0.8, 0.8); iconCar(7); ctx.restore(); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-70, -34); ctx.lineTo(-24, -34); ctx.quadraticCurveTo(-8, -34, -8, -14); ctx.stroke(); arrowHead(-8, -6, Math.PI / 2, 12); }
    else { ctx.save(); ctx.scale(0.8, 0.8); iconCar(7); ctx.restore(); ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, -2, 22, Math.PI * 0.9, Math.PI * 2.4); ctx.stroke(); arrowHead(-22, 2, Math.PI * 0.45, 11); }
    ctx.restore();
    ctx.fillStyle = AC.icon; ctx.font = '900 30px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(names[k], bx, by + 118);
    ctx.restore();
  });
  // temperature knob (bottom centre): arc cyan → pink, pointer
  const kx = 0, ky = 150, tv = clamp(o.temp ?? 0, -1, 1);
  ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(kx, ky + 40, 110, Math.PI * 1.15, Math.PI * 1.5); ctx.strokeStyle = AC.cold; ctx.stroke();
  ctx.beginPath(); ctx.arc(kx, ky + 40, 110, Math.PI * 1.5, Math.PI * 1.85); ctx.strokeStyle = AC.warm; ctx.stroke();
  circle(kx, ky + 40, 70, AC.btnHi); circle(kx, ky + 40, 54, AC.btn);
  const ang = Math.PI * 1.5 + tv * Math.PI * 0.33;
  line([[kx + Math.cos(ang) * 18, ky + 40 + Math.sin(ang) * 18], [kx + Math.cos(ang) * 60, ky + 40 + Math.sin(ang) * 60]], C.white, 12);
  ctx.font = '900 30px Inter'; ctx.fillStyle = AC.cold; ctx.textAlign = 'center'; ctx.fillText('COLD', kx - 200, ky + 40); ctx.fillStyle = AC.warm; ctx.fillText('WARM', kx + 200, ky + 40);
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { ac: P(...pos.ac), def: P(...pos.def), fresh: P(...pos.fresh), recirc: P(...pos.recirc), knob: P(0, 190) };
}
/** a pointing index finger coming up from below, fingertip at (x, y). k 0..1 = press (moves 20 px). */
export function finger(x, y, s = 1, k = 0) {
  ctx.save(); ctx.translate(x, y + k * 20 * s); ctx.scale(s, s);
  rr(-60, 70, 170, 400, 60); ctx.fillStyle = C.skin; ctx.fill();               // fist
  rr(-60, 70, 40, 400, [60, 0, 0, 60]); ctx.fillStyle = C.skinShade; ctx.fill();
  rr(-34, 0, 68, 190, 34); ctx.fillStyle = C.skin; ctx.fill();                 // index finger
  rr(-22, 10, 44, 44, 18); ctx.fillStyle = '#F3D2BE'; ctx.fill();               // nail
  for (const yy of [150, 230, 310]) { rr(30, yy, 80, 14, 7); ctx.fillStyle = C.skinShade; ctx.fill(); }
  rr(-60, 470, 190, 200, 20); ctx.fillStyle = C.shirt; ctx.fill();             // sleeve
  ctx.restore();
}
/** water droplet (teardrop) */
export function drop(x, y, r, col = '#BFE8F5', edge = null) {
  ctx.beginPath(); ctx.moveTo(x, y - r * 1.7); ctx.quadraticCurveTo(x + r * 1.1, y - r * 0.2, x, y + r); ctx.quadraticCurveTo(x - r * 1.1, y - r * 0.2, x, y - r * 1.7); ctx.fillStyle = col; ctx.fill();
  if (edge) { ctx.lineWidth = Math.max(2, r * 0.25); ctx.strokeStyle = edge; ctx.stroke(); }
}
/** x-ray AC box inside the dashboard (draw on K.xray), ~960 x 760 at s 1, origin = box centre.
 *  Air enters left, blower → EVAPORATOR (cyan fins, yellow when hl) → heater core → up the duct to the windscreen (top right).
 *  o = { flow 0..1 air speed/visibility, wet 0..1 water drops riding in the air before the evaporator,
 *        cond 0..1 drops stuck on the fins, drip 0..1 water running down the drain, dry 0..1 dry air leaving,
 *        heat 0..1 heater core warm, hl: 'evap' | 'heat' | 'duct' }. Returns screen points { evap, heat, drain, out, inlet }. */
export function hvacBox(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // housing
  ctx.beginPath(); ctx.moveTo(-470, -80); ctx.lineTo(-470, 180); ctx.lineTo(300, 180); ctx.lineTo(300, -80); ctx.lineTo(220, -80); ctx.lineTo(220, -300); ctx.lineTo(80, -300); ctx.lineTo(80, -80); ctx.closePath();
  ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
  // windscreen glass at the top (slanted) + duct mouth
  line([[-40, -420], [420, -300]], C.cyan, 14); ctx.globalAlpha = 0.25; line([[-40, -440], [420, -320]], C.cyan, 30); ctx.globalAlpha = 1;
  // inlet grille
  for (let k = 0; k < 4; k++) line([[-470, -40 + k * 60], [-500, -20 + k * 60]], C.cyan, 8);
  // blower wheel
  ctx.save(); ctx.translate(-360, 50); ctx.rotate(t * 8 * (o.flow ?? 1)); ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (let k = 0; k < 8; k++) { ctx.rotate(TAU / 8); line([[0, 22], [0, 66]], C.cyan, 7); } ctx.restore();
  // evaporator (fins)
  const ex = -130, hlE = o.hl === 'evap';
  rr(ex - 50, -60, 100, 220, 10); ctx.fillStyle = 'rgba(79,209,232,0.18)'; ctx.fill(); ctx.lineWidth = hlE ? 12 : 8; ctx.strokeStyle = hlE ? C.yellow : C.cyan; ctx.stroke();
  for (let k = 0; k < 9; k++) line([[ex - 50, -40 + k * 24], [ex + 50, -40 + k * 24]], hlE ? C.yellow : C.cyan, 5);
  // snowflake mark on evaporator (it is cold)
  ctx.save(); ctx.translate(ex, -110); ctx.strokeStyle = hlE ? C.yellow : C.cyan; ctx.lineWidth = 6; for (let k = 0; k < 3; k++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.stroke(); } ctx.restore();
  // heater core
  const hx = 120, hv = clamp(o.heat || 0), hlH = o.hl === 'heat';
  rr(hx - 45, -50, 90, 200, 10); ctx.fillStyle = hv > 0 ? `rgba(242,154,167,${0.15 + 0.35 * hv})` : 'rgba(79,209,232,0.12)'; ctx.fill(); ctx.lineWidth = hlH ? 12 : 8; ctx.strokeStyle = hlH ? C.yellow : (hv > 0.3 ? C.pinkLight : C.cyan); ctx.stroke();
  for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.moveTo(hx - 45, -30 + k * 26); for (let q = 0; q <= 6; q++) ctx.lineTo(hx - 45 + q * 15, -30 + k * 26 + (q % 2 ? 8 : -8)); ctx.lineWidth = 4; ctx.strokeStyle = hv > 0.3 ? C.pinkLight : C.cyan; ctx.stroke(); }
  // drain tube from under the evaporator, down out of the box
  line([[ex, 180], [ex, 330], [ex + 30, 380]], C.cyan, 26); line([[ex, 180], [ex, 330], [ex + 30, 380]], C.xnavy, 12);
  // air path: chevrons
  const flow = clamp(o.flow ?? 1);
  const path = [[-520, 50], [-360, 50], [-130, 50], [120, 50], [150, 50], [150, -200], [150, -310]];
  const at = (u) => { const segs = []; let tot = 0; for (let i = 1; i < path.length; i++) { const d = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); segs.push(d); tot += d; }
    let r = u * tot; for (let i = 1; i < path.length; i++) { if (r <= segs[i - 1]) { const f = r / segs[i - 1]; return [lerp(path[i - 1][0], path[i][0], f), lerp(path[i - 1][1], path[i][1], f), Math.atan2(path[i][1] - path[i - 1][1], path[i][0] - path[i - 1][0])]; } r -= segs[i - 1]; }
    const n = path.length - 1; return [path[n][0], path[n][1], 0]; };
  const evapU = 0.29, heatU = 0.52;
  if (flow > 0) for (let k = 0; k < 14; k++) {
    const u = ((t * 0.32 + k / 14) % 1); const [px, py, a] = at(u);
    if (px > ex - 55 && px < ex + 55 && py > -60) continue;               // hidden inside the fins
    const after = u > evapU, warm = u > heatU && hv > 0.3;
    ctx.save(); ctx.globalAlpha = flow * (after ? clamp(o.dry ?? 1) * 0.5 + 0.5 : 1); ctx.translate(px, py); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(-14, -18); ctx.lineTo(8, 0); ctx.lineTo(-14, 18); ctx.lineWidth = 9; ctx.strokeStyle = warm ? C.pinkLight : C.cyan; ctx.stroke(); ctx.restore();
    // water riding with the air (before the evaporator only)
    if (!after && (o.wet || 0) > 0) { ctx.save(); ctx.globalAlpha = clamp(o.wet); drop(px + 4, py - 34 - (k % 2) * 10, 11, C.white); ctx.restore(); }
  }
  // condensed drops on the fins + running down the drain
  const cn = clamp(o.cond || 0);
  if (cn > 0) for (let k = 0; k < 12; k++) { const r = (5 + rnd(k) * 7) * cn; drop(ex - 40 + rnd(k + 2) * 80, -40 + rnd(k + 7) * 190, r, C.white); }
  const dr = clamp(o.drip || 0);
  if (dr > 0) for (let k = 0; k < 4; k++) { const ph = (t * 1.1 + k / 4) % 1; ctx.save(); ctx.globalAlpha = dr; drop(ex + ph * 20, lerp(190, 400, ph), 10, C.white); ctx.restore(); }
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { evap: P(ex, 50), heat: P(hx, 50), drain: P(ex + 30, 380), out: P(150, -310), inlet: P(-500, 50) };
}
/** breath puffs from a mouth at (x, y) drifting right toward a window; a = strength 0..1 */
export function breath(x, y, t, a = 1, len = 420) {
  if (a <= 0) return;
  for (let i = 0; i < 6; i++) { const ph = (t * 0.7 + i / 6) % 1; ctx.save(); ctx.globalAlpha = a * (1 - ph) * 0.8;
    circle(x + 30 + ph * len, y - ph * 60 + Math.sin(t * 2 + i) * 10, 16 + ph * 50, C.white); ctx.restore(); }
}
/** big close-up of warm damp air meeting cold glass. Glass slab on the right (x 700-860). vap 0..1 water vapour dots drifting right,
 *  k 0..1 how much fog (droplets) has formed on the glass face. */
export function glassMacro(t, vap = 1, k = 0) {
  fillAll('#F4E3D3');
  ctx.fillStyle = '#E9D3BE'; for (let i = 0; i < 5; i++) ctx.fillRect(-300, 220 + i * 230, 1100, 8);
  rr(700, 150, 200, 1180, 18); ctx.fillStyle = '#CFEAF5'; ctx.fill(); rr(860, 150, 40, 1180, [0, 18, 18, 0]); ctx.fillStyle = '#A9D8EC'; ctx.fill();
  line([[740, 260], [740, 520]], '#EAF8FD', 14);
  // vapour dots
  for (let i = 0; i < 26; i++) { const ph = (t * 0.25 + rnd(i)) % 1, xx = lerp(60, 690, ph), yy = 220 + rnd(i + 11) * 1050 + Math.sin(t * 3 + i) * 14;
    ctx.save(); ctx.globalAlpha = vap * (ph < 0.9 ? 0.9 : (1 - ph) * 9); circle(xx, yy, 11, '#8FCDE3'); ctx.restore(); }
  // droplets on the glass face
  for (let i = 0; i < 60; i++) { const yy = 180 + rnd(i + 3) * 1120, r = (5 + rnd(i + 5) * 13) * clamp(k * 1.4 - rnd(i + 8) * 0.4); if (r <= 1) continue;
    circle(700 + 6 + rnd(i) * 70, yy, r, '#FFFFFF'); ctx.save(); ctx.globalAlpha = 0.5; circle(700 + 6 + rnd(i) * 70 - r * 0.3, yy - r * 0.3, r * 0.35, '#CFEAF5'); ctx.restore(); }
}
/** AC condensate dripping under a V.car parked at (x, gy) with scale s: drops fall from under the front floor; puddle grows with k */
export function acDrip(x, gy, s, t, k = 1) {
  if (k <= 0) return;
  const dx = x + 110 * s, top = gy - 46 * s;
  ctx.save(); ctx.globalAlpha = clamp(k * 2); ell(dx + 10, gy + 10, 30 + 80 * clamp(k), 10 + 14 * clamp(k), '#9FD3E8'); ctx.restore();
  for (let i = 0; i < 3; i++) { const ph = (t * 1.4 + i / 3) % 1; drop(dx, lerp(top, gy, ph * ph), 10 * s + 4, '#BFE8F5', '#5FA9C6'); }
}
/** flat yellow arrow pointing at angle ang from its tail (x, y); len px */
export function yArrow(x, y, len, ang = -Math.PI / 2, a = 1, col = C.yellow) {
  if (a <= 0 || len <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(ang);
  rr(0, -12, Math.max(0, len - 34), 24, 12); ctx.fillStyle = col; ctx.fill();
  ctx.beginPath(); ctx.moveTo(len, 0); ctx.lineTo(len - 46, -34); ctx.lineTo(len - 46, 34); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
}

// ═════════════ BATTERY (added for "What Really Kills Your Car Battery") ═════════════
const BAT = { body: '#2E3440', shade: '#232831', lid: '#3A404D', post: '#9AA0AA', crust: '#E6F2E0', crustShade: '#B9D8B0' };
/** real-world 12 V car battery, ~550 x 440 at s 1, origin = bottom centre. o = { charge 0..1 (meter strip; red when < 0.35),
 *  corr 0..1 white-green corrosion crust on the terminals, hl: 'pos'|'neg'|'both' yellow ring, label (default '12V') }.
 *  Returns screen points { pos, neg } at the terminal tops. */
export function battery(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, 4, 300, 20, 'rgba(26,26,30,0.18)');
  rr(-260, -340, 520, 340, 22); ctx.fillStyle = BAT.body; ctx.fill();
  rr(160, -340, 100, 340, [0, 22, 22, 0]); ctx.fillStyle = BAT.shade; ctx.fill();
  rr(-275, -380, 550, 64, 16); ctx.fillStyle = BAT.lid; ctx.fill();
  rr(-240, -370, 140, 12, 6); ctx.fillStyle = '#4A5260'; ctx.fill();
  for (const [tx, col] of [[-170, C.red], [170, C.ink]]) {
    rr(tx - 30, -440, 60, 70, 10); ctx.fillStyle = BAT.post; ctx.fill(); rr(tx - 30, -440, 18, 70, [10, 0, 0, 10]); ctx.fillStyle = '#7E8490'; ctx.fill();
    rr(tx - 48, -418, 96, 36, 10); ctx.fillStyle = col; ctx.fill();
  }
  ctx.font = '900 80px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = C.red; ctx.fillText('+', -170, -265); ctx.fillStyle = C.white; ctx.fillText('–', 170, -265);
  rr(-190, -225, 340, 105, 14); ctx.fillStyle = C.yellow; ctx.fill();
  ctx.fillStyle = C.ink; ctx.font = '900 76px Inter'; ctx.fillText(o.label || '12V', -20, -170);
  if (o.charge != null) { const ch = clamp(o.charge);
    rr(-190, -90, 340, 50, 25); ctx.fillStyle = '#1F232C'; ctx.fill();
    if (ch > 0.02) { rr(-182, -82, Math.max(34, 324 * ch), 34, 17); ctx.fillStyle = ch < 0.35 ? C.red : C.yellow; ctx.fill(); } }
  const corr = clamp(o.corr || 0);
  if (corr > 0) for (const tx of [-170, 170]) for (let i = 0; i < 9; i++) {
    const a = rnd(i + tx) * TAU, r = (26 + rnd(i + 3) * 30) * corr; if (r < 2) continue;
    circle(tx + Math.cos(a) * 46, -392 + Math.sin(a) * 22 - rnd(i + 5) * 30 * corr, r, i % 3 ? BAT.crust : BAT.crustShade);
  }
  if (o.hl) { ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; for (const tx of (o.hl === 'both' ? [-170, 170] : o.hl === 'pos' ? [-170] : [170])) { ctx.beginPath(); ctx.arc(tx, -410, 86, 0, TAU); ctx.stroke(); } }
  ctx.restore();
  return { pos: [x - 170 * s, y - 440 * s], neg: [x + 170 * s, y - 440 * s] };
}
/** x-ray lead-acid battery cross-section (draw on K.xray), ~760 x 560 at s 1, origin = centre. Six cells, lead plates in acid.
 *  o = { clock: animation phase for the reaction sparks (pass an integrated time so a rate change doesn't jump; default t),
 *        rate 0..1 how many/bright the sparks are, cold 0..1 frost + snowflakes, wear 0..1 plates eaten away + red sediment,
 *        hl: 'plates' (plates turn yellow) | 'acid' }. Returns screen points { plate, acid, sludge, pos, neg }. */
export function batteryX(x, y, s, t, o = {}) {
  const rate = clamp(o.rate ?? 1), cold = clamp(o.cold || 0), wear = clamp(o.wear || 0), clk = o.clock ?? t;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  for (const tx of [-250, 250]) { rr(tx - 36, -310, 72, 80, 10); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke(); }
  ctx.fillStyle = C.cyan; ctx.font = '900 60px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('+', -330, -275); ctx.fillText('–', 330, -275);
  rr(-380, -240, 760, 480, 24); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
  ctx.save(); rr(-372, -190, 744, 422, 18); ctx.clip(); ctx.globalAlpha = o.hl === 'acid' ? 0.32 : 0.15; ctx.fillStyle = o.hl === 'acid' ? C.yellow : C.cyan; ctx.fillRect(-380, -180 + Math.sin(t * 2) * 3, 760, 440); ctx.restore();
  line([[-380, -200], [380, -200]], C.cyan, 8);
  const cw = 760 / 6;
  for (let k = 1; k < 6; k++) line([[-380 + k * cw, -200], [-380 + k * cw, 236]], C.cyan, 6);
  const pc = o.hl === 'plates' ? C.yellow : C.cyan;
  for (let c = 0; c < 6; c++) {
    const cx = -380 + cw * (c + 0.5);
    for (let p = 0; p < 4; p++) {
      const px = cx - 42 + p * 28, eat = wear * (0.35 + rnd(c * 4 + p) * 0.4) * 300;
      ctx.globalAlpha = p % 2 ? 0.6 : 1; rr(px - 6, -165 + eat, 12, Math.max(10, 345 - eat), 4); ctx.fillStyle = pc; ctx.fill(); ctx.globalAlpha = 1;
      if (wear > 0.05) for (let q = 0; q < 2; q++) circle(px + (rnd(c + p + q) - 0.5) * 10, -170 + eat - 8 - q * 10, 5, C.red);
    }
    if (wear > 0) { ctx.save(); ctx.beginPath(); ctx.rect(cx - cw / 2 + 6, 200 - wear * 36, cw - 12, wear * 36 + 30); ctx.clip(); for (let i = 0; i < 9; i++) circle(cx - 50 + i * 12.5, 236 - rnd(c * 9 + i) * 10, 16, C.red); ctx.restore(); }
    if (rate > 0.02) for (let i = 0; i < 5; i++) {
      const ph = (clk * 1.6 + rnd(c * 7 + i)) % 1, lane = i % 3, x0 = cx - 42 + lane * 28;
      ctx.globalAlpha = (0.35 + 0.65 * rate) * Math.sin(ph * Math.PI); circle(lerp(x0 + 6, x0 + 22, ph), -130 + rnd(c * 3 + i + 1) * 290, 5 + 3 * rate, C.yellow); ctx.globalAlpha = 1;
    }
  }
  if (cold > 0) { ctx.save(); ctx.globalAlpha = cold;
    rr(-380, -240, 760, 480, 24); ctx.lineWidth = 22; ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.stroke();
    for (const [fx, fy, fs] of [[-410, -250, 0.9], [420, -230, 0.75], [-420, 250, 0.7], [410, 260, 1]]) snowflake(fx, fy, fs, t * 0.4, C.white);
    ctx.restore(); }
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { plate: P(-380 + cw * 1.5 - 14, 20), acid: P(-380 + cw * 4.5 + 30, 120), sludge: P(-380 + cw * 2.5, 215), pos: P(-250, -310), neg: P(250, -310) };
}
/** hot Indian summer street: bright sky, big sun with rays, flat-roof blocks, footpath, road (top at gy), heat shimmer above the road. heat 0..1 */
export function summerStreet(t, gy = 1080, heat = 1) {
  fillAll(C.sky);
  ctx.save(); ctx.translate(840, 280); ctx.rotate(t * 0.3); ctx.strokeStyle = C.yellow; ctx.lineWidth = 16; ctx.lineCap = 'round';
  for (let k = 0; k < 10; k++) { ctx.rotate(TAU / 10); ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(0, -195 - 10 * Math.sin(t * 4 + k)); ctx.stroke(); }
  ctx.restore(); circle(840, 280, 120, C.yellow); circle(810, 250, 70, '#FFE58A');
  const bl = [[-80, 380, '#E9D3B0'], [170, 500, '#F0C9B8'], [420, 340, '#CFDCE3'], [640, 460, '#DDE3C8']];
  for (const [bx, h, c] of bl) { const top = gy - 120 - h; ctx.fillStyle = c; ctx.fillRect(bx, top, 230, h + 140);
    rr(bx + 150, top - 50, 56, 50, 8); ctx.fillStyle = '#3A404D'; ctx.fill(); ctx.fillStyle = 'rgba(26,26,30,0.08)'; ctx.fillRect(bx + 190, top, 40, h + 140);
    for (let r = 0; r < Math.floor(h / 110); r++) for (let k = 0; k < 2; k++) { rr(bx + 34 + k * 90, top + 40 + r * 110, 56, 62, 6); ctx.fillStyle = '#7F93A6'; ctx.fill(); } }
  rr(990, gy - 240, 22, 230, 8); ctx.fillStyle = '#8C6A58'; ctx.fill(); circle(1000, gy - 300, 95, C.leaf); circle(960, gy - 250, 60, '#4E9A5D');
  ctx.fillStyle = '#CFC8BA'; ctx.fillRect(-300, gy - 120, W + 600, 130); ctx.fillStyle = '#B9B2A4'; ctx.fillRect(-300, gy - 14, W + 600, 14);
  ctx.fillStyle = CC.road; ctx.fillRect(-300, gy, W + 600, 900);
  heatWaves(t, heat, gy);
}
/** wavy heat-shimmer strokes rising from a line at y gy across the frame (or from x0..x1) */
export function heatWaves(t, a = 1, gy = 1080, x0 = 0, x1 = W, col = 'rgba(255,255,255,0.75)') {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round';
  const n = Math.max(3, Math.round((x1 - x0) / 140));
  for (let i = 0; i < n; i++) { const ph = (t * 0.6 + rnd(i)) % 1, xx = lerp(x0 + 40, x1 - 40, (i + 0.5) / n), yy = gy - 20 - ph * 220;
    ctx.globalAlpha = a * Math.sin(ph * Math.PI) * 0.9; ctx.beginPath(); ctx.moveTo(xx, yy);
    for (let q = 1; q <= 4; q++) ctx.quadraticCurveTo(xx + (q % 2 ? 22 : -22), yy - q * 22 + 11, xx, yy - q * 22); ctx.stroke(); }
  ctx.restore();
}
/** foggy winter road for a moving car: fogStreet + scrolling lane dashes */
export function fogRoad(t, gy, speed, fog = 0.6) {
  fogStreet(t, gy, fog);
  ctx.fillStyle = CC.roadLine; for (let k = -2; k < 8; k++) { const x = ((k * 260 - t * speed) % 1560 + 1560) % 1560 - 300; rr(x, gy + 160, 150, 18, 9); ctx.fill(); }
}
/** oil can pouring into a dish; thick 0..1: warm thin fast stream → cold fat slow blobs. ~420 x 640 at s 1, origin = dish centre */
export function oilPour(x, y, s, t, thick = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const sx = 0, sy = -470, v = lerp(1.5, 0.3, thick);
  // stream
  if (thick < 0.6) line([[sx, sy], [sx, -30]], CC.oil, lerp(16, 30, thick));
  const n = thick < 0.6 ? 7 : 3;
  for (let i = 0; i < n; i++) { const ph = (t * v + i / n) % 1, yy = lerp(sy, -20, ph * ph), r = lerp(10, 30, thick);
    ell(sx, yy, r, r * lerp(1.4, 1.15, thick), CC.oil); ell(sx - r * 0.3, yy - r * 0.3, r * 0.3, r * 0.4, CC.oilHi); }
  if (thick >= 0.6) { const g = (t * v) % 1; ctx.beginPath(); ctx.moveTo(sx - 26, sy); ctx.quadraticCurveTo(sx - 30, sy + 40 + g * 40, sx, sy + 50 + g * 60); ctx.quadraticCurveTo(sx + 30, sy + 40 + g * 40, sx + 26, sy); ctx.closePath(); ctx.fillStyle = CC.oil; ctx.fill(); }
  // dish + pool (cold oil heaps up)
  ell(0, 20, 200, 44, '#C9CED8'); ell(0, 10, 170, 30, '#AEB4C0');
  ctx.beginPath(); ctx.ellipse(0, 8, 150, lerp(22, 14, thick), 0, 0, TAU); ctx.fillStyle = CC.oil; ctx.fill();
  if (thick > 0.3) { ctx.beginPath(); ctx.ellipse(0, 2, 70, 40 * thick, 0, Math.PI, TAU); ctx.fillStyle = CC.oil; ctx.fill(); ell(-20, -14 * thick, 24, 8, CC.oilHi); }
  // can, tilted, spout at (sx, sy)
  ctx.save(); ctx.translate(sx - 30, sy - 40); ctx.rotate(-0.9);
  rr(-260, -90, 230, 180, 24); ctx.fillStyle = C.red; ctx.fill(); rr(-260, 40, 230, 50, [0, 0, 24, 24]); ctx.fillStyle = C.pinkDark; ctx.fill();
  rr(-220, -50, 150, 70, 10); ctx.fillStyle = C.white; ctx.fill(); ctx.fillStyle = C.ink; ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('OIL', -145, -14);
  ctx.beginPath(); ctx.moveTo(-30, -40); ctx.lineTo(40, -10); ctx.lineTo(40, 14); ctx.lineTo(-30, 30); ctx.closePath(); ctx.fillStyle = '#C9CED8'; ctx.fill();
  ctx.restore();
  ctx.restore();
}
/** x-ray starting circuit (draw on K.xray), ~900 x 700 at s 1, origin = centre. Battery (left) → cable → starter motor → pinion
 *  meshing with the flywheel ring gear. o = { amps 1..2 (current dots: more, bigger, faster), spin flywheel angle, flow 0..1, hl: 'starter' }.
 *  Returns screen points { bat, cable, starter, fly }. */
export function starterCircuit(x, y, s, t, o = {}) {
  const amps = o.amps ?? 1, flow = clamp(o.flow ?? 1), hlS = o.hl === 'starter';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // battery
  rr(-440, -220, 240, 170, 16); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (const tx of [-390, -250]) { rr(tx - 18, -250, 36, 32, 6); ctx.fillStyle = C.cyan; ctx.fill(); }
  for (let k = 0; k < 5; k++) line([[-410 + k * 45, -180], [-410 + k * 45, -80]], C.cyan, 6);
  // cable path
  const path = [[-390, -250], [-390, -330], [40, -330], [40, 40]];
  line(path, C.cyan, 26); line(path, C.xnavy, 12);
  // starter motor
  rr(-40, 40, 220, 130, 18); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = hlS ? 12 : 9; ctx.strokeStyle = hlS ? C.yellow : C.cyan; ctx.stroke();
  for (let k = 0; k < 4; k++) line([[-10 + k * 50, 60], [-10 + k * 50, 150]], hlS ? C.yellow : C.cyan, 6);
  line([[180, 105], [215, 105]], C.cyan, 16);
  const spin = o.spin || 0;
  ctx.save(); ctx.translate(240, 105); ctx.rotate(-spin * 5.3); ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (let k = 0; k < 8; k++) { ctx.rotate(TAU / 8); rr(-5, -40, 10, 14, 3); ctx.fillStyle = C.cyan; ctx.fill(); } ctx.restore();
  // flywheel ring gear
  ctx.save(); ctx.translate(350, -55); ctx.rotate(spin); ctx.beginPath(); ctx.arc(0, 0, 160, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (let k = 0; k < 40; k++) { ctx.rotate(TAU / 40); rr(-5, -174, 10, 16, 3); ctx.fillStyle = C.cyan; ctx.fill(); }
  ctx.beginPath(); ctx.arc(0, 0, 40, 0, TAU); ctx.lineWidth = 9; ctx.stroke(); for (let k = 0; k < 4; k++) { ctx.rotate(TAU / 4); line([[0, 40], [0, 145]], C.cyan, 8); }
  ctx.restore();
  // current dots along the cable
  if (flow > 0) { let tot = 0; const sl = []; for (let i = 1; i < path.length; i++) { const d = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); sl.push(d); tot += d; }
    const n = Math.round(5 + 6 * (amps - 1)) + 3, r = 9 + 6 * (amps - 1);
    for (let i = 0; i < n; i++) { let u = ((t * 0.35 * amps + i / n) % 1) * tot, j = 0; while (j < sl.length - 1 && u > sl[j]) { u -= sl[j]; j++; }
      const f = clamp(u / sl[j]); ctx.globalAlpha = flow; circle(lerp(path[j][0], path[j + 1][0], f), lerp(path[j][1], path[j + 1][1], f), r, C.yellow); ctx.globalAlpha = 1; } }
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { bat: P(-320, -135), cable: P(-170, -330), starter: P(70, 105), fly: P(350, -55) };
}
/** handheld battery tester, ~260 x 380 at s 1, origin = centre. k 0..1 = bars filling on the screen, ok 0..1 = yellow check on the screen.
 *  leads: { pos, neg } screen points to clip red/black leads to (drawn behind the tester). */
export function tester(x, y, s, k = 0, ok = 0, leads = null) {
  if (leads) { const bx = x, by = y + 180 * s;
    for (const [p, col] of [[leads.pos, C.red], [leads.neg, C.ink]]) { ctx.beginPath(); ctx.moveTo(bx + (col === C.red ? -40 : 40) * s, by); ctx.bezierCurveTo(bx, by + 260 * s, p[0], p[1] - 220 * s, p[0], p[1] - 30 * s); ctx.lineWidth = 14 * s; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke();
      rr(p[0] - 30 * s, p[1] - 50 * s, 60 * s, 50 * s, 10 * s); ctx.fillStyle = col; ctx.fill(); } }
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-130, -190, 260, 380, 36); ctx.fillStyle = '#3A404D'; ctx.fill(); rr(70, -190, 60, 380, [0, 36, 36, 0]); ctx.fillStyle = '#2E3440'; ctx.fill();
  rr(-100, -160, 200, 150, 16); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (let b = 0; b < 4; b++) { const on = clamp(k * 4 - b); rr(-80 + b * 42, -50 - b * 22, 30, 20 + b * 22, 5); ctx.fillStyle = on > 0.5 ? C.yellow : '#24364A'; ctx.fill(); }
  if (ok > 0) { ctx.save(); ctx.globalAlpha = clamp(ok); line([[-40, -100], [-14, -74], [40, -132]], C.yellow, 14); ctx.restore(); }
  for (const bx of [-50, 50]) { circle(bx, 70, 34, '#4A5260'); circle(bx, 70, 24, '#5A6270'); }
  rr(-60, 130, 120, 24, 12); ctx.fillStyle = C.yellow; ctx.fill();
  ctx.restore();
}
/** wire brush for terminals (handle + ink bristles), angle rot */
export function wireBrush(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-30, -40, 60, 300, 26); ctx.fillStyle = C.pot; ctx.fill(); rr(-30, -40, 18, 300, [26, 0, 0, 26]); ctx.fillStyle = '#A85E3A'; ctx.fill();
  rr(-60, -110, 120, 80, 12); ctx.fillStyle = '#C9CED8'; ctx.fill();
  for (let k = 0; k < 7; k++) line([[-48 + k * 16, -110], [-48 + k * 16, -160]], C.ink, 7);
  ctx.restore();
}
/** flat spanner, jaw at (x, y), handle along angle rot */
export function spanner(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-24, 30, 48, 380, 24); ctx.fillStyle = '#C9CED8'; ctx.fill(); rr(-24, 30, 16, 380, [24, 0, 0, 24]); ctx.fillStyle = '#AEB4C0'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, 44, -Math.PI / 2 + 0.7, -Math.PI / 2 - 0.7 + TAU); ctx.lineWidth = 40; ctx.strokeStyle = '#C9CED8'; ctx.lineCap = 'butt'; ctx.stroke();
  ctx.restore();
}
/** yellow lightning bolt with ink outline (power) */
export function bolt(x, y, s, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = clamp(a);
  ctx.beginPath(); ctx.moveTo(30, -150); ctx.lineTo(-70, 20); ctx.lineTo(-5, 20); ctx.lineTo(-30, 150); ctx.lineTo(80, -30); ctx.lineTo(12, -30); ctx.closePath();
  ctx.fillStyle = C.yellow; ctx.fill(); ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.stroke();
  ctx.restore();
}

// ═════════════ DRIVETRAIN, BRAKES & GHAT ROADS (added for "Coasting in Neutral Wastes Fuel") ═════════════
/** x-ray drivetrain, side cross-section, ~980 x 560 at s 1 (origin = centre). Engine (2 cylinders + injectors + crank) →
 *  input shaft → gearbox (input gear on top, output gear below; gear 0 = output gear slid right, NOT meshing = neutral,
 *  gear 1 = meshing) → output shaft → wheel. o = { eng: engine clock (rad), whl: wheel clock (rad), inject 0..1 spray,
 *  gear 0..1, flow 0..1 yellow arrows wheel → engine, hl: 'inj'|'gear'|'wheel'|'engine' }. Returns screen points. */
export function drivetrain(x, y, s, t, o = {}) {
  const ec = o.eng ?? t * 12, wc = o.whl ?? t * 4, g = clamp(o.gear ?? 1), inj = clamp(o.inject ?? 0), hl = o.hl;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const box = (bx, by, bw, bh, r, on) => { rr(bx, by, bw, bh, r); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = on ? 12 : 8; ctx.strokeStyle = on ? C.yellow : C.cyan; ctx.stroke(); };
  // engine block
  box(-480, -250, 360, 400, 26, hl === 'engine');
  const cyl = [-390, -210];
  cyl.forEach((cx, k) => {
    const ph = ec + k * Math.PI, py = -120 + Math.cos(ph) * 50;
    rr(cx - 62, -220, 124, 250, 10); ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; ctx.stroke();
    rr(cx - 56, py, 112, 64, 8); ctx.fillStyle = C.cyan; ctx.fill();
    const crx = -300 + Math.cos(ph + Math.PI / 2) * 34, cry = 85 + Math.sin(ph + Math.PI / 2) * 34;
    line([[cx, py + 40], [crx, cry]], C.cyan, 12);
    // injector + spray (yellow = fuel)
    rr(cx - 14, -292, 28, 76, 8); ctx.fillStyle = hl === 'inj' ? C.yellow : C.cyan; ctx.fill();
    if (hl === 'inj') { ctx.beginPath(); ctx.arc(cx, -254, 52, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = C.yellow; ctx.stroke(); }
    if (inj > 0 && Math.sin(ph) > -0.2) { ctx.save(); ctx.globalAlpha = inj; for (let d = 0; d < 14; d++) { const q = (t * 2.2 + rnd(d + k * 7)) % 1, a = (rnd(d + 3 + k) - 0.5) * 1.1;
      circle(cx + Math.sin(a) * q * 90, -214 + Math.cos(a) * q * Math.max(10, py + 214 - 10), 5 + rnd(d) * 4, C.yellow); } ctx.restore(); }
  });
  // crank
  ctx.beginPath(); ctx.arc(-300, 85, 52, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke(); circle(-300, 85, 14, C.cyan);
  // input shaft
  rr(-130, 48, 260, 34, 10); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; ctx.stroke();
  // gearbox case
  box(-60, -110, 360, 380, 30, hl === 'gear');
  const gearW = (gx, gy, r, n, rot, col) => { ctx.save(); ctx.translate(gx, gy); ctx.rotate(rot); ctx.beginPath();
    for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU, rad = i % 2 ? r : r + 16; ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); }
    ctx.closePath(); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = col; ctx.stroke(); circle(0, 0, 16, col); ctx.restore(); };
  gearW(80, 65, 62, 12, ec * 0.5, C.cyan);
  const ox = lerp(210, 80, g), meshCol = g > 0.95 ? C.yellow : C.cyan;
  // output shaft to the wheel (slides with its gear)
  rr(ox, 182, 620 - ox, 34, 10); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; ctx.stroke();
  gearW(ox, 199, 72, 14, -wc, meshCol);
  // wheel (x-ray)
  const wx = 600, wy = 199;
  ctx.beginPath(); ctx.arc(wx, wy, 170, 0, TAU); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = hl === 'wheel' ? 14 : 12; ctx.strokeStyle = hl === 'wheel' ? C.yellow : C.cyan; ctx.stroke();
  ctx.beginPath(); ctx.arc(wx, wy, 110, 0, TAU); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (let k = 0; k < 5; k++) { const a = wc + k * TAU / 5; line([[wx, wy], [wx + Math.cos(a) * 110, wy + Math.sin(a) * 110]], C.cyan, 8); }
  circle(wx, wy, 24, C.cyan);
  // power flowing back from the wheels to the engine
  if (o.flow > 0) { ctx.save(); ctx.globalAlpha = clamp(o.flow);
    const path = [[560, 199], [80, 199], [80, 65], [-300, 65]];
    for (let k = 0; k < 6; k++) { const q = (t * 0.6 + k / 6) % 1; let L2 = 0; const segs = []; for (let i = 0; i < 3; i++) { const l = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); segs.push(l); L2 += l; }
      let d = q * L2, i = 0; while (i < 2 && d > segs[i]) { d -= segs[i]; i++; } const f = d / segs[i];
      const px = lerp(path[i][0], path[i + 1][0], f), py = lerp(path[i][1], path[i + 1][1], f), ang = Math.atan2(path[i + 1][1] - path[i][1], path[i + 1][0] - path[i][0]);
      ctx.save(); ctx.translate(px, py); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(-14, -22); ctx.lineTo(-14, 22); ctx.closePath(); ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore(); }
    ctx.restore(); }
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { inj: P(-300, -290), engine: P(-300, -250), gear: P(ox, 199), gearIn: P(80, 65), wheel: P(600, 199), crank: P(-300, 85), box: P(120, -110) };
}
/** brake disc + caliper, x-ray side view (~640 x 640 at s 1, origin = hub). o = { spin: disc clock (rad), squeeze 0..1 pads clamp,
 *  heat 0..1 (disc and pads glow red, red heat waves), hl: 'pads'|'disc' } */
export function brakeDisc(x, y, s, t, o = {}) {
  const heat = clamp(o.heat || 0), sq = clamp(o.squeeze || 0), sp = o.spin ?? t * 3;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // disc
  ctx.beginPath(); ctx.arc(0, 0, 290, 0, TAU); ctx.fillStyle = C.xnavy; ctx.fill();
  if (heat > 0) { ctx.save(); ctx.globalAlpha = 0.85 * heat; ctx.beginPath(); ctx.arc(0, 0, 290, 0, TAU); ctx.arc(0, 0, 120, 0, TAU, true); ctx.fillStyle = C.red; ctx.fill(); ctx.restore(); }
  ctx.beginPath(); ctx.arc(0, 0, 290, 0, TAU); ctx.lineWidth = o.hl === 'disc' ? 14 : 11; ctx.strokeStyle = o.hl === 'disc' ? C.yellow : C.cyan; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 120, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (let k = 0; k < 18; k++) { const a = sp + k * TAU / 18; circle(Math.cos(a) * 215, Math.sin(a) * 215, 12, heat > 0.5 ? '#F29AA7' : C.cyan); }
  for (let k = 0; k < 5; k++) { const a = sp + k * TAU / 5; circle(Math.cos(a) * 70, Math.sin(a) * 70, 16, C.cyan); }
  circle(0, 0, 30, C.cyan);
  // caliper at the top right, astride the disc rim
  ctx.save(); ctx.rotate(-Math.PI / 4);
  const gap = (1 - sq) * 18;
  rr(150, -130, 190, 260, 40); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke();
  rr(178 - gap, -90, 34, 180, 10); ctx.fillStyle = heat > 0.4 ? C.red : C.yellow; ctx.fill();
  if (o.hl === 'pads') { rr(160 - gap, -108, 70, 216, 16); ctx.lineWidth = 8; ctx.strokeStyle = C.yellow; ctx.stroke(); }
  ctx.restore();
  // heat waves
  if (heat > 0.2) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.lineCap = 'round';
    for (let k = 0; k < 4; k++) { const xx = -150 + k * 100, ph = (t * 1.1 + k / 4) % 1; ctx.globalAlpha = heat * (1 - ph);
      ctx.beginPath(); for (let j = 0; j <= 12; j++) { const yy = -330 - ph * 140 - j * 10, xw = xx + Math.sin(j * 0.9 + t * 8 + k) * 14; j ? ctx.lineTo(xw, yy) : ctx.moveTo(xw, yy); } ctx.stroke(); }
    ctx.restore(); }
  ctx.restore();
  const a = -Math.PI / 4; return { pads: [x + Math.cos(a) * 200 * s, y + Math.sin(a) * 200 * s], disc: [x - 205 * s, y + 205 * s] };
}
/** Indian ghat (mountain) road scene: sky, layered green hills, a road rising to the right at angle ang through (px, py),
 *  painted parapet stones along the far edge. o = { ang, px, py, scroll }. Returns yAt(x) = road top at screen x. */
export function ghat(t, o = {}) {
  const ang = o.ang ?? 0.22, px = o.px ?? 540, py = o.py ?? 1000, k = Math.tan(ang), sc = o.scroll || 0;
  const yAt = (x) => py - k * (x - px);
  fillAll(C.sky); circle(860, 250, 80, '#FFE58A');
  const ridge = (base, amp, f, ph, col, par) => { ctx.beginPath(); ctx.moveTo(-300, 2200);
    for (let x = -300; x <= W + 300; x += 30) ctx.lineTo(x, base - amp * (0.6 + 0.4 * Math.sin((x + sc * par) * f + ph)) - (x - 540) * k * 0.35); ctx.lineTo(W + 300, 2200); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  ridge(720, 260, 0.006, 1, '#B5D7B0', 0.15); ridge(900, 230, 0.009, 3, '#8FC48A', 0.3); ridge(1060, 160, 0.012, 5, '#6FAF6E', 0.5);
  const x0 = -300, x1 = W + 300;
  // parapet stones (yellow / white) along the far edge of the road
  for (let x = -300 + ((-sc) % 120 + 120) % 120; x < W + 300; x += 120) { const yy = yAt(x); ctx.save(); ctx.translate(x, yy); ctx.rotate(-ang);
    rr(-26, -64, 52, 64, 8); ctx.fillStyle = Math.round((x + sc) / 120) % 2 ? C.yellow : C.white; ctx.fill(); ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(x0, yAt(x0)); ctx.lineTo(x1, yAt(x1)); ctx.lineTo(x1, yAt(x1) + 900); ctx.lineTo(x0, yAt(x0) + 900); ctx.closePath(); ctx.fillStyle = CC.road; ctx.fill();
  line([[x0, yAt(x0) + 4], [x1, yAt(x1) + 4]], '#969DAE', 10);
  ctx.save(); ctx.strokeStyle = CC.roadLine; ctx.lineWidth = 16; ctx.setLineDash([120, 110]); ctx.lineDashOffset = sc; ctx.beginPath(); ctx.moveTo(x0, yAt(x0) + 120); ctx.lineTo(x1, yAt(x1) + 120); ctx.stroke(); ctx.restore();
  return yAt;
}
/** a V.car rolling DOWN a slope to the left (faces left), standing on the road at screen x. o = { s, rot, glow 0..1 brake lights, old, xray, t } */
export function carDown(x, yAt, ang, o = {}) {
  onSlope(x, yAt, ang, () => { ctx.scale(-1, 1); car({ x: 0, y: 0, s: o.s || 0.6, rot: o.rot || 0, old: o.old, xray: o.xray, t: o.t, color: o.color }); const g = o.glow || 0, sc = o.s || 0.6; if (g > 0) { ctx.save(); ctx.globalAlpha = 0.7 * g; circle(-384 * sc, -145 * sc, 70 * sc, C.red); ctx.globalAlpha = g; circle(-380 * sc, -145 * sc, 28 * sc, C.red); ctx.restore(); } });
}
/** simple tachometer (rev counter): v 0..1 of 0-8 (x1000 rpm), labels on the dial */
export function tacho(x, y, s, v, title = 'RPM x1000') { gauge(x, y, s, v, ['', '8'], title, 1); }

// ═════════════ ABS (added for "Your Brake Pedal Shakes for a Reason") ═════════════
const AMBER = '#FFB020', GRASS = '#8FC48A', GRASS2 = '#7DB878';
/** dashboard ABS warning lamp: (ABS) in a circle with brackets, amber when on. ~360 x 260 at s 1 */
export function absLamp(x, y, s, on = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-180, -130, 360, 260, 40); ctx.fillStyle = '#1F232C'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#3A404D'; ctx.stroke();
  const col = on > 0.5 ? AMBER : '#4A505C';
  if (on > 0.5) { ctx.save(); ctx.globalAlpha = 0.22; rr(-160, -110, 320, 220, 32); ctx.fillStyle = AMBER; ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 0, 78, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 112, Math.PI * 0.72, Math.PI * 1.28); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 112, -Math.PI * 0.28, Math.PI * 0.28); ctx.stroke();
  ctx.fillStyle = col; ctx.font = '900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ABS', 0, 4);
  ctx.restore();
}
/** top-down road running up the screen: grass verges, white edge lines, dashed centre line scrolling down by off px */
export function roadTop(off = 0, x0 = 170, x1 = 910) {
  fillAll(GRASS);
  for (let k = 0; k < 14; k++) { const yy = ((k * 190 + off * 0.999) % 2280) - 300; circle(70 + (k % 3) * 25, yy, 26, GRASS2); circle(990 - (k % 2) * 30, yy + 90, 30, GRASS2); }
  ctx.fillStyle = CC.road; ctx.fillRect(x0, -300, x1 - x0, H + 600);
  ctx.fillStyle = CC.roadLine; ctx.fillRect(x0 + 18, -300, 14, H + 600); ctx.fillRect(x1 - 32, -300, 14, H + 600);
  const cx = (x0 + x1) / 2; for (let k = -2; k < 12; k++) { const yy = ((k * 240 + off) % 2400 + 2400) % 2400 - 300; rr(cx - 9, yy, 18, 130, 9); ctx.fill(); }
}
/** car seen from above, nose up (-y). ~240 x 420 at s 1. o = { ang (body rotation, rad), steer (front-wheel angle, rad),
 *  glow 0..1 brake lights, color, shade, lock (front wheels outlined red = locked) } */
export function carTop(x, y, s, o = {}) {
  const col = o.color || CC.blue, sh = o.shade || CC.blueShade;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.ang || 0); ctx.scale(s, s);
  rr(-120, -200, 248, 420, 70); ctx.fillStyle = 'rgba(26,26,30,0.18)'; ctx.fill();
  for (const [wx, wy, fr] of [[-112, -122, 1], [112, -122, 1], [-112, 128, 0], [112, 128, 0]]) {
    ctx.save(); ctx.translate(wx, wy); if (fr) ctx.rotate(o.steer || 0);
    rr(-20, -42, 40, 84, 12); ctx.fillStyle = CC.tire; ctx.fill();
    if (fr && o.lock) { ctx.lineWidth = 10; ctx.strokeStyle = C.red; ctx.stroke(); }
    ctx.restore();
  }
  rr(-108, -205, 216, 410, 72); ctx.fillStyle = col; ctx.fill();
  ctx.save(); rr(-108, -205, 216, 410, 72); ctx.clip(); ctx.fillStyle = sh; ctx.fillRect(60, -210, 60, 420); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-80, -40); ctx.lineTo(-92, -100); ctx.quadraticCurveTo(0, -126, 92, -100); ctx.lineTo(80, -40); ctx.closePath(); ctx.fillStyle = CC.glass; ctx.fill();
  rr(-80, -36, 160, 120, 24); ctx.fillStyle = sh; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-78, 90); ctx.lineTo(78, 90); ctx.lineTo(70, 128); ctx.quadraticCurveTo(0, 140, -70, 128); ctx.closePath(); ctx.fillStyle = CC.glass; ctx.fill();
  line([[-50, -104], [-30, -50]], CC.glassHi, 10);
  rr(-96, -206, 50, 18, 8); ctx.fillStyle = C.yellow; ctx.fill(); rr(46, -206, 50, 18, 8); ctx.fill();
  rr(-96, 190, 50, 16, 8); ctx.fillStyle = C.red; ctx.fill(); rr(46, 190, 50, 16, 8); ctx.fill();
  const g = o.glow || 0; if (g > 0) { ctx.save(); ctx.globalAlpha = 0.45 * g; circle(-71, 204, 52, C.red); circle(71, 204, 52, C.red); ctx.restore(); }
  ctx.restore();
}
/** red-and-white traffic cone seen from above (~160 px at s 1) */
export function cone(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-80, -80, 160, 160, 20); ctx.fillStyle = '#B0222F'; ctx.fill();
  circle(0, 0, 62, C.red); circle(0, 0, 44, C.white); circle(0, 0, 28, C.red); circle(-8, -8, 8, '#F29AA7');
  ctx.restore();
}
/** steering wheel, front view (~400 px at s 1). rot = turn angle (rad), col = rim colour */
export function steerWheel(x, y, s, rot = 0, col = '#3A404D') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 0, 180, 0, TAU); ctx.lineWidth = 46; ctx.strokeStyle = col; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 180, -2.6, -0.55); ctx.lineWidth = 12; ctx.strokeStyle = '#6E7280'; ctx.stroke();
  for (const a of [Math.PI / 2, Math.PI * 0.05, Math.PI * 0.95]) line([[0, 0], [Math.cos(a) * 170, Math.sin(a) * 170]], col, 40);
  circle(0, 0, 64, '#23262E'); rr(-30, -150, 60, 26, 10); ctx.fillStyle = C.yellow; ctx.fill();
  ctx.restore();
}
/** ABS hydraulic unit (x-ray, ~560 x 380 at s 1, origin = block centre). Brake line in from the top-left (from the pedal),
 *  out to the right (to the wheel). o = { ease 0..1 opens the release valve (plunger up, pressure dots thin out),
 *  pump 0..1 pump spin strength, hl 'valve'|'pump' }. Returns {valve, pump, inlet, outlet} screen points. */
export function absUnit(x, y, s, t, o = {}) {
  const ez = clamp(o.ease || 0);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // pipes
  line([[-110, -175], [-110, -330]], C.cyan, 16); line([[280, 60], [420, 60]], C.cyan, 16);
  const flow = 1 - ez * 0.85;
  for (let k = 0; k < 6; k++) { const ph = (t * 1.6 + k / 6) % 1; if (rnd(k + 3) > flow) continue;
    circle(-110, lerp(-330, -180, ph), 10, C.yellow); circle(lerp(280, 420, ph), 60, 10, C.yellow); }
  rr(-280, -175, 560, 350, 44); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
  // internal passage
  line([[-110, -175], [-110, 60], [280, 60]], C.cyan, 6);
  // valve: bore + plunger (yellow when hl), lifts with ease
  rr(-160, -120, 100, 150, 18); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
  const py = lerp(-10, -90, ez);
  rr(-145, py, 70, 60, 12); ctx.fillStyle = o.hl === 'valve' || ez > 0.3 ? C.yellow : C.cyan; ctx.fill();
  for (let k = 0; k < 4; k++) line([[-140 + k * 20, py - 4], [-130 + k * 20, -112]], C.cyan, 4);
  // pump with an eccentric lobe
  const pa = t * 14 * (o.pump ?? 1);
  ctx.beginPath(); ctx.arc(140, -40, 74, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = o.hl === 'pump' ? C.yellow : C.cyan; ctx.stroke();
  circle(140 + Math.cos(pa) * 24, -40 + Math.sin(pa) * 24, 34, o.hl === 'pump' ? C.yellow : C.cyan); circle(140, -40, 10, C.xnavy);
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { valve: P(-110, -60), pump: P(140, -40), inlet: P(-110, -330), outlet: P(420, 60) };
}
/** brake-pressure graph on an x-ray background: rises fast, then saw-tooths as ABS releases and reapplies.
 *  (x, y) = bottom-left of the plot, w x h, k 0..1 = how much of the line is drawn, n = number of pulses */
export function pressureGraph(x, y, w, h, k = 1, n = 9) {
  line([[x, y - h - 30], [x, y], [x + w + 20, y]], C.cyan, 8);
  ctx.fillStyle = C.cyan; ctx.font = '900 44px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('BRAKE PRESSURE', x + 20, y - h - 40); ctx.textAlign = 'right'; ctx.fillText('TIME', x + w + 10, y + 50);
  const f = (u) => (u < 0.12 ? lerp(0, 0.92, u / 0.12) : 0.62 + 0.3 * Math.abs(((u - 0.12) / 0.88 * n) % 1 - 0.5) * 2);
  const N = 240, end = Math.max(1, Math.round(N * clamp(k)));
  ctx.beginPath(); for (let i = 0; i <= end; i++) { const u = i / N, px = x + u * w, py = y - f(u) * h; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.strokeStyle = C.yellow; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
  const u = end / N; circle(x + u * w, y - f(u) * h, 18, C.yellow);
}
/** wheel-speed sensor probe (x-ray): cyan body pointing at angle ang toward its tip at (x, y); lit = yellow tip + signal arcs */
export function speedSensor(x, y, s, ang = Math.PI / 2, lit = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang - Math.PI / 2); ctx.scale(s, s);
  line([[0, -150], [0, -260], [60, -320]], C.cyan, 10);
  rr(-34, -160, 68, 150, 16); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke();
  rr(-22, -14, 44, 24, 8); ctx.fillStyle = lit > 0 ? C.yellow : C.cyan; ctx.fill();
  if (lit > 0) { ctx.save(); ctx.strokeStyle = C.yellow; ctx.lineWidth = 8;
    for (let k = 0; k < 3; k++) { const ph = (t * 2 + k / 3) % 1; ctx.globalAlpha = lit * (1 - ph); ctx.beginPath(); ctx.arc(0, -90, 60 + ph * 90, -Math.PI * 0.85, -Math.PI * 0.15); ctx.stroke(); }
    ctx.restore(); }
  ctx.restore();
}

// ═════════════ COOLING SYSTEM & RADIATOR CAP (added for "Never Open a Hot Radiator Cap") ═════════════
/** soft white steam puffs rising straight up from (x, y); a = strength 0..1 */
export function steam(x, y, t, a = 1, s = 1, n = 6, col = '#FFFFFF') {
  if (a <= 0) return;
  for (let i = 0; i < n; i++) {
    const ph = (t * 0.8 + i / n) % 1, r = (16 + ph * 60) * s;
    ctx.save(); ctx.globalAlpha = a * Math.sin(ph * Math.PI) * 0.8;
    circle(x + Math.sin(t * 2 + i * 1.7) * 26 * s + (rnd(i) - 0.5) * 40 * s, y - ph * 300 * s, r, col);
    ctx.restore();
  }
}
/** raised bonnet on a V.car drawn at (x, y, s) facing right. k 0..1 = how far it is open. Draws the dark bay opening too. */
export function bonnetUp(x, y, s, k = 1, col = CC.blue, sh = CC.blueShade) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(232, -210); ctx.lineTo(340, -190); ctx.lineTo(382, -150); ctx.lineTo(380, -132); ctx.lineTo(236, -160); ctx.closePath();
  ctx.fillStyle = '#2A2F3A'; ctx.globalAlpha = clamp(k * 4); ctx.fill(); ctx.globalAlpha = 1;
  ctx.translate(232, -212); ctx.rotate(lerp(0.1, -1.05, clamp(k)));
  rr(-6, -14, 168, 26, 13); ctx.fillStyle = col; ctx.fill(); rr(-6, 4, 168, 10, 5); ctx.fillStyle = sh; ctx.fill();
  ctx.restore();
}
/** engine bay seen from above, standing at the front of the car (bumper at the bottom of the frame).
 *  o = { cap: twist angle, lift 0..1 (cap pulled up), level 0..1 coolant in the tank, hl: 'cap'|'tank'|'max', steam 0..1, t }
 *  Returns { cap, tank, max, min, hose }. */
export function bay(t, o = {}) {
  fillAll('#2A2F3A');
  // raised bonnet underside + windscreen strip at the top
  ctx.fillStyle = CC.glass; ctx.fillRect(-300, -300, W + 600, 380);
  rr(-300, 40, W + 600, 210, 0); ctx.fillStyle = CC.blueShade; ctx.fill();
  for (let k = 0; k < 6; k++) { rr(60 + k * 170, 80, 120, 130, 18); ctx.fillStyle = '#2A5DAA'; ctx.fill(); }
  line([[880, 250], [800, 470]], '#B8BCC6', 14);                                                   // prop rod
  // fenders + bumper
  ctx.fillStyle = CC.blue; ctx.fillRect(-300, 250, 380, 1100); ctx.fillRect(1000, 250, 400, 1100);
  ctx.fillStyle = CC.blueShade; ctx.fillRect(40, 250, 40, 1100); ctx.fillRect(1000, 250, 40, 1100);
  rr(-300, 1190, W + 600, 140, 0); ctx.fillStyle = CC.blue; ctx.fill(); rr(-300, 1190, W + 600, 30, 0); ctx.fillStyle = CC.blueShade; ctx.fill();
  // air box (right) + battery-ish block
  rr(800, 400, 170, 260, 26); ctx.fillStyle = '#23262E'; ctx.fill(); rr(820, 420, 130, 40, 12); ctx.fillStyle = '#3A404D'; ctx.fill();
  // engine
  rr(300, 360, 470, 460, 40); ctx.fillStyle = '#8E939E'; ctx.fill();
  rr(330, 390, 410, 300, 34); ctx.fillStyle = CC.chrome; ctx.fill();
  for (let k = 0; k < 3; k++) { rr(380 + k * 120, 440, 70, 190, 18); ctx.fillStyle = '#3A404D'; ctx.fill(); circle(415 + k * 120, 470, 14, '#23262E'); }
  rr(330, 700, 410, 90, 20); ctx.fillStyle = '#7E8597'; ctx.fill();
  // upper hose engine → radiator neck
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#23262E'; ctx.lineWidth = 46;
  ctx.beginPath(); ctx.moveTo(700, 790); ctx.bezierCurveTo(700, 880, 760, 880, 760, 930); ctx.stroke(); ctx.restore();
  // coolant tank (left)
  const lv = clamp(o.level ?? 0.55);
  ctx.save(); line([[190, 800], [190, 900], [700, 900], [700, 940]], '#23262E', 18); ctx.restore();
  rr(110, 470, 170, 330, 30); ctx.fillStyle = '#EEF3F5'; ctx.fill();
  ctx.save(); rr(110, 470, 170, 330, 30); ctx.clip();
  const top = lerp(790, 500, lv); ctx.fillStyle = C.pink; ctx.fillRect(110, top, 170, 820 - top); ctx.fillStyle = C.pinkLight; ctx.fillRect(110, top, 170, 14);
  ctx.restore();
  rr(150, 430, 90, 50, 14); ctx.fillStyle = '#3A404D'; ctx.fill();
  const yMax = 560, yMin = 720;
  for (const [yy, tx] of [[yMax, 'MAX'], [yMin, 'MIN']]) {
    line([[124, yy], [196, yy]], C.ink, 8);
    ctx.font = '900 34px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(tx, 202, yy);
  }
  if (o.hl === 'tank' || o.hl === 'max') { ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; rr(96, 456, 198, 358, 38); ctx.stroke(); ctx.restore(); }
  // radiator (front, near the viewer)
  rr(170, 920, 740, 80, 22); ctx.fillStyle = '#3A404D'; ctx.fill();
  rr(170, 1000, 740, 180, 8); ctx.fillStyle = '#5A6070'; ctx.fill();
  for (let k = 0; k < 36; k++) line([[186 + k * 20, 1010], [186 + k * 20, 1170]], '#7E8597', 6);
  // filler neck + cap
  const cx = 760, cy = 940, lift = clamp(o.lift || 0);
  circle(cx, cy, 66, '#3A404D'); circle(cx, cy, 34, '#1A1A1E');
  if (lift < 1) { ctx.save(); ctx.translate(cx, cy - lift * 60); ctx.scale(1 + lift * 0.35, 1 + lift * 0.35); ctx.rotate(o.cap || 0);
  circle(0, 0, 60, CC.chrome); circle(0, 0, 44, '#DDE1E8');
  for (let k = 0; k < 12; k++) { const a = k * TAU / 12; line([[Math.cos(a) * 48, Math.sin(a) * 48], [Math.cos(a) * 60, Math.sin(a) * 60]], '#9AA0AA', 6); }
  rr(-30, -8, 60, 16, 8); ctx.fillStyle = '#9AA0AA'; ctx.fill();
  ctx.restore(); }
  if (o.hl === 'cap') { ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.beginPath(); ctx.arc(cx, cy, 92, 0, TAU); ctx.stroke(); ctx.restore(); }
  steam(cx, cy - 20, t, o.steam || 0, 0.8, 7);
  steam(470, 900, t + 0.4, (o.steam || 0) * 0.6, 0.7, 5);
  return { cap: [cx, cy], tank: [195, 630], max: [160, yMax], min: [160, yMin], hose: [730, 860] };
}
/** flat hand seen from above, palm centred at (x, y), fingers pointing along rot (0 = up). grip 0..1 curls fingers. sleeve trails behind. */
export function handTop(x, y, s = 1, rot = 0, grip = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-80, 90, 160, 500, 40); ctx.fillStyle = C.shirt; ctx.fill(); rr(-80, 90, 44, 500, [40, 0, 0, 40]); ctx.fillStyle = C.shirtShade; ctx.fill();
  ell(0, 20, 95, 110, C.skin);
  const fl = lerp(150, 95, grip);
  for (let k = 0; k < 4; k++) { const fx = -66 + k * 44; rr(fx - 19, -60 - fl + (k === 0 || k === 3 ? 26 : 0), 38, fl, 19); ctx.fillStyle = C.skin; ctx.fill();
    rr(fx - 12, -54 - fl + (k === 0 || k === 3 ? 26 : 0), 24, 22, 10); ctx.fillStyle = '#F3D2BE'; ctx.fill(); }
  ctx.save(); ctx.translate(92, 40); ctx.rotate(0.7); rr(-20, -90, 40, 120, 20); ctx.fillStyle = C.skinShade; ctx.fill(); ctx.restore();
  ctx.restore();
}
/** thick folded cloth (top view) centred at (x, y) */
export function cloth(x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-150, -120); ctx.quadraticCurveTo(0, -150, 150, -110); ctx.quadraticCurveTo(170, 0, 140, 120); ctx.quadraticCurveTo(0, 150, -140, 115); ctx.quadraticCurveTo(-170, 0, -150, -120); ctx.closePath();
  ctx.fillStyle = '#DDE3C8'; ctx.fill();
  for (const yy of [-70, 60]) { rr(-150, yy, 300, 22, 8); ctx.fillStyle = C.red; ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(-60, -110); ctx.quadraticCurveTo(-20, 0, -70, 110); ctx.lineWidth = 8; ctx.strokeStyle = '#C3CBAE'; ctx.stroke();
  ctx.restore();
}
/** x-ray cooling circuit (draw on K.xray), side view, front of the car to the RIGHT. ~1000 x 700 at s 1, origin = centre.
 *  Engine block (2 cylinders + water jacket) left, upper hose → radiator (fins) with the pressure cap on top, lower hose + pump back.
 *  o = { flow 0..1 coolant dots, heat 0..1 heat waves off the cylinders, air 0..1 air arrows through the radiator, hl: 'engine'|'radiator'|'cap' }.
 *  Coolant dots are yellow (hot) in the engine/upper hose and cool to cyan going down the radiator. Returns { engine, radiator, cap, hoseU, pump }. */
export function coolingX(x, y, s, t, o = {}) {
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const hl = o.hl || '';
  // engine block
  rr(-470, -220, 460, 470, 30); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = hl === 'engine' ? 12 : 8; ctx.strokeStyle = hl === 'engine' ? C.yellow : C.cyan; ctx.stroke();
  for (const cxx of [-345, -135]) {
    rr(cxx - 70, -150, 140, 300, 16); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
    const py = Math.sin(t * 9 + cxx) * 50; rr(cxx - 60, py - 10, 120, 70, 10); ctx.fillStyle = C.cyan; ctx.globalAlpha = 0.5; ctx.fill(); ctx.globalAlpha = 1;
    line([[cxx, py + 40], [cxx, 200]], C.cyan, 8);
  }
  // radiator
  rr(170, -300, 240, 560, 22); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = hl === 'radiator' ? 12 : 8; ctx.strokeStyle = hl === 'radiator' ? C.yellow : C.cyan; ctx.stroke();
  ctx.save(); ctx.globalAlpha = 0.55; for (let yy = -250; yy < 240; yy += 34) line([[190, yy], [390, yy]], C.cyan, 5); ctx.restore();
  // hoses (double cyan lines)
  const hose = (pts) => { ctx.save(); line(pts, C.cyan, 44); line(pts, C.xnavy, 28); ctx.restore(); };
  hose([[-90, -220], [-90, -300], [230, -300], [230, -280]]);
  hose([[260, 260], [260, 320], [-60, 320], [-60, 250]]);
  // pump
  circle(-60, 300, 50, C.xnavy); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.beginPath(); ctx.arc(-60, 300, 50, 0, TAU); ctx.stroke();
  for (let k = 0; k < 4; k++) { const a = t * 6 + k * TAU / 4; line([[-60, 300], [-60 + Math.cos(a) * 36, 300 + Math.sin(a) * 36]], C.cyan, 6); }
  // filler neck + cap on the radiator top
  rr(320, -350, 60, 52, 6); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
  rr(296, -392, 108, 44, 14); ctx.fillStyle = hl === 'cap' ? C.yellow : C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = hl === 'cap' ? C.yellow : C.cyan; ctx.stroke();
  // coolant dots along the loop
  const path = [[-60, 250], [-60, 200], [-440, 200], [-440, -180], [-90, -180], [-90, -300], [230, -300], [230, -250], [290, -250], [290, 230], [260, 230], [260, 320], [-60, 320], [-60, 250]];
  const segs = []; let tot = 0; for (let i = 1; i < path.length; i++) { const d = Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); segs.push(d); tot += d; }
  const at = (u) => { let d = u * tot; for (let i = 0; i < segs.length; i++) { if (d <= segs[i]) { const f = d / segs[i]; return [lerp(path[i][0], path[i + 1][0], f), lerp(path[i][1], path[i + 1][1], f), i]; } d -= segs[i]; } return [...path[0], 0]; };
  const fl = clamp(o.flow ?? 1);
  if (fl > 0) for (let k = 0; k < 46; k++) {
    const [px, py, i] = at(((k / 46) + t * 0.12) % 1);
    let hot = 1; if (i >= 8 && i <= 9) hot = clamp(1 - (py + 250) / 480); if (i >= 10 || i === 0) hot = 0; if (i >= 1 && i <= 4) hot = clamp(0.3 + (k % 7) / 10 + (i - 1) * 0.25);
    ctx.save(); ctx.globalAlpha = fl; circle(px, py, 13, hot > 0.5 ? C.yellow : '#BFF3FB'); ctx.restore();
  }
  heatWaves(t, clamp(o.heat || 0), -170, -460, -20, C.yellow);
  // air arrows entering from the front (right)
  const ai = clamp(o.air || 0);
  if (ai > 0) for (let k = 0; k < 4; k++) { const ph = (t * 1.2 + k / 4) % 1; ctx.save(); ctx.globalAlpha = ai * Math.sin(ph * Math.PI);
    const yy = -200 + k * 130, xx = lerp(640, 440, ph); line([[xx, yy], [xx - 90, yy]], C.cyan, 12); ctx.beginPath(); ctx.moveTo(xx - 120, yy); ctx.lineTo(xx - 84, yy - 24); ctx.lineTo(xx - 84, yy + 24); ctx.closePath(); ctx.fillStyle = C.cyan; ctx.fill(); ctx.restore(); }
  ctx.restore();
  return { engine: P(-240, -220), radiator: P(290, -100), cap: P(350, -392), hoseU: P(70, -300), pump: P(-60, 300) };
}
/** x-ray cross-section of a radiator pressure cap on its filler neck (draw on K.xray). ~560 x 820 at s 1, origin = top of the neck seat.
 *  o = { press 0..1 yellow pressure arrows pushing up, open 0..1 cap + spring + seal lifted away, boil 0..1 bubbles (red edge = danger),
 *        hl: 'spring'|'seal'|'cap', squeeze 0..1 spring compression } Returns { spring, seal, cap, neck }. */
export function capX(x, y, s, t, o = {}) {
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const op = clamp(o.open || 0), bo = clamp(o.boil || 0), hl = o.hl || '';
  // coolant inside the neck
  const surf = lerp(10, -30, op) + Math.sin(t * 7) * 4 * bo;
  ctx.save(); ctx.beginPath(); ctx.rect(-150, surf, 300, 560 - surf); ctx.clip();
  ctx.fillStyle = 'rgba(79,209,232,0.28)'; ctx.fillRect(-150, surf, 300, 560);
  for (let k = 0; k < Math.round(40 * bo); k++) { const ph = (t * (1.2 + rnd(k)) + rnd(k + 9)) % 1; circle(-130 + rnd(k + 3) * 260, lerp(560, surf, ph), 8 + rnd(k) * 18 * (0.5 + ph), '#DFF8FC'); }
  ctx.restore();
  // neck walls + seat lip
  const wall = bo > 0.4 ? C.red : C.cyan;
  line([[-150, 560], [-150, 0], [-240, 0]], wall, 14); line([[150, 560], [150, 0], [240, 0]], wall, 14);
  // pressure arrows
  const pr = clamp(o.press || 0);
  if (pr > 0) for (let k = 0; k < 3; k++) { const ph = (t * 1.4 + k / 3) % 1; yArrow(-80 + k * 80, lerp(380, 110, ph), 110, -Math.PI / 2, pr * Math.sin(ph * Math.PI)); }
  // cap assembly (lifts with open)
  ctx.save(); ctx.translate(op * 160, -op * 420); ctx.rotate(op * 0.35);
  const sq = clamp(o.squeeze || 0), sTop = -200, sBot = lerp(-40, -60, sq);
  ctx.beginPath(); ctx.moveTo(-270, -200); ctx.lineTo(-270, -250); ctx.quadraticCurveTo(-270, -300, -200, -300); ctx.lineTo(200, -300); ctx.quadraticCurveTo(270, -300, 270, -250); ctx.lineTo(270, -200); ctx.closePath();
  ctx.fillStyle = hl === 'cap' ? 'rgba(255,212,59,0.35)' : C.xnavy; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = hl === 'cap' ? C.yellow : C.cyan; ctx.stroke();
  line([[-270, -200], [-270, -20], [-235, 20]], C.cyan, 12); line([[270, -200], [270, -20], [235, 20]], C.cyan, 12);
  // spring zigzag
  const n = 7, pts = [[0, sTop]]; for (let k = 1; k < n * 2; k++) pts.push([(k % 2 ? -1 : 1) * 70, lerp(sTop, sBot - 20, k / (n * 2))]); pts.push([0, sBot - 20]);
  line(pts, hl === 'spring' ? C.yellow : C.cyan, 12);
  // seal plate
  rr(-190, sBot - 22, 380, 34, 14); ctx.fillStyle = hl === 'seal' ? C.yellow : C.cyan; ctx.fill();
  ctx.restore();
  // steam escaping when open
  if (op > 0.05) steam(0, -40, t, op * (0.5 + bo * 0.5), 1.3, 8, '#E8F7FA');
  ctx.restore();
  return { spring: P(0, -120), seal: P(190, -40), cap: P(0, -300), neck: P(-150, 300) };
}
/** Indian-style aluminium pressure cooker on a stove, side view. ~900 x 600 at s 1, origin = bottom centre of the pot.
 *  o = { whistle 0..1 (weight lifts, steam jet), hiss 0..1 steady steam, flame 0..1 } */
export function cooker(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // stove grate + flames
  rr(-330, 10, 660, 40, 14); ctx.fillStyle = '#3A404D'; ctx.fill();
  const fl = clamp(o.flame ?? 1); if (fl > 0) for (let k = 0; k < 7; k++) { const fx = -210 + k * 70, h = 40 + 14 * Math.sin(t * 14 + k * 2); ctx.save(); ctx.globalAlpha = fl;
    ctx.beginPath(); ctx.moveTo(fx - 16, 12); ctx.quadraticCurveTo(fx, 12 - h * 1.4, fx + 16, 12); ctx.closePath(); ctx.fillStyle = C.cyan; ctx.fill(); ctx.restore(); }
  // pot
  rr(-250, -330, 500, 330, [20, 20, 60, 60]); ctx.fillStyle = CC.chrome; ctx.fill();
  rr(130, -330, 120, 330, [0, 20, 60, 0]); ctx.fillStyle = '#AEB4BF'; ctx.fill();
  rr(-210, -300, 40, 250, 20); ctx.fillStyle = '#E6EAF0'; ctx.fill();
  // lid
  ctx.beginPath(); ctx.moveTo(-270, -330); ctx.quadraticCurveTo(0, -420, 270, -330); ctx.closePath(); ctx.fillStyle = '#DDE1E8'; ctx.fill();
  rr(-275, -345, 550, 26, 13); ctx.fillStyle = '#AEB4BF'; ctx.fill();
  // handles
  rr(250, -330, 330, 56, 28); ctx.fillStyle = '#23262E'; ctx.fill(); rr(250, -390, 300, 44, 22); ctx.fill();
  rr(-330, -300, 90, 44, 22); ctx.fill();
  // vent + whistle weight
  const wh = clamp(o.whistle || 0), lift = wh * (14 + 8 * Math.sin(t * 40));
  rr(-14, -420, 28, 30, 6); ctx.fillStyle = '#7E8597'; ctx.fill();
  rr(-34, -480 - lift, 68, 66, 16); ctx.fillStyle = '#3A404D'; ctx.fill(); circle(0, -490 - lift, 18, '#3A404D');
  steam(0, -440, t, Math.max(wh, clamp(o.hiss || 0) * 0.5), 1.1, 8);
  if (wh > 0.3) { ctx.save(); ctx.globalAlpha = wh; for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const r = 70 + k * 36; ctx.beginPath(); ctx.arc(0, -500, r, sd > 0 ? -0.6 : Math.PI - 0.4, sd > 0 ? 0.4 : Math.PI + 0.6); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.stroke(); } ctx.restore(); }
  ctx.restore();
}
/** scalding eruption out of an opened filler neck at (x, y): steam column + flying pink coolant drops. k 0..1 progress */
export function eruption(x, y, s, t, k = 1) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 16; i++) { const ph = clamp(k * 1.4 - rnd(i) * 0.4), r = (40 + 120 * ph) * (0.7 + rnd(i + 4) * 0.6);
    ctx.save(); ctx.globalAlpha = 0.85 * Math.min(1, ph * 3); circle((rnd(i + 2) - 0.5) * 260 * ph + Math.sin(t * 3 + i) * 20, -ph * (380 + rnd(i) * 420), r, i % 3 ? '#FFFFFF' : '#E8F0F4'); ctx.restore(); }
  for (let i = 0; i < 22; i++) { const a = -Math.PI / 2 + (rnd(i + 7) - 0.5) * 2.2, d = k * (160 + rnd(i) * 460), g = k * k * 180;
    drop(Math.cos(a) * d, Math.sin(a) * d + g, 14 + rnd(i + 1) * 12, C.pink); }
  ctx.restore();
}

// ═════════════ FOLLOWING DISTANCE (added for "You're Following Too Close") ═════════════
/** sunny Indian street for a moving side-view car: summerStreet (no heat shimmer) + lane dashes scrolling left at speed px/s */
export function sunRoad(t, gy, speed) {
  summerStreet(t, gy, 0);
  ctx.fillStyle = CC.roadLine; for (let k = -2; k < 8; k++) { const x = ((k * 260 - t * speed) % 1560 + 1560) % 1560 - 300; rr(x, gy + 160, 150, 18, 9); ctx.fill(); }
}
/** roadside signpost for top-down scenes, drawn standing (map-icon style): base at (x, y), ~130 x 250 at s 1.
 *  hl 0..1 = yellow ring around the base */
export function signPost(x, y, s = 1, hl = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, 0, 40, 14, 'rgba(26,26,30,0.25)');
  rr(-8, -200, 16, 200, 6); ctx.fillStyle = '#6E7280'; ctx.fill();
  rr(-62, -250, 124, 80, 12); ctx.fillStyle = '#2F67BE'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.white; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-34, -210); ctx.lineTo(18, -210); ctx.lineTo(18, -226); ctx.lineTo(40, -210); ctx.lineTo(18, -194); ctx.lineTo(18, -210); ctx.strokeStyle = C.white; ctx.lineWidth = 8; ctx.lineJoin = 'round'; ctx.stroke();
  if (hl > 0) { ctx.globalAlpha = clamp(hl); ctx.beginPath(); ctx.ellipse(0, -110, 100, 175, 0, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.stroke(); }
  ctx.restore();
}
/** dashed yellow marker line across a top-down road at y (where the signpost stands) */
export function markLine(y, x0 = 170, x1 = 910, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.fillStyle = C.yellow;
  for (let x = x0 + 30; x < x1 - 30; x += 70) rr(x, y - 7, 44, 14, 7), ctx.fill();
  ctx.restore();
}
/** vertical gap bracket between two cars (y0 top, y1 bottom) at x: line + end bars. col = yellow (ok) / red (danger) */
export function gapBracket(x, y0, y1, col = C.yellow, a = 1) {
  if (a <= 0 || y1 - y0 < 4) return; ctx.save(); ctx.globalAlpha = clamp(a);
  line([[x, y0], [x, y1]], C.ink, 22); line([[x - 34, y0], [x + 34, y0]], C.ink, 22); line([[x - 34, y1], [x + 34, y1]], C.ink, 22);
  line([[x, y0], [x, y1]], col, 12); line([[x - 30, y0], [x + 30, y0]], col, 12); line([[x - 30, y1], [x + 30, y1]], col, 12);
  ctx.restore();
}
/** slanted rain streaks over the whole frame */
export function rain(t, a = 1, n = 70) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = 0.55 * a; ctx.strokeStyle = '#E6F6FC'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const sp = 1400 + rnd(i) * 600, y = ((rnd(i + 5) * (H + 400) + t * sp) % (H + 400)) - 200, x = rnd(i + 9) * (W + 300) - 150 - (y * 0.18);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 14, y + 70); ctx.stroke(); }
  ctx.restore();
}
/** flat dark shoe resting on a pedal (side-ish view), toe up. (x, y) = sole centre */
export function shoe(x, y, s = 1, rot = -0.15) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-70, -150, 140, 300, 60); ctx.fillStyle = '#8A5A34'; ctx.fill();
  rr(-70, 90, 140, 60, [0, 0, 60, 60]); ctx.fillStyle = '#6E4526'; ctx.fill();
  rr(-46, -120, 30, 150, 15); ctx.fillStyle = '#A8754A'; ctx.fill();
  rr(-60, 150, 120, 260, 30); ctx.fillStyle = C.pants; ctx.fill();
  ctx.restore();
}

// ═════════════ TYRES & NITROGEN (added for "Nitrogen in Your Tyres Is Mostly Hype") ═════════════
export const GAS = { n2: '#3A7BD5', n2Shade: '#2F67BE', o2: '#E57A8A', o2Shade: '#C9566E', other: '#B8BCC6', green: '#4E9A5D', greenShade: '#3F8250' };
/** one gas molecule (two fused atoms): kind 'n2' (blue, bigger) | 'o2' (pink, smaller). ~100 x 52 px (n2) at s 1 */
export function mol(x, y, s, kind = 'n2', rot = 0) {
  const n = kind === 'n2', r = n ? 26 : 20, d = n ? 20 : 15, col = n ? GAS.n2 : GAS.o2, sh = n ? GAS.n2Shade : GAS.o2Shade;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  circle(-d, 0, r, col); circle(d, 0, r, col);
  ctx.save(); ctx.beginPath(); ctx.arc(-d, 0, r, 0, TAU); ctx.arc(d, 0, r, 0, TAU); ctx.clip(); ctx.fillStyle = sh; ctx.fillRect(-d - r, r * 0.35, 2 * (d + r), r); ctx.restore();
  circle(-d - r * 0.35, -r * 0.35, r * 0.22, 'rgba(255,255,255,0.7)');
  ctx.restore();
}
/** glass jar of gas, ~400 x 540 at s 1, origin = jar centre. o = { o2 (0..1 how many pink stay), out (0..1 pink fly out of the open top),
 *  label ('AIR'), labelCol, lid (bool) }. 28 molecules, 6 of them oxygen (~21%). */
export function airJar(x, y, s, t, o = {}) {
  const o2 = o.o2 ?? 1, out = o.out || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-200, -250, 400, 520, 60); ctx.fillStyle = 'rgba(169,216,236,0.45)'; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = '#7FB6CC'; ctx.stroke();
  rr(-170, -210, 30, 380, 15); ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fill();
  rr(-150, -300, 300, 60, 18); ctx.fillStyle = '#7FB6CC'; ctx.fill();
  if (o.lid !== false && out <= 0) { rr(-170, -340, 340, 64, 20); ctx.fillStyle = '#5A606C'; ctx.fill(); }
  for (let i = 0; i < 28; i++) {
    const ox = rnd(i) * 300 - 150, oy = rnd(i + 40) * 380 - 190, k = i % 5 === 2 && i < 30;   // 6 pink: i = 2,7,12,17,22,27
    let px = ox + Math.sin(t * (0.8 + rnd(i + 3)) + i) * 16, py = oy + Math.cos(t * (0.7 + rnd(i + 7)) + i * 2) * 16;
    if (k) { if (o2 <= 0 && out <= 0) continue;
      if (out > 0) { const u = clamp(out * 1.6 - rnd(i + 11) * 0.6); px = lerp(px, ox * 0.4, u); py = lerp(py, -560 - rnd(i) * 200, u * u); ctx.globalAlpha = clamp(1.4 - u); } }
    mol(px, py, 1, k ? 'o2' : 'n2', t * (rnd(i + 5) - 0.5) + i);
    ctx.globalAlpha = 1;
  }
  if (o.label) { rr(-150, 60, 300, 110, 22); ctx.fillStyle = o.labelCol || C.white; ctx.fill(); ctx.fillStyle = C.ink; ctx.font = '900 70px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.label, 0, 118); }
  ctx.restore();
}
/** pie chart of air: blue nitrogen 78 %, pink oxygen 21 %, grey 1 %. k 0..1 sweeps it in. r = 260 at s 1 */
export function airPie(x, y, s, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, 280, C.ink); circle(0, 0, 264, C.white);
  const a0 = -Math.PI / 2, parts = [[0.78, GAS.n2], [0.21, GAS.o2], [0.01, GAS.other]]; let a = a0, left = clamp(k);
  for (const [f, col] of parts) { const g = Math.min(f, left); if (g <= 0) break; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 260, a, a + g * TAU); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); a += g * TAU; left -= g; }
  ctx.restore();
}
/** green nitrogen kiosk at a tyre shop, origin = base centre, ~260 x 640 at s 1. Hose leaves at (x + 110 s, y - 300 s). */
export function n2Station(x, y, s, hl = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, 0, 160, 22, 'rgba(26,26,30,0.18)');
  rr(-130, -640, 260, 640, 40); ctx.fillStyle = GAS.green; ctx.fill(); rr(60, -640, 70, 640, [0, 40, 40, 0]); ctx.fillStyle = GAS.greenShade; ctx.fill();
  rr(-95, -590, 190, 170, 26); ctx.fillStyle = C.white; ctx.fill();
  ctx.fillStyle = GAS.green; ctx.font = '900 120px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('N', -18, -500);
  ctx.font = '900 64px Inter'; ctx.fillText('2', 50, -470);
  rr(-80, -380, 160, 90, 14); ctx.fillStyle = '#1F232C'; ctx.fill(); ctx.fillStyle = C.yellow; ctx.font = '900 54px Inter'; ctx.fillText('PSI', 0, -333);
  circle(110, -300, 22, '#3A404D');
  if (hl > 0) { ctx.globalAlpha = clamp(hl); rr(-150, -660, 300, 680, 50); ctx.lineWidth = 14; ctx.strokeStyle = C.yellow; ctx.stroke(); }
  ctx.restore();
}
/** big wheel side view (tyre r 300, rim r 185), origin = hub. o = { rot, valve (angle of the valve on the rim, default -0.9),
 *  cap (true: valve cap on), green (green N2 valve cap) }. Returns { valve: [x, y] } screen point at the valve tip. */
export function tyreSide(x, y, s, o = {}) {
  const rot = o.rot || 0, va = o.valve ?? -0.9;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, 300, CC.tire);
  ctx.save(); ctx.rotate(rot); for (let k = 0; k < 28; k++) { ctx.rotate(TAU / 28); rr(-14, -306, 28, 30, 6); ctx.fillStyle = '#15171C'; ctx.fill(); } ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, 250, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = '#34383F'; ctx.stroke();
  circle(0, 0, 190, '#9AA0AA'); circle(0, 0, 175, CC.hub);
  ctx.save(); ctx.rotate(rot); for (let k = 0; k < 5; k++) { ctx.rotate(TAU / 5); rr(-22, -165, 44, 120, 18); ctx.fillStyle = '#8E939E'; ctx.fill(); } ctx.restore();
  circle(0, 0, 60, '#8E939E'); circle(0, 0, 36, CC.hub);
  ctx.save(); ctx.rotate(rot); for (let k = 0; k < 5; k++) { const a = k * TAU / 5; circle(Math.cos(a) * 46, Math.sin(a) * 46, 7, '#6E7280'); } ctx.restore();
  // valve stem pointing outward through the rim
  const ca = Math.cos(va), sa = Math.sin(va), vx = ca * 205, vy = sa * 205;
  ctx.save(); ctx.translate(vx, vy); ctx.rotate(va + Math.PI / 2);
  rr(-12, -10, 24, 46, 6); ctx.fillStyle = '#1F232C'; ctx.fill();
  if (o.cap !== false) { rr(-16, -34, 32, 30, 8); ctx.fillStyle = o.green ? GAS.green : '#3A404D'; ctx.fill(); } else { rr(-8, -26, 16, 18, 4); ctx.fillStyle = '#C9CED8'; ctx.fill(); }
  ctx.restore();
  ctx.restore();
  return { valve: [x + ca * 235 * s, y + sa * 235 * s] };
}
/** handheld dial tyre gauge: chuck tip at (x, y), body pointing along angle ang (rad), dial at 250 px along it.
 *  v 0..1 = needle (0..60 psi scale, labels '0' '60'). ~420 px long at s 1. */
export function pgauge(x, y, s, v = 0, ang = -0.6) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  rr(0, -20, 70, 40, 12); ctx.fillStyle = '#9AA0AA'; ctx.fill();
  rr(60, -14, 120, 28, 10); ctx.fillStyle = '#C9CED8'; ctx.fill();
  ctx.translate(260, 0); ctx.rotate(-ang);
  circle(0, 0, 100, '#2E3440'); circle(0, 0, 84, C.white);
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  for (let k = 0; k <= 6; k++) { const a = lerp(a0, a1, k / 6); line([[Math.cos(a) * 60, Math.sin(a) * 60], [Math.cos(a) * 74, Math.sin(a) * 74]], '#2E3440', 6); }
  ctx.fillStyle = C.ink; ctx.font = '900 26px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PSI', 0, 44);
  const a = lerp(a0, a1, clamp(v)); ctx.save(); ctx.rotate(a); rr(-6, -6, 72, 12, 6); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
  circle(0, 0, 14, '#2E3440');
  ctx.restore();
}
/** digital tyre inflator (air machine), ~480 x 660 at s 1, origin = centre. text = display reading ('33'), hl 0..1 glow ring on the display,
 *  press: -1 / 1 = minus / plus button pushed. Returns { plus, minus, hose } screen points. */
export function inflator(x, y, s, text = '', hl = 0, press = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-240, -330, 480, 660, 44); ctx.fillStyle = '#3A404D'; ctx.fill(); rr(150, -330, 90, 660, [0, 44, 44, 0]); ctx.fillStyle = '#2E3440'; ctx.fill();
  rr(-190, -280, 380, 200, 24); ctx.fillStyle = '#12161C'; ctx.fill();
  ctx.fillStyle = C.yellow; ctx.font = '900 130px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, -30, -176);
  ctx.font = '900 40px Inter'; ctx.fillText('PSI', 130, -140);
  if (hl > 0) { ctx.save(); ctx.globalAlpha = clamp(hl); rr(-205, -295, 410, 230, 30); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
  for (const [bx, sym, p] of [[-100, '–', -1], [100, '+', 1]]) { const dn = press === p ? 8 : 0;
    circle(bx, 30 + dn, 78, '#1F232C'); circle(bx, 22 + dn, 74, p > 0 ? GAS.green : C.white); ctx.fillStyle = p > 0 ? C.white : C.ink; ctx.font = '900 100px Inter'; ctx.fillText(sym, bx, 18 + dn); }
  rr(-60, 250, 120, 40, 12); ctx.fillStyle = '#1F232C'; ctx.fill();
  ctx.restore();
  return { minus: [x - 100 * s, y + 22 * s], plus: [x + 100 * s, y + 22 * s], hose: [x, y + 290 * s] };
}
/** door-pillar tyre pressure sticker scene: car body panel with the door-opening edge and a placard, fills the frame.
 *  hl 0..1 yellow ring around the placard. Placard centre at (x, y), ~520 x 400 at s 1. */
export function placard(x, y, s, hl = 0, front = '33', rear = '33') {
  fillAll(CC.blue);
  ctx.fillStyle = CC.blueShade; ctx.fillRect(-300, -300, 330, H + 600);
  ctx.fillStyle = '#1F232C'; ctx.fillRect(30, -300, 60, H + 600);                    // door gap / seal
  ctx.fillStyle = '#2E3440'; ctx.fillRect(-300, -300, 250, H + 600);                 // open door edge
  ctx.fillStyle = '#9AA0AA'; rr(-60, 1150, 70, 120, 12); ctx.fill();                  // door latch striker
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-260, -200, 520, 400, 26); ctx.fillStyle = C.white; ctx.fill();
  rr(-260, -200, 520, 100, [26, 26, 0, 0]); ctx.fillStyle = C.yellow; ctx.fill();
  ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 38px Inter'; ctx.fillText('TYRE PRESSURE (COLD)', 0, -150);
  ctx.textAlign = 'left'; ctx.font = '900 56px Inter';
  ctx.fillText('FRONT', -220, -40); ctx.fillText('REAR', -220, 70);
  ctx.textAlign = 'right'; ctx.fillText(front + ' PSI', 230, -40); ctx.fillText(rear + ' PSI', 230, 70);
  line([[-220, 14], [230, 14]], '#C9CED8', 4);
  ctx.font = '700 30px Inter'; ctx.textAlign = 'center'; ctx.fillStyle = '#6E7280'; ctx.fillText('SEE OWNER\'S MANUAL', 0, 150);
  if (hl > 0) { ctx.globalAlpha = clamp(hl); rr(-290, -230, 580, 460, 40); ctx.lineWidth = 16; ctx.strokeStyle = C.yellow; ctx.stroke(); }
  ctx.restore();
}
/** close-up of a tyre sidewall: dark rubber arc filling the frame with embossed text bent along it.
 *  The arc centre is far below (x, y + R); text sits on radius R. hl 0..1 yellow ring around the MAX text. lit = light grey text (readable on a phone). */
export function sidewall(x, y, s, text = 'MAX PRESS 300 kPa (44 PSI)', hl = 0, lit = false) {
  const R = 900 * s;
  fillAll('#E4DCCB');
  ctx.save(); ctx.translate(x, y + R);
  ctx.beginPath(); ctx.arc(0, 0, R + 260 * s, 0, TAU); ctx.fillStyle = CC.tire; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, R + 220 * s, 0, TAU); ctx.lineWidth = 8 * s; ctx.strokeStyle = '#34383F'; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, R - 190 * s, 0, TAU); ctx.fillStyle = '#9AA0AA'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, R - 210 * s, 0, TAU); ctx.fillStyle = CC.hub; ctx.fill();
  ctx.font = `900 ${Math.round(52 * s)}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  let tot = 0; const ws = [...text].map((ch) => { const w = ctx.measureText(ch).width + 4 * s; tot += w; return w; });
  let a = -Math.PI / 2 - tot / R / 2;
  [...text].forEach((ch, i) => { const aa = a + ws[i] / 2 / R; ctx.save(); ctx.rotate(aa + Math.PI / 2); ctx.translate(0, -R);
    ctx.fillStyle = '#15171C'; ctx.fillText(ch, 3 * s, 4 * s); ctx.fillStyle = lit ? '#B4BAC4' : '#4A4F58'; ctx.fillText(ch, 0, 0); ctx.restore(); a += ws[i] / R; });
  if (hl > 0) { ctx.save(); ctx.globalAlpha = clamp(hl); ctx.beginPath(); ctx.arc(0, 0, R + 70 * s, -Math.PI / 2 - tot / R / 2 - 0.03, -Math.PI / 2 + tot / R / 2 + 0.03);
    ctx.arc(0, 0, R - 70 * s, -Math.PI / 2 + tot / R / 2 + 0.03, -Math.PI / 2 - tot / R / 2 - 0.03, true); ctx.closePath(); ctx.lineWidth = 12 * s; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
  ctx.restore();
}
/** x-ray macro of a tyre wall (draw on K.xray): pressurised inside (left), rubber wall (cyan polymer chains, centre at x), outside (right).
 *  o = { leakO 0..1 oxygen squeezing through, leakN 0..1 nitrogen squeezing through (slower), hl 'wall' }. ~900 x 860 at s 1.
 *  Returns { wall, o2, n2, inside, outside } screen points. */
export function tyreX(x, y, s, t, o = {}) {
  const lo = o.leakO || 0, ln = o.leakN || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // wall band
  ctx.fillStyle = 'rgba(79,209,232,0.12)'; ctx.fillRect(-90, -430, 180, 860);
  line([[-90, -430], [-90, 430]], C.cyan, 8); line([[90, -430], [90, 430]], C.cyan, 8);
  ctx.save(); ctx.beginPath(); ctx.rect(-90, -430, 180, 860); ctx.clip();
  for (let r = 0; r < 14; r++) { const yy = -410 + r * 62; ctx.beginPath(); ctx.moveTo(-100, yy);
    for (let q = 0; q <= 8; q++) ctx.lineTo(-100 + q * 26, yy + Math.sin(q * 1.7 + r) * 14); ctx.strokeStyle = o.hl === 'wall' ? C.yellow : C.cyan; ctx.lineWidth = 6; ctx.stroke(); }
  ctx.restore();
  // inside molecules (dense)
  for (let i = 0; i < 18; i++) { const k = i % 4 === 1; const ox = -420 + rnd(i + 1) * 290, oy = -390 + rnd(i + 21) * 780;
    mol(ox + Math.sin(t * 1.3 + i) * 18, oy + Math.cos(t * 1.1 + i * 3) * 18, 1, k ? 'o2' : 'n2', t * (rnd(i) - 0.5) * 2 + i); }
  // leaking tracks: oxygen (fast, 4 tracks) then nitrogen (slow, 2 tracks)
  const track = (i, kind, speed, a) => { if (a <= 0) return; const p = (t * speed + rnd(i + 60)) % 1, yy = -330 + rnd(i + 70) * 660;
    let xx; if (p < 0.3) xx = lerp(-260, -110, p / 0.3); else if (p < 0.7) xx = lerp(-110, 110, (p - 0.3) / 0.4); else xx = lerp(110, 440, (p - 0.7) / 0.3);
    ctx.save(); ctx.globalAlpha = clamp(a) * clamp((1 - p) * 8); mol(xx, yy + Math.sin(p * 20) * 8, 1, kind, p < 0.3 || p > 0.7 ? t + i : Math.PI / 2 * 0); ctx.restore(); };
  for (let i = 0; i < 4; i++) track(i, 'o2', 0.42, lo);
  for (let i = 4; i < 6; i++) track(i, 'n2', 0.16, ln);
  ctx.restore();
  return { wall: [x, y - 300 * s], o2: [x - 420 * s + rnd(2) * 290 * s, y], n2: [x - 300 * s, y], inside: [x - 280 * s, y - 470 * s], outside: [x + 280 * s, y - 470 * s] };
}

// ═════════════ NIGHT FOG & HEADLIGHTS (added for "Stop Using High Beam in Fog") ═════════════
export const NF = { sky: '#1B2333', sky2: '#222C40', block: ['#2B3548', '#2F3A50', '#28324A'], win: '#E8C46A', winOff: '#3A4560',
  road: '#454B5A', line: '#C9CED8', fog: '#C9D3DD', fogHi: '#E9EEF2', beam: '#FFE9A0', green: '#4E9A5D', greenShade: '#3F8250' };
/** night street in fog, side view (road top at gy). fog 0..1 = flat haze layers over everything; speed = lane dash scroll px/s */
export function nightFog(t, gy = 1080, fog = 1, speed = 0) {
  fillAll(NF.sky); ctx.fillStyle = NF.sky2; ctx.fillRect(-300, gy - 700, W + 600, 700);
  const bl = [[-80, 420, 0], [170, 540, 1], [420, 380, 2], [640, 500, 0], [880, 440, 1]];
  for (const [x, h, c] of bl) {
    const top = gy - 120 - h; ctx.fillStyle = NF.block[c]; ctx.fillRect(x, top, 230, h + 140);
    rr(x + 150, top - 50, 56, 50, 8); ctx.fillStyle = '#1F2738'; ctx.fill();
    for (let r = 0; r < Math.floor(h / 110); r++) for (let k = 0; k < 2; k++) { rr(x + 34 + k * 90, top + 40 + r * 110, 56, 62, 6); ctx.fillStyle = rnd(x + r * 7 + k) > 0.55 ? NF.win : NF.winOff; ctx.fill(); }
  }
  // street lamp
  rr(70, gy - 470, 14, 450, 6); ctx.fillStyle = '#1F2738'; ctx.fill(); rr(70, gy - 470, 90, 14, 6); ctx.fill(); rr(130, gy - 462, 40, 18, 8); ctx.fillStyle = NF.win; ctx.fill();
  ctx.save(); ctx.globalAlpha = 0.18; circle(150, gy - 450, 110, NF.beam); ctx.restore();
  ctx.fillStyle = '#353C4C'; ctx.fillRect(-300, gy - 120, W + 600, 130); ctx.fillStyle = '#2C3240'; ctx.fillRect(-300, gy - 14, W + 600, 14);
  ctx.fillStyle = NF.road; ctx.fillRect(-300, gy, W + 600, 900);
  ctx.fillStyle = NF.line; for (let k = -2; k < 8; k++) { const x = ((k * 260 - t * speed) % 1560 + 1560) % 1560 - 300; rr(x, gy + 160, 150, 18, 9); ctx.fill(); }
  nightHaze(t, fog, gy);
}
/** flat fog over a night scene: an even veil + drifting lighter bands (draw before the car's beams so beams sit on top) */
export function nightHaze(t, a = 1, gy = 1080) {
  if (a <= 0) return; ctx.save();
  ctx.globalAlpha = 0.42 * clamp(a); ctx.fillStyle = NF.fog; ctx.fillRect(-300, -300, W + 600, H + 600);
  for (let i = 0; i < 7; i++) { const y = 240 + i * ((gy + 100) / 7), w = 700 + rnd(i) * 500, x = ((rnd(i + 3) * 1600 + t * (20 + rnd(i + 5) * 24)) % 1900) - 500;
    ctx.globalAlpha = a * (0.12 + rnd(i + 9) * 0.12); rr(x, y, w, 80 + rnd(i + 1) * 60, 60); ctx.fillStyle = NF.fogHi; ctx.fill(); }
  ctx.restore();
}
/** headlight beam from a V.car at (cx, gy) scale s facing right. mode 'low' (cut-off, dips to the road), 'high' (long, tilted up),
 *  'fog' (from the bumper, low and wide). a = strength 0..1, k = how far the beam has grown 0..1. Returns lamp point. */
export function beam(cx, gy, s, mode = 'low', a = 1, k = 1) {
  const lx = cx + (mode === 'fog' ? 372 : 378) * s, ly = gy - (mode === 'fog' ? 78 : 155) * s;
  if (a <= 0) return [lx, ly];
  const L = (mode === 'high' ? 1150 : mode === 'fog' ? 560 : 820) * s * clamp(k);
  ctx.save(); ctx.globalAlpha = 0.5 * a; ctx.fillStyle = NF.beam; ctx.beginPath(); ctx.moveTo(lx, ly - 12 * s);
  if (mode === 'high') { ctx.lineTo(lx + L, ly - 330 * s * clamp(k)); ctx.lineTo(lx + L, ly + 150 * s * clamp(k)); }
  else if (mode === 'low') { ctx.lineTo(lx + L, ly + 40 * s * clamp(k)); ctx.lineTo(lx + L * 0.42, gy + 4); }
  else { ctx.lineTo(lx + L, ly + 10 * s); ctx.lineTo(lx + L * 0.7, gy + 4); }
  ctx.lineTo(lx, ly + 12 * s); ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 0.9 * a; circle(lx, ly, 22 * s, NF.beam); ctx.restore();
  return [lx, ly];
}
/** glowing white wall of lit fog: flat stacked translucent rounded rects centred at (x, y), w x h, a 0..1 */
export function glareWall(x, y, w, h, a = 1) {
  if (a <= 0) return; ctx.save();
  for (const [f, al] of [[1, 0.28], [0.78, 0.32], [0.55, 0.4]]) { ctx.globalAlpha = al * a; rr(x - w * f / 2, y - h * f / 2, w * f, h * f, Math.min(w, h) * f / 2); ctx.fillStyle = NF.fogHi; ctx.fill(); }
  ctx.restore();
}
/** yellow arrows travelling from (x0, y0) back toward (x1, y1): light bouncing back. n arrows, a 0..1 */
export function bounceBack(x0, y0, x1, y1, t, a = 1, n = 4, spread = 120) {
  if (a <= 0) return; const ang = Math.atan2(y1 - y0, x1 - x0);
  for (let i = 0; i < n; i++) { const ph = (t * 0.9 + i / n) % 1, off = (i - (n - 1) / 2) * spread / Math.max(1, n - 1);
    const x = lerp(x0, x1, ph) - Math.sin(ang) * off, y = lerp(y0, y1, ph) + Math.cos(ang) * off;
    yArrow(x, y, 130, ang, a * Math.min(1, Math.sin(ph * Math.PI) * 2)); }
}
/** first-person night windscreen in fog. o = { beam: 'off'|'low'|'high', glare 0..1 (white wall), edge 0..1 (road edge lines visible),
 *  edgeHl 0..1 (yellow edge lines), fog 0..1, icon: draws the matching dash lamp } */
export function nightPov(t, o = {}) {
  fillAll('#141A26');
  const glass = () => { ctx.beginPath(); ctx.moveTo(110, 360); ctx.quadraticCurveTo(540, 300, 970, 360); ctx.lineTo(1040, 1120); ctx.quadraticCurveTo(540, 1170, 40, 1120); ctx.closePath(); };
  ctx.save(); glass(); ctx.clip();
  ctx.fillStyle = NF.sky; ctx.fillRect(0, 300, W, 400); ctx.fillStyle = '#20283A'; ctx.fillRect(0, 640, W, 600);
  ctx.beginPath(); ctx.moveTo(500, 640); ctx.lineTo(580, 640); ctx.lineTo(1040, 1200); ctx.lineTo(40, 1200); ctx.closePath(); ctx.fillStyle = NF.road; ctx.fill();
  const e = clamp(o.edge ?? 0.3), eh = clamp(o.edgeHl || 0);
  ctx.save(); ctx.globalAlpha = e; line([[505, 645], [90, 1180]], eh > 0.5 ? C.yellow : NF.line, 16); line([[575, 645], [990, 1180]], eh > 0.5 ? C.yellow : NF.line, 16);
  for (let k = 0; k < 5; k++) { const ph = ((t * 0.6 + k / 5) % 1), yy = lerp(650, 1150, ph * ph), ww = lerp(6, 40, ph * ph), hh = lerp(14, 110, ph * ph); rr(540 - ww / 2, yy, ww, hh, ww / 2); ctx.fillStyle = NF.line; ctx.fill(); }
  ctx.restore();
  // low beam pool on the road
  if (o.beam === 'low' || o.beam === 'fog') { ctx.save(); ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(360, 860); ctx.lineTo(720, 860); ctx.lineTo(1000, 1180); ctx.lineTo(80, 1180); ctx.closePath(); ctx.fillStyle = NF.beam; ctx.fill(); ctx.restore(); }
  nightHaze(t, o.fog ?? 1, 760);
  const g = clamp(o.glare || 0);
  if (g > 0) { ctx.save(); ctx.globalAlpha = 0.75 * g; ctx.fillStyle = NF.fogHi; ctx.fillRect(0, 300, W, 900); ctx.restore(); glareWall(540, 760, 900, 640, g);
    ctx.save(); ctx.globalAlpha = 0.5 * g; ctx.beginPath(); ctx.moveTo(250, 1180); ctx.lineTo(540, 560); ctx.lineTo(830, 1180); ctx.closePath(); ctx.fillStyle = NF.beam; ctx.fill(); ctx.restore(); }
  ctx.restore();
  glass(); ctx.lineWidth = 34; ctx.strokeStyle = '#0F131C'; ctx.stroke();
  ctx.fillStyle = '#0F131C'; ctx.beginPath(); ctx.moveTo(-300, 1130); ctx.quadraticCurveTo(540, 1080, 1380, 1130); ctx.lineTo(1380, 2300); ctx.lineTo(-300, 2300); ctx.closePath(); ctx.fill();
  if (o.icon) beamIcon(540, 1210, 0.55, o.beam === 'high' ? 'high' : 'low', 1);
}
/** dashboard beam lamp: kind 'high' (blue, straight rays), 'low' (green, rays slanting down), 'fog' (green, slanting rays + wavy line).
 *  on 0..1 lights it; ~260 px at s 1. hl = yellow ring */
export function beamIcon(x, y, s, kind = 'low', on = 1, hl = 0) {
  const col = on > 0.5 ? (kind === 'high' ? C.shirt : NF.green) : '#4A505C';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, 150, '#1F232C'); if (hl > 0) { ctx.globalAlpha = clamp(hl); ctx.beginPath(); ctx.arc(0, 0, 164, 0, TAU); ctx.lineWidth = 16; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.globalAlpha = 1; }
  ctx.beginPath(); ctx.moveTo(10, -70); ctx.quadraticCurveTo(120, -70, 120, 0); ctx.quadraticCurveTo(120, 70, 10, 70); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  for (let i = 0; i < 4; i++) { const yy = -54 + i * 36, dy = kind === 'high' ? 0 : 22;
    line([[-14, yy], [-104, yy + dy]], col, 16); }
  if (kind === 'fog') { ctx.beginPath(); ctx.moveTo(-60, -84); for (let k = 0; k <= 6; k++) ctx.lineTo(-60 + (k % 2 ? 14 : -14), -84 + k * 28); ctx.lineWidth = 10; ctx.strokeStyle = col; ctx.stroke(); }
  ctx.restore();
}
/** dark dashboard strip filling the frame (for beam icons + finger) */
export function dashPanel() { fillAll('#2A2F3A'); rr(60, 520, 960, 640, 60); ctx.fillStyle = '#1F232C'; ctx.fill(); rr(60, 520, 960, 40, [60, 60, 0, 0]); ctx.fillStyle = '#3A404D'; ctx.fill(); }
/** fog droplet for x-ray macros: cyan outline circle with a highlight. r = radius */
export function droplet(x, y, r, a = 1, lit = 0) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  circle(x, y, r, lit > 0 ? C.yellow : C.xnavy); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.lineWidth = Math.max(3, r * 0.14); ctx.strokeStyle = C.cyan; ctx.stroke();
  ell(x - r * 0.35, y - r * 0.38, r * 0.28, r * 0.16, lit > 0 ? C.white : C.cyan, -0.6); ctx.restore();
}
/** field of n drifting droplets over the frame (x-ray). Returns positions [[x,y,r]] for picking targets */
export function dropletField(t, n = 40, a = 1, rmin = 22, rmax = 54, region = [60, 220, 960, 1000]) {
  const out = [];
  for (let i = 0; i < n; i++) { const r = lerp(rmin, rmax, rnd(i + 31)), x = region[0] + rnd(i + 3) * region[2] + Math.sin(t * 0.7 + i) * 14, y = region[1] + rnd(i + 17) * region[3] + Math.cos(t * 0.6 + i * 1.3) * 12;
    out.push([x, y, r]); droplet(x, y, r, a); }
  return out;
}
/** a light ray (yellow) hitting a droplet at (x, y, r) from the left, then scattering in n directions. k1 = incoming 0..1, k2 = scatter 0..1 */
export function scatterRay(x, y, r, k1 = 1, k2 = 0, n = 7, len = 300, back = false) {
  const sx = x - 620, ex = x - r;
  if (k1 > 0) line([[sx, y], [lerp(sx, ex, clamp(k1)), y]], C.yellow, 16);
  if (k1 >= 1 && k2 > 0) for (let i = 0; i < n; i++) { const a = back ? Math.PI + (i - (n - 1) / 2) * 0.32 : -Math.PI + i * TAU / n + 0.3;
    const x0 = x + Math.cos(a) * r, y0 = y + Math.sin(a) * r; yArrow(x0, y0, len * clamp(k2), a, 1); }
}
/** car seen from the front (~620 x 400 at s 1), origin = ground centre. o = { lamps 0..1, fog 0..1 (bumper fog lamps lit), glare 0..1 (light rays), color } */
export function carFront(x, y, s, o = {}) {
  const col = o.color || CC.blue, sh = CC.blueShade;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, -4, 340, 24, 'rgba(0,0,0,0.25)');
  rr(-290, -90, 90, 90, 20); ctx.fillStyle = CC.tire; ctx.fill(); rr(200, -90, 90, 90, 20); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-200, -300); ctx.lineTo(200, -300); ctx.lineTo(250, -200); ctx.lineTo(-250, -200); ctx.closePath(); ctx.fillStyle = sh; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-180, -290); ctx.lineTo(180, -290); ctx.lineTo(222, -210); ctx.lineTo(-222, -210); ctx.closePath(); ctx.fillStyle = CC.glass; ctx.fill();
  line([[-120, -270], [-150, -220]], CC.glassHi, 12);
  rr(-310, -210, 620, 170, 50); ctx.fillStyle = col; ctx.fill(); rr(-310, -95, 620, 60, [0, 0, 40, 40]); ctx.fillStyle = sh; ctx.fill();
  rr(-110, -160, 220, 50, 16); ctx.fillStyle = '#1F232C'; ctx.fill();
  const lc = (o.lamps || 0) > 0.5 ? NF.beam : '#D9DDE4', fc = (o.fog || 0) > 0.5 ? NF.beam : '#8E939E';
  rr(-280, -180, 130, 56, 22); ctx.fillStyle = lc; ctx.fill(); rr(150, -180, 130, 56, 22); ctx.fill();
  circle(-235, -64, 24, fc); circle(235, -64, 24, fc);
  const glow = (gx, gy, r, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = 0.35 * a; circle(gx, gy, r, NF.beam); ctx.globalAlpha = 0.25 * a; circle(gx, gy, r * 1.8, NF.beam); ctx.restore(); };
  glow(-215, -152, 80, o.lamps || 0); glow(215, -152, 80, o.lamps || 0); glow(-235, -64, 60, o.fog || 0); glow(235, -64, 60, o.fog || 0);
  const g = o.glare || 0;
  if (g > 0) { ctx.save(); ctx.globalAlpha = g; ctx.strokeStyle = NF.beam; ctx.lineWidth = 12; ctx.lineCap = 'round';
    for (const [gx, gy] of [[-235, -64], [235, -64], [-215, -152], [215, -152]]) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.2; ctx.beginPath(); ctx.moveTo(gx + Math.cos(a) * 70, gy + Math.sin(a) * 70); ctx.lineTo(gx + Math.cos(a) * 130, gy + Math.sin(a) * 130); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
}
/** flat fog veil for top-down / any scene (no bands) */
export function veil(a = 0.5, col = NF.fog) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(-300, -300, W + 600, H + 600); ctx.restore(); }

// ═════════════ WRONG FUEL (added for "Petrol in a Diesel Car Ruins It Like This") ═════════════
export const FS = { canopy: '#ECE7DD', canopyShade: '#D6CFC2', stripe: '#3A7BD5', pillar: '#C9CED8', floor: '#D9D3C6', floorShade: '#C9C2B5',
  island: '#B9B2A4', petrol: '#4E9A5D', petrolShade: '#3F8250', diesel: '#3A404D', dieselShade: '#2A2F3A', body: '#FFFFFF', bodyShade: '#E1DCD2',
  screen: '#1F2A44', metal: '#B8BCC6', metalShade: '#8E939E', grip: '#23262E', fleck: '#C9CED8' };
/** sunny Indian fuel-station forecourt: sky, low buildings, canopy on pillars across the top, concrete floor (top at gy). No brand. */
export function fuelStation(t, gy = 1150, o = {}) {
  fillAll(o.dawn ? MF.dawnSky : C.sky);
  if (o.dawn) { ctx.fillStyle = MF.dawnBand; ctx.fillRect(-300, gy - 520, W + 600, 520); }
  if (o.sun) sunDisc(o.sun[0], o.sun[1], o.sunS || 1, t, o.dawn);
  const bl = [[-60, 300, '#E9D3B0'], [200, 380, '#CFDCE3'], [470, 260, '#F0C9B8'], [720, 340, '#DDE3C8']];
  for (const [bx, h, c] of bl) { const top = gy - 60 - h; ctx.fillStyle = c; ctx.fillRect(bx, top, 240, h + 80);
    for (let r = 0; r < Math.floor(h / 120); r++) for (let k = 0; k < 2; k++) { rr(bx + 40 + k * 96, top + 40 + r * 120, 56, 64, 6); ctx.fillStyle = '#7F93A6'; ctx.fill(); } }
  rr(1000, gy - 260, 22, 240, 8); ctx.fillStyle = '#8C6A58'; ctx.fill(); circle(1010, gy - 310, 90, C.leaf); circle(970, gy - 260, 56, '#4E9A5D');
  // pillars + canopy
  for (const px of [70, 1010]) { rr(px - 26, 200, 52, gy - 200, 8); ctx.fillStyle = FS.pillar; ctx.fill(); ctx.fillStyle = 'rgba(26,26,30,0.1)'; ctx.fillRect(px + 6, 200, 20, gy - 200); }
  ctx.fillStyle = FS.canopy; ctx.fillRect(-300, 40, W + 600, 170); ctx.fillStyle = FS.canopyShade; ctx.fillRect(-300, 180, W + 600, 30);
  ctx.fillStyle = FS.stripe; ctx.fillRect(-300, 90, W + 600, 46);
  for (let k = 0; k < 6; k++) { rr(40 + k * 180, 196, 120, 14, 7); ctx.fillStyle = '#FFF6D6'; ctx.fill(); }
  // floor
  ctx.fillStyle = FS.floor; ctx.fillRect(-300, gy, W + 600, 900); ctx.fillStyle = FS.floorShade;
  for (let k = -1; k < 6; k++) ctx.fillRect(k * 260 + 40, gy, 8, 900);
  ctx.fillRect(-300, gy, W + 600, 10);
}
/** fuel dispenser, origin = bottom centre (~300 x 720 at s 1). o = { label 'PETROL'|'DIESEL', col, shade, digits (string), hl (yellow ring), nozzle (hanging in its holster) } */
export function dispenser(x, y, s, o = {}) {
  const col = o.col || FS.petrol, sh = o.shade || FS.petrolShade;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-170, -40, 340, 40, 10); ctx.fillStyle = FS.island; ctx.fill();
  rr(-130, -640, 260, 610, 22); ctx.fillStyle = FS.body; ctx.fill(); ctx.fillStyle = FS.bodyShade; ctx.fillRect(70, -620, 60, 590);
  rr(-150, -720, 300, 120, 22); ctx.fillStyle = col; ctx.fill(); rr(-150, -630, 300, 30, [0, 0, 22, 22]); ctx.fillStyle = sh; ctx.fill();
  ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.white; ctx.fillText(o.label || 'PETROL', 0, -664);
  rr(-100, -560, 200, 130, 14); ctx.fillStyle = FS.screen; ctx.fill();
  ctx.font = `900 ${o.dsize || 60}px Inter`; ctx.fillStyle = C.yellow; ctx.fillText(o.digits ?? '00.0', 0, -494);
  rr(-90, -390, 180, 26, 13); ctx.fillStyle = col; ctx.fill();
  rr(-60, -330, 120, 160, 16); ctx.fillStyle = FS.bodyShade; ctx.fill();
  if (o.nozzle) { nozzle(-20, -300, 0.62, Math.PI / 2 + 0.2, { col, slim: o.label !== 'DIESEL' }); }
  if (o.hl) { ctx.save(); ctx.globalAlpha = clamp(o.hl); rr(-170, -760, 340, 780, 34); ctx.lineWidth = 14; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
  ctx.restore();
  return { hose: [x + 130 * s, y - 300 * s], top: [x, y - 720 * s] };
}
/** fuel nozzle, origin = spout tip, pointing along rot (0 = right). o = { slim (petrol, thin spout) | fat (diesel), col, label, hl }.
 *  ~380 x 150 at s 1. Returns { hose } = back end of the handle in screen px. */
export function nozzle(x, y, s, rot = 0, o = {}) {
  const w = o.slim === false ? 40 : 20, col = o.col || FS.petrol;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  // spout
  rr(-180, -w / 2, 186, w, w / 2); ctx.fillStyle = FS.metal; ctx.fill(); ctx.fillStyle = FS.metalShade; ctx.fillRect(-180, w / 2 - w * 0.3, 176, w * 0.3);
  // handle body
  ctx.beginPath(); ctx.moveTo(-170, -40); ctx.lineTo(-330, -58); ctx.quadraticCurveTo(-370, -58, -372, -20); ctx.lineTo(-372, 20); ctx.lineTo(-170, 34); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  ctx.fillStyle = 'rgba(26,26,30,0.18)'; ctx.fillRect(-372, 8, 200, 18);
  // grip + trigger guard
  rr(-350, 18, 150, 96, 26); ctx.lineWidth = 18; ctx.strokeStyle = o.grip || FS.grip; ctx.stroke();
  rr(-310, 28, 70, 22, 8); ctx.fillStyle = FS.metalShade; ctx.fill();
  if (o.label) { ctx.font = '900 30px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.white; ctx.fillText(o.label, -270, -12); }
  if (o.hl) { ctx.save(); ctx.globalAlpha = clamp(o.hl); ctx.beginPath(); ctx.ellipse(-90, 0, 130, w + 40, 0, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
  ctx.restore();
  const c = Math.cos(rot), sn = Math.sin(rot);
  return { hose: [x + (-372 * c) * s, y + (-372 * sn) * s] };
}
/** hose from a dispenser to a nozzle handle: sagging dark curve */
export function hose(x0, y0, x1, y1, sag = 160, w = 22) {
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 + 40, y0 + sag, x1 - 80, y1 + sag, x1, y1);
  ctx.strokeStyle = FS.grip; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.stroke();
}
/** fuel flap on a side-view V.car (call after the car, same x, y, s). open 0..1; label shown on the open flap. Returns the neck point. */
export function carFlap(x, y, s, open = 0, label = '') {
  const fx = x - 300 * s, fy = y - 178 * s;
  ctx.save(); ctx.translate(fx, fy); ctx.scale(s, s);
  rr(-34, -30, 68, 60, 14); ctx.fillStyle = open > 0 ? '#1F232C' : CC.blueShade; ctx.fill();
  if (open > 0) { circle(0, 0, 16, '#3A404D'); circle(0, 0, 8, '#111');
    ctx.save(); ctx.translate(-34, 0); ctx.scale(lerp(1, -0.9, clamp(open)), 1); rr(0, -30, 68, 60, 14); ctx.fillStyle = CC.blue; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = CC.blueShade; ctx.stroke(); ctx.restore();
    if (label && open > 0.8) { ctx.font = '900 18px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.white; ctx.fillText(label, -66, 0); } }
  ctx.restore();
  return [fx, fy];
}
/** filler neck in cutaway, local axis along +x from the mouth at (0,0) (rotate the frame yourself). hw = inner half-width,
 *  len = tube length. Draw a nozzle with its tip at (depth, 0) AFTER this so the spout shows inside the bore. */
export function fillerNeck(s, o = {}) {
  const hw = o.hw ?? 46, len = o.len ?? 560;
  ctx.save(); ctx.scale(s, s);
  rr(0, -hw, len, hw * 2, 10); ctx.fillStyle = '#26324A'; ctx.fill();
  if (o.fuel) { ctx.save(); ctx.globalAlpha = clamp(o.fuel); rr(len * 0.55, -hw, len * 0.45, hw * 2, 10); ctx.fillStyle = o.fuelCol || '#F3F6F8'; ctx.fill(); ctx.restore(); }
  for (const sd of [-1, 1]) { rr(0, sd < 0 ? -hw - 20 : hw, len, 20, 6); ctx.fillStyle = FS.metal; ctx.fill(); ctx.fillStyle = FS.metalShade; ctx.fillRect(0, sd < 0 ? -hw - 6 : hw + 14, len, 6); }
  rr(-26, -hw - 52, 34, hw * 2 + 104, 10); ctx.fillStyle = '#3A404D'; ctx.fill();
  ctx.restore();
}
/** x-ray high-pressure fuel pump cross-section (~420 x 760 at s 1, origin = barrel centre). o = { fluid 'diesel'|'petrol', film 0..1 (yellow
 *  lubricating film round the plunger), grind 0..1 (plunger rattles, red walls, sparks), flecks 0..1 (metal bits in the outflow), hl 'film'|'plunger' }.
 *  Returns { film, plunger, out, cam, top }. */
export function hpPumpX(x, y, s, t, o = {}) {
  const film = clamp(o.film ?? 1), gr = clamp(o.grind ?? 0), fl = clamp(o.flecks ?? 0), petrol = o.fluid === 'petrol';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const ph = t * 7, py = -250 + (Math.cos(ph) * 0.5 + 0.5) * 120, jit = gr * Math.sin(t * 93) * 7;
  // inlet + outlet pipes
  rr(-330, -330, 200, 50, 14); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
  rr(130, -330, 230, 50, 14); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.stroke();
  // barrel
  rr(-150, -380, 300, 560, 30); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = gr > 0.4 ? C.red : C.cyan; ctx.stroke();
  // bore
  rr(-80, -350, 160, 520, 10); ctx.fillStyle = '#0A1830'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.cyan; ctx.stroke();
  // fuel chamber above the plunger
  const fcol = petrol ? '#EAF4F8' : C.yellow;
  ctx.save(); ctx.globalAlpha = petrol ? 0.45 : 0.75; rr(-76, -346, 152, py + 346, 8); ctx.fillStyle = fcol; ctx.fill(); ctx.restore();
  // film strips
  if (film > 0) { const fw = 18 * film; ctx.fillStyle = C.yellow;
    for (const sd of [-1, 1]) { const fx = sd < 0 ? -78 : 78 - fw; ctx.fillRect(fx, py + 10, fw, 360);
      for (let k = 0; k < 3; k++) { const q = (t * 0.7 + k / 3) % 1; ctx.save(); ctx.globalAlpha = 0.9; ctx.fillStyle = '#FFF3B0'; ctx.fillRect(fx, py + 20 + q * 330, fw, 26); ctx.restore(); } } }
  if (petrol && film < 1) { ctx.save(); ctx.globalAlpha = 0.8 * (1 - film); for (let k = 0; k < 8; k++) { const q = (t * 1.3 + rnd(k)) % 1, sd = k % 2 ? 1 : -1; ell(sd * 70, py + 30 + q * 330, 6, 22, '#EAF4F8'); } ctx.restore(); }
  // plunger
  rr(-60 + jit, py, 120, 380, 12); ctx.fillStyle = C.cyan; ctx.fill(); rr(-30 + jit, py + 20, 22, 340, 10); ctx.fillStyle = '#9FE6F2'; ctx.fill();
  if (o.hl === 'plunger') { rr(-72 + jit, py - 12, 144, 404, 18); ctx.lineWidth = 9; ctx.strokeStyle = C.yellow; ctx.stroke(); }
  // cam + follower
  const cx = 0, cy = 330, ca = ph;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(ca); ctx.beginPath(); ctx.ellipse(0, 0, 120, 92, 0, 0, TAU); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke(); ctx.restore();
  circle(cx, cy, 22, C.cyan);
  // sparks + flecks
  if (gr > 0) { for (let k = 0; k < 6; k++) { const q = Math.floor(t * 9 + k * 3.7), sy = py + 40 + rnd(q) * 300, sd = rnd(q + 9) > 0.5 ? 1 : -1, life = (t * 9 + k * 3.7) % 1;
      if (life > 0.7) continue; ctx.save(); ctx.globalAlpha = gr * (1 - life / 0.7); ctx.translate(sd * 70, sy);
      for (let r = 0; r < 6; r++) { const a = r / 6 * TAU + q; line([[0, 0], [Math.cos(a) * 34, Math.sin(a) * 34]], r % 2 ? C.yellow : C.red, 6); } ctx.restore(); } }
  // outflow dots
  for (let k = 0; k < 7; k++) { const q = (t * 1.1 + k / 7) % 1; circle(lerp(140, 350, q), -305, 9, petrol ? '#EAF4F8' : C.yellow); }
  if (fl > 0) { ctx.save(); ctx.globalAlpha = fl; for (let k = 0; k < 6; k++) { const q = (t * 0.9 + k / 6 + 0.08) % 1, yy = -346 + rnd(k) * (py + 330);
      rr(lerp(140, 350, q) - 7, -312 + (rnd(k + 2) - 0.5) * 20, 14, 14, 2); ctx.fillStyle = FS.fleck; ctx.fill(); rr(-50 + rnd(k + 5) * 100, yy, 12, 12, 2); ctx.fill(); } ctx.restore(); }
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { film: P(-70, py + 200), plunger: P(0, py + 180), out: P(330, -305), cam: P(0, 330), top: P(0, -380) };
}
/** x-ray macro: two metal surfaces (top slides) with a yellow diesel film between (fills the frame between y 360 and 1180).
 *  o = { film 0..1, petrol 0..1 (pale streaks flowing in), grind 0..1 (top drops onto bottom, sparks, metal flecks fly) } */
export function filmMacro(t, o = {}) {
  const film = clamp(o.film ?? 1), pet = clamp(o.petrol ?? 0), gr = clamp(o.grind ?? 0);
  const slide = Math.sin(t * 2.6) * 60 * (1 + gr * 0.4), botY = 900, topY = lerp(700, 868, gr);
  const tooth = (y0, dir, off) => { ctx.beginPath(); ctx.moveTo(-300, y0); for (let x = -300 + ((off % 80) + 80) % 80 - 80; x < W + 300; x += 80) { ctx.lineTo(x + 20, y0); ctx.lineTo(x + 40, y0 + dir * 26); ctx.lineTo(x + 60, y0); } ctx.lineTo(W + 300, y0); ctx.closePath(); };
  // bottom block
  rr(-300, botY, W + 600, 300, 0); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = gr > 0.4 ? C.red : C.cyan; ctx.stroke();
  tooth(botY, -1, 0); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.strokeStyle = gr > 0.4 ? C.red : C.cyan; ctx.lineWidth = 7; ctx.stroke();
  for (let k = 0; k < 7; k++) line([[k * 170 - 40, botY + 60], [k * 170 + 60, botY + 260]], 'rgba(79,209,232,0.35)', 6);
  // film between
  const gapTop = topY + 26, gapBot = botY - 26, mid = (gapTop + gapBot) / 2, fh = (gapBot - gapTop + 52) * film;
  if (film > 0) { ctx.fillStyle = o.col || C.yellow; ctx.fillRect(-300, mid - fh / 2, W + 600, fh);
    for (let k = 0; k < 8; k++) { const q = (t * 0.25 + k / 8) % 1; ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = o.hi || '#FFF3B0'; rr(lerp(-200, W + 100, q), mid - fh * 0.15, 120, fh * 0.12 + 2, 6); ctx.fill(); ctx.restore(); } }
  if (pet > 0) { ctx.save(); ctx.globalAlpha = pet; for (let k = 0; k < 14; k++) { const q = (t * 0.55 + rnd(k)) % 1, yy = lerp(gapTop + 10, gapBot - 10, rnd(k + 4));
      ctx.fillStyle = '#EAF4F8'; rr(lerp(-300, W + 200, q), yy - 7, 140, 14, 7); ctx.fill(); } ctx.restore(); }
  // top block (slides)
  ctx.save(); ctx.translate(slide, 0);
  rr(-400, 300, W + 800, topY - 300, 0); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = gr > 0.4 ? C.red : C.cyan; ctx.stroke();
  tooth(topY, 1, 40); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.strokeStyle = gr > 0.4 ? C.red : C.cyan; ctx.lineWidth = 7; ctx.stroke();
  for (let k = 0; k < 8; k++) line([[k * 170 - 140, 360], [k * 170 - 40, topY - 40]], 'rgba(79,209,232,0.35)', 6);
  ctx.restore();
  if (gr > 0) { for (let k = 0; k < 7; k++) { const q = Math.floor(t * 8 + k * 2.3), life = (t * 8 + k * 2.3) % 1; if (life > 0.6) continue;
      const sx = 80 + rnd(q) * 920, sy = (topY + botY) / 2; ctx.save(); ctx.globalAlpha = gr * (1 - life / 0.6); ctx.translate(sx, sy);
      for (let r = 0; r < 8; r++) { const a = r / 8 * TAU + q; line([[Math.cos(a) * 10, Math.sin(a) * 10], [Math.cos(a) * 60, Math.sin(a) * 60]], r % 2 ? C.yellow : C.red, 7); } ctx.restore();
      ctx.save(); ctx.globalAlpha = gr; for (let f = 0; f < 3; f++) { const fx = sx + (rnd(q + f) - 0.5) * 220 * life * 2, fy = sy - 40 - life * 200 * rnd(q + f + 3); rr(fx - 8, fy - 8, 16, 16, 3); ctx.fillStyle = FS.fleck; ctx.fill(); } ctx.restore(); } }
  return { film: [540, mid], top: [540, topY - 60], gap: [mid, fh] };
}
/** x-ray fuel system: tank → pump → rail → four injectors in the engine (~980 x 720 at s 1, origin centre).
 *  o = { flow 0..1 yellow fuel dots, flecks 0..1 grey metal bits riding to the injectors, dmg 0..1 red injectors + pump, hl 'inj'|'pump' }.
 *  Returns { tank, pump, rail, inj: [[x,y]x4], engine }. */
export function fuelSystemX(x, y, s, t, o = {}) {
  const flow = clamp(o.flow ?? 1), fl = clamp(o.flecks ?? 0), dmg = clamp(o.dmg ?? 0);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const path = [[-330, 170], [-330, 40], [-200, 40], [-200, -240], [380, -240]];
  // pipes
  ctx.beginPath(); path.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.strokeStyle = C.cyan; ctx.lineWidth = 26; ctx.stroke(); ctx.strokeStyle = C.xnavy; ctx.lineWidth = 12; ctx.stroke();
  // tank
  rr(-480, 170, 320, 190, 30); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke();
  ctx.save(); ctx.globalAlpha = 0.6; rr(-470, 250, 300, 100, 22); ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore();
  // engine block
  rr(-80, -200, 540, 320, 28); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (let k = 0; k < 4; k++) { rr(-40 + k * 125, -150, 100, 220, 10); ctx.lineWidth = 5; ctx.strokeStyle = C.cyan; ctx.stroke(); }
  // rail
  rr(-60, -270, 470, 60, 26); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke();
  // injectors
  const inj = [];
  for (let k = 0; k < 4; k++) { const ix = 10 + k * 125; inj.push([ix, -150]);
    rr(ix - 16, -214, 32, 90, 10); ctx.fillStyle = dmg > 0.3 ? C.red : (o.hl === 'inj' ? C.yellow : C.cyan); ctx.fill();
    if (flow > 0 && dmg < 0.5) { ctx.save(); ctx.globalAlpha = flow; for (let d = 0; d < 6; d++) { const q = (t * 2 + rnd(d + k * 5)) % 1, a = (rnd(d + k) - 0.5) * 1; circle(ix + Math.sin(a) * q * 50, -120 + q * 70, 5, C.yellow); } ctx.restore(); } }
  // pump
  circle(-200, -40, 70, C.xnavy); ctx.beginPath(); ctx.arc(-200, -40, 70, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = dmg > 0.3 ? C.red : (o.hl === 'pump' ? C.yellow : C.cyan); ctx.stroke();
  ctx.save(); ctx.translate(-200, -40); ctx.rotate(t * 6); for (let k = 0; k < 3; k++) { ctx.rotate(TAU / 3); line([[0, 0], [0, -46]], C.cyan, 10); } ctx.restore();
  // flow dots + flecks along the path
  const segs = []; let tot = 0; for (let i = 0; i < path.length - 1; i++) { const l = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); segs.push(l); tot += l; }
  const at = (q) => { let d = q * tot, i = 0; while (i < segs.length - 1 && d > segs[i]) { d -= segs[i]; i++; } const f = d / segs[i]; return [lerp(path[i][0], path[i + 1][0], f), lerp(path[i][1], path[i + 1][1], f)]; };
  if (flow > 0) { ctx.save(); ctx.globalAlpha = flow; for (let k = 0; k < 12; k++) { const [px, py] = at((t * 0.35 + k / 12) % 1); circle(px, py, 8, C.yellow); } ctx.restore(); }
  if (fl > 0) { ctx.save(); ctx.globalAlpha = fl; const q0 = 0.42; for (let k = 0; k < 9; k++) { const q = q0 + ((t * 0.3 + k / 9) % 1) * (1 - q0); const [px, py] = at(q);
      ctx.save(); ctx.translate(px, py); ctx.rotate(k + t * 3); rr(-11, -11, 22, 22, 3); ctx.fillStyle = FS.fleck; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = C.red; ctx.stroke(); ctx.restore(); } ctx.restore(); }
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { tank: P(-320, 170), pump: P(-200, -40), rail: P(175, -270), inj: inj.map(([a, b]) => P(a, b - 64)), engine: P(190, 120) };
}
/** fuel can (jerrycan), origin = bottom centre, ~320 x 470 at s 1. text = big label on the side */
export function jerry(x, y, s, text = '5 L', col = FS.petrol, sh = FS.petrolShade) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-150, -380, 300, 380, 34); ctx.fillStyle = col; ctx.fill(); ctx.fillStyle = sh; ctx.fillRect(80, -360, 50, 340);
  ctx.strokeStyle = sh; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-110, -330); ctx.lineTo(60, -60); ctx.moveTo(60, -330); ctx.lineTo(-110, -60); ctx.stroke();
  rr(-120, -460, 170, 90, 30); ctx.lineWidth = 26; ctx.strokeStyle = col; ctx.stroke();
  ctx.save(); ctx.translate(110, -390); ctx.rotate(0.5); rr(-30, -70, 60, 90, 12); ctx.fillStyle = FS.metalShade; ctx.fill(); ctx.restore();
  rr(-120, -260, 220, 120, 20); ctx.fillStyle = C.white; ctx.fill();
  ctx.font = '900 84px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.ink; ctx.fillText(text, -10, -196);
  ctx.restore();
}
/** smartphone calling, origin centre (~340 x 660 at s 1). o = { t, text, sub, ring 0..1 } */
export function phone(x, y, s, o = {}) {
  if (s <= 0) return;
  const t = o.t || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-170, -330, 340, 660, 46); ctx.fillStyle = C.ink; ctx.fill(); rr(-150, -300, 300, 600, 32); ctx.fillStyle = FS.screen; ctx.fill();
  ctx.font = '900 34px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#9FB0C8'; ctx.fillText(o.sub || 'CALLING...', 0, -230);
  circle(0, -80, 90, '#3A7BD5'); spanner(0, -80, 0.55, -0.8);
  ctx.font = '900 52px Inter'; ctx.fillStyle = C.white; ctx.fillText(o.text || 'HELP', 0, 60);
  circle(0, 200, 52, '#4E9A5D'); ctx.save(); ctx.translate(0, 200); ctx.rotate(-0.6); rr(-30, -10, 60, 20, 10); ctx.fillStyle = C.white; ctx.fill(); ctx.restore();
  if (o.ring > 0) { ctx.save(); ctx.globalAlpha = clamp(o.ring); ctx.strokeStyle = C.yellow; ctx.lineWidth = 12; ctx.lineCap = 'round';
    for (let k = 0; k < 2; k++) { const r = 210 + k * 60 + Math.sin(t * 12) * 8; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(0, -40, r, sd < 0 ? Math.PI - 0.5 : -0.5, sd < 0 ? Math.PI + 0.5 : 0.5); ctx.stroke(); } } ctx.restore(); }
  ctx.restore();
}
/** ignition switch, front view (~620 px with labels at s 1, origin = barrel centre). a = key angle (use IGN.OFF etc).
 *  Returns label centres { OFF, ACC, ON, START }. */
export const IGN = { OFF: -2.3, ACC: -1.55, ON: -0.8, START: -0.05 };
export function ignition(x, y, s, a = IGN.OFF, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, 220, '#3A404D'); circle(0, 0, 170, CC.chrome); circle(0, 0, 150, '#8E939E');
  const L = {};
  ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (const [k, ang] of Object.entries(IGN)) { const lx = Math.cos(ang) * 300, ly = Math.sin(ang) * 300; L[k] = [x + lx * s, y + ly * s];
    ctx.fillStyle = o.hl === k ? C.yellow : C.white; ctx.fillText(k, lx, ly); ctx.beginPath(); ctx.arc(Math.cos(ang) * 232, Math.sin(ang) * 232, 9, 0, TAU); ctx.fill(); }
  ctx.save(); ctx.rotate(a + Math.PI / 2);
  rr(-16, -110, 32, 220, 10); ctx.fillStyle = '#1F232C'; ctx.fill();
  rr(-100, -170, 200, 110, 40); ctx.fillStyle = C.ink; ctx.fill(); rr(-90, -170, 180, 30, [40, 40, 0, 0]); ctx.fillStyle = '#3A404D'; ctx.fill();
  rr(-34, -64, 68, 130, 12); ctx.fillStyle = CC.chrome; ctx.fill();
  ctx.restore();
  ctx.restore();
  return L;
}
/** x-ray fuel tank being drained (~760 x 640 at s 1, origin = tank centre). level 0..1, flow 0..1 drops down the drain hose into a can */
export function tankDrain(x, y, s, t, level = 1, flow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  rr(-320, -170, 560, 300, 40); ctx.fillStyle = C.xnavy; ctx.fill();
  const fh = 270 * clamp(level);
  if (fh > 2) { ctx.save(); rr(-305, -155, 530, 270, 30); ctx.clip(); ctx.fillStyle = C.yellow; ctx.globalAlpha = 0.75; ctx.fillRect(-310, 115 - fh, 540, fh);
    ctx.globalAlpha = 0.9; for (let k = 0; k < 6; k++) { const q = (t * 0.4 + k / 6) % 1; ctx.fillStyle = '#EAF4F8'; rr(lerp(-300, 200, q), 115 - fh * (0.3 + rnd(k) * 0.5), 80, 10, 5); ctx.fill(); } ctx.restore(); }
  rr(-320, -170, 560, 300, 40); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
  // drain hose to the can
  ctx.beginPath(); ctx.moveTo(180, 130); ctx.quadraticCurveTo(200, 260, 330, 280); ctx.strokeStyle = C.cyan; ctx.lineWidth = 24; ctx.stroke(); ctx.strokeStyle = C.xnavy; ctx.lineWidth = 10; ctx.stroke();
  rr(260, 290, 160, 200, 22); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke();
  const cl = clamp(1 - level) * 180; if (cl > 2) { ctx.save(); ctx.globalAlpha = 0.75; rr(270, 480 - cl, 140, cl, 14); ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore(); }
  if (flow > 0) { ctx.save(); ctx.globalAlpha = flow; for (let k = 0; k < 5; k++) { const q = (t * 1.6 + k / 5) % 1; const bx = lerp(185, 330, q), by = lerp(140, 280, Math.sqrt(q)); circle(bx, by, 9, C.yellow); } ctx.restore(); }
  ctx.restore();
}
/** loose replacement parts (real-world flat): high-pressure pump body and an injector. Origin centre. */
export function pumpPart(x, y, s, rot = 0) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-150, -120, 300, 240, 40); ctx.fillStyle = FS.metal; ctx.fill(); ctx.fillStyle = FS.metalShade; ctx.fillRect(-150, 60, 300, 40);
  circle(-150, 0, 70, FS.metal); circle(-150, 0, 34, FS.metalShade);
  rr(100, -190, 60, 90, 14); ctx.fillStyle = FS.metalShade; ctx.fill(); rr(90, -210, 80, 30, 10); ctx.fillStyle = '#C9A227'; ctx.fill();
  rr(-60, -170, 120, 60, 14); ctx.fillStyle = FS.grip; ctx.fill();
  for (const bx of [-100, 100]) circle(bx, 80, 16, '#6E7280');
  ctx.restore();
}
export function injectorPart(x, y, s, rot = 0) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-40, -260, 80, 110, 18); ctx.fillStyle = FS.grip; ctx.fill(); rr(-60, -170, 120, 70, 16); ctx.fillStyle = FS.metal; ctx.fill();
  rr(-34, -110, 68, 270, 14); ctx.fillStyle = FS.metal; ctx.fill(); ctx.fillStyle = FS.metalShade; ctx.fillRect(10, -100, 20, 250);
  ctx.beginPath(); ctx.moveTo(-22, 160); ctx.lineTo(22, 160); ctx.lineTo(8, 230); ctx.lineTo(-8, 230); ctx.closePath(); ctx.fillStyle = '#C9A227'; ctx.fill();
  ctx.restore();
}
/** speech bubble with tail to (tx, ty); white with ink outline and ink text */
export function speech(text, x, y, size, tx, ty, sc = 1) {
  if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.font = `900 ${size}px Inter`; const w = ctx.measureText(text).width + size * 1.2, h = size * 1.8;
  ctx.beginPath(); ctx.moveTo(-w * 0.15, h / 2 - 4); ctx.lineTo((tx - x) / sc, (ty - y) / sc); ctx.lineTo(w * 0.1, h / 2 - 4); ctx.closePath(); ctx.fillStyle = C.ink; ctx.fill();
  rr(-w / 2 - 8, -h / 2 - 8, w + 16, h + 16, h / 2 + 8); ctx.fill();
  rr(-w / 2, -h / 2, w, h, h / 2); ctx.fillStyle = C.white; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-w * 0.12, h / 2 - 6); ctx.lineTo((tx - x) / sc * 0.9, (ty - y) / sc * 0.9); ctx.lineTo(w * 0.07, h / 2 - 6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, size * 0.05);
  ctx.restore();
}

// ═════════════ HANDBRAKE (added for "Driving With the Handbrake On Does This") ═════════════
/** dashboard parking-brake warning lamp: (!) in a circle with brackets, RED when on, optional BRAKE word under it. ~360 x 300 at s 1 */
export function brakeLamp(x, y, s, on = 0, word = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-180, -140, 360, word ? 300 : 260, 40); ctx.fillStyle = '#1F232C'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#3A404D'; ctx.stroke();
  const col = on > 0.5 ? C.red : '#4A505C';
  if (on > 0.5) { ctx.save(); ctx.globalAlpha = 0.22; rr(-160, -120, 320, word ? 260 : 220, 32); ctx.fillStyle = C.red; ctx.fill(); ctx.restore(); }
  const cy = word ? -22 : -10;
  ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, cy, 70, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, cy, 102, Math.PI * 0.72, Math.PI * 1.28); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, cy, 102, -Math.PI * 0.28, Math.PI * 0.28); ctx.stroke();
  rr(-11, cy - 46, 22, 58, 10); ctx.fillStyle = col; ctx.fill(); circle(0, cy + 34, 12, col);
  if (word) { ctx.fillStyle = col; ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BRAKE', 0, 112); }
  ctx.restore();
}
/** x-ray rear drum brake, front view (~640 px at s 1, origin = hub). o = { spin (drum clock, rad), press 0..1 (shoes pushed out
 *  against the drum), heat 0..1 (drum + linings red, heat waves), hl: 'shoes'|'drum'|'cable', cable 0..1 = yellow pull on the cable }.
 *  Returns {shoe, drum, cable} screen points. */
export function drumBrake(x, y, s, t, o = {}) {
  const pr = clamp(o.press || 0), heat = clamp(o.heat || 0), sp = o.spin ?? t * 3, hl = o.hl;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // drum
  ctx.beginPath(); ctx.arc(0, 0, 300, 0, TAU); ctx.fillStyle = C.xnavy; ctx.fill();
  if (heat > 0) { ctx.save(); ctx.globalAlpha = 0.85 * heat; ctx.beginPath(); ctx.arc(0, 0, 300, 0, TAU); ctx.arc(0, 0, 246, 0, TAU, true); ctx.fillStyle = C.red; ctx.fill(); ctx.restore(); }
  ctx.beginPath(); ctx.arc(0, 0, 300, 0, TAU); ctx.lineWidth = hl === 'drum' ? 16 : 12; ctx.strokeStyle = hl === 'drum' ? C.yellow : C.cyan; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 246, 0, TAU); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (let k = 0; k < 16; k++) { const a = sp + k * TAU / 16; circle(Math.cos(a) * 273, Math.sin(a) * 273, 9, heat > 0.5 ? '#F29AA7' : C.cyan); }
  // backing-plate parts: anchor at the bottom, expander at the top
  const gap = (1 - pr) * 22;
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(sd * gap, 0);
    // shoe web
    ctx.beginPath(); ctx.arc(0, 0, 200, sd < 0 ? Math.PI * 0.58 : -Math.PI * 0.42, sd < 0 ? Math.PI * 1.42 : Math.PI * 0.42); ctx.lineWidth = 34; ctx.strokeStyle = C.cyan; ctx.stroke();
    // lining (friction material) facing the drum
    ctx.beginPath(); ctx.arc(0, 0, 228, sd < 0 ? Math.PI * 0.62 : -Math.PI * 0.38, sd < 0 ? Math.PI * 1.38 : Math.PI * 0.38);
    ctx.lineWidth = 26; ctx.lineCap = 'butt'; ctx.strokeStyle = heat > 0.4 ? C.red : C.yellow; ctx.stroke(); ctx.lineCap = 'round';
    ctx.restore();
  }
  if (hl === 'shoes') { ctx.beginPath(); ctx.arc(0, 0, 238, 0, TAU); ctx.lineWidth = 6; ctx.setLineDash([22, 18]); ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.setLineDash([]); }
  // return springs + anchor + expander
  ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.beginPath(); for (let i = 0; i <= 10; i++) { const xx = lerp(-110 - gap, 110 + gap, i / 10); ctx.lineTo(xx, -120 + (i % 2 ? -14 : 14)); } ctx.stroke();
  rr(-46, 150, 92, 60, 14); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.stroke();
  rr(-38 - gap, -232, 76 + 2 * gap, 50, 12); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.strokeStyle = hl === 'cable' ? C.yellow : C.cyan; ctx.stroke();
  // handbrake lever inside + cable coming in from below-left
  const cab = clamp(o.cable || 0);
  line([[-60, -200], [-140, 40], [-140, 360]], cab > 0 ? C.yellow : C.cyan, hl === 'cable' ? 12 : 8);
  circle(0, 0, 70, C.xnavy); ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (let k = 0; k < 5; k++) { const a = sp + k * TAU / 5; circle(Math.cos(a) * 44, Math.sin(a) * 44, 11, C.cyan); }
  // heat waves
  if (heat > 0.2) { ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 12;
    for (let k = 0; k < 4; k++) { const xx = -150 + k * 100, ph = (t * 1.1 + k / 4) % 1; ctx.globalAlpha = heat * (1 - ph);
      ctx.beginPath(); for (let j = 0; j <= 12; j++) { const yy = -340 - ph * 130 - j * 10, xw = xx + Math.sin(j * 0.9 + t * 8 + k) * 14; j ? ctx.lineTo(xw, yy) : ctx.moveTo(xw, yy); } ctx.stroke(); }
    ctx.restore(); }
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { shoe: P(228 * Math.cos(0.2), 228 * Math.sin(0.2)), shoeL: P(-228, 0), drum: P(-212, 212), cable: P(-140, 300) };
}
/** parking-brake lever + cable overlaid on an x-ray V.car drawn with the same (x, y, s). pull 0..1 lifts the lever and sends yellow
 *  pulses back along the cable to the rear wheel; hl: 'lever'|'cable'|'wheel'. Returns {lever, cable, wheel} screen points. */
export function parkCable(x, y, s, t, pull = 0, hl = '') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const path = [[40, -120], [40, -76], [-200, -76], [-240, -52]];
  line(path, hl === 'cable' ? C.yellow : C.cyan, hl === 'cable' ? 11 : 8);
  // lever: pivot at (40,-120), handle points forward-up when pulled
  const a = lerp(-0.1, -0.75, clamp(pull));
  ctx.save(); ctx.translate(40, -120); ctx.rotate(a);
  rr(-8, -10, 120, 20, 10); ctx.fillStyle = hl === 'lever' ? C.yellow : C.cyan; ctx.fill();
  rr(60, -16, 66, 32, 16); ctx.fillStyle = hl === 'lever' ? C.yellow : C.cyan; ctx.fill();
  ctx.restore(); circle(40, -120, 12, C.cyan);
  if (pull > 0.5) { // pulses travelling back to the wheel
    let L2 = 0; const segs = []; for (let i = 0; i < 3; i++) { const l = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); segs.push(l); L2 += l; }
    for (let k = 0; k < 4; k++) { let d = ((t * 0.9 + k / 4) % 1) * L2, i = 0; while (i < 2 && d > segs[i]) { d -= segs[i]; i++; } const f = d / segs[i];
      circle(lerp(path[i][0], path[i + 1][0], f), lerp(path[i][1], path[i + 1][1], f), 13, C.yellow); }
  }
  if (hl === 'wheel') { ctx.beginPath(); ctx.arc(-240, -52, 96, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.stroke(); }
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { lever: P(40 + 110 * Math.cos(a), -120 + 110 * Math.sin(a)), cable: P(-80, -76), wheel: P(-240, -52) };
}
/** x-ray macro of a brake lining rubbing its drum/disc: rough yellow lining (top) over a cyan band sliding by (bottom).
 *  glaze 0..1 = lining surface melts flat and shiny (amber, white gloss streaks), heat 0..1 = red rub glow, slip 0..1 = slide marks. */
export function padMacro(t, o = {}) {
  const g = clamp(o.glaze || 0), heat = clamp(o.heat || 0), slip = clamp(o.slip || 0);
  fillAll(C.xnavy);
  ctx.save(); ctx.globalAlpha = 0.08; for (let x = -300; x < W + 300; x += 60) line([[x, -300], [x, H + 300]], C.cyan, 2); ctx.restore();
  const yS = 760; // contact line
  // backing plate + lining
  rr(80, 250, 920, 120, 20); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(110, 370); ctx.lineTo(970, 370); ctx.lineTo(970, yS - 20);
  for (let x = 970; x >= 110; x -= 20) { const rough = (rnd(x) * 46 + (x % 40 ? 10 : 30)) * (1 - g); ctx.lineTo(x, yS - 20 - rough); }
  ctx.closePath(); const lin = g > 0.5 ? '#C98A1E' : C.yellow; ctx.fillStyle = lin; ctx.fill();
  // fibres in the lining
  ctx.save(); ctx.globalAlpha = 0.35 * (1 - g); for (let i = 0; i < 40; i++) circle(130 + rnd(i) * 820, 400 + rnd(i + 9) * (yS - 470), 6 + rnd(i + 3) * 6, '#B8860B'); ctx.restore();
  if (g > 0) { ctx.save(); ctx.globalAlpha = g; rr(110, yS - 44, 860, 24, 10); ctx.fillStyle = '#8A5A10'; ctx.fill();
    for (let k = 0; k < 4; k++) { const xx = 170 + k * 220 + ((t * 120) % 220); rr(xx, yS - 40, 110, 10, 5); ctx.fillStyle = C.white; ctx.fill(); } ctx.restore(); }
  // the drum / disc surface sliding past
  rr(-300, yS + 6, W + 600, 260, 0); ctx.fillStyle = C.xnavy; ctx.fill(); line([[-300, yS + 6], [W + 300, yS + 6]], C.cyan, 10);
  for (let k = -1; k < 9; k++) { const xx = ((k * 160 - t * 600) % 1440 + 1440) % 1440 - 200; rr(xx, yS + 60, 90, 22, 11); ctx.fillStyle = C.cyan; ctx.globalAlpha = 0.5; ctx.fill(); ctx.globalAlpha = 1; }
  if (heat > 0) { ctx.save(); ctx.globalAlpha = heat * (0.6 + 0.3 * Math.sin(t * 14)); rr(110, yS - 12, 860, 30, 15); ctx.fillStyle = C.red; ctx.fill(); ctx.restore(); }
  if (slip > 0) { ctx.save(); ctx.globalAlpha = slip; for (let k = 0; k < 3; k++) { const xx = ((t * 700 + k * 360) % 1300) - 150; line([[xx, yS + 140], [xx + 160, yS + 140]], C.white, 12); line([[xx + 40, yS + 180], [xx + 160, yS + 180]], C.white, 8); } ctx.restore(); }
  return { lining: [540, 520], surface: [540, yS + 130] };
}
/** x-ray brake fluid line: a pipe (~860 px long at s 1) full of amber fluid, from the master cylinder (left) to the wheel (right).
 *  boil 0..1 = walls turn red, vapour bubbles grow and rise; flow 0..1 = fluid dots drifting. */
export function fluidLine(x, y, s, t, o = {}) {
  const b = clamp(o.boil || 0);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-430, -90, 860, 180, 90); ctx.fillStyle = '#C98A1E'; ctx.fill();
  ctx.save(); rr(-430, -90, 860, 180, 90); ctx.clip();
  ctx.globalAlpha = 0.5; for (let k = 0; k < 12; k++) { const xx = ((k * 80 + t * 60 * (o.flow ?? 0.3)) % 960) - 480; circle(xx, Math.sin(k * 2.1) * 40, 8, '#E0A93A'); } ctx.globalAlpha = 1;
  if (b > 0) for (let i = 0; i < 18; i++) { const ph = (t * (0.7 + rnd(i) * 0.6) + rnd(i + 5)) % 1, r = (8 + rnd(i + 2) * 22) * b * (0.4 + ph);
    ctx.globalAlpha = b; ctx.beginPath(); ctx.arc(-400 + rnd(i + 1) * 800, 80 - ph * 170, r, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = C.white; ctx.stroke(); }
  ctx.restore(); ctx.globalAlpha = 1;
  rr(-430, -90, 860, 180, 90); ctx.lineWidth = 14; ctx.strokeStyle = b > 0.3 ? C.red : C.cyan; ctx.stroke();
  // master cylinder (left) and wheel cylinder (right) caps
  rr(-560, -150, 140, 300, 30); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
  rr(420, -130, 120, 260, 30); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.stroke();
  ctx.restore();
  return { pipe: [x, y - 90 * s], left: [x - 490 * s, y - 150 * s], right: [x + 480 * s, y - 130 * s] };
}

// ═════════════ SEATBELTS (added for "Your Back Seatbelt Saves the Driver Too") ═════════════
const BELT = '#3A404D', BELTHI = '#4A5160', WEB = '#626B7D', WEBHI = '#7A8396';
/** seated x-ray person in side view, facing right. hip = [x,y] local, pitch = torso angle from vertical (+ = forward),
 *  o = { arms 0..1 (0 resting on lap, 1 flung forward), col, knee [dx,dy] override }. Returns {head, shoulder, chest, hip, knee} */
function seated(hip, pitch, o = {}) {
  const col = o.col || C.cyan, [hx, hy] = hip, sn = Math.sin(pitch), cs = Math.cos(pitch);
  const at = (d) => [hx + sn * d, hy - cs * d];
  const sh = at(108), ch = at(70), hd = at(146), nk = at(122);
  const knee = [hx + 100 + (o.knee ? o.knee[0] : 0), hy - 6 + (o.knee ? o.knee[1] : 0)], foot = [knee[0] + 8, -66];
  const a = o.arms || 0, elb = [lerp(sh[0] + 18, sh[0] + 60, a), lerp(sh[1] + 62, sh[1] + 10, a)], hand = [lerp(knee[0] - 30, sh[0] + 110, a), lerp(knee[1] - 14, sh[1] - 10, a)];
  ctx.save(); ctx.globalAlpha = 0.22; line([knee, foot], col, 40); line([hip, knee], col, 50); line([hip, sh], col, 74); line([sh, elb, hand], col, 32); ctx.restore();
  line([hip, knee], col, 9); line([knee, foot], col, 8); line([foot, [foot[0] + 34, foot[1]]], col, 8); circle(knee[0], knee[1], 9, col);
  line([hip, nk], col, 9);
  ctx.save(); ctx.translate(ch[0], ch[1]); ctx.rotate(pitch); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(10, -24 + k * 20, 28, 9, 0, -1.2, 1.6); ctx.stroke(); }
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(hip[0] + 4, hip[1] - 2, 22, 14, pitch, 0, TAU); ctx.lineWidth = 7; ctx.strokeStyle = col; ctx.stroke();
  line([sh, elb, hand], col, 8);
  ctx.beginPath(); ctx.arc(hd[0], hd[1], 25, 0, TAU); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = col; ctx.stroke();
  circle(hd[0] + 10 * cs, hd[1] + 10 * sn - 3, 5, col);
  return { head: hd, shoulder: sh, chest: ch, hip, knee };
}
function beltLine(pts, hl) { line(pts, '#B8962A', 17); line(pts, hl ? C.yellow : '#E8C040', 12); }
/** x-ray car cabin, side view, facing right (origin = ground under the car centre, ~770 x 340 at s 1).
 *  o = { t, roll (wheel angle), rear: 'belt'|'none', fwd 0..1 (rear passenger thrown forward), push 0..1 (front seat shoved),
 *        lean 0..1 (belted forward lean), hl 'rear'|'driver'|'rearBelt'|'driverBelt', hang (unused rear belt visible), shake } */
export function cabinX(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x + (o.shake || 0), y); ctx.scale(s, s);
  ell(0, -4, 400, 20, 'rgba(79,209,232,0.12)');
  bodyModern(); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.save(); bodyModern(); ctx.clip();
  ctx.globalAlpha = 0.12; ctx.fillStyle = C.cyan; ctx.fillRect(-400, -340, 800, 300); ctx.globalAlpha = 0.5;
  line([[-48, -316], [-48, -205]], C.cyan, 5); line([[-300, -204], [232, -204]], C.cyan, 4); ctx.globalAlpha = 1;
  // floor, dashboard, engine, steering wheel
  line([[-370, -64], [370, -64]], C.cyan, 5);
  ctx.beginPath(); ctx.moveTo(150, -206); ctx.lineTo(232, -210); ctx.lineTo(236, -150); ctx.lineTo(190, -140); ctx.closePath(); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; ctx.stroke();
  rr(252, -176, 110, 96, 14); ctx.lineWidth = 6; ctx.stroke(); for (const k of [0, 1, 2]) { rr(266 + k * 30, -164, 20, 40, 6); ctx.stroke(); }
  line([[196, -168], [122, -212]], C.cyan, 8);
  ctx.save(); ctx.translate(116, -216); ctx.rotate(-0.5); ctx.beginPath(); ctx.ellipse(0, 0, 10, 40, 0, 0, TAU); ctx.lineWidth = 8; ctx.stroke(); ctx.restore();
  // seats
  const seat = (px, py, len, ang, cush, hl) => {
    rr(cush[0], cush[1], cush[2], 26, 10); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; ctx.stroke();
    ctx.save(); ctx.translate(px, py); ctx.rotate(ang);
    rr(-16, -len, 30, len, 12); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = hl ? C.red : C.cyan; ctx.stroke();
    rr(-14, -len - 34, 26, 30, 9); ctx.fill(); ctx.stroke();
    ctx.restore();
    return [px + Math.sin(ang) * (len - 40), py - Math.cos(ang) * (len - 40)];
  };
  const push = o.push || 0;
  const rearTop = seat(-232, -124, 150, -0.2, [-262, -128, 112], false);
  const frontAng = -0.24 + push * 0.32;
  const ft = seat(-52, -120, 168, frontAng, [-64, -124, 120], push > 0.05);
  // driver (always belted)
  const dl = o.lean ? o.lean * 0.18 : 0, dp = -0.24 + push * 0.42 + dl;
  const drv = seated([6 + push * 18, -134], dp, { arms: 0, knee: [0, 0] });
  // driver arms to the wheel (drawn again on top)
  line([drv.shoulder, [drv.shoulder[0] + 50, drv.shoulder[1] + 30], [104, -222]], C.cyan, 8);
  beltLine([[-44, -292], drv.shoulder, [drv.chest[0] + 12, drv.chest[1] + 10], [drv.hip[0] + 18, drv.hip[1] + 4]], o.hl === 'driverBelt');
  beltLine([[drv.hip[0] - 26, drv.hip[1] + 6], [drv.hip[0] + 18, drv.hip[1] + 4]], o.hl === 'driverBelt');
  // rear passenger
  const f = o.fwd || 0, belted = o.rear === 'belt', ln = o.lean || 0;
  let rhip = [-196, -136], rp = -0.16;
  if (belted) { rhip = [-196 + ln * 10, -136]; rp = -0.16 + ln * 0.34; }
  else { rhip = [-196 + f * 46, -136 - f * 18]; rp = -0.16 + f * 0.62; }
  const rear = seated(rhip, rp, { arms: belted ? ln * 0.4 : f, knee: [0, belted ? 0 : -f * 12], col: o.hl === 'rear' ? C.yellow : C.cyan });
  if (belted) {
    beltLine([[-246, -282], rear.shoulder, [rear.chest[0] + 12, rear.chest[1] + 10], [rear.hip[0] + 18, rear.hip[1] + 4]], o.hl === 'rearBelt');
    beltLine([[rear.hip[0] - 26, rear.hip[1] + 6], [rear.hip[0] + 18, rear.hip[1] + 4]], o.hl === 'rearBelt');
  } else if (o.hang !== false) {
    ctx.save(); ctx.globalAlpha = 0.9; beltLine([[-250, -284], [-268, -200], [-262, -140]], o.hl === 'rearBelt'); ctx.restore();
    rr(-272, -146, 22, 30, 5); ctx.fillStyle = CC.chrome; ctx.fill();
  }
  ctx.restore();
  wheel(-240, o.roll || 0, true); wheel(240, o.roll || 0, true);
  ctx.restore();
  const P = (p) => [x + (o.shake || 0) + p[0] * s, y + p[1] * s];
  return { rearHead: P(rear.head), rearChest: P(rear.chest), rearHip: P(rear.hip), drvHead: P(drv.head), drvChest: P(drv.chest), drvHip: P(drv.hip), seatTop: P(ft), rearSeat: P(rearTop), front: P([386, -120]) };
}
/** x-ray crash barrier block standing on the ground at (x, gy): navy with cyan outline and red warning stripes (~220 x 300 at s 1) */
export function barrierX(x, gy, s = 1) {
  ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
  rr(-100, -300, 220, 300, 12); ctx.fillStyle = C.xnavy; ctx.fill();
  ctx.save(); ctx.clip(); for (let k = -3; k < 6; k++) { ctx.beginPath(); ctx.moveTo(-100 + k * 70, -300); ctx.lineTo(-60 + k * 70, -300); ctx.lineTo(-160 + k * 70, 0); ctx.lineTo(-200 + k * 70, 0); ctx.closePath(); ctx.fillStyle = C.red; ctx.globalAlpha = 0.8; ctx.fill(); } ctx.restore();
  rr(-100, -300, 220, 300, 12); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke();
  ctx.restore();
}
/** x-ray road for cabinX shots: ground line + dashes scrolling left by off px */
export function roadX(gy, off = 0) {
  line([[-300, gy], [W + 300, gy]], C.cyan, 6);
  ctx.save(); ctx.globalAlpha = 0.5; for (let k = -2; k < 9; k++) { const xx = ((k * 220 - off) % 1980 + 1980) % 1980 - 300; line([[xx, gy + 40], [xx + 110, gy + 40]], C.cyan, 8); } ctx.restore();
}
// window shapes of the modern V.car (local units)
function winRear() { ctx.beginPath(); ctx.moveTo(-282, -204); ctx.lineTo(-234, -304); ctx.lineTo(-60, -304); ctx.lineTo(-60, -204); ctx.closePath(); }
function winFront() { ctx.beginPath(); ctx.moveTo(-36, -304); ctx.lineTo(98, -304); ctx.lineTo(196, -204); ctx.lineTo(-36, -204); ctx.closePath(); }
function profileHead(x, y, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0);
  rr(-44, 28, 88, 90, 30); ctx.fillStyle = o.shirt || C.shirt; ctx.fill();
  rr(-14, 14, 28, 26, 8); ctx.fillStyle = C.skinShade; ctx.fill();
  circle(4, 0, 33, C.skin); ell(34, 6, 8, 10, C.skin);
  ctx.beginPath(); ctx.arc(-2, -4, 35, Math.PI * 0.95, Math.PI * 1.95); ctx.closePath(); ctx.fillStyle = o.hair || C.hair; ctx.fill();
  ell(-22, 4, 16, 22, o.hair || C.hair);
  ell(20, -2, 5, 7, C.ink); ell(-6, 6, 7, 10, C.skinShade);
  if (o.mouth === 'smile') { ctx.beginPath(); ctx.arc(22, 16, 8, 0.2, 1.6); ctx.strokeStyle = C.mouth; ctx.lineWidth = 4; ctx.stroke(); }
  if (o.belt) { const bc = o.belt === 'hl' ? C.yellow : BELT; line([[-40, 24], [44, 50]], bc, 16); }
  ctx.restore();
}
/** people seen through the windows of a modern V.car drawn with the same x, y, s (call right after V.car).
 *  o = { rear (bool), front (bool), rearBelt 'none'|true|'hl', frontBelt, rearTilt, rearMouth, hl 'rear'|'front' (yellow window ring) } */
export function carPeople(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const glass = (path) => { path(); ctx.fillStyle = '#7FB9D3'; ctx.fill(); };
  glass(winRear); glass(winFront);
  ctx.save(); winRear(); ctx.clip(); if (o.rear !== false) profileHead(-150, -250, { tilt: o.rearTilt || 0, belt: o.rearBelt && o.rearBelt !== 'none' ? o.rearBelt : null, mouth: o.rearMouth, shirt: '#E59A3B', hair: '#2B1D16' }); ctx.restore();
  ctx.save(); winFront(); ctx.clip(); if (o.front !== false) profileHead(40, -254, { belt: o.frontBelt === undefined ? true : o.frontBelt }); ctx.restore();
  ctx.globalAlpha = 0.28; ctx.fillStyle = CC.glassHi; winRear(); ctx.fill(); winFront(); ctx.fill(); ctx.globalAlpha = 0.8;
  line([[-200, -284], [-176, -226]], CC.glassHi, 10); line([[60, -290], [92, -230]], CC.glassHi, 10); ctx.globalAlpha = 1;
  if (o.hl) { (o.hl === 'rear' ? winRear : winFront)(); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.lineJoin = 'round'; ctx.stroke(); }
  ctx.restore();
  return { rearHead: [x - 150 * s, y - 250 * s], frontHead: [x + 40 * s, y - 254 * s] };
}
/** grey seat upholstery background for buckle close-ups (fills the frame): seat cushion below, seatback above */
export function seatFabric() {
  fillAll('#2E333F');
  rr(-300, 1040, W + 600, 1200, 80); ctx.fillStyle = '#3A404D'; ctx.fill();
  ctx.save(); ctx.globalAlpha = 0.5; for (let k = 0; k < 6; k++) line([[-300, 1140 + k * 90], [W + 300, 1140 + k * 90]], '#333845', 6); ctx.restore();
  for (let k = 0; k < 4; k++) line([[120 + k * 280, -300], [120 + k * 280, 1000]], '#282C36', 10);
}
/** seatbelt buckle close-up: buckle housing at (x, y) (slot on top), tongue on its webbing slides in as k 0..1;
 *  k = 0 tongue rests far up-right (unused belt). hl = yellow ring. Returns { slot, tongue } */
export function beltBuckle(x, y, s, k = 0, hl = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const ke = clamp(k), tx = lerp(250, 0, ke), ty = lerp(-330, -40, ke), rot = lerp(0.7, 0, ke);
  // webbing from the tongue up-right off screen
  ctx.save(); ctx.translate(tx, ty); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-60, -170); ctx.lineTo(60, -170); ctx.lineTo(130, -1400); ctx.lineTo(10, -1400); ctx.closePath(); ctx.fillStyle = WEB; ctx.fill();
  ctx.save(); ctx.globalAlpha = 0.6; for (let i = 0; i < 5; i++) line([[-40 + i * 20, -180], [30 + i * 20, -1400]], WEBHI, 3); ctx.restore();
  rr(-70, -200, 140, 60, 12); ctx.fillStyle = '#23262E'; ctx.fill();                   // tongue plastic head
  rr(-46, -150, 92, 160, 10); ctx.fillStyle = CC.chrome; ctx.fill();                    // metal tongue
  rr(-20, -60, 40, 26, 8); ctx.fillStyle = '#8E939E'; ctx.fill();
  ctx.restore();
  // housing (drawn after so the inserted tongue disappears into it)
  rr(-110, -60, 220, 300, 40); ctx.fillStyle = '#1F232C'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#5A6272'; ctx.stroke();
  rr(-110, -60, 60, 300, [40, 0, 0, 40]); ctx.fillStyle = '#181B22'; ctx.fill();
  rr(-60, -50, 120, 18, 9); ctx.fillStyle = '#0E1015'; ctx.fill();                      // slot
  rr(-70, 40, 140, 80, 20); ctx.fillStyle = C.red; ctx.fill();                          // release button
  ctx.fillStyle = C.white; ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('PRESS', 0, 82);
  rr(-40, 240, 80, 300, 20); ctx.fillStyle = '#1F232C'; ctx.fill();                     // stalk
  if (hl) { ctx.save(); ctx.globalAlpha = clamp(hl); ctx.beginPath(); ctx.arc(0, 60, 230, 0, TAU); ctx.lineWidth = 14; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
  ctx.restore();
  return { slot: [x, y - 50 * s], tongue: [x + tx * s, y + ty * s] };
}
/** flat gym weight block with a handle and a label (~300 x 300 at s 1, origin = bottom centre) */
export function weight(x, y, s, text, col = '#3A404D', fg = C.white) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, -250, 70, Math.PI, TAU); ctx.lineWidth = 34; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = col; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-110, -250); ctx.lineTo(110, -250); ctx.lineTo(150, -10); ctx.quadraticCurveTo(152, 0, 140, 0); ctx.lineTo(-140, 0); ctx.quadraticCurveTo(-152, 0, -150, -10); ctx.closePath();
  ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.fillStyle = fg; ctx.font = `900 ${text.length > 5 ? 64 : 80}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, -118);
  ctx.restore();
}
/** seatbelt drawn over a front-view K.man with the same x, y, s (call after K.man): shoulder sash + lap belt.
 *  k 0..1 draws the belt in, hl 'hips'|'chest'|'both' yellow rings. Returns { hips, chest } */
export function manBelt(x, y, s, k = 1, hl = '') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const kk = clamp(k), sash = [[-126, -206], [lerp(-126, 118, kk), lerp(-206, 186, kk)]];
  ctx.globalAlpha = 0.95; line(sash, '#B8962A', 46); line(sash, C.yellow, 36);
  if (kk > 0.6) { const kl = (kk - 0.6) / 0.4, lap = [[-150, 196], [lerp(-150, 150, kl), 196]]; line(lap, '#B8962A', 46); line(lap, C.yellow, 36); }
  if (kk >= 1) { rr(96, 172, 56, 48, 10); ctx.fillStyle = CC.chrome; ctx.fill(); }
  ctx.globalAlpha = 1; ctx.setLineDash([26, 18]); ctx.lineWidth = 12; ctx.strokeStyle = C.white;
  if (hl === 'hips' || hl === 'both') { ctx.beginPath(); ctx.ellipse(0, 205, 210, 80, 0, 0, TAU); ctx.stroke(); }
  if (hl === 'chest' || hl === 'both') { ctx.beginPath(); ctx.ellipse(0, -70, 205, 150, 0, 0, TAU); ctx.stroke(); }
  ctx.setLineDash([]);
  ctx.restore();
  return { hips: [x, y + 205 * s], chest: [x, y - 70 * s] };
}
/** crash-study paper card with a title bar, text lines and a mini bar chart (~520 x 660 at s 1) */
export function studyCard(x, y, s, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rr(-260, -330, 520, 660, 28); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.ink; ctx.stroke();
  rr(-260, -330, 520, 120, [28, 28, 0, 0]); ctx.fillStyle = C.shirt; ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.white; ctx.font = '900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('CRASH STUDY', 0, -268);
  for (let i = 0; i < 4; i++) { rr(-200, -160 + i * 56, i === 3 ? 240 : 400, 22, 11); ctx.fillStyle = '#C9C2B5'; ctx.fill(); }
  line([[-200, 280], [200, 280]], C.ink, 8);
  rr(-150, 160, 100, 120, 8); ctx.fillStyle = C.cyan; ctx.fill(); rr(40, 50, 100, 230, 8); ctx.fillStyle = C.red; ctx.fill();
  ctx.restore();
}

// ═════════════ FUEL NOZZLE, TANK & VAPOUR CANISTER (added for "Never Fill Past the First Click") ═════════════
/** x-ray cross-section of an automatic nozzle pointing down into a filler neck (~420 x 1060 at s 1, local y -640..420, tip at y 250).
 *  o = { flow 0..1 (fuel stream), level 0..1 (fuel rising in the neck; covers the hole at ~0.75), suck 0..1 (air into the sensing hole),
 *  trip 0..1 (diaphragm pulls, valve shuts), hl 'hole'|'valve' }. Returns { hole, valve, dia, tube, tip }. */
export function nozzleX(x, y, s, t, o = {}) {
  const flow = clamp(o.flow ?? 1), lev = clamp(o.level ?? 0), suck = clamp(o.suck ?? 0), trip = clamp(o.trip ?? 0);
  const fy = lerp(430, 120, lev);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // filler neck + fuel level
  ctx.fillStyle = '#0A1830'; ctx.fillRect(-210, -120, 420, 560);
  if (lev > 0) { ctx.save(); ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.moveTo(-206, 440); for (let k = 0; k <= 20; k++) ctx.lineTo(-206 + k * 20.6, fy + Math.sin(k * 0.9 + t * 7) * 7 * (1 - trip * 0.7)); ctx.lineTo(206, 440); ctx.closePath(); ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore(); }
  for (const sd of [-1, 1]) line([[sd * 214, -130], [sd * 214, 440]], C.cyan, 14);
  for (const sd of [-1, 1]) line([[sd * 214, -130], [sd * 262, -130]], C.cyan, 14);
  // stream leaving the tip
  if (flow > 0 && trip < 0.9) { ctx.save(); ctx.globalAlpha = 0.85 * flow * (1 - trip); const e = Math.max(252, fy); rr(-26, 240, 92, e - 232, 20); ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore(); }
  // nozzle body
  rr(-250, -640, 460, 330, 40); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
  // spout
  ctx.fillStyle = C.xnavy; ctx.fillRect(-90, -316, 180, 566); line([[-90, -312], [-90, 160]], C.cyan, 10); line([[-90, 216], [-90, 250]], C.cyan, 10); line([[90, -312], [90, 250]], C.cyan, 10);
  // fuel channel: above the valve always full, below only while open
  ctx.save(); ctx.globalAlpha = 0.75; ctx.fillStyle = C.yellow; ctx.fillRect(-26, -634, 100, 160); ctx.globalAlpha = 0.75 * flow * (1 - trip); ctx.fillRect(-26, -474, 100, 724); ctx.restore();
  if (flow > 0 && trip < 0.5) for (let k = 0; k < 9; k++) { const q = (t * 1.6 + k / 9) % 1; rr(4 + (k % 3) * 18, lerp(-600, 210, q), 10, 44, 5); ctx.fillStyle = '#FFF3B0'; ctx.fill(); }
  line([[-34, -634], [-34, 250]], C.cyan, 7); line([[82, -634], [82, -312]], C.cyan, 7);
  // valve plate
  const vx = lerp(150, 24, trip); rr(vx - 60, -484, 120, 34, 8); ctx.fillStyle = trip > 0.5 ? C.red : C.cyan; ctx.fill();
  if (o.hl === 'valve') { rr(vx - 74, -498, 148, 62, 14); ctx.lineWidth = 8; ctx.strokeStyle = C.yellow; ctx.stroke(); }
  // sensing tube up to the diaphragm chamber
  rr(-226, -590, 160, 110, 18); ctx.fillStyle = '#0A1830'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-222, -530); ctx.quadraticCurveTo(-146, -530 - trip * 74 + Math.sin(t * 20) * 2 * suck, -70, -530); ctx.lineWidth = 12; ctx.strokeStyle = trip > 0.3 ? C.yellow : C.pink; ctx.stroke();
  line([[-62, -480], [-62, 180]], '#0A1830', 30);
  // air (cyan-white bubbles) sucked through the hole and up the tube
  if (suck > 0) { ctx.save();
    for (let k = 0; k < 6; k++) { const q = (t * 0.9 + k / 6) % 1; ctx.globalAlpha = suck * Math.sin(q * Math.PI); circle(lerp(-200, -96, q), 188 + (k % 2 ? 1 : -1) * 34 * (1 - q), 11, C.white); }
    ctx.globalAlpha = suck; for (let k = 0; k < 8; k++) { const q = (t * 0.9 + k / 8) % 1; circle(-62, lerp(180, -470, q), 9, C.white); } ctx.restore(); }
  if (o.pull > 0) { ctx.save(); ctx.globalAlpha = clamp(o.pull); for (let k = 0; k < 6; k++) { const q = (t * 2.4 + k / 6) % 1, yy = lerp(150, -460, q); line([[-74, yy + 14], [-62, yy], [-50, yy + 14]], C.yellow, 8); } ctx.restore(); }
  if (o.hl === 'hole') { ctx.beginPath(); ctx.arc(-88, 188, 52 + Math.sin(t * 8) * 5, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.stroke(); }
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { hole: P(-88, 188), valve: P(24, -466), dia: P(-146, -540), tube: P(-62, -200), tip: P(20, 250) };
}
/** x-ray petrol tank with filler neck, optional nozzle, vapour line, charcoal canister and purge line to the engine (local x -480..500, y -500..360).
 *  o = { level 0..1, nozzle bool, flow 0..1, can bool, vap 0..1 (vapour tank→canister), purge 0..1 (vapour canister→engine), flood 0..1 (liquid climbs
 *  the line and fills the canister), spill 0..1 (leak at the neck), space 0..1 (dashed empty-space box), hl 'can'|'engine' }. Returns { can, engine, space, neck, line }. */
export function tankX(x, y, s, t, o = {}) {
  const lev = clamp(o.level ?? 0.5), fl = clamp(o.flood ?? 0), full = lev > 0.97;
  const M = [-410, -230], B = [-310, 100], ang = Math.atan2(B[1] - M[1], B[0] - M[0]);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const pipe = (pts, col, w, inner) => { line(pts, col, w); line(pts, C.xnavy, inner); };
  const VL = [[60, 70], [60, -160], [150, -160]], PL = [[230, -240], [230, -330], [400, -330], [400, -150]];
  const at = (pts, q) => { const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); tot += l; } let d = q * tot, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } const f = d / seg[i]; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; };
  if (o.can) { pipe(VL, C.cyan, 44, 28); pipe(PL, C.cyan, 34, 18); }
  // neck
  pipe([M, B], C.cyan, 92, 72);
  if (full) { ctx.save(); ctx.globalAlpha = 0.75; const q0 = lerp(0.22, 0.03, clamp(o.spill || 0)); line([[lerp(M[0], B[0], q0), lerp(M[1], B[1], q0)], B], C.yellow, 66); ctx.restore(); }
  // tank
  rr(-440, 60, 640, 300, 60); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 11; ctx.strokeStyle = o.spill > 0.3 ? C.red : C.cyan; ctx.stroke();
  const ty = lerp(350, 68, lev);
  ctx.save(); rr(-434, 66, 628, 288, 54); ctx.clip(); ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.moveTo(-440, 360); for (let k = 0; k <= 32; k++) ctx.lineTo(-440 + k * 20, ty + Math.sin(k * 0.7 + t * 5) * 6); ctx.lineTo(200, 360); ctx.closePath(); ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore();
  // open the joints
  ctx.save(); ctx.translate(B[0], B[1]); ctx.rotate(ang); ctx.fillStyle = full ? '#C8AC38' : '#0E1A2B'; ctx.fillRect(-60, -34, 52, 68); ctx.restore();
  if (o.can) { ctx.fillStyle = C.xnavy; ctx.fillRect(46, 48, 28, 24); }
  if (o.nozzle) { const k = 0.42; ctx.save(); ctx.translate(lerp(M[0], B[0], k), lerp(M[1], B[1], k)); ctx.rotate(ang); ctx.scale(1, -1); nozzle(0, 0, 0.95, 0, { col: C.cyan, grip: '#8FB9C9' }); ctx.restore(); }
  if (o.flow > 0) { ctx.save(); ctx.globalAlpha = 0.9 * clamp(o.flow); line([[lerp(M[0], B[0], 0.46), lerp(M[1], B[1], 0.46)], [B[0], B[1]], [B[0] + 14, Math.max(ty, 110)]], C.yellow, 22); ctx.restore(); }
  // empty space
  if (o.space > 0) { ctx.save(); ctx.globalAlpha = clamp(o.space); ctx.setLineDash([26, 18]); rr(-216, 78, 396, Math.max(20, ty - 92), 20); ctx.lineWidth = 8; ctx.strokeStyle = C.white; ctx.stroke(); ctx.restore(); }
  // canister + engine
  if (o.can) {
    if (fl > 0) { ctx.save(); ctx.globalAlpha = 0.95; const n = 24, up = clamp(fl * 1.8); const pts = [VL[0]]; for (let k = 1; k <= n; k++) if (k / n <= up) pts.push(at(VL, k / n)); if (pts.length > 1) line(pts, C.yellow, 26); ctx.restore(); }
    rr(150, -240, 160, 200, 22); ctx.fillStyle = C.xnavy; ctx.fill();
    ctx.save(); rr(156, -234, 148, 188, 18); ctx.clip(); for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) circle(170 + c * 32 + (r % 2) * 16, -222 + r * 34, 13, '#3A5A72');
    const cf = clamp((fl - 0.5) * 2); if (cf > 0) { ctx.globalAlpha = 0.72; ctx.fillStyle = C.yellow; ctx.fillRect(150, lerp(-40, -240, cf), 160, 210); } ctx.restore();
    rr(150, -240, 160, 200, 22); ctx.lineWidth = 10; ctx.strokeStyle = fl > 0.6 ? C.red : (o.hl === 'can' ? C.yellow : C.cyan); ctx.stroke();
    engineBay(412, -80, 0.68, t, o.purge > 0 ? 1 : 0);
    const puff = (pts, a, sp) => { if (!(a > 0)) return; ctx.save(); for (let k = 0; k < 7; k++) { const q = (t * sp + k / 7) % 1, p = at(pts, q); ctx.globalAlpha = clamp(a); circle(p[0] + Math.sin(t * 5 + k) * 3, p[1], 9, C.white); circle(p[0] + 9, p[1] + 5, 6, C.white); } ctx.restore(); };
    puff(VL, o.vap, 0.6); puff(PL, o.purge, 0.6);
    if (o.vap > 0 && ty > 110) { ctx.save(); for (let k = 0; k < 9; k++) { const q = (t * 0.4 + rnd(k)) % 1; ctx.globalAlpha = clamp(o.vap) * (1 - q); circle(-380 + rnd(k + 3) * 480, lerp(ty - 10, 84, q), 9, C.white); } ctx.restore(); }
  }
  // leak at the neck
  if (o.spill > 0) for (let k = 0; k < 6; k++) { const q = (t * 1.1 + k / 6) % 1; ctx.save(); ctx.globalAlpha = clamp(o.spill) * (1 - q * 0.5); drop(M[0] - 50 - (k % 2) * 16, M[1] + 10 + q * q * 330, 17, C.yellow); ctx.restore(); }
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { can: P(230, -140), canTop: P(270, -240), engine: P(400, -30), space: P(-20, 110), neck: P(M[0], M[1]), line: P(60, -60) };
}
/** x-ray close-up of the charcoal canister (~640 x 640 at s 1, origin = centre): o = { vap 0..1 (vapour drifts in and sticks), liq 0..1 (petrol floods it from below) } */
export function canisterX(x, y, s, t, o = {}) {
  const liq = clamp(o.liq ?? 0), vap = clamp(o.vap ?? 0);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  rr(-440, -60, 150, 90, 20); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = C.cyan; ctx.stroke();
  rr(150, -420, 90, 140, 20); ctx.fill(); ctx.stroke();
  rr(-310, -310, 620, 620, 60); ctx.fillStyle = C.xnavy; ctx.fill();
  ctx.save(); rr(-304, -304, 608, 608, 54); ctx.clip();
  const G = []; for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) G.push([-280 + c * 94 + (r % 2) * 47, -262 + r * 88]);
  G.forEach(([gx, gy], i) => { circle(gx, gy, 41, '#2B465C'); circle(gx - 12, gy - 12, 9, '#1B3044'); circle(gx + 14, gy + 4, 7, '#1B3044'); circle(gx - 4, gy + 18, 6, '#1B3044');
    if (vap > 0) for (let k = 0; k < 3; k++) { const on = clamp(vap * 1.6 - (gx + 304) / 608 * 0.9 - rnd(i + k) * 0.2); if (on > 0.2) { ctx.save(); ctx.globalAlpha = on; const a = rnd(i * 3 + k) * TAU; circle(gx + Math.cos(a) * 41, gy + Math.sin(a) * 41, 9, C.white); ctx.restore(); } } });
  if (liq > 0) { const ly = lerp(310, -300, liq); ctx.globalAlpha = 0.78; ctx.beginPath(); ctx.moveTo(-320, 320); for (let k = 0; k <= 32; k++) ctx.lineTo(-320 + k * 20, ly + Math.sin(k * 0.6 + t * 6) * 10); ctx.lineTo(320, 320); ctx.closePath(); ctx.fillStyle = C.yellow; ctx.fill(); }
  ctx.restore();
  rr(-310, -310, 620, 620, 60); ctx.lineWidth = 14; ctx.strokeStyle = liq > 0.3 ? C.red : C.cyan; ctx.stroke();
  if (vap > 0 && liq < 0.1) for (let k = 0; k < 8; k++) { const q = (t * 0.7 + k / 8) % 1; ctx.save(); ctx.globalAlpha = Math.sin(q * Math.PI); circle(lerp(-520, -250, q), -15 + Math.sin(t * 4 + k * 2) * 20, 13, C.white); ctx.restore(); }
  ctx.restore();
}
/** dashboard check-engine lamp (~360x260): amber engine outline when on */
export function engineLamp(x, y, s, on = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const lit = on > 0.5, col = lit ? AMBER : '#4A505C';
  rr(-180, -130, 360, 260, 40); ctx.fillStyle = '#1F232C'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = lit ? AMBER : '#3A404D'; ctx.stroke();
  if (lit) { ctx.save(); ctx.globalAlpha = 0.18; rr(-160, -110, 320, 220, 32); ctx.fillStyle = AMBER; ctx.fill(); ctx.restore(); }
  ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); [[-80, -44], [-30, -44], [40, -44], [72, -12], [96, -12], [96, -30], [122, -30], [122, 62], [96, 62], [96, 44], [72, 44], [48, 72], [-42, 72], [-80, 36]].forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.stroke();
  line([[-6, -44], [-6, -80]], col, 14); line([[-46, -84], [34, -84]], col, 14); line([[-84, 0], [-118, 0]], col, 14); line([[-120, -36], [-120, 36]], col, 14);
  ctx.restore();
}
/** fist holding a V.nozzle's grip (call right after V.nozzle with the same x, y, s, rot 0). k = squeeze 0..1 */
export function nozzleHand(x, y, s, k = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line([[-276, 160], [-300, 420]], C.skin, 96); line([[-292, 300], [-330, 1000]], C.shirt, 128);
  rr(-342, 70, 134, 110, 44); ctx.fillStyle = C.skin; ctx.fill();
  for (let i = 0; i < 4; i++) { rr(-340 + i * 33, 26 - k * 10, 30, 108, 15); ctx.fillStyle = C.skin; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = C.skinShade; ctx.stroke(); }
  ctx.restore();
}


// ═════════════ EV CHARGING (added for "Fast Charging Won't Kill Your EV Battery") ═════════════
export const EV = { car: '#2FA59A', carShade: '#25877E', kiosk: '#2F9E6B', kioskShade: '#24805A', body: '#EDEFF3', bodyShade: '#CBD0DA',
  screen: '#1E2A44', cable: '#23262E', plug: '#3A404D', wall: '#F0E2C8', wallShade: '#DCCBAE' };
/** local geometry of the x-ray EV pack: 6 cells under the floor between the wheels */
const PACK = { x0: -168, w: 336, y: -114, h: 54, n: 6 };
export function evCellLocal(i) { const cw = PACK.w / PACK.n; return [PACK.x0 + cw * (i + 0.5), PACK.y + PACK.h / 2]; }
/** screen point of cell i of an x-ray EV car drawn at (x, y, s) */
export function evCell(x, y, s, i) { const [lx, ly] = evCellLocal(i); return [x + lx * s, y + ly * s]; }
/** inside an x-ray V.car with ev:true: floor battery pack (o.level 0..1 yellow fill, o.hl cell index or 'all', o.heat 0..1 red rim),
 *  small motor at the front axle, orange HV cable. No engine, no exhaust. */
function evGuts(o) {
  const lv = clamp(o.level ?? 0.6), cw = PACK.w / PACK.n;
  line([[150, -88], [222, -120]], '#E59A3B', 8);
  rr(196, -168, 92, 64, 12); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
  circle(242, -136, 16, C.cyan);
  rr(PACK.x0 - 10, PACK.y - 10, PACK.w + 20, PACK.h + 20, 12); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7;
  ctx.strokeStyle = (o.heat > 0) ? C.red : C.cyan; ctx.stroke();
  for (let i = 0; i < PACK.n; i++) {
    const cx = PACK.x0 + cw * i + 5, on = o.hl === 'all' || o.hl === i;
    rr(cx, PACK.y, cw - 10, PACK.h, 8); ctx.fillStyle = C.xnavy; ctx.fill();
    const fh = (PACK.h - 8) * lv; rr(cx + 4, PACK.y + PACK.h - 4 - fh, cw - 18, fh, 5); ctx.fillStyle = C.yellow; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
    rr(cx, PACK.y, cw - 10, PACK.h, 8); ctx.lineWidth = on ? 7 : 4; ctx.strokeStyle = on ? C.yellow : C.cyan; ctx.stroke();
  }
}
/** charge port on the front fender of a side-view modern V.car (call after the car, same x, y, s). open 0..1. Returns the socket point. */
export function evPort(x, y, s, open = 0) {
  const px = x + 262 * s, py = y - 160 * s;
  ctx.save(); ctx.translate(px, py); ctx.scale(s, s);
  rr(-30, -26, 60, 52, 12); ctx.fillStyle = open > 0 ? '#1F232C' : EV.carShade; ctx.fill();
  if (open > 0) { circle(0, 0, 16, '#3A404D'); circle(-6, -4, 4, '#888'); circle(6, -4, 4, '#888'); circle(0, 6, 4, '#888');
    ctx.save(); ctx.translate(-30, 0); ctx.scale(lerp(1, -0.9, clamp(open)), 1); rr(0, -26, 60, 52, 12); ctx.fillStyle = EV.car; ctx.fill(); ctx.restore(); }
  ctx.restore();
  return [px, py];
}
/** thick charging cable from (x0, y0) to a plug pushed into (x1, y1), plug body pointing back along ang (rad, 0 = plug tail to the right) */
export function evCable(x0, y0, x1, y1, sag = 200, ang = 0, s = 1) {
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0, y0 + sag, x1 + Math.cos(ang) * 260 * s, y1 + sag * 0.6, x1 + Math.cos(ang) * 70 * s, y1 + Math.sin(ang) * 70 * s);
  ctx.strokeStyle = EV.cable; ctx.lineWidth = 22 * s; ctx.lineCap = 'round'; ctx.stroke();
  ctx.save(); ctx.translate(x1, y1); ctx.rotate(ang); ctx.scale(s, s);
  rr(4, -26, 90, 52, 16); ctx.fillStyle = EV.plug; ctx.fill(); rr(0, -18, 20, 36, 6); ctx.fillStyle = '#1F232C'; ctx.fill(); rr(30, -26, 16, 52, 4); ctx.fillStyle = EV.kiosk; ctx.fill();
  ctx.restore();
}
/** DC fast charger kiosk, origin = bottom centre (~330 x 880 at s 1). o = { kw (string, big), pct 0..1 (battery bar + %), hl 0..1 yellow ring,
 *  sub (small text under kW), flash 0..1 bolt pulse }. Returns { cable: holster/cable exit, screen: centre of screen }. */
export function dcCharger(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-190, -40, 380, 40, 10); ctx.fillStyle = '#B9B2A4'; ctx.fill();
  rr(-150, -860, 300, 830, 30); ctx.fillStyle = EV.body; ctx.fill(); ctx.fillStyle = EV.bodyShade; ctx.fillRect(80, -830, 70, 800);
  rr(-150, -880, 300, 130, [30, 30, 0, 0]); ctx.fillStyle = EV.kiosk; ctx.fill(); ctx.fillStyle = EV.kioskShade; ctx.fillRect(-150, -780, 300, 30);
  bolt(0, -815, 0.33, 1);
  rr(-120, -700, 240, 280, 18); ctx.fillStyle = EV.screen; ctx.fill();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.yellow; ctx.font = '900 70px Inter'; ctx.fillText(o.kw ?? '120', 0, -630);
  ctx.font = '900 34px Inter'; ctx.fillStyle = '#9FB0C8'; ctx.fillText(o.sub ?? 'kW', 0, -575);
  if (o.pct != null) { const p = clamp(o.pct); rr(-90, -530, 160, 58, 10); ctx.lineWidth = 6; ctx.strokeStyle = C.white; ctx.stroke(); rr(72, -512, 14, 22, 4); ctx.fillStyle = C.white; ctx.fill();
    rr(-84, -524, Math.max(8, 148 * p), 46, 6); ctx.fillStyle = p < 0.2 ? C.red : '#4E9A5D'; ctx.fill();
    ctx.font = '900 34px Inter'; ctx.fillStyle = C.white; ctx.fillText(Math.round(p * 100) + '%', -10, -500); }
  rr(-60, -360, 120, 200, 18); ctx.fillStyle = EV.bodyShade; ctx.fill(); rr(-36, -330, 72, 60, 12); ctx.fillStyle = EV.plug; ctx.fill();
  if (o.hl) { ctx.save(); ctx.globalAlpha = clamp(o.hl); rr(-190, -920, 380, 940, 40); ctx.lineWidth = 14; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
  ctx.restore();
  return { cable: [x + 150 * s, y - 260 * s], screen: [x, y - 560 * s] };
}
/** big flat battery icon (~560 x 280 at s 1, origin = centre). pct 0..1. o = { col fill, text (inside, default pct%), rim (ink | red), shake } */
export function battIcon(x, y, s, pct, o = {}) {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x + (o.shake ? Math.sin(o.shake * 50) * 6 : 0), y); ctx.scale(s, s);
  const rim = o.rim || C.ink;
  rr(-270, -130, 520, 260, 36); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 22; ctx.strokeStyle = rim; ctx.stroke();
  rr(256, -50, 40, 100, 12); ctx.fillStyle = rim; ctx.fill();
  const p = clamp(pct); if (p > 0) { rr(-244, -104, Math.max(30, 468 * p), 208, 20); ctx.fillStyle = o.col || (p < 0.2 ? C.red : C.yellow); ctx.fill(); }
  ctx.fillStyle = C.ink; ctx.font = '900 118px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.text ?? Math.round(p * 100) + '%', -10, 8);
  ctx.restore();
}
/** x-ray macro of one lithium-ion cell charging: cathode block on the left, separator, graphite layers on the right.
 *  Yellow ions travel left → right and slide into the gaps between graphite layers. o = { clock (shot time), rate 0..1.5 speed,
 *  n ions, jam 0..1 (ions pile up red on the graphite surface = lithium plating), hl 'graphite'|'cathode' }.
 *  Returns { graphite, cathode, surface } screen points. */
export function cellMacro(t, o = {}) {
  const clock = o.clock ?? t, rate = o.rate ?? 1, n = o.n ?? 26, jam = clamp(o.jam || 0);
  const gx0 = 660, gx1 = 1010, ly0 = 330, gap = 74, nl = 10;
  // cathode
  rr(60, 300, 250, 760, 26); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = o.hl === 'cathode' ? C.yellow : C.cyan; ctx.stroke();
  for (let r = 0; r < 9; r++) for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(110 + k * 75 + (r % 2) * 36, 350 + r * 82, 20, 0, TAU); ctx.lineWidth = 5; ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.55; ctx.stroke(); ctx.globalAlpha = 1; }
  // separator
  ctx.save(); ctx.setLineDash([26, 22]); line([[470, 290], [470, 1070]], C.cyan, 6); ctx.restore();
  // graphite layers
  for (let k = 0; k < nl; k++) { const yy = ly0 + k * gap; rr(gx0, yy, gx1 - gx0, 20, 10); ctx.fillStyle = o.hl === 'graphite' ? C.yellow : C.cyan; ctx.globalAlpha = o.hl === 'graphite' ? 0.9 : 0.85; ctx.fill(); ctx.globalAlpha = 1; }
  // ions
  for (let i = 0; i < n; i++) {
    const lane = Math.floor(rnd(i + 3) * (nl - 1)), gy = ly0 + lane * gap + 20 + (gap - 20) / 2, sy = 340 + rnd(i + 9) * 680;
    const ph = ((clock * rate * 0.45 + rnd(i)) % 1 + 1) % 1, stuck = jam > 0 && rnd(i + 21) < 0.6 * jam;
    let x, y;
    if (stuck) { x = gx0 - 26 - rnd(i + 5) * 70 * jam; y = gy + (rnd(i + 7) - 0.5) * 40; }
    else if (ph < 0.6) { const u = ph / 0.6; x = lerp(300, gx0 - 20, u); y = lerp(sy, gy, u * u); }
    else { const u = (ph - 0.6) / 0.4; x = lerp(gx0 - 20, gx1 - 30, u); y = gy; }
    circle(x, y, 17, stuck ? C.red : C.yellow); circle(x - 5, y - 5, 5, '#FFF3B8');
  }
  return { graphite: [835, ly0 + 2 * gap + 10], cathode: [185, 320], surface: [gx0 - 40, 680] };
}
/** x-ray charging-power curve card: x = battery % (0..100), y = charging power. k 0..1 = how far it is drawn (battery %),
 *  mark80 0..1 = dashed yellow line at 80 %. Returns the current dot point. ~w x h with axes labels below. */
export function chargeCurve(x, y, w, h, k = 1, mark80 = 0) {
  const pw = (p) => (p < 0.06 ? lerp(0.55, 1, p / 0.06) : p <= 0.8 ? 1 - (p - 0.06) * 0.06 : lerp(0.956, 0.18, Math.pow((p - 0.8) / 0.2, 0.7)));
  rr(x - 30, y - 30, w + 60, h + 60, 26); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; ctx.stroke();
  line([[x + 20, y + 10], [x + 20, y + h - 10], [x + w - 10, y + h - 10]], C.cyan, 8);
  const X = (p) => x + 20 + p * (w - 40), Y = (v) => y + h - 20 - v * (h - 70);
  if (mark80 > 0) { ctx.save(); ctx.globalAlpha = clamp(mark80); ctx.setLineDash([22, 16]); line([[X(0.8), y + 20], [X(0.8), y + h - 10]], C.yellow, 6); ctx.restore(); }
  const kk = clamp(k); ctx.beginPath(); for (let i = 0; i <= 120; i++) { const p = kk * i / 120; i ? ctx.lineTo(X(p), Y(pw(p))) : ctx.moveTo(X(p), Y(pw(p))); }
  ctx.strokeStyle = C.yellow; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke();
  circle(X(kk), Y(pw(kk)), 20, C.yellow);
  ctx.fillStyle = C.cyan; ctx.font = '900 38px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  ctx.fillText('0%', X(0) + 10, y + h + 6); ctx.fillText('80%', X(0.8), y + h + 6); ctx.textAlign = 'right'; ctx.fillText('100%', X(1) + 24, y + h + 6); ctx.textAlign = 'center';
  ctx.save(); ctx.translate(x + 4, y + h / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText('POWER', 0, -8); ctx.restore();
  return [X(kk), Y(pw(kk))];
}
/** Indian house front for home charging: cream wall, potted plant, window, porch floor at gy. */
export function homeWall(t, gy = 1150) {
  fillAll(C.sky);
  ctx.fillStyle = EV.wall; ctx.fillRect(-300, 160, W + 600, gy - 160); ctx.fillStyle = EV.wallShade; ctx.fillRect(-300, 160, W + 600, 34);
  rr(80, 330, 260, 300, 14); ctx.fillStyle = '#7F93A6'; ctx.fill(); ctx.fillStyle = EV.wall; ctx.fillRect(205, 330, 10, 300); ctx.fillRect(80, 475, 260, 10);
  rr(160, gy - 150, 120, 150, 14); ctx.fillStyle = C.pot; ctx.fill(); circle(220, gy - 200, 80, C.leaf); circle(180, gy - 250, 50, '#4E9A5D');
  ctx.fillStyle = '#CFC8BA'; ctx.fillRect(-300, gy, W + 600, 900); ctx.fillStyle = '#B9B2A4'; ctx.fillRect(-300, gy, W + 600, 14);
}
/** wall-box home charger (~200 x 300 at s 1, origin = centre). on 0..1 = green ring light. Returns cable exit. */
export function wallBox(x, y, s, on = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-100, -150, 200, 300, 30); ctx.fillStyle = EV.body; ctx.fill(); ctx.fillStyle = EV.bodyShade; ctx.fillRect(50, -130, 50, 260);
  ctx.beginPath(); ctx.arc(0, -40, 50, 0, TAU); ctx.lineWidth = 14; ctx.strokeStyle = on > 0 ? '#4E9A5D' : '#9AA0AA'; ctx.globalAlpha = on > 0 ? 0.5 + 0.5 * on : 1; ctx.stroke(); ctx.globalAlpha = 1;
  bolt(0, -40, 0.18, 1);
  ctx.restore();
  return [x, y + 150 * s];
}
/** tiny side-view car icon for crowd counts (~90 x 44 at s 1, origin = bottom centre) */
export function miniCar(x, y, s, col = EV.car) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-45, -34, 90, 22, 8); ctx.fillStyle = col; ctx.fill(); rr(-26, -50, 46, 20, 8); ctx.fill();
  circle(-25, -10, 10, CC.tire); circle(25, -10, 10, CC.tire);
  ctx.restore();
}

// ═════════════ AUTOMATIC PARK (added for "Your Car Hangs on a Tiny Pin in Park") ═════════════
/** automatic gear selector, top view (~420 x 760 at s 1, origin = centre). at = knob position 0..3 (P R N D, P at the top;
 *  fractions slide between), lit = index of the yellow letter (-1 none), hl 0..1 yellow ring on the knob, red 0..1 tints knob red (stuck). */
export const PRND = ['P', 'R', 'N', 'D'];
export function selector(x, y, s, o = {}) {
  const at = clamp(o.at ?? 0, 0, 3), lit = o.lit ?? Math.round(at), Y = (i) => -255 + i * 170;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-210, -380, 420, 760, 60); ctx.fillStyle = '#3A404D'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#6E7280'; ctx.stroke();
  rr(-40, Y(0) - 40, 80, Y(3) - Y(0) + 80, 40); ctx.fillStyle = '#1F232C'; ctx.fill();
  ctx.font = '900 86px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  PRND.forEach((g, i) => { ctx.fillStyle = i === lit ? C.yellow : '#C9CED8'; ctx.fillText(g, -128, Y(i) + 4); });
  const ky = lerp(Y(Math.floor(at)), Y(Math.min(3, Math.floor(at) + 1)), at - Math.floor(at));
  ctx.save(); ctx.translate(o.shake || 0, ky);
  rr(-70 + 10, -95 + 14, 190, 190, 50); ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
  rr(-70, -95, 190, 190, 50); ctx.fillStyle = o.red > 0 ? C.red : '#23262E'; ctx.fill();
  rr(-46, -72, 70, 144, 30); ctx.fillStyle = o.red > 0 ? C.pinkDark : '#3A404D'; ctx.fill();
  rr(40, -40, 54, 80, 18); ctx.fillStyle = '#8E939E'; ctx.fill();
  if (o.hl > 0) { ctx.globalAlpha = clamp(o.hl); ctx.beginPath(); ctx.arc(25, 0, 140, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.stroke(); }
  ctx.restore();
  ctx.restore();
  return { knob: [x + 25 * s, y + ky * s], letter: (i) => [x - 128 * s, y + Y(i) * s] };
}

/** x-ray parking pawl: notched parking gear on the output shaft (to a wheel at the right) + pawl on a pivot above it.
 *  ~1000 x 700 at s 1 (pivot at local -330,-330; gear centre 0,0 r 230; wheel at +440). o = {
 *  rot gear angle (rad; a notch sits at the top when rot = 0 mod PI/6), drop 0..1 pawl into the notch, load 0..1 red strain + arrows,
 *  ratchet 0..1 pawl bounces on spinning teeth with red sparks, hl 'pawl'|'gear'|'notch', wheel (true) draws the shaft + wheel }.
 *  Returns {tip, gear, pivot, wheel, notch} screen points. */
export function pawlX(x, y, s, t, o = {}) {
  const n = 12, pitch = TAU / n, R = 230, r0 = 185, half = 0.14, rot = o.rot || 0, load = clamp(o.load || 0), rat = clamp(o.ratchet || 0), hl = o.hl;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // casing outline
  ctx.save(); ctx.setLineDash([26, 20]); rr(-470, -470, 760, 760, 60); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(79,209,232,0.55)'; ctx.stroke(); ctx.restore();
  // shaft + wheel
  if (o.wheel !== false) {
    rr(-60, -32, 560, 64, 16); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
    ctx.beginPath(); ctx.arc(520, 0, 150, 0, TAU); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = C.cyan; ctx.stroke();
    ctx.beginPath(); ctx.arc(520, 0, 92, 0, TAU); ctx.lineWidth = 7; ctx.stroke();
    for (let k = 0; k < 5; k++) { const a = rot + k * TAU / 5; line([[520, 0], [520 + Math.cos(a) * 92, Math.sin(a) * 92]], C.cyan, 8); }
    circle(520, 0, 22, C.cyan);
  }
  // gear with notches
  ctx.beginPath();
  for (let k = 0; k < n; k++) {
    const c = -Math.PI / 2 + rot + k * pitch;
    ctx.arc(0, 0, R, c + half, c + pitch - half);
    ctx.arc(0, 0, r0, c + pitch - half + 0.02, c + pitch + half - 0.02);
  }
  ctx.closePath(); ctx.fillStyle = C.xnavy; ctx.fill();
  if (load > 0) { ctx.save(); ctx.globalAlpha = 0.5 * load; ctx.fillStyle = C.red; ctx.fill(); ctx.restore(); }
  ctx.lineWidth = hl === 'gear' ? 13 : 9; ctx.strokeStyle = hl === 'gear' ? C.yellow : C.cyan; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 110, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (let k = 0; k < 6; k++) { const a = rot + k * TAU / 6; circle(Math.cos(a) * 75, Math.sin(a) * 75, 12, C.cyan); }
  circle(0, 0, 34, C.cyan);
  // pawl: pivot (-330,-330), arm along +x, tooth hanging at x 330
  const bounce = rat > 0 ? Math.abs(Math.sin(t * 26)) * rat : 0;
  const th = lerp(-0.15, 0.12, clamp(o.drop || 0)) - bounce * 0.2 + (rat > 0 ? 0.06 * rat : 0);
  const pc = hl === 'pawl' ? C.yellow : (load > 0.5 || rat > 0.5) ? C.red : C.cyan;
  ctx.save(); ctx.translate(-330, -330); ctx.rotate(th);
  if (o.shake) ctx.translate(o.shake, 0);
  ctx.beginPath(); ctx.moveTo(-40, -36); ctx.lineTo(362, -36); ctx.lineTo(362, 30); ctx.lineTo(362, 100); ctx.lineTo(318, 100); ctx.lineTo(318, 30); ctx.lineTo(-40, 30); ctx.closePath();
  ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = pc; ctx.stroke();
  if (hl === 'pawl') { ctx.globalAlpha = 0.35; ctx.fillStyle = C.yellow; ctx.fill(); ctx.globalAlpha = 1; }
  ctx.restore();
  circle(-330, -330, 30, C.xnavy); ctx.beginPath(); ctx.arc(-330, -330, 30, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke(); circle(-330, -330, 10, C.cyan);
  // return spring from the casing to the arm
  ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.beginPath();
  const ax = -330 + 160 * Math.cos(th) + 36 * Math.sin(th), ay = -330 + 160 * Math.sin(th) - 36 * Math.cos(th);
  for (let i = 0; i <= 10; i++) { const yy = lerp(-470, ay, i / 10); ctx.lineTo(ax + (i % 2 ? -16 : 16) * (i > 0 && i < 10 ? 1 : 0), yy); } ctx.stroke();
  if (hl === 'notch') { ctx.beginPath(); ctx.arc(0, -R + 10, 70, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = C.yellow; ctx.stroke(); }
  // strain: red arrows along the rim, pushing the notch against the pawl
  if (load > 0) { ctx.save(); ctx.globalAlpha = load;
    for (const a0 of [0.35, 0.9]) { const a = -Math.PI / 2 + a0 + Math.sin(t * 9) * 0.03, rr2 = R + 70;
      ctx.save(); ctx.translate(Math.cos(a) * rr2, Math.sin(a) * rr2); ctx.rotate(a - Math.PI / 2);
      ctx.beginPath(); ctx.moveTo(-60, -14); ctx.lineTo(10, -14); ctx.lineTo(10, -40); ctx.lineTo(60, 0); ctx.lineTo(10, 40); ctx.lineTo(10, 14); ctx.lineTo(-60, 14); ctx.closePath(); ctx.fillStyle = C.red; ctx.fill(); ctx.restore(); }
    ctx.restore(); }
  // sparks when ratcheting
  if (rat > 0) { ctx.save(); for (let i = 0; i < 10; i++) { const ph = (t * 2.4 + rnd(i)) % 1; ctx.globalAlpha = rat * (1 - ph);
    circle(-10 + (rnd(i + 3) - 0.3) * 220 * ph, -R - 10 - ph * 120 * rnd(i + 5), 7 + rnd(i) * 5, rnd(i + 1) > 0.5 ? C.yellow : C.red); } ctx.restore(); }
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  const tipL = [-330 + 340 * Math.cos(th) - 100 * Math.sin(th), -330 + 340 * Math.sin(th) + 100 * Math.cos(th)];
  return { tip: P(tipL[0], tipL[1]), gear: P(160, 160), pivot: P(-330, -330), wheel: P(520, -150), notch: P(0, -R), arm: P(-150, -360) };
}

/** automatic footwell pedals, front view (two pedals: wide BRAKE left, GAS right). press = [brake, gas], hl = 0|1, labels */
export function autoPedals(x, y, s, press = [0, 0], hl = -1, labels = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const P = [[-150, 300, 140, 'BRAKE'], [190, 120, 230, 'GAS']];
  P.forEach(([px, w, h, lab], i) => {
    const p = clamp(press[i] || 0), py = p * 140, sq = 1 - p * 0.1;
    line([[px, -420], [px, py - 40]], '#6E7280', 26);
    ctx.save(); ctx.translate(px, py); ctx.scale(sq, sq);
    rr(-w / 2, -60, w, h, 22); ctx.fillStyle = '#3A404D'; ctx.fill();
    if (hl === i) { ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.stroke(); }
    for (let k = 0; k < Math.floor(h / 34) - 1; k++) { rr(-w / 2 + 22, -36 + k * 32, w - 44, 12, 6); ctx.fillStyle = '#23262E'; ctx.fill(); }
    ctx.restore();
    if (labels) { ctx.font = '900 46px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = hl === i ? C.yellow : C.white; ctx.fillText(lab, px, 330); }
  });
  ctx.restore();
}

/** round x-ray inset window (navy disc, cyan rim) at (x, y) radius r; fn() draws inside it, clipped. a = alpha/scale-in */
export function inset(x, y, r, a, fn) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(a, a); ctx.translate(-x, -y);
  circle(x + 10, y + 14, r + 14, 'rgba(0,0,0,0.3)'); circle(x, y, r + 14, C.ink);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip(); fillAll(C.navy); fn(); ctx.restore();
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
  ctx.restore();
}


// ═════════════ WARNING LIGHTS (added for "Red Dashboard Light Means Stop Now") ═════════════
export const LAMP = { red: C.red, amber: AMBER, green: '#4E9A5D', blue: C.shirt, off: '#4A505C', tile: '#1F232C', rim: '#3A404D' };
/** generic dashboard lamp tile (~360x260 at s 1, same look as absLamp/engineLamp): col when lit, icon(col) draws at the origin.
 *  hl 0..1 = yellow ring around the tile */
export function lampTile(x, y, s, col, on, icon, hl = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const lit = on > 0.5, c = lit ? col : LAMP.off;
  if (hl > 0) { ctx.save(); ctx.globalAlpha = clamp(hl); rr(-204, -154, 408, 308, 56); ctx.lineWidth = 18; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
  rr(-180, -130, 360, 260, 40); ctx.fillStyle = LAMP.tile; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = lit ? col : LAMP.rim; ctx.stroke();
  if (lit) { ctx.save(); ctx.globalAlpha = 0.2; rr(-160, -110, 320, 220, 32); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
  ctx.lineJoin = 'round'; ctx.lineCap = 'round'; icon(c);
  ctx.restore();
}
/** oil-can icon (red oil-pressure lamp symbol), ~260 wide, drawn at the origin */
export function iconOil(col) {
  ctx.fillStyle = col; ctx.strokeStyle = col;
  ctx.beginPath(); ctx.moveTo(-96, -16); ctx.lineTo(40, -16); ctx.lineTo(118, -52); ctx.lineTo(126, -40); ctx.lineTo(60, 54); ctx.lineTo(-96, 54); ctx.closePath(); ctx.fill();
  rr(-62, -42, 52, 22, 6); ctx.fill(); rr(-48, -54, 24, 14, 4); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-96, -6); ctx.lineTo(-138, -30); ctx.lineTo(-138, 18); ctx.lineTo(-96, 40); ctx.lineWidth = 14; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(126, -10); ctx.quadraticCurveTo(140, 12, 126, 22); ctx.quadraticCurveTo(112, 12, 126, -10); ctx.fill();
  ctx.fillStyle = LAMP.tile; rr(-80, 4, 120, 10, 5); ctx.fill();
}
/** coolant-temperature icon (thermometer dipped in waves), drawn at the origin */
export function iconTemp(col) {
  ctx.strokeStyle = col; ctx.fillStyle = col;
  rr(-15, -100, 30, 130, 15); ctx.lineWidth = 12; ctx.stroke(); circle(0, 34, 30, col); rr(-6, -60, 12, 80, 6); ctx.fill();
  for (let k = 0; k < 3; k++) line([[24, -80 + k * 30], [58, -80 + k * 30]], col, 11);
  for (const yy of [82, 108]) { ctx.beginPath(); ctx.moveTo(-110, yy); for (let k = 1; k <= 8; k++) ctx.quadraticCurveTo(-110 + (k - 0.5) * 27.5, yy + (k % 2 ? -14 : 14), -110 + k * 27.5, yy); ctx.lineWidth = 11; ctx.stroke(); }
}
/** red oil-pressure lamp tile */
export function oilLamp(x, y, s, on = 0, hl = 0) { lampTile(x, y, s, LAMP.red, on, iconOil, hl); }
/** red coolant-temperature lamp tile */
export function tempLamp(x, y, s, on = 0, hl = 0) { lampTile(x, y, s, LAMP.red, on, (c) => { ctx.translate(0, -10); iconTemp(c); }, hl); }
/** traffic signal (~240 x 700 at s 1, origin = housing centre). lit = { r, a, g } 0..1. Pole goes down from the housing. */
export function trafficLight(x, y, s, lit = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#3A404D'; ctx.fillRect(-22, 330, 44, 900);
  rr(-130, -350, 260, 700, 60); ctx.fillStyle = '#23262E'; ctx.fill(); rr(-130, -350, 40, 700, [60, 0, 0, 60]); ctx.fillStyle = '#1A1C22'; ctx.fill();
  const L = [['r', C.red, '#4A2228', -215], ['a', AMBER, '#4A3A20', 0], ['g', LAMP.green, '#203A28', 215]];
  for (const [k, on, off, yy] of L) { const v = clamp(lit[k] || 0);
    rr(-112, yy - 112, 224, 40, [20, 20, 0, 0]); ctx.fillStyle = '#1A1C22'; ctx.fill();
    circle(0, yy, 88, off);
    if (v > 0) { ctx.save(); ctx.globalAlpha = 0.28 * v; circle(0, yy, 150, on); ctx.globalAlpha = v; circle(0, yy, 88, on); circle(-26, yy - 26, 22, 'rgba(255,255,255,0.45)'); ctx.restore(); } }
  ctx.restore();
}
/** round instrument dial for the cluster: v 0..1 needle, n = tick count, label under the centre */
function clDial(x, y, r, v, label, nums) {
  circle(x, y, r + 14, '#3A404D'); circle(x, y, r, '#151820');
  const a0 = Math.PI * 0.75, a1 = Math.PI * 2.25;
  for (let k = 0; k <= 12; k++) { const a = lerp(a0, a1, k / 12), r0 = k % 2 ? r * 0.82 : r * 0.74; line([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9]], C.white, k % 2 ? 5 : 9); }
  ctx.fillStyle = '#B8BCC6'; ctx.font = `900 ${Math.round(r * 0.15)}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  nums.forEach((n, i) => { const a = lerp(a0, a1, i / (nums.length - 1)); ctx.fillText(n, x + Math.cos(a) * r * 0.56, y + Math.sin(a) * r * 0.56); });
  ctx.fillStyle = '#6E7280'; ctx.font = `900 ${Math.round(r * 0.13)}px Inter`; ctx.fillText(label, x, y + r * 0.5);
  const a = lerp(a0, a1, clamp(v)); line([[x - Math.cos(a) * r * 0.12, y - Math.sin(a) * r * 0.12], [x + Math.cos(a) * r * 0.86, y + Math.sin(a) * r * 0.86]], C.white, 12);
  circle(x, y, r * 0.11, '#3A404D');
}
/** full-frame instrument cluster seen by the driver: speedo (left) + rev counter (right) in a dark housing, and a strip of five
 *  warning lamps below. o = { speed 0..1, rpm 0..1, on: { low, high, engine, oil, temp } 0..1, hl: lamp key (yellow ring), dim 0..1 }.
 *  Returns lamp centres { low, high, engine, oil, temp } (screen). Keep the strip (y ~1010) above the caption zone. */
export function cluster(t, o = {}) {
  fillAll('#2A2F3A');
  rr(30, 330, 1020, 860, 110); ctx.fillStyle = '#1F232C'; ctx.fill(); rr(30, 330, 1020, 50, [110, 110, 0, 0]); ctx.fillStyle = '#3A404D'; ctx.fill();
  clDial(300, 680, 220, o.speed ?? 0.35, 'km/h', ['0', '40', '80', '120', '160', '200']);
  clDial(780, 680, 220, o.rpm ?? 0.25, 'x1000 rpm', ['0', '2', '4', '6', '8']);
  const on = o.on || {}, sc = 0.4, yy = 1040, X = { low: 160, high: 350, engine: 540, oil: 730, temp: 920 };
  rr(60, 960, 960, 160, 40); ctx.fillStyle = '#16181E'; ctx.fill();
  beamIcon(X.low, yy, 0.44, 'low', on.low || 0, o.hl === 'low' ? 1 : 0);
  beamIcon(X.high, yy, 0.44, 'high', on.high || 0, o.hl === 'high' ? 1 : 0);
  lampTile(X.engine, yy, sc, AMBER, on.engine || 0, (c) => { ctx.save(); ctx.scale(0.95, 0.95); engineIcon(c); ctx.restore(); }, o.hl === 'engine' ? 1 : 0);
  oilLamp(X.oil, yy, sc, on.oil || 0, o.hl === 'oil' ? 1 : 0);
  tempLamp(X.temp, yy, sc, on.temp || 0, o.hl === 'temp' ? 1 : 0);
  const R = {}; for (const k in X) R[k] = [X[k], yy]; return R;
}
/** check-engine outline icon at the origin (same shape as engineLamp) */
export function engineIcon(col) {
  ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); [[-80, -44], [-30, -44], [40, -44], [72, -12], [96, -12], [96, -30], [122, -30], [122, 62], [96, 62], [96, 44], [72, 44], [48, 72], [-42, 72], [-80, 36]].forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.stroke();
  line([[-6, -44], [-6, -80]], col, 14); line([[-46, -84], [34, -84]], col, 14); line([[-84, 0], [-118, 0]], col, 14); line([[-120, -36], [-120, 36]], col, 14);
}
/** three-row colour legend card (~900 x 640, origin = centre): green INFO / amber CHECK SOON / red STOP. k = rows shown (0..3), hl = row index ring */
export function lampLegend(x, y, s, k = 3, hl = -1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-450, -330, 900, 660, 50); ctx.fillStyle = '#1F232C'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = LAMP.rim; ctx.stroke();
  const rows = [[LAMP.green, 'INFO', (c) => { ctx.save(); ctx.scale(0.8, 0.8); ctx.translate(-60, 0); ctx.beginPath(); ctx.moveTo(10, -70); ctx.quadraticCurveTo(120, -70, 120, 0); ctx.quadraticCurveTo(120, 70, 10, 70); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); for (let i = 0; i < 4; i++) line([[-14, -54 + i * 36], [-104, -32 + i * 36]], c, 16); ctx.restore(); }],
    [AMBER, 'CHECK SOON', (c) => { ctx.save(); ctx.scale(0.75, 0.75); engineIcon(c); ctx.restore(); }],
    [C.red, 'STOP SAFELY', (c) => { ctx.save(); ctx.scale(0.8, 0.8); iconOil(c); ctx.restore(); }]];
  rows.forEach(([col, word, ic], i) => { const a = clamp(k - i); if (a <= 0) return; const yy = -205 + i * 205;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(-260, yy);
    rr(-130, -80, 260, 160, 30); ctx.fillStyle = '#151820'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = col; ctx.stroke(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ic(col);
    ctx.restore();
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.font = '900 70px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(word, -90, yy + 4); ctx.restore();
    if (hl === i) { rr(-430, yy - 95, 860, 190, 40); ctx.lineWidth = 14; ctx.strokeStyle = C.yellow; ctx.stroke(); } });
  ctx.restore();
}


// ═════════════ SPEED BREAKERS & SUSPENSION (added for "Stop Braking Into Speed Breakers") ═════════════
/** coil spring from (x0,y0) to (x1,y1): w = coil width, n = turns, col, lw = line width */
export function coil(x0, y0, x1, y1, w, n, col = C.cyan, lw = 9) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const pts = [[x0, y0]], m = n * 2;
  for (let k = 0; k <= m; k++) { const u = 0.06 + 0.88 * k / m, side = k === 0 || k === m ? 0 : (k % 2 ? 1 : -1);
    pts.push([x0 + dx * u + nx * side * w / 2, y0 + dy * u + ny * side * w / 2]); }
  pts.push([x1, y1]); line(pts, col, lw);
}
export const SB = { w: 380, h: 62, dark: '#3A404D', yellow: C.yellow, white: '#F4F1EA' };
/** hump height (px) of a speed breaker centred at bx with scale s, at screen x */
export function bumpZ(x, bx, s = 1) { const w = SB.w * s, u = (x - bx) / w; return Math.abs(u) >= 0.5 ? 0 : SB.h * s * Math.pow(Math.cos(Math.PI * u), 2); }
/** side-view speed breaker on the ground line gy (where V.car wheels touch: car y + 24*s), striped yellow / dark */
export function speedBump(bx, gy, s = 1, hl = 0) {
  const w = SB.w * s;
  ctx.save(); ctx.beginPath(); ctx.moveTo(bx - w / 2, gy);
  for (let k = 0; k <= 40; k++) { const x = bx - w / 2 + w * k / 40; ctx.lineTo(x, gy - bumpZ(x, bx, s)); }
  ctx.closePath(); ctx.fillStyle = SB.dark; ctx.fill(); ctx.clip();
  ctx.fillStyle = SB.yellow; for (let k = -4; k < 5; k++) { const x = bx + k * 80 * s; ctx.beginPath(); ctx.moveTo(x, gy + 10); ctx.lineTo(x + 40 * s, gy + 10); ctx.lineTo(x + 70 * s, gy - 90 * s); ctx.lineTo(x + 30 * s, gy - 90 * s); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  if (hl > 0) { ctx.save(); ctx.globalAlpha = clamp(hl); ctx.beginPath(); for (let k = 0; k <= 40; k++) { const x = bx - w / 2 - 14 + (w + 28) * k / 40; const z = bumpZ(clamp(x, bx - w / 2 + 1, bx + w / 2 - 1), bx, s); k ? ctx.lineTo(x, gy - z - 14) : ctx.moveTo(x, gy - 14); } ctx.lineWidth = 10; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
}
/** V.car riding over a speed breaker at bx on ground line gy. o = V.car options + { x, gy, s, bx, jolt (px up-kick) }.
 *  The car tilts with the wheel heights; o.pitch adds nose dive on top. Returns {front, rear} wheel contact points. */
export function carOnBump(o) {
  const s = o.s || 1, zf = bumpZ(o.x + 240 * s, o.bx, s), zr = bumpZ(o.x - 240 * s, o.bx, s);
  const a = Math.atan2(zf - zr, 480 * s), lift = (zf + zr) / 2 + (o.jolt || 0);
  ctx.save(); ctx.translate(o.x, o.gy - 24 * s - lift); ctx.rotate(-a);
  car({ ...o, x: 0, y: 0 }); ctx.restore();
  return { front: [o.x + 240 * s, o.gy - zf], rear: [o.x - 240 * s, o.gy - zr] };
}
/** scrape sparks spraying back-left from (x, y) */
export function sparks(x, y, t, a = 1, s = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); ctx.lineCap = 'round';
  for (let i = 0; i < 14; i++) { const ph = (t * 3.2 + rnd(i)) % 1, an = Math.PI + 0.15 - rnd(i + 7) * 0.9, r0 = 10 + ph * 220 * s, r1 = r0 + 40 * s;
    ctx.strokeStyle = i % 3 ? C.yellow : C.white; ctx.lineWidth = 7 * s * (1 - ph * 0.6);
    ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r0, y + Math.sin(an) * r0 * 0.6); ctx.lineTo(x + Math.cos(an) * r1, y + Math.sin(an) * r1 * 0.6); ctx.stroke(); }
  ctx.restore();
}
/** top-down speed breaker band across a V.roadTop road at y */
export function bumpTop(y, x0 = 170, x1 = 910, h = 70) {
  rr(x0, y - h / 2, x1 - x0, h, 12); ctx.fillStyle = SB.dark; ctx.fill();
  ctx.save(); rr(x0, y - h / 2, x1 - x0, h, 12); ctx.clip(); ctx.fillStyle = SB.yellow;
  for (let x = x0 - 40; x < x1 + 40; x += 90) { ctx.beginPath(); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + 45, y + h / 2); ctx.lineTo(x + 85, y - h / 2); ctx.lineTo(x + 40, y - h / 2); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
/** x-ray quarter-car close-up: body rail on top, coil spring around a shock absorber, wheel on the road.
 *  The body is fixed in frame; the road moves. o = { pre (0..1 travel already used, e.g. nose dive), bx (hump centre x,
 *  local px, scrolls), bump (hump height as a fraction of full travel), spin (wheel angle), hl 'spring'|'shock'|'both'|'body',
 *  travel 0..1 (show the travel bracket), slam (extra red flash) }. Travel = 190 px at s 1. Spans ~x -360..360, y -460..520.
 *  Returns {spring, shock, stop, wheel, body, gap:[x,y0,y1], comp, bottom} in screen px. */
export function suspX(x, y, s, t, o = {}) {
  const TR = 190, pre = clamp(o.pre || 0), bh = o.bump || 0, bx = o.bx ?? 9999, hl = o.hl || '';
  const prof = (lx) => { const u = (lx - bx) / 520; return Math.abs(u) >= 0.5 ? 0 : Math.pow(Math.cos(Math.PI * u), 2); };
  let comp = pre + bh * prof(0); const bottom = Math.max(0, comp - 1); comp = Math.min(1, comp);
  const kick = -bottom * TR * 0.6 + (o.slam ? Math.sin(t * 60) * 6 * o.slam : 0);
  ctx.save(); ctx.translate(x, y + kick); ctx.scale(s, s);
  const lift = comp * TR, wy = 260 - lift, seat = wy - 110, cylTop = seat - 260, stopY = -300;
  const roadY = (lx) => 450 - pre * TR - bh * TR * prof(lx);
  // road
  ctx.beginPath(); ctx.moveTo(-700, 900); for (let k = 0; k <= 70; k++) { const lx = -700 + 1400 * k / 70; ctx.lineTo(lx, roadY(lx) + (k === 35 ? 0 : 0)); } ctx.lineTo(700, 900); ctx.closePath();
  ctx.fillStyle = 'rgba(79,209,232,0.10)'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke();
  if (bh > 0) { ctx.save(); ctx.beginPath(); for (let k = 0; k <= 40; k++) { const lx = bx - 260 + 520 * k / 40; ctx.lineTo(lx, roadY(lx)); } ctx.lineTo(bx + 260, 450 - pre * TR + 2); ctx.lineTo(bx - 260, 450 - pre * TR + 2); ctx.closePath(); ctx.clip();
    ctx.fillStyle = C.yellow; ctx.globalAlpha = 0.85; for (let k = -4; k < 5; k++) { const sx = bx + k * 110; ctx.beginPath(); ctx.moveTo(sx, 460); ctx.lineTo(sx + 55, 460); ctx.lineTo(sx + 95, 200); ctx.lineTo(sx + 40, 200); ctx.closePath(); ctx.fill(); } ctx.restore(); }
  // body rail + top mount + bump stop
  const bodyCol = hl === 'body' ? C.yellow : C.cyan;
  rr(-360, -470, 720, 90, 26); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = bodyCol; ctx.stroke();
  ctx.save(); rr(-360, -470, 720, 90, 26); ctx.clip(); ctx.globalAlpha = 0.18; ctx.fillStyle = bodyCol; ctx.fillRect(-360, -470, 720, 90); ctx.restore();
  rr(-90, -385, 180, 36, 12); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
  const red = bottom > 0.01 || o.slam > 0;
  rr(-34, -350, 68, 50, 14); ctx.fillStyle = red ? C.red : C.xnavy; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = red ? C.red : C.cyan; ctx.stroke();
  // lower arm
  line([[-330, 205], [0, wy]], C.cyan, 22); circle(-330, 205, 22, C.cyan); circle(-330, 205, 9, C.xnavy);
  line([[-330, 205], [-330, -380]], 'rgba(79,209,232,0.35)', 10);
  // shock absorber: rod from mount, cylinder from the hub seat
  const shockCol = hl === 'shock' || hl === 'both' ? C.yellow : C.cyan;
  line([[0, -349], [0, cylTop + 40]], shockCol, 16);
  rr(-32, cylTop, 64, seat - cylTop, 14); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = shockCol; ctx.stroke();
  // spring
  const springCol = hl === 'spring' || hl === 'both' ? C.yellow : (red ? C.red : C.cyan);
  rr(-95, seat - 14, 190, 24, 10); ctx.fillStyle = C.cyan; ctx.fill();
  coil(0, seat - 6, 0, -352, 170, 6, springCol, 13);
  // wheel
  ctx.beginPath(); ctx.arc(0, wy, 190, 0, TAU); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = C.cyan; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, wy, 112, 0, TAU); ctx.lineWidth = 8; ctx.stroke();
  for (let k = 0; k < 5; k++) { const a = (o.spin || 0) + k * TAU / 5; line([[Math.cos(a) * 30, wy + Math.sin(a) * 30], [Math.cos(a) * 108, wy + Math.sin(a) * 108]], C.cyan, 9); }
  circle(0, wy, 34, C.cyan); circle(0, wy, 14, C.xnavy);
  // travel bracket: from the cylinder top to the bump stop
  if (o.travel > 0) { const g = cylTop - stopY, col = g < 90 ? C.red : C.yellow; ctx.save(); ctx.globalAlpha = clamp(o.travel);
    if (g > 8) { line([[150, stopY], [150, cylTop]], col, 12); line([[118, stopY], [182, stopY]], col, 12); line([[118, cylTop], [182, cylTop]], col, 12);
      line([[40, stopY + 4], [118, stopY + 4]], 'rgba(255,255,255,0.5)', 4); line([[40, cylTop], [118, cylTop]], 'rgba(255,255,255,0.5)', 4); }
    ctx.restore(); }
  if (bottom > 0.01 || o.slam > 0) { const a = clamp(Math.max(bottom * 4, o.slam || 0)); ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.lineCap = 'round';
    for (const an of [-2.6, -2.1, -1.0, -0.5]) { ctx.beginPath(); ctx.moveTo(Math.cos(an) * 80, -330 + Math.sin(an) * 40); ctx.lineTo(Math.cos(an) * 170, -330 + Math.sin(an) * 90); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + kick + ly * s];
  return { spring: P(85, (seat - 352) / 2), shock: P(0, cylTop + 60), stop: P(0, -325), wheel: P(0, wy), body: P(0, -425),
    gap: [x + 150 * s, y + kick + stopY * s, y + kick + cylTop * s], comp, bottom };
}

// ═════════════ TYRE CROSS-SECTION (added for "Don't Fill Your Tyres to This Number") ═════════════
/** x-ray front cross-section of a tyre on its rim, standing on the road (draw on K.xray). Origin = centre of the contact
 *  patch on the road line. ~560 x 470 at s 1 (rim top y -430, road y 0). o = { b 0..1 bulge (over-inflation: the tread
 *  crowns and only the centre touches), air 0..1 yellow pressure arrows pushing out, hl 'contact'|'tread'|'side',
 *  wear 0..1 red worn band in the tread centre, bracket true = contact-width bracket under the road (yellow, red when b > 0.5),
 *  off = road dash scroll }. Returns { contact, tread, side, inside, rim, w } (w = contact half-width in screen px). */
export function tyreSection(x, y, s, t, o = {}) {
  const b = clamp(o.b || 0), cw = 235 * (1 - 0.72 * b), cy = -70 * b;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // road
  ctx.fillStyle = 'rgba(79,209,232,0.10)'; ctx.fillRect(-520, 0, 1040, 120);
  line([[-520, 0], [520, 0]], C.cyan, 8);
  ctx.save(); ctx.globalAlpha = 0.5; for (let k = -3; k < 5; k++) { const xx = ((k * 220 - (o.off || 0)) % 1100 + 1100) % 1100 - 520; line([[xx, 40], [xx + 110, 40]], C.cyan, 6); } ctx.restore();
  // tyre outline: rim flanges -> sidewalls -> tread
  const sw = 275 + 25 * b;
  const path = () => { ctx.beginPath(); ctx.moveTo(-205, -330);
    ctx.bezierCurveTo(-sw, -320, -sw - 10, -150, -238 + 8 * b, -40 + cy);
    ctx.quadraticCurveTo(-232, cy, -200, cy + 2 * (1 - b));
    ctx.quadraticCurveTo(0, -cy, 200, cy + 2 * (1 - b));
    ctx.quadraticCurveTo(232, cy, 238 - 8 * b, -40 + cy);
    ctx.bezierCurveTo(sw + 10, -150, sw, -320, 205, -330); ctx.closePath(); };
  ctx.save(); ctx.beginPath(); ctx.rect(-600, -600, 1200, 600); ctx.clip();
  path(); ctx.fillStyle = C.xnavy; ctx.fill();
  ctx.save(); path(); ctx.clip(); ctx.fillStyle = 'rgba(79,209,232,0.16)'; ctx.fillRect(-400, -440, 800, 440);
  // tread band (thicker rubber at the bottom) with grooves
  ctx.fillStyle = o.hl === 'tread' ? 'rgba(255,212,59,0.45)' : 'rgba(79,209,232,0.28)';
  ctx.beginPath(); ctx.moveTo(-300, cy - 60); ctx.quadraticCurveTo(0, -cy - 60 - 0 * b, 300, cy - 60); ctx.lineTo(300, 10); ctx.lineTo(-300, 10); ctx.closePath(); ctx.fill();
  for (const gx of [-130, -45, 45, 130]) { const gy = cy + (1 - (gx / 200) ** 2) * (-2 * cy) * 0.5 - 0; line([[gx, gy - 8 - (-cy) * (1 - (gx / 200) ** 2) * 0.0], [gx, gy - 44]], C.xnavy, 14); }
  if (o.wear > 0) { ctx.save(); ctx.globalAlpha = clamp(o.wear); ctx.fillStyle = C.red; ctx.beginPath(); ctx.ellipse(0, 0, 95, 46, 0, Math.PI, TAU); ctx.fill(); ctx.restore(); }
  ctx.restore();
  path(); ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.strokeStyle = o.hl === 'side' ? C.yellow : C.cyan; ctx.stroke();
  ctx.restore();
  // rim (channel) + axle
  ctx.beginPath(); ctx.moveTo(-240, -345); ctx.lineTo(-205, -330); ctx.lineTo(-195, -400); ctx.lineTo(-80, -400); ctx.lineTo(-70, -360); ctx.lineTo(70, -360); ctx.lineTo(80, -400); ctx.lineTo(195, -400); ctx.lineTo(205, -330); ctx.lineTo(240, -345);
  ctx.lineWidth = 12; ctx.strokeStyle = '#C9CED8'; ctx.lineJoin = 'round'; ctx.stroke();
  line([[0, -400], [0, -520]], '#C9CED8', 14);
  // air pressure arrows inside
  const air = clamp(o.air || 0);
  if (air > 0) { ctx.save(); ctx.globalAlpha = air;
    const pulse = 1 + 0.12 * Math.sin(t * 6);
    for (const [ax, ay, ang] of [[-150, -200, Math.PI], [150, -200, 0], [0, -110, Math.PI / 2], [-110, -110, Math.PI * 0.75], [110, -110, Math.PI * 0.25]]) {
      ctx.save(); ctx.translate(ax, ay); ctx.rotate(ang); ctx.scale(pulse * (0.8 + 0.4 * b), pulse * (0.8 + 0.4 * b));
      line([[-34, 0], [22, 0]], C.yellow, 12); ctx.beginPath(); ctx.moveTo(44, 0); ctx.lineTo(14, -22); ctx.lineTo(14, 22); ctx.closePath(); ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore(); }
    ctx.restore(); }
  // contact patch on the road
  const red = b > 0.5;
  line([[-cw, 0], [cw, 0]], o.hl === 'contact' || o.bracket ? (red ? C.red : C.yellow) : C.cyan, o.hl === 'contact' ? 16 : 10);
  if (o.bracket) { const col = red ? C.red : C.yellow;
    line([[-cw, 70], [cw, 70]], col, 10); line([[-cw, 48], [-cw, 92]], col, 10); line([[cw, 48], [cw, 92]], col, 10); }
  ctx.restore();
  return { contact: [x, y], tread: [x, y - 40 * s], side: [x - (sw + 5) * s, y - 200 * s], inside: [x, y - 220 * s], rim: [x + 200 * s, y - 400 * s], w: cw * s };
}
/** tread seen from above: a strip of tyre with grooves; wear 0..1 rubs the CENTRE flat (red), edgeWear 0..1 rubs the shoulders. ~520 x 820 at s 1 */
export function treadTop(x, y, s, wear = 0, edgeWear = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-260, -410, 520, 820, 60); ctx.fillStyle = CC.tire; ctx.fill();
  rr(-260, -410, 60, 820, [60, 0, 0, 60]); ctx.fillStyle = '#15171C'; ctx.fill();
  for (let r = 0; r < 9; r++) { const yy = -380 + r * 92;
    for (const bx of [-215, -105, 5, 115]) { rr(bx, yy, 100, 70, 14); ctx.fillStyle = '#34383F'; ctx.fill(); } }
  for (const gx of [-115, -5, 105]) { ctx.fillStyle = '#0E1014'; ctx.fillRect(gx, -410, 12, 820); }
  if (wear > 0) { ctx.save(); ctx.globalAlpha = clamp(wear); rr(-120, -410, 240, 820, 30); ctx.fillStyle = '#4A4F58'; ctx.fill();
    ctx.globalAlpha = clamp(wear) * 0.55; rr(-120, -410, 240, 820, 30); ctx.fillStyle = C.red; ctx.fill(); ctx.restore(); }
  ctx.restore();
}


// ═════════════ GEAR LEVER & SHIFT FORK (added for "Stop Resting Your Hand on the Gear Lever") ═════════════
export const GL = { boot: '#1F232C', bootFold: '#2A2F3A', stick: '#8E939E', stickHi: '#C9CED8', knob: '#23262E', knobHi: '#3A404D', mark: '#8E939E',
  dash: '#2A2F3A', dashTop: '#3A404D', console: '#23262E', seat: '#3A404D', seatShade: '#2F3542' };
/** manual gear stick seen from behind the driver (~300 x 640 at s 1). origin = base of the leather boot.
 *  o = { lean (rad, pivots at the base), hl 0..1 yellow ring round the knob, red 0..1 knob ring red, wob (px knob shake) }.
 *  Returns the knob centre { x, y } in screen coords. */
export function gearStick(x, y, s, o = {}) {
  const lean = o.lean || 0, L = 430;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // boot (gaiter)
  ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(-120, -90, -40 + Math.sin(lean) * 60, -150); ctx.lineTo(40 + Math.sin(lean) * 60, -150); ctx.quadraticCurveTo(120, -90, 150, 0); ctx.closePath();
  ctx.fillStyle = GL.boot; ctx.fill();
  for (let k = 0; k < 3; k++) { const yy = -30 - k * 40, w = 120 - k * 28; line([[-w + Math.sin(lean) * k * 20, yy], [w + Math.sin(lean) * k * 20, yy - 6]], GL.bootFold, 10); }
  rr(-170, -6, 340, 26, 12); ctx.fillStyle = '#3A404D'; ctx.fill();
  // stick
  ctx.save(); ctx.translate(0, -40); ctx.rotate(lean);
  rr(-17, -L, 34, L - 100, 17); ctx.fillStyle = GL.stick; ctx.fill(); rr(-17, -L, 12, L - 100, [17, 0, 0, 17]); ctx.fillStyle = GL.stickHi; ctx.fill();
  const kx = (o.wob || 0), ky = -L;
  ctx.restore();
  const kp = [Math.sin(lean) * L + (o.wob || 0), -40 - Math.cos(lean) * L];
  // knob
  if (o.hl > 0) { ctx.save(); ctx.globalAlpha = clamp(o.hl); ctx.beginPath(); ctx.arc(kp[0], kp[1], 128, 0, TAU); ctx.lineWidth = 16; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
  if (o.red > 0) { ctx.save(); ctx.globalAlpha = clamp(o.red); ctx.beginPath(); ctx.arc(kp[0], kp[1], 128, 0, TAU); ctx.lineWidth = 16; ctx.strokeStyle = C.red; ctx.stroke(); ctx.restore(); }
  ell(kp[0] + 8, kp[1] + 14, 100, 92, 'rgba(0,0,0,0.3)');
  ell(kp[0], kp[1], 100, 92, GL.knob); ell(kp[0] - 26, kp[1] - 30, 44, 30, GL.knobHi, -0.4);
  // H pattern engraved on top
  ctx.save(); ctx.translate(kp[0], kp[1] + 4); ctx.strokeStyle = GL.mark; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); for (const gx of [-36, 0, 36]) { ctx.moveTo(gx, -32); ctx.lineTo(gx, 32); } ctx.moveTo(-36, 0); ctx.lineTo(36, 0); ctx.stroke();
  ctx.restore();
  ctx.restore();
  return { x: x + kp[0] * s, y: y + kp[1] * s };
}
/** driver's LEFT hand resting on top of a gear knob (India = right-hand drive, arm comes in from the lower right).
 *  (kx, ky) = knob centre (gearStick's return), k 0..1 = how far the hand has come down onto the knob (0 = off-frame up-right),
 *  press 0..1 squashes the palm a little (weight). */
export function restHand(kx, ky, s, k = 1, press = 0) {
  if (k <= 0) return;
  const off = (1 - clamp(k)) * 520;
  ctx.save(); ctx.translate(kx + off * 0.9, ky - off * 0.35); ctx.scale(s, s);
  // forearm + sleeve to the lower right
  line([[70, 10], [520, 360]], C.skinShade, 120); line([[60, -4], [500, 340]], C.skin, 116);
  line([[300, 180], [760, 560]], C.shirt, 170); line([[330, 150], [790, 530]], C.shirtShade, 60);
  // palm over the knob
  const sq = 1 - press * 0.08;
  ctx.save(); ctx.scale(1, sq);
  ell(10, -48, 126, 84, C.skin); ell(30, -20, 110, 52, C.skinShade);
  ell(10, -60, 112, 66, C.skin);
  // fingers draped down the far (left) side
  for (let i = 0; i < 4; i++) { const fx = -120 + i * 14, fy = -70 + i * 30; ctx.save(); ctx.translate(fx, fy); ctx.rotate(0.35 + i * 0.12);
    rr(-24, -20, 48, 104 - i * 10, 24); ctx.fillStyle = C.skin; ctx.fill(); rr(-24, 50 - i * 10, 48, 34, 20); ctx.fillStyle = C.skinShade; ctx.globalAlpha = 0.5; ctx.fill(); ctx.globalAlpha = 1; ctx.restore(); }
  // thumb on the near side
  ctx.save(); ctx.translate(40, 20); ctx.rotate(-0.5); rr(-22, -10, 44, 96, 22); ctx.fillStyle = C.skinShade; ctx.fill(); ctx.restore();
  ell(-10, -84, 70, 22, '#F3D2BE');
  ctx.restore();
  ctx.restore();
}
/** cabin seen from behind the driver (right-hand drive): windscreen with the road scrolling (speed px/s, 0 = parked),
 *  dashboard, steering wheel on the right (wheel rot), right hand on the wheel, centre console. Returns { stick: [x, y] } base. */
export function cabin(t, o = {}) {
  const sp = o.speed ?? 300, wr = o.wheel || 0;
  fillAll(GL.dash);
  // windscreen
  ctx.save(); ctx.beginPath(); ctx.moveTo(-40, 520); ctx.lineTo(80, 120); ctx.lineTo(1000, 120); ctx.lineTo(1120, 520); ctx.closePath(); ctx.clip();
  ctx.fillStyle = C.sky; ctx.fillRect(-300, 0, W + 600, 600);
  ctx.fillStyle = '#DDE3C8'; ctx.fillRect(-300, 360, W + 600, 60); ctx.fillStyle = '#CFDCE3'; ctx.fillRect(120, 300, 130, 80); ctx.fillRect(760, 280, 160, 100);
  ctx.beginPath(); ctx.moveTo(380, 410); ctx.lineTo(700, 410); ctx.lineTo(1100, 560); ctx.lineTo(-20, 560); ctx.closePath(); ctx.fillStyle = CC.road; ctx.fill();
  ctx.fillStyle = CC.roadLine; for (let k = 0; k < 5; k++) { const q = ((k / 5 + t * sp / 1500) % 1), yy = 410 + q * q * 150, w = 6 + q * 18; rr(540 - w / 2, yy, w, 6 + q * 22, 3); ctx.fill(); }
  ctx.restore();
  line([[80, 120], [-40, 520]], '#1F232C', 40); line([[1000, 120], [1120, 520]], '#1F232C', 40); ctx.fillStyle = '#1F232C'; ctx.fillRect(-300, 80, W + 600, 50);
  rr(470, 132, 140, 40, 12); ctx.fillStyle = '#3A404D'; ctx.fill();
  // dashboard
  ctx.beginPath(); ctx.moveTo(-300, 500); ctx.quadraticCurveTo(540, 440, 1380, 500); ctx.lineTo(1380, 760); ctx.lineTo(-300, 760); ctx.closePath(); ctx.fillStyle = GL.dashTop; ctx.fill();
  rr(-300, 640, W + 600, 130, 0); ctx.fillStyle = GL.dash; ctx.fill();
  rr(330, 600, 260, 120, 20); ctx.fillStyle = '#1F232C'; ctx.fill(); for (let k = 0; k < 3; k++) { rr(352 + k * 80, 624, 56, 72, 12); ctx.fillStyle = '#3A404D'; ctx.fill(); }
  // centre console + seats
  ctx.beginPath(); ctx.moveTo(260, 760); ctx.lineTo(560, 760); ctx.lineTo(640, 1920); ctx.lineTo(160, 1920); ctx.closePath(); ctx.fillStyle = GL.console; ctx.fill();
  rr(-300, 1240, 420, 900, 80); ctx.fillStyle = GL.seat; ctx.fill(); rr(700, 1180, 700, 900, 90); ctx.fillStyle = GL.seat; ctx.fill(); rr(700, 1180, 80, 900, [90, 0, 0, 90]); ctx.fillStyle = GL.seatShade; ctx.fill();
  // steering wheel + right hand
  steerWheel(820, 820, 1.05, wr);
  if (o.rightHand !== false) { const a = wr - 0.15, hx = 820 + Math.cos(a) * 189, hy = 820 + Math.sin(a) * 189;
    line([[hx + 40, hy + 60], [hx + 260, hy + 560]], C.shirt, 150); ell(hx, hy, 58, 74, C.skin); ell(hx + 10, hy + 24, 50, 40, C.skinShade); }
  return { stick: [410, 1120] };
}
/** x-ray cutaway of a manual gearbox selector (origin = centre of the sliding collar on the shaft; ~1120 x 1130 at s 1).
 *  From the top: gear knob + lever through the cabin floor (pivot ball) → shift rail → selector fork whose pad sits in the
 *  groove of the collar (synchro sleeve) → collar between two gears on the spinning shaft.
 *  o = { spin: shaft clock (rad-ish, scroll), slide -1..1 (collar shifts left/right gear, lever leans the opposite way),
 *        press 0..1 (hand weight: red arrow on the knob, pad pushed against the spinning groove wall: red rub glow + flecks),
 *        wear 0..1 (pad + groove wall eaten, red), hl 'lever'|'fork'|'groove'|'collar'|'shaft'|'gears', engage 0..1 dog teeth yellow }
 *  Returns screen points { knob, pivot, rail, fork, pad, groove, collar, shaft, gearL, gearR }. */
export function shiftX(x, y, s, t, o = {}) {
  const sl = clamp(o.slide || 0, -1, 1), dx = sl * 78, press = clamp(o.press || 0), wear = clamp(o.wear || 0), hl = o.hl || '', sp = o.spin ?? t * 3;
  const H1 = (on) => (on ? C.yellow : C.cyan);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const stripes = (x0, y0, w, h, phase, col, a = 0.5) => { ctx.save(); rr(x0, y0, w, h, 10); ctx.clip(); ctx.globalAlpha = a; ctx.fillStyle = col;
    for (let k = -1; k < 8; k++) { const yy = y0 + ((k * (h / 6) + phase * 60) % h + h) % h - h / 6; ctx.fillRect(x0, yy, w, h / 14); } ctx.restore(); };
  const box = (bx, by, bw, bh, r, on, lw = 8) => { rr(bx, by, bw, bh, r); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = on ? lw + 4 : lw; ctx.strokeStyle = H1(on); ctx.stroke(); };
  // housing + floor
  rr(-560, -300, 1120, 600, 40); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.55; ctx.stroke(); ctx.globalAlpha = 1;
  line([[-560, -360], [560, -360]], C.cyan, 6);
  ctx.save(); ctx.globalAlpha = 0.35; for (let k = 0; k < 12; k++) line([[-540 + k * 95, -360], [-510 + k * 95, -390]], C.cyan, 4); ctx.restore();
  // shaft (spins: stripes)
  box(-540, -30, 1080, 60, 14, hl === 'shaft', 7); stripes(-540, -30, 1080, 60, sp, C.cyan, 0.35);
  // gears left / right (teeth up and down), dog-teeth facing the collar
  const gear = (gx, side) => { const on = hl === 'gears'; ctx.save(); ctx.translate(gx, 0);
    box(-85, -200, 170, 400, 24, on); stripes(-85, -200, 170, 400, sp * 0.8, C.cyan, 0.3);
    ctx.fillStyle = on ? C.yellow : C.cyan; for (let k = 0; k < 5; k++) { ctx.fillRect(-75 + k * 34, -222, 20, 24); ctx.fillRect(-75 + k * 34, 198, 20, 24); }
    const eg = clamp(o.engage || 0) * (Math.sign(sl) === -side ? 1 : 0); ctx.fillStyle = eg > 0.5 ? C.yellow : C.cyan;
    for (const yy of [-110, -50, 40, 100]) ctx.fillRect(side > 0 ? -105 : 85, yy - 12, 20, 24);
    ctx.restore(); };
  gear(-250, 1); gear(250, -1);
  // collar (sleeve) with a groove at the top + bottom
  const cx = dx, gw = 46, gd = 46, cw = 160, ch = 120;
  const colOn = hl === 'collar';
  ctx.save(); ctx.translate(cx, 0);
  ctx.beginPath(); ctx.moveTo(-cw / 2, -ch); ctx.lineTo(-gw / 2, -ch); ctx.lineTo(-gw / 2, -ch + gd); ctx.lineTo(gw / 2, -ch + gd); ctx.lineTo(gw / 2, -ch); ctx.lineTo(cw / 2, -ch);
  ctx.lineTo(cw / 2, ch); ctx.lineTo(gw / 2, ch); ctx.lineTo(gw / 2, ch - gd); ctx.lineTo(-gw / 2, ch - gd); ctx.lineTo(-gw / 2, ch); ctx.lineTo(-cw / 2, ch); ctx.closePath();
  ctx.fillStyle = C.xnavy; ctx.fill(); ctx.save(); ctx.clip(); ctx.globalAlpha = 0.45; ctx.fillStyle = C.cyan; for (let k = -1; k < 8; k++) { const yy = -ch + ((k * 40 + sp * 60) % 240 + 240) % 240 - 40; ctx.fillRect(-cw / 2, yy, cw, 14); } ctx.restore();
  ctx.lineWidth = colOn ? 12 : 8; ctx.strokeStyle = H1(colOn); ctx.stroke();
  // dog teeth on the collar ends
  ctx.fillStyle = clamp(o.engage || 0) > 0.5 ? C.yellow : C.cyan; for (const yy of [-80, -20, 30, 90]) { ctx.fillRect(-cw / 2 - 18, yy - 10, 18, 20); ctx.fillRect(cw / 2, yy - 10, 18, 20); }
  // groove highlight / wear on its right wall
  if (hl === 'groove') { rr(-gw / 2 - 14, -ch - 14, gw + 28, gd + 28, 10); ctx.lineWidth = 10; ctx.strokeStyle = C.yellow; ctx.stroke(); }
  if (wear > 0) { ctx.save(); ctx.globalAlpha = wear; ctx.fillStyle = C.red; ctx.fillRect(gw / 2 - 4, -ch, 10 + wear * 10, gd); ctx.restore(); }
  ctx.restore();
  // rail + fork + pad
  const lean = -sl * 0.2, pivY = -360, Lu = 460, Ld = 90;
  const railY = -260, railX = Math.sin(-lean) * Ld + dx * 0;
  const fx = dx;
  box(-500 + dx, railY - 20, 1000, 40, 14, hl === 'rail', 6);
  const fOn = hl === 'fork';
  const padShift = press * 9; // pad pushed into the right wall
  ctx.beginPath(); ctx.moveTo(fx - 36, railY - 30); ctx.lineTo(fx + 36, railY - 30); ctx.lineTo(fx + 30, -ch - 20); ctx.lineTo(fx - 30, -ch - 20); ctx.closePath();
  ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = fOn ? 12 : 8; ctx.strokeStyle = H1(fOn); ctx.stroke();
  // fork prongs hugging the collar (outline, behind)
  ctx.save(); ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc(fx, 0, ch + 30, -Math.PI * 0.78, -Math.PI * 0.22); ctx.lineWidth = 10; ctx.strokeStyle = H1(fOn); ctx.stroke(); ctx.restore();
  const pw = (gw - 14) * (1 - wear * 0.45), ph = gd + 4;
  const pdx = fx + padShift - wear * 6;
  rr(pdx - pw / 2, -ch - 20, pw, ph + 10, 6); ctx.fillStyle = wear > 0.2 ? C.red : (fOn ? C.yellow : C.cyan); ctx.fill();
  // rub glow + flecks
  if (press > 0) { const gx = fx + gw / 2, gy = -ch + gd / 2; ctx.save(); ctx.globalAlpha = press * (0.55 + 0.25 * Math.sin(t * 30)); circle(gx, gy, 34, C.red); ctx.restore();
    ctx.save(); for (let i = 0; i < 14; i++) { const q = (t * 1.6 + rnd(i)) % 1; ctx.globalAlpha = press * (1 - q);
      circle(gx + 10 + q * (40 + rnd(i + 3) * 140), gy - 10 - q * (60 + rnd(i + 5) * 120) + q * q * 120, 5 + rnd(i + 1) * 5, rnd(i + 2) > 0.5 ? C.yellow : C.red); } ctx.restore(); }
  // lever: pivot ball in the floor, knob up top
  const lOn = hl === 'lever';
  const top = [Math.sin(lean) * Lu, pivY - Math.cos(lean) * Lu], bot = [-Math.sin(lean) * Ld + dx * 0.0, pivY + Math.cos(lean) * Ld];
  line([top, [bot[0] + dx * 0.0, bot[1]]], H1(lOn), 26); line([[bot[0], bot[1]], [fx, railY]], H1(lOn), 14);
  circle(0, pivY, 42, C.xnavy); ctx.beginPath(); ctx.arc(0, pivY, 42, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = H1(lOn); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(top[0], top[1], 84, 74, 0, 0, TAU); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = lOn ? 12 : 9; ctx.strokeStyle = H1(lOn); ctx.stroke();
  if (press > 0) { ctx.save(); ctx.globalAlpha = press; ctx.translate(top[0], top[1] - 150 - 10 * Math.sin(t * 6)); ctx.beginPath();
    ctx.moveTo(-26, -90); ctx.lineTo(26, -90); ctx.lineTo(26, -10); ctx.lineTo(60, -10); ctx.lineTo(0, 50); ctx.lineTo(-60, -10); ctx.lineTo(-26, -10); ctx.closePath(); ctx.fillStyle = C.red; ctx.fill(); ctx.restore(); }
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { knob: P(top[0], top[1]), pivot: P(0, pivY), rail: P(fx + 300, railY), fork: P(fx, (railY - ch) / 2 - 10), pad: P(pdx, -ch + gd / 2),
    groove: P(cx, -ch + gd / 2), collar: P(cx, ch - 30), shaft: P(420, 0), gearL: P(-250, 200), gearR: P(250, 200) };
}
/** x-ray macro of the fork pad inside the collar groove (fills the frame). The groove walls slide past (the collar spinning),
 *  press pushes the pad onto the right wall: red rub glow + flecks; wear 0..1 eats the pad (red) and cuts a notch in the wall.
 *  Returns { pad, wall } screen points. */
export function forkMacro(t, o = {}) {
  const press = clamp(o.press ?? 1), wear = clamp(o.wear || 0), sp = o.spin ?? t;
  fillAll(C.navy);
  const gx0 = 300, gx1 = 780, gyTop = 760, gyBot = 1180;
  // collar body (two walls + floor), surface lines scroll down = spinning
  const wall = (x0, w) => { rr(x0, gyTop - 40, w, 1000, 20); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
    ctx.save(); rr(x0, gyTop - 40, w, 1000, 20); ctx.clip(); ctx.globalAlpha = 0.4; ctx.fillStyle = C.cyan; for (let k = -1; k < 12; k++) { const yy = gyTop - 40 + ((k * 110 + sp * 520) % 1210 + 1210) % 1210 - 110; ctx.fillRect(x0, yy, w, 30); } ctx.restore(); };
  wall(-300, gx0 + 300); wall(gx1, W + 300 - gx1);
  rr(gx0, gyBot, gx1 - gx0, 800, 0); ctx.fillStyle = C.xnavy; ctx.fill(); line([[gx0, gyBot], [gx1, gyBot]], C.cyan, 10);
  // wear notch on the right wall
  if (wear > 0) { ctx.save(); ctx.beginPath(); ctx.moveTo(gx1, 830); ctx.lineTo(gx1 + 70 * wear, 880); ctx.lineTo(gx1 + 70 * wear, 1060); ctx.lineTo(gx1, 1110); ctx.closePath(); ctx.fillStyle = C.navy; ctx.fill();
    ctx.lineWidth = 10; ctx.strokeStyle = C.red; ctx.stroke(); ctx.restore(); }
  // fork arm from above + pad
  const pr = press * 30 + wear * 60, padW = 300 * (1 - wear * 0.35);
  const px1 = gx1 - 6 + wear * 60, px0 = px1 - padW, amx = px1 - 150;
  rr(amx - 110, 160, 220, 690, 30); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
  rr(px0, 820, padW, 300, 24); ctx.fillStyle = wear > 0.15 ? C.red : C.cyan; ctx.globalAlpha = 0.9; ctx.fill(); ctx.globalAlpha = 1;
  if (wear > 0) { ctx.save(); ctx.globalAlpha = 1 - wear * 0.5; rr(px0, 820, padW * (1 - wear), 300, 24); ctx.fillStyle = C.cyan; ctx.fill(); ctx.restore(); }
  // contact glow + flecks
  if (press > 0) { ctx.save(); ctx.globalAlpha = press * (0.5 + 0.3 * Math.sin(t * 28)); rr(px1 - 30, 830, 80, 280, 30); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
    ctx.save(); for (let i = 0; i < 26; i++) { const q = (t * 1.3 + rnd(i)) % 1; ctx.globalAlpha = press * (1 - q);
      circle(px1 - 20 - q * (60 + rnd(i + 4) * 260), 1100 + q * (40 + rnd(i + 2) * 60) - (rnd(i + 7)) * 260, 7 + rnd(i + 1) * 7, rnd(i + 3) > 0.5 ? C.yellow : C.red); } ctx.restore();
    ctx.save(); ctx.strokeStyle = C.white; ctx.lineWidth = 8; ctx.globalAlpha = press * 0.8;
    for (let k = 0; k < 3; k++) { const yy = ((t * 700 + k * 120) % 360) + 800; ctx.beginPath(); ctx.moveTo(gx1 + 40, yy); ctx.lineTo(gx1 + 40, yy + 60); ctx.stroke(); } ctx.restore(); }
  return { pad: [px0 + padW / 2, 960], wall: [gx1 + 40, 960], fork: [amx, 400] };
}
/** steering wheel (driver's view) with both hands on it at about quarter to three; rot turns wheel + hands. hl = yellow rings on the hands */
export function wheelHands(x, y, s, rot = 0, hl = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sd of [-1, 1]) { const a = rot + (sd < 0 ? Math.PI + 0.25 : -0.25), hx = Math.cos(a) * 180, hy = Math.sin(a) * 180;
    line([[hx + sd * 30, hy + 60], [hx + sd * 200, hy + 640]], C.shirt, 150); line([[hx + sd * 70, hy + 80], [hx + sd * 230, hy + 640]], C.shirtShade, 46); }
  ctx.restore();
  steerWheel(x, y, s, rot);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sd of [-1, 1]) { const a = rot + (sd < 0 ? Math.PI + 0.25 : -0.25), hx = Math.cos(a) * 180, hy = Math.sin(a) * 180;
    ell(hx, hy, 62, 78, C.skin, a); ell(hx + sd * 8, hy + 22, 52, 40, C.skinShade, a);
    for (let k = 0; k < 3; k++) line([[hx - 30 * sd, hy - 30 + k * 26], [hx + 4 * sd, hy - 30 + k * 26]], C.skinShade, 6);
    if (hl > 0) { ctx.save(); ctx.globalAlpha = clamp(hl); ctx.beginPath(); ctx.arc(hx, hy, 110, 0, TAU); ctx.lineWidth = 14; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); } }
  ctx.restore();
}

// ═════════════ FUEL FLAP ARROW (added for "The Tiny Arrow Next to Your Fuel Gauge") ═════════════
export const FG = { panel: '#1F232C', rim: '#3A404D', face: '#151820', mark: '#B8BCC6', icon: '#F4F1EA', needle: '#E8833A', dash: '#2A2F3A' };
/** dashboard fuel-pump symbol (~170 x 170 at s 1), origin = centre. o = { hose 'left'|'right' (side the hose is drawn on), col, hoseHl 0..1 (hose turns yellow) } */
export function pumpIcon(x, y, s, o = {}) {
  const col = o.col || FG.icon, sd = o.hose === 'left' ? -1 : 1, hc = (o.hoseHl || 0) > 0.5 ? C.yellow : col;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-48, -80, 96, 150, 12); ctx.fillStyle = col; ctx.fill();
  rr(-34, -64, 68, 44, 6); ctx.fillStyle = FG.face; ctx.fill();
  rr(-66, 66, 132, 18, 6); ctx.fillStyle = col; ctx.fill();
  line([[sd * 48, -44], [sd * 70, -44], [sd * 84, -26], [sd * 84, 34], [sd * 70, 48], [sd * 58, 34], [sd * 58, 0]], hc, 12);
  rr(sd > 0 ? 62 : -90, -64, 28, 26, 6); ctx.fillStyle = hc; ctx.fill();
  ctx.restore();
  return [x + sd * 80 * s, y];
}
/** filler-side triangle beside the pump symbol: dir -1 = points left, +1 = right. col, hl 0..1 = yellow ring */
export function fuelArrow(x, y, s, dir = -1, col = FG.icon, hl = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (hl > 0) { ctx.save(); ctx.globalAlpha = clamp(hl); ctx.beginPath(); ctx.arc(0, 0, 74, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
  ctx.beginPath(); ctx.moveTo(dir * 40, 0); ctx.lineTo(-dir * 26, -34); ctx.lineTo(-dir * 26, 34); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  ctx.restore();
}
/** big fuel gauge (~760 x 760 at s 1), origin = needle pivot. Face reaches y -360..+440 local.
 *  o = { level 0..1 (needle), dir -1|1 (filler arrow), hose 'left'|'right', hl 'arrow'|'icon'|'gauge' (0..1 via hlA), hoseHl, arrowYellow 0..1 }.
 *  Returns { arrow, icon, hose, tip, top } screen points. */
export function fuelGauge(x, y, s, o = {}) {
  const dir = o.dir ?? -1, hlA = o.hlA ?? 1, a0 = Math.PI + 0.45, a1 = TAU - 0.45, R = 300;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 40, 400, FG.rim); circle(0, 40, 380, FG.face);
  if (o.hl === 'gauge') { ctx.save(); ctx.globalAlpha = clamp(hlA); ctx.beginPath(); ctx.arc(0, 40, 410, 0, TAU); ctx.lineWidth = 18; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
  ctx.beginPath(); ctx.arc(0, 0, R, a0, a0 + 0.32); ctx.lineWidth = 22; ctx.strokeStyle = C.red; ctx.stroke();
  for (let k = 0; k <= 8; k++) { const a = lerp(a0, a1, k / 8), big = k % 4 === 0, r0 = big ? R - 50 : R - 30;
    line([[Math.cos(a) * r0, Math.sin(a) * r0], [Math.cos(a) * (R + 10), Math.sin(a) * (R + 10)]], FG.mark, big ? 14 : 8); }
  ctx.font = '900 64px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = FG.mark;
  ctx.fillText('E', Math.cos(a0) * 200, Math.sin(a0) * 200 + 10); ctx.fillText('F', Math.cos(a1) * 200, Math.sin(a1) * 200 + 10);
  ctx.font = '900 44px Inter'; ctx.fillText('1/2', 0, -190);
  const na = lerp(a0, a1, clamp(o.level ?? 0.7));
  line([[-Math.cos(na) * 40, -Math.sin(na) * 40], [Math.cos(na) * (R - 24), Math.sin(na) * (R - 24)]], FG.needle, 16);
  circle(0, 0, 34, FG.rim); circle(0, 0, 16, '#555B68');
  const iy = 200;
  if (o.hl === 'icon') { ctx.save(); ctx.globalAlpha = clamp(hlA); ctx.beginPath(); ctx.arc(0, iy, 132, 0, TAU); ctx.lineWidth = 14; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); }
  pumpIcon(0, iy, 0.95, { hose: o.hose || 'right', hoseHl: o.hoseHl || 0 });
  const ay = (o.arrowYellow || 0) > 0.5 ? C.yellow : FG.icon;
  fuelArrow(dir * 175, iy, 1, dir, ay, o.hl === 'arrow' ? hlA : 0);
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { arrow: P(dir * 175, iy), icon: P(0, iy), hose: P((o.hose === 'left' ? -1 : 1) * 80, iy), tip: P(Math.cos(na) * (R - 24), Math.sin(na) * (R - 24)), top: P(0, -360) };
}
/** full-frame dashboard with one big fuel gauge (pivot at 540, 760). o = fuelGauge options. Returns fuelGauge points. */
export function fuelDash(t, o = {}) {
  fillAll(FG.dash);
  rr(30, 250, 1020, 1060, 120); ctx.fillStyle = FG.panel; ctx.fill(); rr(30, 250, 1020, 50, [120, 120, 0, 0]); ctx.fillStyle = FG.rim; ctx.fill();
  return fuelGauge(540, 760, 1, o);
}
/** top-down fuel-station forecourt: concrete with seams, pump island down the middle (x 540, 150 wide) with two dispensers
 *  (y 470 and 1010, hose points returned), faint lane arrows. Cars in the lanes: left x ~330, right x ~750 (carTop s 0.75). */
export function forecourtTop(t) {
  fillAll(FS.floor);
  ctx.fillStyle = FS.floorShade; for (let k = -1; k < 9; k++) ctx.fillRect(-300, k * 260 + 60, W + 600, 6);
  ctx.fillRect(130, -300, 6, H + 600); ctx.fillRect(944, -300, 6, H + 600);
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  for (const lx of [330, 750]) for (const ly of [300, 1500]) { ctx.beginPath(); ctx.moveTo(lx, ly - 70); ctx.lineTo(lx + 40, ly - 20); ctx.lineTo(lx + 14, ly - 20); ctx.lineTo(lx + 14, ly + 60); ctx.lineTo(lx - 14, ly + 60); ctx.lineTo(lx - 14, ly - 20); ctx.lineTo(lx - 40, ly - 20); ctx.closePath(); ctx.fill(); }
  rr(465, 120, 150, 1500, 30); ctx.fillStyle = FS.island; ctx.fill(); rr(465, 120, 150, 24, [30, 30, 0, 0]); ctx.fillStyle = FS.canopyShade; ctx.fill();
  const D = [470, 1010];
  for (const dy of D) { rr(485, dy - 90, 110, 180, 18); ctx.fillStyle = FS.petrol; ctx.fill(); rr(500, dy - 60, 80, 70, 10); ctx.fillStyle = FS.body; ctx.fill(); rr(500, dy - 60, 80, 22, [10, 10, 0, 0]); ctx.fillStyle = FS.screen; ctx.fill(); }
  return { left: [[485, D[0]], [485, D[1]]], right: [[595, D[0]], [595, D[1]]] };
}
/** fuel flap on a top-down V.carTop (same x, y, s, nose up, no rotation). side -1 = car's left, +1 = right. o = { open 0..1, hl 0..1 yellow ring, red 0..1 red ring }. Returns the flap point (screen). */
export function flapTop(x, y, s, side, o = {}) {
  const lx = side * 108, ly = 112;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const op = clamp(o.open || 0);
  rr(lx - 16, ly - 36, 32, 72, 10); ctx.fillStyle = op > 0 ? '#1F232C' : CC.blueShade; ctx.fill();
  if (op > 0) { circle(lx, ly, 10, '#555B68'); ctx.save(); ctx.translate(lx, ly - 36); ctx.rotate(-side * op * 1.1); rr(side > 0 ? 0 : -18, 0, 18, 72, 6); ctx.fillStyle = C.white; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = CC.blueShade; ctx.stroke(); ctx.restore(); }
  for (const [v, col] of [[o.hl || 0, C.yellow], [o.red || 0, C.red]]) if (v > 0) { ctx.save(); ctx.globalAlpha = clamp(v); ctx.beginPath(); ctx.arc(lx, ly, 72, 0, TAU); ctx.lineWidth = 14; ctx.strokeStyle = col; ctx.stroke(); ctx.restore(); }
  ctx.restore();
  return [x + lx * s, y + ly * s];
}
/** top-down fuel hose from (x0,y0) to the flap (x1,y1): dark line, nozzle block at the flap. col overrides (red = strained) */
export function hoseTop(x0, y0, x1, y1, k = 1, col = FS.grip, mid = null) {
  if (k <= 0) return; const m = mid || [(x0 + x1) / 2, (y0 + y1) / 2 + 40];
  const q = (u) => [(1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * m[0] + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * m[1] + u * u * y1];
  const pts = []; for (let i = 0; i <= 24; i++) pts.push(q(clamp(k) * i / 24)); line(pts, col, 18);
  const e = pts[pts.length - 1]; circle(e[0], e[1], 20, col === FS.grip ? FS.petrol : col);
}


// ═════════════ MORNING FUEL MYTH (added for "Filling Fuel in the Morning Won't Get You More") ═════════════
export const MF = { dawnSky: '#F6D9BE', dawnBand: '#F2C6A2', dawnSun: '#F7A94A', dawnSunHi: '#FBC879', soil: '#13283F', soil2: '#183150', soilDot: '#2C4A68',
  clockRim: '#1E2A44' };
/** flat sun: dawn = big low orange disc, else the yellow rayed sun */
export function sunDisc(x, y, s = 1, t = 0, dawn = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (!dawn) { ctx.save(); ctx.rotate(t * 0.3); ctx.strokeStyle = C.yellow; ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let k = 0; k < 10; k++) { ctx.rotate(TAU / 10); ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(0, -195 - 10 * Math.sin(t * 4 + k)); ctx.stroke(); } ctx.restore();
    circle(0, 0, 120, C.yellow); circle(-30, -30, 70, '#FFE58A'); }
  else { circle(0, 0, 150, MF.dawnSun); circle(-36, -36, 86, MF.dawnSunHi); }
  ctx.restore();
}
/** wall clock (real-world look), h 0..12 hours (fractional ok), ~460 px at s 1. label under it (e.g. '6 AM') */
export function clock(x, y, s, h, label = '', lsize = 64) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  circle(0, 0, 230, MF.clockRim); circle(0, 0, 196, C.white);
  for (let i = 0; i < 12; i++) { ctx.save(); ctx.rotate(i * TAU / 12); rr(-6, -186, 12, i % 3 === 0 ? 40 : 22, 6); ctx.fillStyle = MF.clockRim; ctx.fill(); ctx.restore(); }
  const ha = (h % 12) / 12 * TAU, ma = (h % 1) * TAU;
  ctx.save(); ctx.rotate(ha); rr(-11, -110, 22, 128, 11); ctx.fillStyle = C.ink; ctx.fill(); ctx.restore();
  ctx.save(); ctx.rotate(ma); rr(-7, -160, 14, 176, 7); ctx.fillStyle = C.ink; ctx.fill(); ctx.restore();
  circle(0, 0, 22, C.red);
  ctx.restore();
  if (label) bigText(label, x, y + 300 * s, lsize * s, C.white);
}
/** x-ray thermometer: cyan outline, yellow column (level 0..1), ~120 x 560 at s 1, origin = bulb centre. hl = yellow ring */
export function thermoX(x, y, s, level, hl = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  rr(-42, -470, 84, 470, 42); ctx.fillStyle = C.xnavy; ctx.fill(); circle(0, 0, 72, C.xnavy);
  rr(-42, -470, 84, 470, 42); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 72, 0, TAU); ctx.stroke();
  ctx.fillStyle = C.xnavy; ctx.fillRect(-32, -60, 64, 40);
  circle(0, 0, 56, C.yellow); const top = lerp(-40, -440, clamp(level)); rr(-20, top, 40, -top, 20); ctx.fillStyle = C.yellow; ctx.fill();
  for (let k = 0; k < 8; k++) line([[42, -420 + k * 50], [70, -420 + k * 50]], C.cyan, 6);
  if (hl > 0) { ctx.globalAlpha = clamp(hl); rr(-80, -510, 160, 620, 70); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.stroke(); }
  ctx.restore();
}
/** x-ray measuring cylinder with petrol: level 0..1 (yellow, alpha 0.75), marks every 0.1, ~300 x 900 at s 1, origin = bottom centre */
export function measureX(x, y, s, t, level = 0.6, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  const body = () => { ctx.beginPath(); ctx.moveTo(-130, -880); ctx.lineTo(-130, -20); ctx.quadraticCurveTo(-130, 0, -110, 0); ctx.lineTo(110, 0); ctx.quadraticCurveTo(130, 0, 130, -20); ctx.lineTo(130, -880); };
  body(); ctx.fillStyle = C.xnavy; ctx.fill();
  const top = lerp(0, -860, clamp(level));
  ctx.save(); body(); ctx.clip(); ctx.globalAlpha = 0.75; ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(-140, 10);
  for (let k = 0; k <= 14; k++) ctx.lineTo(-140 + k * 20, top + Math.sin(k * 0.8 + t * 4) * 4); ctx.lineTo(140, 10); ctx.closePath(); ctx.fill();
  if (o.dots) { ctx.globalAlpha = 0.9; for (let i = 0; i < 26; i++) { const q = rnd(i * 3.1); circle(-100 + rnd(i) * 200 + Math.sin(t * 3 * (o.jig || 1) + i) * 6 * (o.jig || 1), lerp(-20, top + 20, q), 9, '#C8AC38'); } }
  ctx.restore();
  body(); ctx.lineWidth = 12; ctx.strokeStyle = C.cyan; ctx.stroke();
  line([[-170, -880], [-130, -880]], C.cyan, 12); line([[130, -880], [170, -880]], C.cyan, 12);
  rr(-190, -12, 380, 30, 12); ctx.fillStyle = C.cyan; ctx.fill();
  for (let k = 1; k < 10; k++) line([[-130, -86 * k], [k % 5 === 0 ? -60 : -90, -86 * k]], C.cyan, 6);
  ctx.restore();
  return { top: [x, y + top * s], side: [x + 130 * s, y + top * s] };
}
/** x-ray '1 litre' box of fuel molecules: warm 0..1 spreads them out (fewer fit) and they jiggle more. n = molecules when cold.
 *  ~420 x 420 at s 1, origin = centre. label under the box. */
export function litreBox(x, y, s, t, o = {}) {
  const warm = clamp(o.warm || 0), n = o.n || 49;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-210, -210, 420, 420, 26); ctx.fillStyle = C.xnavy; ctx.fill();
  ctx.save(); rr(-204, -204, 408, 408, 22); ctx.clip();
  const cols = Math.round(lerp(7, 6, warm)), gap = 380 / cols, cnt = Math.min(n, cols * cols);
  for (let i = 0; i < cnt; i++) { const cx = -190 + gap * (i % cols + 0.5), cy = -190 + gap * (Math.floor(i / cols) + 0.5), j = lerp(2, 10, warm);
    circle(cx + Math.sin(t * lerp(3, 9, warm) + i * 1.7) * j, cy + Math.cos(t * lerp(3, 9, warm) + i * 2.3) * j, 19, C.yellow);
    circle(cx - 5 + Math.sin(t * lerp(3, 9, warm) + i * 1.7) * j, cy - 5 + Math.cos(t * lerp(3, 9, warm) + i * 2.3) * j, 7, '#FFE58A'); }
  ctx.restore();
  rr(-210, -210, 420, 420, 26); ctx.lineWidth = 12; ctx.strokeStyle = o.hl ? C.yellow : C.cyan; ctx.stroke();
  ctx.restore();
  if (o.label) { ctx.save(); ctx.font = `900 ${Math.round(58 * s)}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.cyan; ctx.fillText(o.label, x, y + 280 * s); ctx.restore(); }
}
/** x-ray dot grid of n dots (default 1000 = 40 x 25) in a w x h box at (x, y) top-left; k 0..1 reveals rows; one = alpha of the one yellow dot */
export function dotGrid(x, y, w, h, k = 1, one = 0, cols = 40, rows = 25) {
  const dx = w / cols, dy = h / rows, shown = Math.floor(clamp(k) * rows * cols);
  ctx.save(); ctx.globalAlpha = 0.85;
  for (let i = 0; i < shown; i++) circle(x + dx * (i % cols + 0.5), y + dy * (Math.floor(i / cols) + 0.5), Math.min(dx, dy) * 0.32, C.cyan);
  ctx.restore();
  if (one > 0) { const i = 0, px = x + dx * 0.5, py = y + dy * 0.5; ctx.save(); ctx.globalAlpha = clamp(one); circle(px, py, Math.min(dx, dy) * 0.5, C.yellow);
    ctx.beginPath(); ctx.arc(px, py, Math.min(dx, dy) * 1.4, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = C.yellow; ctx.stroke(); ctx.restore(); return [px, py]; }
  return [x, y];
}
/** x-ray forecourt cutaway (full frame, draw on K.xray): above ground (y < gy) cyan canopy + dispenser outline and a moving sun,
 *  below: soil bands, a buried petrol tank (yellow) with a fill pipe up to the dispenser.
 *  o = { gy 640, sun 0..1 (0 = dawn low left, 1 = afternoon high right; null = no sun), sunA, air (air thermometer level, null = none),
 *        fuel (tank thermometer level, null = none), hl 'ground'|'tank'|'pipe', flow 0..1 (yellow dots up the pipe), hlA }.
 *  Returns { tank, pipe, ground, sun, airT, fuelT, disp }. */
export function ugTankX(t, o = {}) {
  const gy = o.gy ?? 470, hlA = o.hlA ?? 1, ch = o.ch ?? 400, td = o.td ?? 400;
  // soil
  ctx.fillStyle = MF.soil; ctx.fillRect(-300, gy, W + 600, H);
  for (let b = 0; b < 4; b++) { ctx.fillStyle = b % 2 ? MF.soil : MF.soil2; ctx.fillRect(-300, gy + 40 + b * 230, W + 600, 230); }
  ctx.save(); ctx.globalAlpha = 0.6; for (let i = 0; i < 90; i++) circle(rnd(i) * 1180 - 50, gy + 30 + rnd(i + 50) * 1100, 5 + rnd(i + 9) * 6, MF.soilDot); ctx.restore();
  // ground line + concrete slab
  ctx.fillStyle = C.xnavy; ctx.fillRect(-300, gy - 6, W + 600, 46); line([[-300, gy - 6], [W + 300, gy - 6]], C.cyan, 10);
  if (o.hl === 'ground') { ctx.save(); ctx.globalAlpha = hlA * (0.7 + 0.3 * Math.sin(t * 6)); ctx.lineWidth = 12; ctx.strokeStyle = C.yellow; ctx.setLineDash([30, 20]); ctx.strokeRect(-20, gy + 50, W + 40, td + 190); ctx.restore(); }
  // canopy + pillar + dispenser outline
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  rr(-40, gy - ch, 860, 80, 10); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke();
  line([[90, gy - ch + 80], [90, gy - 6]], C.cyan, 12); line([[690, gy - ch + 80], [690, gy - 6]], C.cyan, 12);
  const dx = 390; rr(dx - 90, gy - 290, 180, 284, 16); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke();
  rr(dx - 60, gy - 255, 120, 70, 10); ctx.lineWidth = 6; ctx.stroke(); line([[dx + 90, gy - 170], [dx + 130, gy - 130], [dx + 130, gy - 60]], C.cyan, 8);
  // tank
  const ty = gy + td, tx = 540;
  const pipe = [[dx, gy - 6], [dx, ty - 150]];
  line(pipe, C.cyan, 34); line(pipe, C.xnavy, 18);
  if (o.flow > 0) { ctx.save(); ctx.globalAlpha = clamp(o.flow); for (let k = 0; k < 5; k++) { const q = (t * 0.8 + k / 5) % 1; circle(dx, lerp(ty - 150, gy, q), 7, C.yellow); } ctx.restore(); }
  rr(tx - 400, ty - 160, 800, 320, 160); ctx.fillStyle = C.xnavy; ctx.fill();
  ctx.save(); rr(tx - 392, ty - 152, 784, 304, 152); ctx.clip(); ctx.globalAlpha = 0.75; ctx.fillStyle = C.yellow; ctx.beginPath(); ctx.moveTo(tx - 410, ty + 170);
  for (let k = 0; k <= 41; k++) ctx.lineTo(tx - 410 + k * 20, ty - 70 + Math.sin(k * 0.6 + t * 2) * 5); ctx.lineTo(tx + 410, ty + 170); ctx.closePath(); ctx.fill(); ctx.restore();
  rr(tx - 400, ty - 160, 800, 320, 160); ctx.lineWidth = 12; ctx.strokeStyle = o.hl === 'tank' ? C.yellow : C.cyan; ctx.stroke();
  // sun on an arc
  let sun = null;
  if (o.sun != null && (o.sunA ?? 1) > 0) { const u = clamp(o.sun), sx = lerp(160, 900, u), sy = gy - lerp(90, ch - 110, Math.sin(u * Math.PI * 0.62));
    ctx.save(); ctx.globalAlpha = o.sunA ?? 1; sun = [sx, sy];
    ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, W + 600, gy - 6 + 300); ctx.clip();
    ctx.translate(sx, sy); ctx.rotate(t * 0.3); ctx.strokeStyle = C.yellow; ctx.lineWidth = 9; for (let k = 0; k < 10; k++) { ctx.rotate(TAU / 10); line([[0, -78], [0, -104]], C.yellow, 9); } ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(-300, -300, W + 600, gy - 6 + 300); ctx.clip(); circle(sx, sy, 62, C.yellow); circle(sx - 16, sy - 16, 34, '#FFE58A'); ctx.restore(); ctx.restore(); }
  let airT = null, fuelT = null;
  if (o.air != null) { airT = [900, gy - 80]; thermoX(900, gy - 90, 0.6, o.air); }
  if (o.fuel != null) { fuelT = [tx + 160, ty]; thermoX(tx + 220, ty + 90, 0.42, o.fuel, o.fuelHl || 0); }
  return { tank: [tx - 200, ty], pipe: [dx, (gy + ty - 150) / 2], ground: [180, gy + 200], sun, airT, fuelT, disp: [dx, gy - 280], gy, ty };
}

// ═════════════ OCTANE & KNOCK (added for "Premium Petrol Won't Make Most Cars Faster") ═════════════
/** x-ray combustion chamber: cylinder, head with intake/exhaust valves and a centre spark plug, piston + rod + crank.
 *  o = { py 0 (bottom) .. 1 (top dead centre), mix 0..1 air-fuel dots, spark 0..1 (plug arc), flame 0..1 (normal
 *  flame front from the plug), knock 0..1 (red self-ignition pockets in the far corners), ring 0..1 (red shock rings),
 *  heat 0..1 (dots warm toward red), hc (short chamber = high compression), boost 0..1 (yellow air arrows into the
 *  intake), shake, hl 'plug'|'piston'|'chamber' }. ~520 x 1100 at s 1, origin = cylinder centre.
 *  Returns screen points {plug, piston, chamber, cornerL, cornerR, intake, crank}. */
export function combustX(x, y, s, t, o = {}) {
  const py = clamp(o.py ?? 0), hc = !!o.hc, sh = (o.shake || 0) * Math.sin(t * 90) * 8;
  const top = -400, CR = 215, CY0 = 640, LR = hc ? 565 : 505, phi = Math.acos(2 * py - 1);
  const pinY = CY0 - (CR * Math.cos(phi) + Math.sqrt(LR * LR - CR * CR * Math.sin(phi) ** 2)), ptop = pinY - 110;
  const thr = [CR * Math.sin(phi), CY0 - CR * Math.cos(phi)], hlc = (k) => (o.hl === k ? C.yellow : C.cyan);
  ctx.save(); ctx.translate(x + sh, y); ctx.scale(s, s);
  // chamber interior
  ctx.save(); rr(-230, top, 460, ptop - top + 4, 10); ctx.clip();
  ctx.fillStyle = C.xnavy; ctx.fillRect(-240, top, 480, ptop - top + 10);
  const n = 46, mix = clamp(o.mix ?? 1);
  if (mix > 0) for (let i = 0; i < n; i++) {
    const u = rnd(i * 3.1), v = rnd(i * 7.7 + 2), wob = Math.sin(t * 3 + i) * 6;
    const dx = lerp(-205, 205, u) + wob, dy = lerp(top + 22, ptop - 22, v);
    const hot = clamp(o.heat || 0) * rnd(i * 1.3 + 9);
    ctx.globalAlpha = 0.85 * mix; circle(dx, dy, 11, hot > 0.45 ? C.red : C.yellow); ctx.globalAlpha = 1;
  }
  // normal flame front (yellow disc from the plug tip) + white hot core
  const fl = clamp(o.flame || 0);
  if (fl > 0) { const R = fl * 560; ctx.globalAlpha = 0.8; circle(0, top + 20, R, C.yellow); ctx.globalAlpha = 0.6; circle(0, top + 20, R * 0.55, C.white); ctx.globalAlpha = 1;
    ctx.beginPath(); ctx.arc(0, top + 20, R, 0, TAU); ctx.lineWidth = 8; ctx.strokeStyle = C.white; ctx.stroke(); }
  // knock: red self-ignition pockets in both far corners (end gas)
  const kn = clamp(o.knock || 0);
  if (kn > 0) for (const sd of [-1, 1]) {
    const cx = sd * 205, cy = ptop - 30, R = kn * 230;
    ctx.globalAlpha = 0.85; circle(cx, cy, R, C.red); ctx.globalAlpha = 0.9; circle(cx, cy, R * 0.45, '#FF8A8A'); ctx.globalAlpha = 1;
  }
  ctx.restore();
  const rg = clamp(o.ring || 0);
  if (rg > 0) for (let k = 0; k < 3; k++) { const q = (rg * 2 + k / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - q) * 0.9;
    ctx.beginPath(); ctx.arc(0, (top + ptop) / 2, 60 + q * 340, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = C.red; ctx.stroke(); ctx.restore(); }
  // walls + head
  ctx.fillStyle = hlc('chamber'); ctx.fillRect(-270, top, 40, 790); ctx.fillRect(230, top, 40, 790);
  rr(-300, top - 90, 600, 96, 18); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke();
  // valves (closed) left intake, right exhaust
  for (const sd of [-1, 1]) { line([[sd * 130, top - 170], [sd * 130, top - 14]], C.cyan, 14); ctx.beginPath(); ctx.moveTo(sd * 130 - 62, top - 4); ctx.lineTo(sd * 130 + 62, top - 4); ctx.lineTo(sd * 130 + 26, top - 30); ctx.lineTo(sd * 130 - 26, top - 30); ctx.closePath(); ctx.fillStyle = C.cyan; ctx.fill(); }
  // intake port + boost arrows
  line([[-130, top - 170], [-300, top - 300], [-470, top - 300]], C.cyan, 10);
  const bo = clamp(o.boost || 0);
  if (bo > 0) for (let k = 0; k < 3; k++) { const q = (t * 1.6 + k / 3) % 1; yArrow(lerp(-480, -230, q), top - 300 + 0 * k, 90, 0, bo * Math.sin(q * Math.PI), C.yellow); }
  // spark plug (centre)
  const pc = hlc('plug'); rr(-30, top - 230, 60, 150, 12); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = pc; ctx.stroke();
  rr(-44, top - 110, 88, 40, 8); ctx.fillStyle = pc; ctx.fill(); line([[0, top - 70], [0, top + 6]], pc, 10); line([[-16, top + 14], [16, top + 14]], pc, 8);
  const sp = clamp(o.spark || 0);
  if (sp > 0) { ctx.save(); ctx.globalAlpha = sp; circle(0, top + 20, 30, C.white); for (let k = 0; k < 8; k++) { const a = k * TAU / 8 + t * 4; line([[Math.cos(a) * 36, top + 20 + Math.sin(a) * 36], [Math.cos(a) * 70, top + 20 + Math.sin(a) * 70]], C.yellow, 8); } ctx.restore(); }
  // piston, rings, rod, crank
  const pcol = hlc('piston');
  rr(-226, ptop, 452, 170, 14); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.globalAlpha = 0.25; ctx.fillStyle = pcol; ctx.fill(); ctx.globalAlpha = 1; ctx.lineWidth = 10; ctx.strokeStyle = pcol; ctx.stroke();
  for (let k = 0; k < 3; k++) line([[-226, ptop + 30 + k * 22], [226, ptop + 30 + k * 22]], pcol, 5);
  const pin = [0, pinY];
  ctx.beginPath(); ctx.arc(0, CY0, CR + 22, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = C.cyan; ctx.stroke(); circle(0, CY0, 18, C.cyan);
  line([pin, thr], pcol, 30); circle(pin[0], pin[1], 24, pcol); circle(thr[0], thr[1], 28, C.cyan);
  ctx.restore();
  const P = (lx, ly) => [x + sh + lx * s, y + ly * s];
  return { plug: P(0, top - 150), piston: P(150, ptop + 80), chamber: P(0, (top + ptop) / 2), cornerL: P(-205, ptop - 30), cornerR: P(205, ptop - 30), intake: P(-420, top - 300), crank: P(0, 640), ptop: y + ptop * s };
}
/** octane shield: flat shield badge with a big number (e.g. '95'), col fill; hits 0..1 = red zigzag 'knock' bolts bouncing off */
export function shield(x, y, s, text = '95', col = C.yellow, t = 0, hits = 0, sub = 'RON') {
  if (s <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const path = () => { ctx.beginPath(); ctx.moveTo(0, -260); ctx.quadraticCurveTo(120, -200, 220, -210); ctx.quadraticCurveTo(230, 80, 0, 270); ctx.quadraticCurveTo(-230, 80, -220, -210); ctx.quadraticCurveTo(-120, -200, 0, -260); ctx.closePath(); };
  path(); ctx.fillStyle = C.ink; ctx.fill(); ctx.save(); ctx.scale(0.88, 0.88); path(); ctx.fillStyle = col; ctx.fill(); ctx.restore();
  ctx.save(); ctx.scale(0.88, 0.88); ctx.beginPath(); ctx.moveTo(0, -260); ctx.quadraticCurveTo(120, -200, 220, -210); ctx.quadraticCurveTo(225, 40, 120, 160); ctx.lineTo(0, -260); ctx.closePath(); ctx.fillStyle = 'rgba(26,26,30,0.12)'; ctx.fill(); ctx.restore();
  ctx.fillStyle = C.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '900 54px Inter'; ctx.fillText(sub, 0, -110); ctx.font = '900 190px Inter'; ctx.fillText(text, 0, 30);
  ctx.restore();
  const hv = clamp(hits);
  if (hv > 0) for (let k = 0; k < 4; k++) {
    const q = ((t * 1.2 + k / 4) % 1), a = [-2.5, -0.6, 2.6, 0.5][k], d = q < 0.5 ? lerp(560, 300, q * 2) : lerp(300, 520, (q - 0.5) * 2);
    const bx = x + Math.cos(a) * d * s, by = y + Math.sin(a) * d * s * 0.9, ang = a + Math.PI;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(ang); ctx.globalAlpha = hv * Math.sin(q * Math.PI);
    line([[-70, 0], [-35, -26], [0, 18], [35, -18], [70, 0]], C.red, 14); ctx.restore();
  }
}
/** owner's manual open at the fuel page: two pages, FUEL heading, a highlighted octane line. hl 0..1 */
export function fuelPage(x, y, s, hl = 0, line1 = 'Petrol (E20 OK)', line2 = 'RON 91 or higher') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(-470, -330, 940, 660, 30); ctx.fillStyle = C.shirtShade; ctx.fill();
  rr(-440, -300, 430, 600, 14); ctx.fillStyle = C.white; ctx.fill(); rr(10, -300, 430, 600, 14); ctx.fill();
  ctx.fillStyle = '#E4DCCB'; ctx.fillRect(-14, -300, 28, 600);
  for (let k = 0; k < 7; k++) { rr(-400, -230 + k * 70, k % 3 === 2 ? 240 : 340, 20, 10); ctx.fillStyle = '#D9D3C6'; ctx.fill(); }
  ctx.fillStyle = C.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = '900 64px Inter'; ctx.fillText('FUEL', 50, -220);
  ctx.font = '700 34px Inter'; ctx.fillStyle = '#5A5F6B'; ctx.fillText('Fuel type', 50, -130); ctx.fillText('Octane', 50, 20);
  ctx.font = '900 38px Inter'; ctx.fillStyle = C.ink; ctx.fillText(line1, 50, -80);
  const h = clamp(hl); if (h > 0) { ctx.save(); ctx.globalAlpha = 0.85; rr(40, 40, 360 * h, 64, 10); ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore(); }
  ctx.fillStyle = C.ink; ctx.fillText(line2, 50, 72);
  for (let k = 0; k < 3; k++) { rr(50, 150 + k * 50, 300 - k * 60, 18, 9); ctx.fillStyle = '#D9D3C6'; ctx.fill(); }
  ctx.restore();
  return { line: [x + 220 * s, y + 72 * s] };
}

// ═════════════ FEET ON THE DASH (added for "Never Put Your Feet on the Dashboard") ═════════════
export const PD = { sky: '#BFE3F2', hill: '#9FCB8E', hill2: '#86B978', tree: '#5BAE6A', trunk: '#8C6A58', road: '#7E8597',
  seat: '#5A6272', seatSh: '#4A5160', dash: '#3A404D', dashSh: '#2E333F', dashTop: '#4A5160', trim: '#D9DEE6',
  shirt: '#E59A3B', shirtSh: '#C27A26', shoe: '#3B2A20', bag: '#F7F4EE', bagEdge: '#C9C2B5' };
const ik2 = (a, b, l1, l2) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d0 = Math.hypot(dx, dy) || 1, d = Math.min(d0, l1 + l2 - 1), ux = dx / d0, uy = dy / d0;
  const al = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - al * al));
  return { knee: [a[0] + ux * al + uy * h, a[1] + uy * al - ux * h], foot: [a[0] + ux * d, a[1] + uy * d] };
};
const qpt = (a, c, b, k) => [lerp(lerp(a[0], c[0], k), lerp(c[0], b[0], k), k), lerp(lerp(a[1], c[1], k), lerp(c[1], b[1], k), k)];
/** scenery for the real-world dashX: sky, two hill bands and trees scrolling left by off px, grey road at local floor level */
export function tripScenery(off = 0, gy = 1330) {
  fillAll(PD.sky);
  circle(880, 260, 90, C.yellow);
  const band = (y, amp, per, col, sp) => { ctx.beginPath(); ctx.moveTo(-300, H); for (let x = -300; x <= W + 300; x += 20) ctx.lineTo(x, y - amp * (0.6 + 0.4 * Math.sin((x + off * sp) / per))); ctx.lineTo(W + 300, H); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  band(gy - 420, 120, 160, PD.hill, 0.25); band(gy - 260, 90, 110, PD.hill2, 0.5);
  for (let k = -1; k < 8; k++) { const x = ((k * 230 - off) % 1840 + 1840) % 1840 - 300, hh = 120 + rnd(k + 40) * 60;
    rr(x - 12, gy - 120 - hh * 0.4, 24, hh * 0.4 + 120, 8); ctx.fillStyle = PD.trunk; ctx.fill(); circle(x, gy - 140 - hh * 0.5, hh * 0.55, PD.tree); circle(x - 26, gy - 120 - hh * 0.45, hh * 0.35, '#4E9A5D'); }
  ctx.fillStyle = PD.road; ctx.fillRect(-300, gy - 20, W + 600, 900);
  ctx.fillStyle = CC.roadLine; for (let k = -2; k < 8; k++) { const x = ((k * 300 - off * 1.4) % 1800 + 1800) % 1800 - 300; rr(x, gy + 120, 160, 18, 9); ctx.fill(); }
}
/** front-passenger side cutaway, car facing RIGHT (origin = cabin floor under the hip area; spans local x -460..600, y -790..+190).
 *  o = { t, xray, feet 0..1 (floor -> up on the dash top), kick 0..1 (bag drives the legs back, knees toward the face),
 *        lurch 0..1 (body moves forward into the bag), pitch (torso angle override; - = reclined), hipX (extra hip slide),
 *        bag 0..1 (inflation), fire 0..1 (inflator flash), wire 0..1 (sensor signal travels to the inflator), sensor (lit),
 *        belt 0..1 (seatbelt drawn in), legRed, hl 'module'|'dash'|'feet'|'chest'|'back'|'floorFeet', hlA, mouth, eyes, shake, wheelRot }
 *  Returns screen points { foot, knee, head, chest, hip, module, bagC, back, dashTop, sensor, inflator }. */
export function dashX(x, y, s, o = {}) {
  const xr = !!o.xray, t = o.t || 0, f = clamp(o.feet || 0), kk = clamp(o.kick || 0), lu = clamp(o.lurch || 0), b = clamp(o.bag || 0);
  const stroke = (w, c = C.cyan) => { ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineJoin = 'round'; ctx.stroke(); };
  const solid = (real, w = 7) => { if (xr) { ctx.fillStyle = C.xnavy; ctx.fill(); stroke(w); } else { ctx.fillStyle = real; ctx.fill(); } };
  ctx.save(); ctx.translate(x + (o.shake || 0), y); ctx.scale(s, s);
  // ── shell: wheel, sill, roof, windscreen, B-pillar
  const wr = o.wheelRot || 0;
  if (xr) { ctx.beginPath(); ctx.arc(470, 80, 105, 0, TAU); ctx.fillStyle = C.xnavy; ctx.fill(); stroke(9); ctx.beginPath(); ctx.arc(470, 80, 58, 0, TAU); stroke(6);
    for (let k = 0; k < 5; k++) { const a = wr + k * TAU / 5; line([[470, 80], [470 + Math.cos(a) * 58, 80 + Math.sin(a) * 58]], C.cyan, 5); } }
  else { circle(470, 80, 108, CC.tire); circle(470, 80, 60, CC.hub); circle(470, 80, 18, CC.tire); for (let k = 0; k < 5; k++) { const a = wr + k * TAU / 5; circle(470 + Math.cos(a) * 38, 80 + Math.sin(a) * 38, 8, '#8E939E'); } }
  // sill / floor pan
  ctx.beginPath(); ctx.moveTo(-470, -6); ctx.lineTo(600, -6); ctx.lineTo(600, 40); ctx.lineTo(590, 40); ctx.arc(470, 80, 122, -0.3, Math.PI + 0.3, true); ctx.lineTo(-470, 40); ctx.closePath();
  if (xr) { ctx.fillStyle = C.xnavy; ctx.fill(); stroke(7); } else { ctx.fillStyle = CC.blue; ctx.fill(); ctx.fillStyle = CC.blueShade; ctx.fillRect(-470, 24, 1070, 16); }
  // roof band
  ctx.beginPath(); ctx.moveTo(-470, -800); ctx.lineTo(170, -790); ctx.quadraticCurveTo(205, -788, 215, -770); ctx.lineTo(240, -730); ctx.lineTo(-470, -745); ctx.closePath();
  if (xr) { ctx.fillStyle = C.xnavy; ctx.fill(); stroke(7); } else { ctx.fillStyle = CC.blue; ctx.fill(); }
  // B-pillar (behind the seat)
  ctx.beginPath(); ctx.moveTo(-330, -745); ctx.lineTo(-290, -745); ctx.lineTo(-300, -6); ctx.lineTo(-345, -6); ctx.closePath();
  if (xr) { ctx.save(); ctx.globalAlpha = 0.5; stroke(5); ctx.restore(); } else { ctx.fillStyle = CC.blueShade; ctx.fill(); }
  // windscreen glass strip (A-pillar line)
  ctx.beginPath(); ctx.moveTo(215, -770); ctx.lineTo(600, -390); ctx.lineTo(600, -360); ctx.lineTo(560, -368); ctx.lineTo(240, -730); ctx.closePath();
  if (xr) { ctx.save(); ctx.globalAlpha = 0.15; ctx.fillStyle = C.cyan; ctx.fill(); ctx.restore(); stroke(6); } else { ctx.fillStyle = 'rgba(230,246,252,0.55)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = CC.blueShade; ctx.stroke(); }
  // ── seat (backrest pivots at the cushion's back)
  const bAng = -0.22;
  ctx.save(); ctx.translate(-150, -210); ctx.rotate(bAng);
  rr(-50, -420, 92, 430, 34); solid(PD.seat); if (!xr) { rr(-50, -420, 30, 430, [34, 0, 0, 34]); ctx.fillStyle = PD.seatSh; ctx.fill(); }
  rr(-38, -520, 70, 90, 24); solid(PD.seat);
  ctx.restore();
  const backHl = [-150 + Math.sin(bAng) * -240 + 20, -210 - Math.cos(bAng) * 240];
  rr(-200, -236, 270, 70, 30); solid(PD.seat); if (!xr) { rr(-200, -190, 270, 24, [0, 0, 30, 30]); ctx.fillStyle = PD.seatSh; ctx.fill(); }
  rr(-120, -170, 150, 164, 10); if (xr) { ctx.save(); ctx.globalAlpha = 0.5; stroke(5); ctx.restore(); } else { ctx.fillStyle = PD.seatSh; ctx.fill(); }
  // ── pose
  const hip = [lerp(-60, 0, f) + (o.hipX || 0) + lu * 30, lerp(-196, -184, f)];
  const pitch = o.pitch ?? (lerp(-0.2, -0.42, f) - kk * 0.12 + lu * 0.62);
  const sn = Math.sin(pitch), cs = Math.cos(pitch), along = (d) => [hip[0] + sn * d, hip[1] - cs * d];
  const sh = along(250), ch = along(170), hd = along(352), nk = along(296);
  const fDown = [222, -30], fDash = [398, -394], fKick = [150, -560];
  let ft = qpt(fDown, [150, -470], fDash, f); if (kk > 0) ft = [lerp(ft[0], fKick[0], eo(kk)), lerp(ft[1], fKick[1], eo(kk))];
  const leg = ik2(hip, ft, 250, 250), kn = leg.knee, foot = leg.foot;
  const legCol = o.legRed ? C.red : C.cyan;
  let armReal = null;
  // ── body: torso, head, arm (drawn before the dash)
  const elbow = [sh[0] + 40 + lu * 50, sh[1] + 150 - lu * 40], hand = [lerp(hip[0], kn[0], 0.55) + lu * 60, lerp(hip[1], kn[1], 0.55) - 30 - lu * 20];
  if (xr) {
    ctx.save(); ctx.globalAlpha = 0.22; line([hip, sh], C.cyan, 120); line([sh, elbow, hand], C.cyan, 46); ctx.restore();
    line([hip, nk], C.cyan, 12);
    ctx.save(); ctx.translate(ch[0], ch[1]); ctx.rotate(pitch); ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.lineCap = 'round';
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.ellipse(14, -40 + k * 30, 44, 13, 0, -1.2, 1.6); ctx.stroke(); } ctx.restore();
    ctx.beginPath(); ctx.ellipse(hip[0] + 6, hip[1] - 4, 36, 22, pitch, 0, TAU); stroke(9);
    line([sh, elbow, hand], C.cyan, 11);
    ctx.beginPath(); ctx.arc(hd[0], hd[1], 56, 0, TAU); ctx.fillStyle = C.xnavy; ctx.fill(); stroke(10);
    circle(hd[0] + 24 * cs, hd[1] + 24 * sn - 6, 8, C.cyan);
  } else {
    line([hip, sh], PD.shirt, 128); line([along(20), along(230)], PD.shirtSh, 30);
    line([nk, along(330)], C.skinShade, 44);
    armReal = () => { line([sh, elbow], PD.shirtSh, 50); line([elbow, hand], C.skin, 34); circle(hand[0], hand[1], 24, C.skin); };
    ctx.save(); ctx.translate(hd[0], hd[1]); ctx.rotate(pitch);
    circle(0, 0, 62, C.skin); ell(-46, 10, 13, 18, C.skinShade);
    ctx.beginPath(); ctx.arc(-4, -6, 64, Math.PI * 0.95, Math.PI * 1.97); ctx.closePath(); ctx.fillStyle = C.hair; ctx.fill(); ell(-38, 0, 24, 34, C.hair);
    const ey = o.eyes === 'closed'; if (ey) line([[24, -6], [42, -6]], C.ink, 6); else { ell(34, -6, 8, 11, C.ink); circle(36, -10, 3, C.white); }
    line([[20, -28], [46, -30 - (o.brow || 0) * 10]], C.hair, 7);
    if (o.mouth === 'o') ell(44, 30, 9, 12, C.mouth); else if (o.mouth === 'flat') line([[34, 32], [52, 32]], C.mouth, 6);
    else { ctx.beginPath(); ctx.arc(40, 22, 14, 0.3, 1.5); ctx.strokeStyle = C.mouth; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.stroke(); }
    ctx.restore();
  }
  // ── dashboard (glovebox block) with the airbag module under its top
  ctx.beginPath(); ctx.moveTo(296, -360); ctx.quadraticCurveTo(300, -392, 340, -394); ctx.lineTo(600, -400); ctx.lineTo(600, -6);
  ctx.lineTo(400, -6); ctx.lineTo(420, -170); ctx.quadraticCurveTo(340, -230, 316, -270); ctx.closePath();
  if (xr) { ctx.fillStyle = C.xnavy; ctx.fill(); stroke(o.hl === 'dash' ? 12 : 8, o.hl === 'dash' ? C.yellow : C.cyan); }
  else { ctx.fillStyle = PD.dash; ctx.fill(); ctx.beginPath(); ctx.moveTo(298, -360); ctx.quadraticCurveTo(302, -392, 340, -394); ctx.lineTo(600, -400); ctx.lineTo(600, -370); ctx.lineTo(320, -350); ctx.closePath(); ctx.fillStyle = PD.dashTop; ctx.fill();
    rr(330, -320, 170, 70, 12); ctx.fillStyle = PD.dashSh; ctx.fill(); if (o.hl === 'dash') { ctx.beginPath(); ctx.moveTo(296, -360); ctx.quadraticCurveTo(300, -392, 340, -394); ctx.lineTo(600, -400); ctx.lineTo(600, -6); ctx.lineTo(400, -6); ctx.lineTo(420, -170); ctx.quadraticCurveTo(340, -230, 316, -270); ctx.closePath(); stroke(12, C.yellow); } }
  // module: housing, folded bag, inflator canister, cover flap
  const mod = [400, -360], fire = clamp(o.fire || 0);
  if (xr) {
    rr(345, -385, 120, 60, 10); ctx.fillStyle = C.xnavy; ctx.fill(); stroke(6, o.hl === 'module' ? C.yellow : C.cyan);
    if (b < 0.15) { ctx.beginPath(); for (let k = 0; k < 6; k++) { ctx.moveTo(356, -376 + k * 8); ctx.lineTo(454, -376 + k * 8); } stroke(3, C.yellow); }
    ctx.beginPath(); ctx.ellipse(405, -305, 44, 18, 0, 0, TAU); ctx.fillStyle = fire > 0 ? C.yellow : C.xnavy; ctx.fill(); stroke(6, fire > 0 ? C.yellow : C.cyan);
    if (fire > 0 && fire < 1) { ctx.save(); ctx.globalAlpha = 1 - fire; for (let k = 0; k < 8; k++) { const a = k * TAU / 8 + 0.3; line([[405 + Math.cos(a) * 50, -305 + Math.sin(a) * 26], [405 + Math.cos(a) * (70 + 60 * fire), -305 + Math.sin(a) * (40 + 40 * fire)]], C.yellow, 7); } ctx.restore(); }
  } else if (o.hl === 'module') { rr(345, -400, 120, 20, 8); ctx.fillStyle = PD.dashSh; ctx.fill(); }
  // flap opens on its front hinge as the bag comes out
  ctx.save(); ctx.translate(465, -392); ctx.rotate(-clamp(b * 4) * 1.4); rr(-120, -10, 120, 14, 5); ctx.fillStyle = xr ? C.xnavy : PD.dashTop; ctx.fill(); if (xr) stroke(5, o.hl === 'module' ? C.yellow : C.cyan); ctx.restore();
  // wire + crash sensor (front, low)
  const sen = [540, -210];
  if (o.wire !== undefined || o.sensor) {
    const wp = [[sen[0], sen[1]], [520, -270], [440, -290], [405, -296]];
    if (xr) { line(wp, C.cyan, 6); rr(sen[0] - 34, sen[1] - 26, 68, 52, 10); ctx.fillStyle = o.sensor ? C.yellow : C.xnavy; ctx.fill(); stroke(6, o.sensor ? C.yellow : C.cyan); }
    const wv = clamp(o.wire || 0);
    if (xr && wv > 0 && wv < 1) { for (let k = 0; k < 3; k++) { const u = clamp(wv * 1.3 - k * 0.15); if (u <= 0 || u >= 1) continue;
      const segs = wp.length - 1, sg = Math.min(segs - 1, Math.floor(u * segs)), lk = u * segs - sg, p = [lerp(wp[sg][0], wp[sg + 1][0], lk), lerp(wp[sg][1], wp[sg + 1][1], lk)]; circle(p[0], p[1], 14, C.yellow); } }
  }
  // ── legs (after the dash so feet can rest on top)
  const shoe = (p, ang) => { ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(ang); if (xr) { rr(-20, -22, 84, 34, 14); ctx.fillStyle = C.xnavy; ctx.fill(); stroke(8, legCol); } else { rr(-20, -24, 90, 40, 16); ctx.fillStyle = PD.shoe; ctx.fill(); rr(-20, 6, 90, 10, 5); ctx.fillStyle = '#E8E4DA'; ctx.fill(); } ctx.restore(); };
  const footAng = lerp(0, -0.25, f) - kk * 0.9;
  const legsDraw = () => {
    if (xr) { ctx.save(); ctx.globalAlpha = 0.22; line([hip, kn], legCol, 74); line([kn, foot], legCol, 56); ctx.restore(); line([hip, kn], legCol, 12); line([kn, foot], legCol, 11); circle(kn[0], kn[1], 13, legCol); }
    else { line([hip, kn], C.pants, 80); line([kn, foot], C.pants, 66); line([[hip[0] + 10, hip[1] + 22], [kn[0], kn[1] + 26]], C.pantsShade, 18); circle(kn[0], kn[1], 40, C.pants); if (o.legRed) { ctx.save(); ctx.globalAlpha = 0.45; line([hip, kn], C.red, 80); line([kn, foot], C.red, 66); ctx.restore(); } }
    shoe(foot, footAng);
  };
  // ── airbag
  const bagC = [lerp(mod[0], f > 0.5 ? 300 : 180, eo(b)), lerp(mod[1], f > 0.5 ? -560 : -490, eo(b))], brx = 170 * eo(b), bry = 180 * eo(b);
  const bagDraw = () => {
    if (b <= 0.02) return;
    ctx.beginPath(); ctx.moveTo(mod[0] - 50, mod[1] - 20); ctx.lineTo(bagC[0] - brx * 0.3, bagC[1] + bry * 0.6); ctx.lineTo(bagC[0] + brx * 0.5, bagC[1] + bry * 0.5); ctx.lineTo(mod[0] + 50, mod[1] - 20); ctx.closePath();
    if (xr) { ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore(); } else { ctx.fillStyle = PD.bag; ctx.fill(); }
    ctx.beginPath(); ctx.ellipse(bagC[0], bagC[1], brx, bry, -0.3, 0, TAU);
    if (xr) { ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = C.yellow; ctx.fill(); ctx.restore(); stroke(9, C.yellow); }
    else { ctx.fillStyle = PD.bag; ctx.fill(); stroke(7, PD.bagEdge); }
  };
  if (f > 0.5) { bagDraw(); legsDraw(); if (armReal) armReal(); } else { legsDraw(); if (armReal) armReal(); bagDraw(); }
  // ── seatbelt
  const bk = clamp(o.belt || 0);
  if (bk > 0) { const anc = [-300, -600], hipL = [hip[0] - 40, hip[1] + 6], hipR = [hip[0] + 50, hip[1] - 2];
    const p2 = [lerp(anc[0], sh[0] + 10, 1), sh[1] - 6], p3 = [ch[0] + 34, ch[1] + 12];
    ctx.save(); ctx.globalAlpha = clamp(bk * 2); beltLine([anc, p2, p3, hipR].map((p, i) => i === 0 ? p : [lerp(anc[0], p[0], bk), lerp(anc[1], p[1], bk)]), o.hl === 'belt');
    if (bk > 0.6) beltLine([hipL, [lerp(hipL[0], hipR[0], (bk - 0.6) / 0.4), lerp(hipL[1], hipR[1], (bk - 0.6) / 0.4)]], o.hl === 'belt'); ctx.restore(); }
  // ── highlight rings
  const hlA = o.hlA ?? 1;
  if (o.hl && hlA > 0) { ctx.save(); ctx.globalAlpha = clamp(hlA); const ring = (p, rx, ry, col) => { ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.setLineDash([30, 18]); ctx.stroke(); ctx.setLineDash([]); };
    if (o.hl === 'feet') ring([foot[0] + 20, foot[1] - 10], 120, 80, o.hlCol || C.red);
    if (o.hl === 'module') ring([405, -350], 110, 70, C.yellow);
    if (o.hl === 'chest') ring([(ch[0] + hd[0]) / 2, (ch[1] + hd[1]) / 2], 120, 170, C.yellow);
    if (o.hl === 'back') ring(backHl, 90, 230, C.yellow);
    if (o.hl === 'floorFeet') ring([foot[0] + 20, foot[1] - 10], 110, 60, C.yellow);
    ctx.restore(); }
  ctx.restore();
  const P = (p) => [x + (o.shake || 0) + p[0] * s, y + p[1] * s];
  return { foot: P(foot), knee: P(kn), head: P(hd), chest: P(ch), hip: P(hip), module: P(mod), bagC: P(bagC), back: P(backHl), dashTop: P([450, -398]), sensor: P(sen), inflator: P([405, -305]) };
}
/** two horizontal timing bars: label, fraction, colour (x-ray or light bg). rows = [[label, v, col, valueText]] */
export function timeBars(x, y, w, rows, k = 1, dark = true) {
  rows.forEach(([lab, v, col, txt], i) => { const yy = y + i * 260;
    ctx.font = '900 64px Inter'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = dark ? C.white : C.ink; ctx.fillText(lab, x, yy - 70);
    rr(x, yy, w, 100, 50); ctx.fillStyle = dark ? C.xnavy : C.white; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = dark ? C.cyan : C.ink; ctx.stroke();
    const fw = Math.max(100, (w - 16) * clamp(v * k)); rr(x + 8, yy + 8, fw, 84, 42); ctx.fillStyle = col; ctx.fill();
    if (txt) { ctx.textAlign = 'right'; ctx.fillStyle = dark ? C.white : C.ink; ctx.fillText(txt, x + w, yy - 70); } });
}

// ═════════════ REVERSE IDLER (added for "Stop Grinding Your Car Into Reverse") ═════════════
/** one x-ray spur gear, front view: radius r (pitch), n teeth, rot (rad), col outline, fillCol, blur 0..1 = motion arcs (fast spin) */
export function spurGear(gx, gy, r, n, rot, col = C.cyan, o = {}) {
  const p = TAU / n, add = o.add ?? 18;
  ctx.save(); ctx.translate(gx, gy); ctx.rotate(rot); ctx.lineJoin = 'round';
  ctx.beginPath();
  for (let k = 0; k < n; k++) { const a = k * p;
    const pts = [[a - p * 0.5, r - add], [a - p * 0.22, r - add], [a - p * 0.14, r + add], [a + p * 0.14, r + add], [a + p * 0.22, r - add]];
    for (const [aa, rr2] of pts) ctx.lineTo(Math.cos(aa) * rr2, Math.sin(aa) * rr2); }
  ctx.closePath(); ctx.fillStyle = o.fill || C.xnavy; ctx.fill(); ctx.lineWidth = o.lw || 8; ctx.strokeStyle = col; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.62, 0, TAU); ctx.lineWidth = 5; ctx.globalAlpha = 0.6; ctx.stroke(); ctx.globalAlpha = 1;
  for (let k = 0; k < 4; k++) { const a = k * TAU / 4; circle(Math.cos(a) * r * 0.4, Math.sin(a) * r * 0.4, r * 0.1, col); }
  circle(0, 0, r * 0.2, col); circle(0, 0, r * 0.1, C.xnavy);
  ctx.restore();
  if (o.blur > 0) { ctx.save(); ctx.globalAlpha = 0.55 * clamp(o.blur); ctx.strokeStyle = C.white; ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (let k = 0; k < 3; k++) { const a0 = rot * 0.35 + k * TAU / 3; ctx.beginPath(); ctx.arc(gx, gy, r + add + 26, a0, a0 + 0.8 * (o.dir || 1)); ctx.stroke(); } ctx.restore(); }
}
/** curved direction arrow around a gear (yellow): dir +1 clockwise / -1 anticlockwise, a alpha */
export function turnArrow(gx, gy, R, dir = 1, a = 1, a0 = -2.2, col = C.yellow) {
  if (a <= 0) return;
  const a1 = a0 + 1.5 * dir;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(gx, gy, R, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke();
  const hx = gx + Math.cos(a1) * R, hy = gy + Math.sin(a1) * R, tg = a1 + dir * Math.PI / 2;
  ctx.translate(hx, hy); ctx.rotate(tg); ctx.beginPath(); ctx.moveTo(34, 0); ctx.lineTo(-14, -30); ctx.lineTo(-14, 30); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
  ctx.restore();
}
/** x-ray reverse gear set, front view (~760 x 760 at s 1, origin = between the two big gears).
 *  Input gear (left, on the input shaft) and reverse gear (right, on the output shaft to the wheels) sit apart, NOT touching;
 *  the small idler below slides UP into the gap to join them (that is what selecting R does; no synchro).
 *  o = { inRot (input gear angle), outRot (used while not meshed), idRot (idler angle while not meshed), idle 0..1 (slide-in; 1 = meshed),
 *        clash 0..1 (red teeth + sparks where the idler hits the spinning input gear), blur 0..1 (input spinning fast), arrows 0..1
 *        (yellow turn arrows: input CW, idler ACW, output CW), hl 'in'|'idler'|'out'|'all', ok 0..1 (meshed teeth turn yellow) }
 *  Returns screen points { inG, idler, out, contact, inShaft, outShaft }. */
export function reverseX(x, y, s, t, o = {}) {
  const R1 = 140, R2 = 100, N1 = 20, N2 = 14, gxI = -200, gxO = 200, gyB = -150;
  const dy = Math.sqrt((R1 + R2) ** 2 - 200 ** 2), meshY = gyB + dy, startY = meshY + 330;
  const idle = clamp(o.idle || 0), iy = lerp(startY, meshY, eo(idle)), clash = clamp(o.clash || 0), hl = o.hl || '';
  const inRot = o.inRot ?? 0, pI = TAU / N2, pO = TAU / N1;
  let idRot = o.idRot ?? 0, outRot = o.outRot ?? 0;
  const th1 = Math.atan2(meshY - gyB, 0 - gxI), th2 = th1 + Math.PI, th3 = Math.atan2(meshY - gyB, 0 - gxO), th4 = th3 + Math.PI;
  if (idle >= 0.999) {
    idRot = th2 + pI / 2 - (inRot - th1) * (R1 / R2);
    const u = (((th4 - idRot) / pI) % 1 + 1) % 1; outRot = th3 - pO * (0.5 - u);
  }
  const shake = clash > 0 ? Math.sin(t * 95) * 10 * clash : 0;
  ctx.save(); ctx.translate(x + shake, y); ctx.scale(s, s); ctx.lineCap = 'round';
  // casing outline + shafts (end-on)
  rr(-440, -420, 880, 900, 50); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.4; ctx.stroke(); ctx.globalAlpha = 1;
  const ok = clamp(o.ok || 0);
  const colFor = (k) => (hl === k || hl === 'all' ? C.yellow : C.cyan);
  spurGear(gxI, gyB, R1, N1, inRot, clash > 0.3 ? C.red : colFor('in'), { blur: o.blur || 0, dir: 1, lw: hl === 'in' ? 11 : 8 });
  spurGear(gxO, gyB, R1, N1, outRot, colFor('out'), { lw: hl === 'out' ? 11 : 8 });
  spurGear(0, iy, R2, N2, idRot, clash > 0.3 ? C.red : (ok > 0.5 ? C.yellow : colFor('idler')), { lw: hl === 'idler' ? 11 : 8, add: 16 });
  // slide rail for the idler (dashed track)
  if (idle < 1) { ctx.save(); ctx.setLineDash([18, 16]); ctx.strokeStyle = C.cyan; ctx.globalAlpha = 0.5; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, meshY); ctx.lineTo(0, startY + R2 + 40); ctx.stroke(); ctx.restore(); }
  const cx = lerp(gxI, 0, R1 / (R1 + R2)), cy = lerp(gyB, iy, R1 / (R1 + R2));
  if (clash > 0) { ctx.save(); ctx.globalAlpha = clash * (0.5 + 0.3 * Math.sin(t * 40)); circle(cx, cy, 60, C.red); ctx.restore();
    ctx.save(); for (let i = 0; i < 30; i++) { const q = (t * 1.8 + rnd(i)) % 1, a = -2.6 + rnd(i + 3) * 2.2; ctx.globalAlpha = clash * (1 - q);
      circle(cx + Math.cos(a) * q * (120 + rnd(i + 1) * 220), cy + Math.sin(a) * q * (120 + rnd(i + 2) * 200) + q * q * 160, 6 + rnd(i + 5) * 7, rnd(i + 4) > 0.45 ? C.yellow : C.red); } ctx.restore(); }
  const ar = clamp(o.arrows || 0);
  turnArrow(gxI, gyB, R1 + 60, 1, ar, -2.5); turnArrow(0, iy, R2 + 52, -1, ar, 2.3); turnArrow(gxO, gyB, R1 + 60, 1, ar, -1.2);
  ctx.restore();
  const P = (lx, ly) => [x + lx * s, y + ly * s];
  return { inG: P(gxI, gyB), idler: P(0, iy), out: P(gxO, gyB), contact: P(cx, cy), inShaft: P(gxI, gyB), outShaft: P(gxO, gyB), meshY: y + meshY * s };
}

// ═════════════ INDICATORS (added for "Your Indicator Ticking Fast Means This") ═════════════
export const TURN = { green: '#4CC46A', amber: '#FF9F1C', amberHi: '#FFD08A', dead: '#5A5F6B', deadHi: '#7A808C' };
/** true while a flasher running at rate flashes/min is in its ON half. t = seconds */
export const blinkOn = (t, rate = 90) => ((t * rate / 60) % 1 + 1) % 1 < 0.5;
/** times (in [t0, t1)) when a flasher at rate switches ON, for tock cues */
export function blinkTimes(t0, t1, rate = 90) { const p = 60 / rate, out = []; for (let k = Math.ceil(t0 / p); k * p < t1; k++) out.push(k * p); return out; }
/** green turn-arrow icon (dashboard symbol), dir -1 left / +1 right, drawn at the origin (~250 wide) */
export function iconTurn(col, dir = -1) {
  ctx.save(); ctx.scale(-dir, 1); ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(120, -34); ctx.lineTo(-10, -34); ctx.lineTo(-10, -92); ctx.lineTo(-125, 0); ctx.lineTo(-10, 92); ctx.lineTo(-10, 34); ctx.lineTo(120, 34); ctx.closePath(); ctx.fill();
  ctx.restore();
}
/** dashboard turn-signal tell-tale tile (lampTile look), on = lit green, dir -1/+1, hl = yellow ring */
export function turnLamp(x, y, s, on, dir = -1, hl = 0) { lampTile(x, y, s, TURN.green, on ? 1 : 0, (c) => iconTurn(c, dir), hl); }
/** amber indicator lamps on a MODERN side-view V.car (call right after it with the same x, y, s; car faces right).
 *  o = { on (bool), dead: 'front'|'side'|'rear' (that lamp stays dark), hl: 'front'|'side'|'rear' yellow ring, red: same keys red ring,
 *  bob }. Returns screen points { front, side, rear }. */
export function blinkers(x, y, s, o = {}) {
  const P = { front: [366, -124], side: [300, -176], rear: [-378, -112] }, out = {};
  ctx.save(); ctx.translate(x, y + (o.bob || 0) * s); ctx.scale(s, s);
  for (const k of ['front', 'side', 'rear']) {
    const [px, py] = P[k], lit = o.on && o.dead !== k;
    if (lit) { ctx.save(); ctx.globalAlpha = 0.3; circle(px, py, k === 'side' ? 70 : 90, TURN.amber); ctx.globalAlpha = 0.45; circle(px, py, k === 'side' ? 42 : 56, TURN.amber); ctx.restore(); }
    const col = lit ? TURN.amber : (o.dead === k ? TURN.dead : '#C9781A'), hi = lit ? TURN.amberHi : (o.dead === k ? TURN.deadHi : '#E08E2A');
    if (k === 'side') { ell(px, py, 28, 15, col); ell(px - 7, py - 4, 11, 5, hi); }
    else if (k === 'front') { rr(px - 24, py - 14, 44, 28, 9); ctx.fillStyle = col; ctx.fill(); rr(px - 16, py - 9, 16, 8, 3); ctx.fillStyle = hi; ctx.fill(); }
    else { rr(px - 12, py - 16, 24, 32, 6); ctx.fillStyle = col; ctx.fill(); rr(px - 7, py - 11, 9, 10, 3); ctx.fillStyle = hi; ctx.fill(); }
    for (const [key, c] of [['hl', C.yellow], ['red', C.red]]) if (o[key] === k) { ctx.beginPath(); ctx.arc(px, py, k === 'side' ? 60 : 72, 0, TAU); ctx.lineWidth = 13; ctx.strokeStyle = c; ctx.stroke(); }
    out[k] = [x + px * s, y + (py + (o.bob || 0)) * s];
  }
  ctx.restore(); return out;
}
/** amber indicator corners on a top-down V.carTop (same x, y, s, ang). side -1 left / +1 right; on; dead 'front'|'rear'; red = red ring key */
export function topBlink(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.ang || 0); ctx.scale(s, s); const sd = o.side || 1, out = {};
  for (const [k, py] of [['front', -198], ['rear', 198]]) {
    const px = sd * 92, lit = o.on && o.dead !== k;
    if (lit) { ctx.save(); ctx.globalAlpha = 0.4; circle(px, py, 60, TURN.amber); ctx.restore(); }
    circle(px, py, 20, lit ? TURN.amber : (o.dead === k ? TURN.dead : '#C9781A'));
    if (o.red === k) { ctx.beginPath(); ctx.arc(px, py, 64, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = C.red; ctx.stroke(); }
    out[k] = [px, py];
  }
  ctx.restore(); return out;
}
/** x-ray indicator bulb close-up (~300 x 520 at s 1, origin = glass centre). o = { on, broken 0..1 (filament snaps, glass darkens),
 *  led (LED bulb: tiny chips instead of a filament), t } */
export function bulbX(x, y, s, o = {}) {
  const on = o.on ? 1 : 0, br = clamp(o.broken || 0);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (on && br < 0.5) { ctx.save(); ctx.globalAlpha = 0.28; circle(0, 0, 230, TURN.amber); ctx.globalAlpha = 0.35; circle(0, 0, 160, C.yellow); ctx.restore(); }
  // base
  rr(-70, 120, 140, 150, 14); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (let k = 0; k < 3; k++) line([[-70, 150 + k * 40], [70, 165 + k * 40]], C.cyan, 5);
  circle(0, 290, 18, C.cyan);
  // glass
  ctx.beginPath(); ctx.arc(0, 0, 135, Math.PI * 0.72, Math.PI * 2.28); ctx.lineTo(60, 122); ctx.lineTo(-60, 122); ctx.closePath();
  ctx.fillStyle = br > 0.5 ? '#1A2433' : (on ? 'rgba(255,159,28,0.55)' : C.xnavy); ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = C.cyan; ctx.stroke();
  ell(-60, -60, 28, 14, br > 0.5 ? '#35506A' : C.white, -0.8);
  const fc = br > 0.5 ? C.red : (on ? C.yellow : C.cyan);
  if (o.led) {
    line([[0, 120], [0, 10]], C.cyan, 10); rr(-50, -40, 100, 60, 10); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.cyan; ctx.stroke();
    for (const cx of [-28, 0, 28]) { rr(cx - 10, -22, 20, 20, 4); ctx.fillStyle = on ? C.yellow : C.cyan; ctx.fill(); }
  } else {
    line([[-40, 120], [-40, -10]], C.cyan, 8); line([[40, 120], [40, -10]], C.cyan, 8);
    const gap = br * 26, zig = (a, b) => { const pts = []; for (let k = 0; k <= 8; k++) { const u = lerp(a, b, k / 8); pts.push([-40 + u * 80, -10 + (k % 2 ? -22 : 0) - Math.sin(u * Math.PI) * 30]); } return pts; };
    if (br < 0.05) line(zig(0, 1), fc, 9);
    else { ctx.save(); ctx.translate(-gap * 0.4, gap * 0.5); line(zig(0, 0.45), fc, 9); ctx.restore(); ctx.save(); ctx.translate(gap * 0.4, gap * 0.7); line(zig(0.55, 1), fc, 9); ctx.restore(); }
  }
  ctx.restore();
}
/** x-ray flasher circuit (~1000 x 820 at s 1, origin = centre): battery (left) → FLASHER box → three bulb branches FRONT / SIDE / REAR
 *  (right). o = { t, rate (flashes/min), on (override lamp state), dead: 0|1|2 (dead bulb index), meter 0..1 (current meter shown),
 *  hl: 'flasher'|0|1|2, labels (bool) }. Current dots run on the wires while ON. Returns { flasher, bulbs:[3], meter, bat } */
export function flasherX(x, y, s, o = {}) {
  const t = o.t || 0, rate = o.rate || 90, on = o.on ?? blinkOn(t, rate), dead = o.dead ?? -1;
  const live = [0, 1, 2].filter((i) => i !== dead).length, BY = [-300, 0, 300], BX = 330, FX = -110;
  const out = { bulbs: [] };
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // wires
  const wire = (pts, act, i) => { line(pts, act ? C.yellow : C.cyan, 8);
    if (act) { let Ltot = 0; const segs = []; for (let k = 1; k < pts.length; k++) { const d = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); segs.push(d); Ltot += d; }
      for (let j = 0; j < Ltot / 70; j++) { let u = ((j * 70 + t * 260) % Ltot); let k = 0; while (u > segs[k] && k < segs.length - 1) { u -= segs[k]; k++; }
        const a = pts[k], b = pts[k + 1], f = u / segs[k]; circle(lerp(a[0], b[0], f), lerp(a[1], b[1], f), 11, C.white); } } };
  wire([[-370, -60], [-370, -200], [FX - 110, -200], [FX - 110, -60]], on, -1);
  for (let i = 0; i < 3; i++) wire([[FX + 100, BY[i] * 0.2], [150, BY[i] * 0.2], [150, BY[i]], [BX - 60, BY[i]]], on && i !== dead, i);
  // battery
  rr(-440, -60, 140, 110, 12); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.cyan; ctx.stroke();
  rr(-420, -78, 26, 18, 4); ctx.fillStyle = C.cyan; ctx.fill(); rr(-346, -78, 26, 18, 4); ctx.fill();
  ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.cyan; ctx.fillText('12V', -370, -4);
  out.bat = [x + -370 * s, y + 0];
  // flasher box
  const hf = o.hl === 'flasher';
  rr(FX - 110, -130, 220, 260, 24); ctx.fillStyle = C.xnavy; ctx.fill(); ctx.lineWidth = hf ? 12 : 9; ctx.strokeStyle = hf ? C.yellow : C.cyan; ctx.stroke();
  rr(FX - 60, -70, 120, 90, 10); ctx.fillStyle = on ? C.yellow : '#1C3A55'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; ctx.stroke();
  for (let k = 0; k < 4; k++) { line([[FX - 60 + 20 + k * 27, -70], [FX - 60 + 20 + k * 27, -88]], C.cyan, 5); line([[FX - 60 + 20 + k * 27, 20], [FX - 60 + 20 + k * 27, 38]], C.cyan, 5); }
  // the "eye" that watches current
  ell(FX, 80, 44, 24, C.white); circle(FX, 80, 16, C.ink);
  out.flasher = [x + FX * s, y - 140 * s];
  // bulbs
  const names = ['FRONT', 'SIDE', 'REAR'];
  for (let i = 0; i < 3; i++) {
    const lit = on && i !== dead, bx = BX, by = BY[i];
    if (lit) { ctx.save(); ctx.globalAlpha = 0.35; circle(bx, by, 100, TURN.amber); ctx.restore(); }
    ctx.beginPath(); ctx.arc(bx, by, 62, 0, TAU); ctx.fillStyle = i === dead ? '#1A2433' : (lit ? TURN.amber : C.xnavy); ctx.fill();
    ctx.lineWidth = o.hl === i ? 13 : 8; ctx.strokeStyle = o.hl === i ? C.yellow : (i === dead ? C.red : C.cyan); ctx.stroke();
    rr(bx - 80, by - 26, 24, 52, 6); ctx.fillStyle = C.cyan; ctx.fill();
    if (i === dead) { line([[bx - 30, by - 8], [bx - 8, by - 20], [bx + 4, by + 2]], C.red, 7); line([[bx + 12, by + 6], [bx + 30, by - 10]], C.red, 7); }
    else line([[bx - 30, by + 6], [bx - 15, by - 14], [bx, by + 6], [bx + 15, by - 14], [bx + 30, by + 6]], lit ? C.white : C.cyan, 7);
    if (o.labels !== false) { ctx.font = '900 42px Inter'; ctx.textAlign = 'left'; ctx.fillStyle = C.white; ctx.fillText(names[i], bx + 84, by + 2); }
    out.bulbs.push([x + bx * s, y + by * s]);
  }
  // current meter (under the flasher)
  const m = clamp(o.meter || 0);
  if (m > 0) {
    ctx.save(); ctx.globalAlpha = m; const lv = on ? live / 3 : 0, mx = FX - 170, my = 250, mw = 340;
    rr(mx, my, mw, 56, 28); ctx.fillStyle = '#12304A'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.cyan; ctx.stroke();
    if (lv > 0) { rr(mx + 8, my + 8, (mw - 16) * lv, 40, 20); ctx.fillStyle = live < 3 ? C.red : C.yellow; ctx.fill(); }
    line([[mx + 8 + (mw - 16), my - 10], [mx + 8 + (mw - 16), my + 66]], C.white, 5);
    ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.fillStyle = C.cyan; ctx.fillText('CURRENT', FX, my + 110);
    out.meter = [x + FX * s, y + (my + 28) * s];
    ctx.restore();
  }
  ctx.restore(); return out;
}
