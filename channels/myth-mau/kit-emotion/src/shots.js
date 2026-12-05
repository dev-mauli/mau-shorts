// MYTH MAU · उर्मिला: वो त्याग जो किसी ने नहीं देखा. Everyday feeling → the myth → back to the viewer's home.
// One shot per line. Warm devotional flat 2D (src/core/myth.js). Soft cuts (warm flash, small punch-in).
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, TAU, circle, ell, line, rr } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as M from './core/myth.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.1);
  const soft = (t) => cue(t, 'whoosh', { gain: 0.25 });

  // modern home backdrop used by the everyday shots
  const kitchen = (t, { lamp = true } = {}) => {
    M.wall('#3A2E4A', '#2A2236', 1180);
    M.windowNight(90, 260, 300, 360, t);
    ctx.fillStyle = '#4A3A5A'; ctx.fillRect(620, 300, 380, 24); for (let i = 0; i < 4; i++) { ctx.fillStyle = ['#C8734A', '#B9C2CC', '#E9B949', '#8E98A4'][i]; rr(650 + i * 85, 220, 60, 80, 10); ctx.fill(); }
    if (lamp) M.lampHang(540, 140, t);
  };

  // ── 0 · HOOK: a mother, alone in the kitchen at night ─────────────
  {
    const st = cut(0);
    add({ id: 'S00', at: st, cam: [540, 760], zoom: 0.1, punch: 0, note: 'modern mother at night, eyes down',
      draw(lt, d, t) {
        kitchen(t);
        M.woman({ x: 540, y: 820, s: 0.95, t, modern: true, saree: C.teal, sareeD: '#225E60', border: C.gold, blouse: '#E9B949', hands: 'down', eyes: 'down', mouth: 'sad' });
        ctx.fillStyle = '#5E4A3A'; ctx.fillRect(-300, 1060, W + 600, 140); ctx.fillStyle = '#7A5E48'; ctx.fillRect(-300, 1050, W + 600, 22);   // counter
        M.plate(300, 1046, 0, 0.9); M.plate(330, 1030, 0, 0.9); M.plate(800, 1046, 0, 0.9);
      } });
    cue(0.2, 'bell', { gain: 0.5 });
  }
  // ── 1 · everything she does: chores pop around her ─────────────
  {
    const st = cut(1), w1 = Wd('सबके', 1) - st, w2 = Wd('सब', 1) - st + 0.05, w3 = Wd('कुछ', 1) - st;
    add({ id: 'S01', at: st, cam: [540, 700], zoom: 0.06, note: 'tiffin, clothes, tea badges pop around her',
      draw(lt, d, t) {
        kitchen(t);
        M.woman({ x: 540, y: 860, s: 0.85, t, modern: true, saree: C.teal, sareeD: '#225E60', blouse: '#E9B949', hands: 'down', eyes: 'open', look: lt > w3 ? 0.8 : -0.8, mouth: 'soft' });
        ctx.fillStyle = '#5E4A3A'; ctx.fillRect(-300, 1080, W + 600, 140);
        [['tiffin', 200, 420, w1], ['clothes', 880, 460, w2], ['tea', 200, 820, w3], ['tiffin', 880, 860, w3 + 0.25]].forEach(([k, x, y, at], i) => {
          if (lt > at) M.icon(i === 3 ? 'clothes' : k, x, y + Math.sin(t * 2 + i) * 6, lerp(0.3, 1, eob(seg(lt, at, at + 0.3))));
        });
      } });
    soft(st); cue(st + w1, 'pop', { gain: 0.4 }); cue(st + w2, 'pop', { gain: 0.4 }); cue(st + w3, 'pop', { gain: 0.4 }); cue(st + w3 + 0.25, 'pop', { gain: 0.35 });
  }
  // ── 2 · nobody looks: family faces the TV, she stands apart ─────────────
  {
    const st = cut(2), look = Wd('देखा', 2) - st;
    add({ id: 'S02', at: st, cam: [760, 760], zoom: 0.12, note: 'family on sofa backs to her, TV glow; she in doorway',
      draw(lt, d, t) {
        M.wall('#2A2438', '#201B2C', 1150);
        M.glow(110, 620, 520, '#9FC3FF', 0.18); ctx.fillStyle = '#1A1A24'; rr(-40, 430, 260, 170, 10); ctx.fill(); ctx.fillStyle = '#BFD7FF'; rr(-30, 440, 240, 150, 6); ctx.fill();
        ctx.fillStyle = '#4A3A5A'; rr(150, 860, 520, 220, 40); ctx.fill(); ctx.fillStyle = '#5A4A6A'; rr(130, 960, 560, 140, 40); ctx.fill();
        for (const [hx, hy, r] of [[260, 800, 62], [420, 790, 70], [570, 820, 50]]) { ell(hx, hy + 110, r * 1.3, 90, '#2E2A3E'); circle(hx, hy, r, '#1E1414'); }
        ctx.fillStyle = '#5A3E2E'; ctx.fillRect(790, 300, 260, 860); ctx.fillStyle = '#E9B97A'; ctx.fillRect(810, 320, 220, 840);
        ctx.save(); ctx.beginPath(); ctx.rect(810, 320, 220, 840); ctx.clip();
        M.woman({ x: 920, y: 820, s: 0.62, t, modern: true, saree: C.teal, sareeD: '#225E60', blouse: '#E9B949', hands: 'down', eyes: lt > look ? 'down' : 'open', look: -1, mouth: 'sad' });
        ctx.restore();
      } });
    soft(st);
  }
  // ── 3 · "रामायण में": mandala blooms into the epic ─────────────
  {
    const st = cut(3);
    add({ id: 'S03', at: st, cam: [540, 760], zoom: 0.14, punch: 0.1, note: 'mandala bloom, रामायण title',
      draw(lt, d, t) {
        M.skyNight(t, { moon: null });
        M.glow(540, 760, 700, C.saffron, 0.25);
        M.mandala(540, 760, lerp(100, 470, eo(seg(lt, 0, 0.8))), t * 0.15, 0.45);
        M.mandala(540, 760, lerp(60, 280, eo(seg(lt, 0.1, 0.9))), -t * 0.2, 0.55, C.flame);
        M.nameText('रामायण', 540, 770, 200, C.cream, eo(seg(lt, 0.25, 0.7)));
        M.petals(t, 16, 0.85);
      } });
    cue(st, 'bell', { gain: 0.7 }); cue(st + 0.2, 'sparkle', { dur: 1.4, gain: 0.5 });
  }
  // ── 4 · famous names shine, one is almost invisible ─────────────
  {
    const st = cut(4), kam = Wd('कम', 4) - st;
    add({ id: 'S04', at: st, cam: [540, 820], zoom: 0.08, note: 'राम सीता लक्ष्मण हनुमान bright; उर्मिला faint at bottom',
      draw(lt, d, t) {
        M.skyNight(t, { moon: null });
        M.mandala(540, 700, 520, t * 0.05, 0.12);
        [['राम', 330, 420, 0], ['सीता', 760, 470, 0.15], ['लक्ष्मण', 330, 700, 0.3], ['हनुमान', 760, 760, 0.45]].forEach(([n, x, y, at]) => {
          const a = eo(seg(lt, at, at + 0.4)); M.glow(x, y, 220, C.flame, 0.14 * a); M.nameText(n, x, y + 8, 130, C.gold, a);
        });
        const fa = lt > kam ? lerp(0.5, 0.16, eo(seg(lt, kam, kam + 0.6))) : eo(seg(lt, 0.6, 1)) * 0.5;
        M.nameText('उर्मिला', 540, 1020, 84, C.cream, fa);
      } });
    soft(st);
  }
  // ── 5 · Urmila revealed with her diya ─────────────
  {
    const st = cut(5), nm = Wd('उर्मिला', 5) - st;
    add({ id: 'S05', at: st, cam: [540, 640], zoom: 0.12, note: 'Urmila close-up, diya, mandala; name glows on उर्मिला',
      draw(lt, d, t) {
        M.skyNight(t, { moon: [860, 260], moonR: 70 });
        M.mandala(540, 560, 460, t * 0.1, lerp(0.15, 0.4, eo(seg(lt, nm, nm + 0.5))));
        M.woman({ x: 540, y: 870, s: 1.0, t, eyes: lt > nm ? 'cam' : 'down', mouth: 'soft' });
        if (lt > nm) M.nameText('उर्मिला', 540, 190, 120, C.flame, eo(seg(lt, nm, nm + 0.4)));
      } });
    soft(st); cue(st + nm, 'chime', { gain: 0.7 });
  }
  // ── 6 · exile: three silhouettes leave at sunset ─────────────
  {
    const st = cut(6);
    add({ id: 'S06', at: st, cam: [540, 1000], zoom: 0.1, note: 'Ram, Sita, Lakshman walk away down a road at sunset',
      draw(lt, d, t) {
        M.sunsetSky(t);
        for (let i = 0; i < 6; i++) M.tree(i < 3 ? 60 + i * 110 : 700 + (i - 3) * 130, 1160, 300 + rnd(i) * 160, '#3A2440', t);
        ctx.fillStyle = '#4A2A44'; ctx.fillRect(-300, 1120, W + 600, H);
        ctx.fillStyle = '#8A5A50'; ctx.beginPath(); ctx.moveTo(480, 1120); ctx.lineTo(600, 1120); ctx.lineTo(1000, 1700); ctx.lineTo(80, 1700); ctx.fill();
        const k = eio(seg(lt, 0, d)), y = lerp(1300, 1170, k), h = lerp(330, 210, k);
        M.walker(lerp(430, 505, k), y, h, t * 5, { bow: true });
        M.walker(lerp(530, 545, k), y - 5, h * 0.9, t * 5 + 1, { bow: false, hair: true, saree: true });
        M.walker(lerp(640, 590, k), y + 10, h, t * 5 + 2, { bow: true });
      } });
    soft(st);
  }
  // ── 7 · Lakshman follows his brother ─────────────
  {
    const st = cut(7), saath = Wd('साथ', 7) - st;
    add({ id: 'S07', at: st, cam: [540, 900], zoom: 0.1, note: 'Lakshman silhouette with bow strides after Ram',
      draw(lt, d, t) {
        M.sunsetSky(t);
        ctx.fillStyle = '#4A2A44'; ctx.fillRect(-300, 1180, W + 600, H);
        for (let i = 0; i < 4; i++) M.tree(i * 330 - 40, 1220, 420 + rnd(i + 3) * 160, '#3A2440', t);
        const k = eio(seg(lt, 0, d));
        M.walker(lerp(380, 470, k), 1210, lerp(520, 430, k), t * 6, { bow: true });
        M.walker(lerp(820, 650, k), 1240, lerp(720, 560, k), t * 6 + 2, { bow: true });
        if (lt > saath) M.nameText('लक्ष्मण', 790, 460, 88, '#FFF3D6', eo(seg(lt, saath, saath + 0.4)) * 0.9);
      } });
    soft(st);
  }
  // ── 8 · the palace at night, one lit window ─────────────
  {
    const st = cut(8), aka = Wd('अकेली', 8) - st;
    add({ id: 'S08', at: st, cam: [650, 830], zoom: 0.35, note: 'Ayodhya palace at night, push into Urmila\'s lit window',
      draw(lt, d, t) {
        M.skyNight(t, { moon: [230, 260], moonR: 70 });
        M.ground(1120, '#1A1E40');
        M.palace(540, 1130, 1.0, { lit: 1 });
        const [wx, wy] = M.URMILA_WIN; ctx.fillStyle = '#3A1A12'; circle(540 + wx, 1130 + wy - 8, 12, '#3A1A12'); ctx.beginPath(); ctx.moveTo(540 + wx - 18, 1130 + wy + 40); ctx.quadraticCurveTo(540 + wx, 1130 + wy - 4, 540 + wx + 18, 1130 + wy + 40); ctx.fill();
        if (lt > aka) M.nameText('अकेली', 540 + wx, 1130 + wy - 130, 56, C.cream, eo(seg(lt, aka, aka + 0.4)) * 0.85);
      } });
    soft(st);
  }
  // ── 9 · fourteen years pass: Devanagari numerals count up, moon cycles ─────────────
  {
    const st = cut(9), end = Le(9) - st + 0.3;
    const dev = (n) => String(n).replace(/\d/g, (c) => '०१२३४५६७८९'[c]);
    add({ id: 'S09', at: st, cam: [540, 760], zoom: 0.08, note: 'counter १ → १४ वर्ष, moon phases spin',
      draw(lt, d, t) {
        M.skyNight(t, { moon: null });
        M.mandala(540, 720, 440, t * 0.2, 0.18);
        const n = Math.max(1, Math.min(14, Math.ceil(eio(seg(lt, 0, end)) * 14)));
        M.glow(540, 700, 380, C.flame, 0.2);
        M.nameText(dev(n), 540, 700, 330, C.flame);
        M.nameText('वर्ष', 540, 960, 120, C.cream);
        for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + lt * 2.2, x = 540 + Math.cos(a) * 420, y = 720 + Math.sin(a) * 420; circle(x, y, 26, C.moon); circle(x + Math.cos(i) * 18, y - 6, 24, C.night); }
      } });
    soft(st); for (let k = 0; k < 7; k++) cue(st + k * (end / 7), 'tock', { gain: 0.5 });
  }
  // ── 10 · no complaint: Urmila calm, eyes lowered ─────────────
  {
    const st = cut(10);
    add({ id: 'S10', at: st, cam: [540, 560], zoom: 0.18, note: 'Urmila close-up, calm, no complaint',
      draw(lt, d, t) {
        M.skyNight(t, { moon: [880, 240], moonR: 60 });
        M.glow(540, 700, 600, C.saffron, 0.12);
        M.woman({ x: 540, y: 980, s: 1.25, t, eyes: 'down', mouth: 'soft' });
      } });
    soft(st);
  }
  // ── 11 · "लोक कथाओं में": an ornate folk-tale frame opens ─────────────
  {
    const st = cut(11);
    add({ id: 'S11', at: st, cam: [540, 760], zoom: 0.1, note: 'folk tale frame + लोक कथा label (not Valmiki)',
      draw(lt, d, t) {
        ctx.fillStyle = C.maroonD; ctx.fillRect(-300, -300, W + 600, H + 600);
        M.mandala(540, 760, 600, t * 0.05, 0.12, C.gold);
        const o = eo(seg(lt, 0, 0.6));
        M.frame(lerp(540, 120, o), lerp(760, 300, o), lerp(0, 840, o), lerp(0, 920, o), o);
        ctx.save(); ctx.beginPath(); ctx.rect(150, 330, 780, 860); ctx.clip(); ctx.globalAlpha = o;
        ctx.fillStyle = C.night; ctx.fillRect(150, 330, 780, 860); M.stars(t, 40, 340, 900, 9); circle(700, 480, 60, C.moon);
        M.zzz(420, 900, t, 1); M.zzz(640, 980, t + 0.5, 1);
        ctx.restore();
        M.nameText('लोक कथा', 540, 1090, 96, C.flame, eo(seg(lt, 0.3, 0.7)));
      } });
    cue(st, 'bell', { gain: 0.5 }); cue(st + 0.2, 'sparkle', { dur: 1.2, gain: 0.4 });
  }
  // ── 12 · Lakshman awake in the forest for fourteen years ─────────────
  {
    const st = cut(12), jaag = Wd('जागते', 12) - st;
    add({ id: 'S12', at: st, cam: [540, 650], zoom: 0.16, note: 'night forest, Lakshman on guard, eyes wide open, hut behind',
      draw(lt, d, t) {
        M.forestNight(t);
        M.hut(870, 1260, 0.9, 1);
        M.lakshman({ x: 470, y: 760, s: 0.9, t, eyes: lt > jaag ? 'wide' : 'open' });
      } });
    soft(st); cue(st + 0.2, 'crickets', { dur: 2.4, gain: 0.5 });
  }
  // ── 13 · his share of sleep drifts away from him ─────────────
  {
    const st = cut(13), neend = Wd('नींद', 13) - st;
    add({ id: 'S13', at: st, cam: [700, 700], zoom: 0.1, note: 'sleep-stars leave Lakshman and stream to the right',
      draw(lt, d, t) {
        M.forestNight(t, { moon: [860, 300] });
        M.lakshman({ x: 330, y: 760, s: 0.8, t, eyes: 'wide', glowA: 0.12 });
        for (let i = 0; i < 26; i++) {
          const p = clamp((lt - 0.1 - i * 0.045) / 1.2); if (p <= 0) continue;
          const x = lerp(330, 1250, eio(p)), y = 430 + Math.sin(p * 4 + i) * 90 - p * 120 + (i % 5) * 18;
          ctx.globalAlpha = Math.sin(p * Math.PI) * 0.95; M.star5(x, y, 12 + (i % 3) * 5, '#C9D6FF'); ctx.globalAlpha = 1;
        }
        if (lt > neend) M.nameText('नींद', 760, 300, 110, '#C9D6FF', eo(seg(lt, neend, neend + 0.4)));
      } });
    soft(st); cue(st + 0.15, 'sparkle', { dur: 1.6, gain: 0.55 });
  }
  // ── 14 · and Urmila sleeps in his place ─────────────
  {
    const st = cut(14);
    add({ id: 'S14', at: st, cam: [540, 760], zoom: 0.14, note: 'palace room, moon window, stars settle, Urmila asleep on palang',
      draw(lt, d, t) {
        M.wall('#2B2650', '#221E40', 1150);
        M.windowNight(640, 250, 330, 380, t);
        M.glow(540, 820, 500, '#9DB4FF', 0.12);
        M.bed(540, 1000, 1);
        M.woman({ x: 600, y: 880, s: 0.5, t, tilt: -Math.PI / 2, eyes: 'closed', mouth: 'smile', hands: 'rest', breathe: 0.5, showLegs: true });
        ctx.fillStyle = C.maroon; rr(330, 905, 520, 80, 30); ctx.fill(); ctx.fillStyle = C.gold; ctx.fillRect(330, 905, 520, 12);
        for (let i = 0; i < 18; i++) {
          const p = clamp((lt - i * 0.05) / 1.0); if (p <= 0 || p >= 1) continue;
          ctx.globalAlpha = Math.sin(p * Math.PI); M.star5(lerp(-80, 360 + (i % 4) * 30, eo(p)), lerp(420 + (i % 6) * 30, 760, eo(p)), 12, '#C9D6FF'); ctx.globalAlpha = 1;
        }
        M.zzz(330, 720, t, eo(seg(lt, 0.8, 1.3)));
      } });
    soft(st);
  }
  // ── 15 · nobody saw what she lost ─────────────
  {
    const st = cut(15), kho = Wd('खोया', 15) - st;
    add({ id: 'S15', at: st, cam: [540, 760], zoom: 0.12, note: 'Urmila alone, palace far away, her diya dims, a tear',
      draw(lt, d, t) {
        M.skyNight(t, { moon: [200, 260], moonR: 60 });
        ctx.save(); ctx.globalAlpha = 0.45; M.palace(540, 1240, 0.75, { lit: 0 }); ctx.restore();
        M.woman({ x: 540, y: 900, s: 0.95, t, eyes: lt > kho ? 'closed' : 'down', mouth: 'sad', tear: lt > kho ? eo(seg(lt, kho, kho + 0.8)) : 0, diyaLit: lerp(1, 0.55, seg(lt, 0, d)) });
      } });
    soft(st);
  }
  // ── 16 · her sacrifice: a big diya lights ─────────────
  {
    const st = cut(16), ty = Wd('त्याग', 16) - st;
    add({ id: 'S16', at: st, cam: [560, 760], zoom: 0.12, punch: 0.08, note: 'big diya ignites on त्याग',
      draw(lt, d, t) {
        M.skyNight(t, { moon: null });
        M.mandala(560, 700, 430, t * 0.1, lt > ty ? 0.35 : 0.1);
        M.diya(470, 960, 2.4, t, lt > ty ? eob(seg(lt, ty, ty + 0.35)) : 0);
      } });
    soft(st); cue(st + ty, 'ignite', { gain: 0.6 });
  }
  // ── 17 · without her the story is incomplete: her name joins the others ─────────────
  {
    const st = cut(17), poori = Wd('पूरी', 17) - st;
    add({ id: 'S17', at: st, cam: [540, 760], zoom: 0.08, note: 'callback: names, उर्मिला rises to full brightness',
      draw(lt, d, t) {
        M.skyNight(t, { moon: null });
        M.mandala(540, 700, 520, t * 0.05, 0.14);
        [['राम', 330, 420], ['सीता', 760, 470], ['लक्ष्मण', 330, 700], ['हनुमान', 760, 760]].forEach(([n, x, y]) => M.nameText(n, x, y + 8, 120, C.gold, 0.7));
        const k = eo(seg(lt, poori - 0.4, poori + 0.5));
        M.glow(540, 1010, 330, C.flame, 0.28 * k);
        M.nameText('उर्मिला', 540, 1010, lerp(84, 150, k), lt > poori - 0.4 ? C.flame : C.cream, lerp(0.2, 1, k));
        M.petals(t, 10, 0.8 * k);
      } });
    soft(st); cue(st + poori - 0.3, 'chime', { gain: 0.7 });
  }
  // ── 18 · today, in every home: windows light up ─────────────
  {
    const st = cut(18), ur = Wd('उर्मिला', 18) - st;
    add({ id: 'S18', at: st, cam: [540, 820], zoom: 0.18, note: 'night street of homes; windows glow; centre home brightest on उर्मिला',
      draw(lt, d, t) {
        M.skyNight(t, { moon: [860, 250], moonR: 60 });
        M.ground(1120, '#1A1E40');
        [[170, 1120, 0.75], [540, 1150, 1.05], [910, 1120, 0.75]].forEach(([x, y, s], i) => M.house(x, y, s, lt > 0.3 + i * 0.25 ? 1 : 0));
        if (lt > ur) { const k = eo(seg(lt, ur, ur + 0.4)); M.glow(540, 960, 460, C.flame, 0.25 * k); M.diya(470, 1080, 0.8 * k + 0.001, t); }
      } });
    soft(st);
  }
  // ── 19 · the mother who eats last ─────────────
  {
    const st = cut(19), aakhir = Wd('आख़िर', 19) - st;
    add({ id: 'S19', at: st, cam: [540, 760], zoom: 0.1, note: 'dining table, empty plates, clock 10:50, she eats alone',
      draw(lt, d, t) {
        kitchen(t, { lamp: true });
        M.clock(830, 200, 80, 10, 50 + Math.min(lt * 2, 6));
        M.woman({ x: 540, y: 800, s: 0.8, t, modern: true, saree: C.teal, sareeD: '#225E60', blouse: '#E9B949', hands: lt > aakhir ? 'eat' : 'rest', eyes: 'down', mouth: 'soft', showLegs: false });
        M.table(540, 1000, 900);
        M.plate(200, 990, 0); M.plate(380, 990, 0); M.plate(860, 990, 0); M.plate(560, 994, 1, 1.1);
      } });
    soft(st); cue(st + aakhir, 'tock', { gain: 0.4 });
  }
  // ── 20 · the wife who quietly packs away her dreams ─────────────
  {
    const st = cut(20), sap = Wd('सपने', 20) - st, chup = Wd('चुपचाप', 20) - st;
    add({ id: 'S20', at: st, cam: [540, 720], zoom: 0.08, note: 'dream badges float, then fly into a trunk; lid closes',
      draw(lt, d, t) {
        M.wall('#3A2E4A', '#2A2236', 1180);
        M.windowNight(700, 220, 280, 320, t);
        M.woman({ x: 280, y: 760, s: 0.8, t, modern: true, saree: C.blue, sareeD: C.blueD, blouse: C.saffron, hands: 'down', eyes: lt > chup ? 'down' : 'open', look: 1, mouth: lt > chup ? 'sad' : 'smile' });
        const open = lt < chup + 0.5 ? 1 : 1 - eio(seg(lt, chup + 0.5, chup + 0.9));
        M.trunk(820, 1110, 0.9, open * 0.8);
        ['brush', 'cap', 'plane'].forEach((k, i) => {
          if (lt < sap + i * 0.15) return;
          const hx = 640 + i * 165, hy = 560 - (i % 2) * 130;
          const p = eio(seg(lt, chup + i * 0.1, chup + 0.4 + i * 0.1));
          const sc = lerp(eob(seg(lt, sap + i * 0.15, sap + i * 0.15 + 0.3)) * 0.85, 0.2, p);
          if (p < 1) M.icon(k, lerp(hx, 820, p), lerp(hy + Math.sin(t * 2 + i) * 10, 1050, p), sc);
        });
      } });
    soft(st); cue(st + sap, 'sparkle', { dur: 0.8, gain: 0.4 }); cue(st + chup + 0.9, 'thud', { gain: 0.4 });
  }
  // ── 21 · unseen: only her diya is visible in the dark ─────────────
  {
    const st = cut(21), nahi = Wd('नहीं', 21) - st;
    add({ id: 'S21', at: st, cam: [540, 800], zoom: 0.1, note: 'she fades into darkness, only the diya stays lit',
      draw(lt, d, t) {
        ctx.fillStyle = '#0E0B18'; ctx.fillRect(-300, -300, W + 600, H + 600);
        const g = 1 - eo(seg(lt, nahi - 0.3, nahi + 0.5)) * 0.88;
        M.woman({ x: 540, y: 820, s: 0.95, t, modern: true, saree: C.blue, sareeD: C.blueD, blouse: C.saffron, eyes: 'down', mouth: 'soft', ghost: g, holding: false });
        M.diya(510, 920, 0.55, t, 1);
      } });
    soft(st);
  }
  // ── 22 · the whole home rests on her ─────────────
  {
    const st = cut(22), tika = Wd('टिका', 22) - st;
    add({ id: 'S22', at: st, cam: [540, 600], zoom: 0.12, note: 'woman with raised hands holding up the house',
      draw(lt, d, t) {
        M.skyNight(t, { moon: [880, 220], moonR: 55 });
        M.glow(540, 760, 620, C.saffron, lt > tika ? 0.3 : 0.12);
        M.ground(1240, '#1A1E40');
        const lift = eob(seg(lt, 0, 0.6));
        M.house(540, lerp(560, 400, lift), 1.15, 1);
        M.woman({ x: 540, y: 820, s: 0.75, t, modern: true, saree: C.teal, sareeD: '#225E60', blouse: '#E9B949', hands: 'up', eyes: 'open', look: 0, mouth: 'soft' });
      } });
    soft(st); cue(st + tika, 'chime', { gain: 0.5 });
  }
  // ── 23 · whose Urmila? She looks at you ─────────────
  {
    const st = cut(23), kaun = Wd('कौन', 23) - st;
    add({ id: 'S23', at: st, cam: [540, 600], zoom: 0.16, note: 'Urmila close-up, mandala, looks at camera on कौन',
      draw(lt, d, t) {
        M.skyNight(t, { moon: [860, 230], moonR: 60 });
        M.mandala(540, 560, 480, t * 0.12, 0.35);
        M.woman({ x: 540, y: 960, s: 1.2, t, eyes: lt > kaun - 0.5 ? 'cam' : 'down', mouth: 'smile' });
      } });
    soft(st); cue(st + 0.1, 'bell', { gain: 0.45 });
  }
  // ── 24 · say thank you today: namaste, petals, @MythMau ─────────────
  {
    const st = cut(24), dhan = Wd('धन्यवाद', 24) - st;
    add({ id: 'S24', at: st, cam: [540, 640], zoom: 0.1, note: 'namaste, petals, handle',
      draw(lt, d, t) {
        M.skyNight(t, { moon: null });
        M.glow(540, 700, 700, C.saffron, 0.25);
        M.mandala(540, 640, 500, t * 0.1, 0.35);
        M.woman({ x: 540, y: 900, s: 1.0, t, hands: lt > dhan - 0.3 ? 'fold' : 'diya', eyes: lt > dhan ? 'closed' : 'cam', mouth: 'smile' });
        M.petals(t, 22, eo(seg(lt, dhan, dhan + 0.6)));
        M.nameText('@MythMau', 540, 1780, 58, C.cream, eo(seg(lt, 0.4, 1)) * 0.85, 'Inter');
      } });
    soft(st); cue(st + dhan, 'bell', { gain: 0.7 }); cue(st + dhan + 0.1, 'sparkle', { dur: 1.6, gain: 0.45 });
  }

  return { shots: S, cues: CUES };
}
