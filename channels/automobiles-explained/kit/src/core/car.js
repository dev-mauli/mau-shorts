// Automobiles Explained: car components for the Inside Out look (flat fills, one darker shade, one light highlight).
// Cars face RIGHT; origin = ground point under the car's centre; at s = 1 a car is ~760 px long, ~330 px tall.
import { ctx, C, W, H, TAU, lerp, clamp, rnd, rr, circle, ell, line, fillAll, bigText } from './lib.js';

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
    engineBay(250, -130, 0.9, o.t || 0, o.inject ?? 1);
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
  ctx.restore();
  wheel(-240, o.rot || 0, xr); wheel(240, o.rot || 0, xr);
  ctx.restore();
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
