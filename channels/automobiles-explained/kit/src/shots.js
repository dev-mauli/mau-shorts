// SHOULD YOU WARM UP YOUR CAR? (Automobiles Explained test short): the shot list.
import { ctx, C, W, H, clamp, lerp, seg, eo, eio, eob, rnd, bigText, fillAll } from './core/lib.js';
import { L, Le, Wd, T } from './core/timing.js';
import * as K from './core/kit.js';
import * as V from './core/car.js';

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const pop = (lt, at, d = 0.3) => (lt > at ? eob(seg(lt, at, at + d)) : 0);
  const GY = 1080, CY = 1150;
  const hero = (o) => { K.man(o); V.winterWear(o.x, o.y, o.s); };

  // ── 1 · HOOK: frosty car idling, 10 MIN stopwatch ──────────────────────
  {
    const st = cut(0), warm = Wd('warm', 0) - st, mins = Wd('minutes', 0) - st;
    add({ id: 'S01', at: st, cam: [600, 820], zoom: 0.08, note: 'snowy street, hero + frosty car, exhaust on "warm", stopwatch on "minutes"',
      draw(lt, d, t) {
        V.snowStreet(t, GY);
        V.car({ x: 650, y: CY, s: 0.9, frost: 1, bob: lt > warm ? Math.sin(lt * 40) * 2 : 0 });
        V.exhaust(650 - 380 * 0.9, CY - 60 * 0.9, t, clamp((lt - warm) * 3));
        const p = eio(seg(lt, 0.1, 0.5));
        hero({ x: 170, y: 840, s: 0.5, arm: K.armPose(K.ARM.down, K.ARM.point, p), finger: lt > 0.4 ? 0 : null, mouth: 'smile', look: 1 });
        const sc = pop(lt, mins);
        if (sc > 0) { K.stopwatch(650, 520, 0.5 * sc, lt * 9); K.pill('10 MIN', 650, 760, 56, C.ink, C.white, sc); }
      } });
    cue(st + warm, 'thud', { gain: 0.5 }); cue(st + warm + 0.1, 'bubbles', { dur: 1.2, gain: 0.4 }); cue(st + mins, 'pop'); cue(st + mins + 0.2, 'tock');
  }

  // ── 2 · freezing: thermometer drops ────────────────────────────────────
  {
    const st = cut(1), fr = Wd('freezing', 1) - st;
    add({ id: 'S02', at: st, cam: [540, 760], zoom: 0.12, note: 'thermometer plunges, -10° on "freezing", heavy snow',
      draw(lt, d, t) {
        fillAll(V.CC.skyW); V.snowfall(t, 1, 90);
        V.thermometer(470, 800, 1, lerp(0.75, 0.12, eio(seg(lt, 0, 0.8))));
        const sc = pop(lt, fr); if (sc > 0) bigText('-10°', 790, 620, 140, C.white, -0.08, sc);
        V.snowflake(800, 900, 1.2 * pop(lt, fr + 0.15), lt, C.white);
      } });
    cue(st, 'whoosh'); cue(st + 0.05, 'slide', { dur: 0.7, gain: 0.6 }); cue(st + fr, 'pop');
  }

  // ── 3 · old cars with a carburetor ─────────────────────────────────────
  {
    const st = cut(2), old = Wd('old', 2) - st, carb = Wd('carburetor', 2) - st, s = 0.95;
    add({ id: 'S03', at: st, cam: [560, 900], note: 'vintage car rolls in, OLD CARS pill, CARBURETOR tag on the hood',
      draw(lt, d, t) {
        V.snowStreet(t, GY, 0.6);
        const k = eio(seg(lt, 0, 0.7)), x = lerp(-500, 540, k);
        V.car({ x, y: CY, s, old: true, rot: k * 9 });
        K.pill('OLD CARS', 540, 430, 64, C.ink, C.white, pop(lt, old));
        if (lt > carb) K.tag('CARBURETOR', 600, 620, 540 + 250 * s, CY - 210 * s, 60, pop(lt, carb));
      } });
    cue(st, 'whoosh'); cue(st, 'slide', { dur: 0.7 }); cue(st + old, 'pop'); cue(st + carb, 'pop');
  }

  // ── 4 · it mixed air and fuel (x-ray carburetor) ───────────────────────
  {
    const st = cut(3), air = Wd('air', 3) - st, fuel = Wd('fuel', 3) - st;
    add({ id: 'S04', at: st, cam: [560, 780], zoom: 0.1, note: 'x-ray carburetor: air arrows on "air", fuel mist on "fuel"',
      draw(lt, d, t) {
        K.xray(t);
        V.carburetor(480, 780, 0.9, t, clamp((lt - air + 0.6) * 3), clamp((lt - fuel) * 3), 0);
        K.pill('AIR', 480, 330, 60, C.cyan, C.ink, pop(lt, air));
        K.pill('FUEL', 790, 640, 56, C.yellow, C.ink, pop(lt, fuel));
      } });
    cue(st, 'whoosh'); cue(st + air, 'slide', { dur: 0.8, gain: 0.5 }); cue(st + fuel, 'sparkle', { dur: 0.8 });
  }

  // ── 5 · in the cold, fuel won't vaporize ───────────────────────────────
  {
    const st = cut(4), cold = Wd('cold', 4) - st, vap = Wd('vaporize', 4) - st;
    add({ id: 'S05', at: st, cam: [480, 800], zoom: 0.12, note: 'carburetor frosts over, fat fuel drops instead of mist, VAPOR crossed out',
      draw(lt, d, t) {
        K.xray(t);
        V.carburetor(480, 780, 0.9, t, 1, 1, clamp((lt - cold + 0.1) * 2.5));
        const sc = pop(lt, vap); K.pill('VAPOR', 480, 330, 64, C.cyan, C.ink, sc);
        if (lt > vap + 0.2) K.redX(480, 330, lerp(0.6, 0.3, eo(seg(lt, vap + 0.2, vap + 0.4))), clamp((lt - vap - 0.2) * 5));
      } });
    cue(st, 'whoosh'); cue(st + cold, 'sparkle', { dur: 0.9, gain: 0.6 }); cue(st + vap, 'pop'); cue(st + vap + 0.25, 'slam', { gain: 0.6 });
  }

  // ── 6 · cough, sputter, stall ──────────────────────────────────────────
  {
    const st = cut(5), cough = Wd('cough', 5) - st, sput = Wd('sputter', 5) - st, stall = Wd('stall', 5) - st, s = 0.95;
    add({ id: 'S06', at: st, cam: [540, 860], note: 'old car shakes, dark smoke, COUGH! SPUTTER!, stops dead on "stall"',
      draw(lt, d, t) {
        V.snowStreet(t, GY, 0.6);
        const running = lt < stall + 0.1, jerk = lt > cough && running ? Math.sin(lt * 55) * 7 : 0;
        ctx.save(); ctx.translate(jerk, 0);
        V.car({ x: 560, y: CY, s, old: true, bob: running ? Math.abs(Math.sin(lt * 30)) * -8 : 0 });
        ctx.restore();
        V.exhaust(560 - 375 * s, CY - 60 * s, t, lt > cough ? (running ? 1 : clamp(1 - (lt - stall) * 2)) : 0.4, true, 1.2);
        if (lt > cough && lt < stall) bigText('COUGH!', 330, 560, 110, C.white, -0.15, pop(lt, cough, 0.2));
        if (lt > sput && lt < stall) bigText('SPUTTER!', 740, 470, 96, C.white, 0.12, pop(lt, sput, 0.2));
        K.pill('STALLED', 540, 520, 80, C.red, C.white, pop(lt, stall));
      } });
    cue(st, 'whoosh'); cue(st + cough, 'boing', { gain: 0.6 }); cue(st + sput, 'boing', { gain: 0.6 }); cue(st + stall, 'thud');
  }

  // ── 7 · today: fuel injection (x-ray car) ──────────────────────────────
  {
    const st = cut(6), today = Wd('today', 6) - st, inj = Wd('injection', 6) - st, s = 1.1, cy = 1120;
    add({ id: 'S07', at: st, cam: [600, 900], zoom: 0.1, note: 'modern car in x-ray rolls in, TODAY pill, FUEL INJECTION tag on the engine',
      draw(lt, d, t) {
        K.xray(t);
        const k = eio(seg(lt, 0, 0.6));
        V.car({ x: lerp(1500, 540, k), y: cy, s, xray: true, rot: -k * 9, t, inject: lt > inj ? 1 : 0.25 });
        K.pill('TODAY', 540, 440, 64, C.ink, C.white, pop(lt, today));
        if (lt > inj) V.xtag('FUEL INJECTION', 560, 600, 540 + 250 * s, cy - 250 * s, 56, pop(lt, inj), K.pill);
      } });
    cue(st, 'whoosh'); cue(st, 'slide', { dur: 0.6 }); cue(st + today, 'pop'); cue(st + inj, 'pop'); cue(st + inj + 0.1, 'sparkle', { dur: 0.8, gain: 0.5 });
  }

  // ── 8 · sensors + computer measure the cold ────────────────────────────
  {
    const st = cut(7), sens = Wd('sensors', 7) - st, comp = Wd('computer', 7) - st, cold = Wd('cold', 7) - st;
    add({ id: 'S08', at: st, cam: [540, 800], zoom: 0.08, note: 'sensor reads -10°, signal runs to the ECU chip, COLD START on "cold"',
      draw(lt, d, t) {
        K.xray(t);
        const sa = pop(lt, sens), ca = pop(lt, comp);
        if (lt > comp) { ctx.save(); ctx.globalAlpha = clamp((lt - comp) * 4); ctx.strokeStyle = C.cyan; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(270, 820); ctx.lineTo(540, 820); ctx.stroke();
          for (let k = 0; k < 3; k++) { const ph = (lt * 1.4 + k / 3) % 1; ctx.beginPath(); ctx.arc(lerp(270, 540, ph), 820, 14, 0, 7); ctx.fillStyle = C.yellow; ctx.fill(); } ctx.restore(); }
        if (sa > 0) V.sensor(220, 840, 0.9 * sa, '-10°');
        if (ca > 0) V.chip(740, 820, ca, lt > cold ? 0.6 + 0.4 * Math.sin(lt * 10) : 0);
        K.pill('COLD START', 740, 520, 58, C.yellow, C.ink, pop(lt, cold));
      } });
    cue(st, 'whoosh'); cue(st + sens, 'pop'); cue(st + comp, 'pop'); cue(st + comp + 0.1, 'slide', { dur: 1.0, gain: 0.4 }); cue(st + cold, 'sparkle', { dur: 0.6 });
  }

  // ── 9 · spray exactly the right amount ─────────────────────────────────
  {
    const st = cut(8), spr = Wd('spray', 8) - st, right = Wd('right', 8) - st;
    add({ id: 'S09', at: st, cam: [540, 760], zoom: 0.14, note: 'cylinder close-up, injector sprays a fine mist, check on "right"',
      draw(lt, d, t) {
        K.xray(t);
        V.cylinder(540, 860, 0.85, 120 + Math.sin(lt * 3) * 30, 0, 0, t);
        V.spray(540, 860, 0.85, t, clamp((lt - spr) * 4));
        K.pill('PERFECT MIX', 540, 300, 54, C.yellow, C.ink, pop(lt, right));
        V.check(905, 560, 0.55, pop(lt, right + 0.1));
      } });
    cue(st, 'whoosh'); cue(st + spr, 'sizzle', { dur: 1.2, gain: 0.5 }); cue(st + right, 'pop');
  }

  // ── 10 · does idling ten minutes help? ─────────────────────────────────
  {
    const st = cut(9), idle = Wd('idling', 9) - st, eng = Wd('engine', 9) - st;
    add({ id: 'S10', at: st, cam: [560, 780], zoom: 0.1, note: 'car idling in the snow, stopwatch spinning, big ? on "engine"',
      draw(lt, d, t) {
        V.snowStreet(t, GY);
        V.car({ x: 600, y: CY, s: 0.9, frost: 0.8, bob: Math.sin(lt * 40) * 2 });
        V.exhaust(600 - 380 * 0.9, CY - 54, t, 1);
        K.stopwatch(560, 480, 0.5, lt * 12);
        K.pill('IDLING', 560, 760, 56, C.ink, C.white, pop(lt, idle));
        if (lt > eng) bigText('?', 880, 430, 260, C.yellow, 0.12, pop(lt, eng));
      } });
    cue(st, 'whoosh'); cue(st + idle, 'pop'); cue(st + eng, 'boing', { gain: 0.6 });
  }

  // ── 11 · not really, mostly a myth ─────────────────────────────────────
  {
    const st = cut(10), myth = Wd('myth', 10) - st - 0.05;
    add({ id: 'S11', at: st, cam: [540, 780], note: '10 MIN IDLE card, red X slams on "myth"',
      draw(lt) {
        fillAll(C.bg);
        const shake = lt > myth ? Math.sin(lt * 90) * 18 * Math.max(0, 1 - (lt - myth) * 4) : 0;
        ctx.save(); ctx.translate(shake, 0);
        const drop = eob(seg(lt, 0, 0.4));
        K.calendar(540, lerp(-400, 780, drop), 1, '10', 'MIN IDLE', lerp(-0.2, -0.04, drop));
        if (lt > myth) { const p = seg(lt, myth, myth + 0.2); K.redX(540, 780, lerp(1.9, 1, eo(p)), clamp(p * 3)); }
        ctx.restore();
      } });
    cue(st, 'whoosh'); cue(st + 0.35, 'thud'); cue(st + myth + 0.1, 'slam');
  }

  // ── 12a · idling warms it slowly ───────────────────────────────────────
  {
    const st = cut(11), burns = Wd('burns', 11) - 0.08;
    add({ id: 'S12a', at: st, cam: [540, 760], zoom: 0.06, note: 'engine temp needle barely creeps',
      draw(lt) {
        fillAll(C.bg);
        K.pill('IDLING', 540, 330, 64, C.ink, C.white, pop(lt, 0.05));
        V.gauge(540, 780, 1.1, lerp(0.04, 0.16, seg(lt, 0.2, 2.2)), ['C', 'H'], 'TEMP');
      } });
    cue(st, 'whoosh'); cue(st + 0.6, 'tock', { gain: 0.5 }); cue(st + 1.2, 'tock', { gain: 0.5 });
    // ── 12b · burns fuel going nowhere ──
    const st2 = burns, now = Wd('nowhere', 11) - st2;
    add({ id: 'S12b', at: st2, cam: [540, 760], zoom: 0.08, note: 'fuel gauge drops, speedo stuck at 0, 0 KM/H on "nowhere"',
      draw(lt) {
        fillAll(C.bg);
        V.gauge(290, 720, 0.78, lerp(0.7, 0.42, eio(seg(lt, 0.1, 1.6))), ['E', 'F'], 'FUEL', 0);
        V.gauge(790, 720, 0.78, 0, ['0', '180'], 'KM/H', 1);
        K.pill('0 KM/H', 540, 1080, 80, C.red, C.white, pop(lt, now));
      } });
    cue(st2, 'whoosh'); cue(st2 + 0.1, 'slide', { dur: 1.2, gain: 0.5 }); cue(st2 + now, 'slam', { gain: 0.5 });
  }

  // ── 13 · extra fuel washes oil off the cylinder walls ──────────────────
  {
    const st = cut(12), fuel = Wd('fuel', 12) - st, wash = Wd('wash', 12) - st, walls = Wd('walls', 12) - st, s = 0.85, cx = 540, cy = 860;
    add({ id: 'S13', at: st, cam: [540, 760], zoom: 0.12, note: 'heavy spray, fuel streams down the walls and strips the amber oil film',
      draw(lt, d, t) {
        K.xray(t);
        const w = seg(lt, wash, d - 0.1);
        V.cylinder(cx, cy, s, 200 + Math.sin(lt * 2.5) * 25, 1, w, t);
        V.spray(cx, cy, s, t, clamp((lt - fuel + 0.3) * 3), 1.7);
        if (lt > wash) { ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
          for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const ph = (lt * 0.9 + k / 3) % 1, yy = lerp(-400, 420, ph);
            if (yy > lerp(-410, 420, w) + 40) continue; ctx.beginPath(); ctx.ellipse(sd * 244, yy, 14, 30, 0, 0, 7); ctx.fillStyle = C.yellow; ctx.fill(); }
          ctx.restore(); }
        V.xtag('OIL FILM', 250, 300, cx - 250 * s, cy + 260 * s, 54, pop(lt, 0.15), K.pill);
        if (lt > walls) K.warning(880, 330, 0.55 * pop(lt, walls) * (1 + 0.05 * Math.sin(lt * 12)));
      } });
    cue(st, 'whoosh'); cue(st + fuel, 'sizzle', { dur: 1.0, gain: 0.5 }); cue(st + wash, 'slide', { dur: 1.2, gain: 0.5 }); cue(st + walls, 'alarm', { dur: 0.9, gain: 0.6 });
  }

  // ── 14 · warms up faster when you drive ────────────────────────────────
  {
    const st = cut(13), fast = Wd('faster', 13) - st;
    add({ id: 'S14', at: st, cam: [540, 760], zoom: 0.06, note: 'race: IDLING bar crawls, DRIVING bar shoots to full on "faster"',
      draw(lt, d, t) {
        fillAll(C.bg);
        bigText('ENGINE WARM-UP', 540, 320, 76, C.white);
        V.bar(120, 560, 840, lerp(0.02, 0.22, seg(lt, 0.2, d)), 'IDLING', C.pink);
        V.bar(120, 880, 840, lt > fast ? lerp(0.02, 0.95, eo(seg(lt, fast, fast + 0.9))) : 0.02, 'DRIVING', C.yellow);
        if (lt > fast) { V.car({ x: 830, y: 1150, s: 0.28, rot: lt * 10 }); K.speedLines(700, 1100, 0.6); }
      } });
    cue(st, 'whoosh'); cue(st + fast, 'zip'); cue(st + fast + 0.8, 'pop');
  }

  // ── 15 · start it, wait about thirty seconds ───────────────────────────
  {
    const st = cut(14), secs = Wd('thirty', 14) - st, done = Le(14) - st;
    add({ id: 'S15', at: st, cam: [540, 760], zoom: 0.08, note: 'stopwatch sweeps half a turn, 30 SEC pill, check',
      draw(lt) {
        fillAll(C.bg);
        K.stopwatch(540, 740, 0.85, Math.PI * eio(seg(lt, 0.2, done)));
        K.pill('30 SEC', 540, 1110, 76, C.ink, C.white, pop(lt, secs));
        V.check(830, 470, 0.6, pop(lt, done - 0.1));
      } });
    cue(st, 'whoosh'); cue(st + 0.6, 'tock', { gain: 0.5 }); cue(st + 1.2, 'tock', { gain: 0.5 }); cue(st + secs, 'pop'); cue(st + done - 0.1, 'pop');
  }

  // ── 16 · drive gently for the first few minutes ────────────────────────
  {
    const st = cut(15), gent = Wd('gently', 15) - st;
    add({ id: 'S16', at: st, cam: [540, 900], zoom: 0.06, note: 'car cruising calmly down the snowy road, EASY DOES IT pill',
      draw(lt, d, t) {
        V.driveRoad(t, GY, 300);
        V.car({ x: 540, y: CY, s: 0.9, rot: lt * 6, bob: Math.sin(lt * 9) * 2, lights: 0.6 });
        V.exhaust(540 - 380 * 0.9, CY - 54, t, 0.4);
        K.pill('EASY DOES IT', 540, 440, 60, C.ink, C.white, pop(lt, gent));
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 2.0, gain: 0.35 }); cue(st + gent, 'pop');
  }

  // ── 17 · clear the ice off your windshield ─────────────────────────────
  {
    const st = cut(16), clr = Wd('clear', 16) - st, ice = Wd('ice', 16) - st;
    add({ id: 'S17', at: st, cam: [540, 760], zoom: 0.08, note: 'iced-over windshield, scraper circles and clears a big hole',
      draw(lt, d) {
        const r = lerp(0, 420, eio(seg(lt, clr, d)));
        V.windshield(0, 1, r, 540, 740);
        const a = lt * 7, sx = 540 + Math.cos(a) * Math.max(r, 60), sy = 740 + Math.sin(a) * Math.max(r, 60) * 0.75;
        if (lt > clr - 0.3) V.scraper(sx, sy, 0.8, Math.cos(a) * 0.4);
        K.pill('ICE', 540, 470, 64, C.ink, C.white, pop(lt, 0.15) * clamp(1 - Math.max(0, r - 150) / 80));
      } });
    cue(st, 'whoosh'); cue(st + clr, 'sizzle', { dur: 2.0, gain: 0.45 }); cue(st + ice, 'pop', { gain: 0.5 });
  }

  // ── 18 · a warm engine won't help if you can't see ─────────────────────
  {
    const st = cut(17), help = Wd('help', 17) - st, cant = Wd("can't", 17) - st, see = Wd('see', 17) - st;
    add({ id: 'S18', at: st, cam: [540, 760], zoom: 0.1, note: 'frosted windshield with a tiny peephole, warning on "can\'t", ice wipes clear on "see"',
      draw(lt, d, t) {
        const r = lt > see ? lerp(90, 900, eo(seg(lt, see, see + 0.6))) : 90;
        V.windshield(lt > see ? t : 0, 1, r, 540, 760);
        if (lt < cant + 0.05) K.pill('WARM ENGINE', 540, 470, 58, C.ink, C.white, pop(lt, 0.1) * (lt > help ? clamp(1 - (lt - help) * 3) : 1));
        if (lt > cant && lt < see + 0.3) K.warning(540, 760, pop(lt, cant) * (1 + 0.06 * Math.sin(lt * 12)) * (lt > see ? clamp(1 - (lt - see) * 4) : 1));
      } });
    cue(st, 'whoosh'); cue(st + cant, 'alarm', { dur: see - cant, gain: 0.6 }); cue(st + see, 'sparkle', { dur: 0.8 });
  }

  // ── 19 · skip the ten minutes, just drive ──────────────────────────────
  {
    const st = cut(18), skip = Wd('skip', 18) - st, drv = Wd('drive', 18) - st;
    add({ id: 'S19', at: st, cam: [480, 800], zoom: 0.08, note: 'hero wags his finger at camera next to his car, grin + headlights on "drive"',
      draw(lt, d, t) {
        V.snowStreet(t, GY, 0.7);
        V.car({ x: 700, y: CY, s: 0.8, lights: lt > drv ? clamp((lt - drv) * 4) : 0 });
        const p = eio(seg(lt, 0, 0.4));
        hero({ x: 230, y: 840, s: 0.5, arm: K.armPose(K.ARM.down, K.ARM.point, p), finger: lt > skip ? Math.sin(lt * 11) * 0.35 : 0, mouth: lt > drv ? 'grin' : 'smirk', brow: 0.3, smirk: true });
        if (lt > drv) K.burst(1010, 1030, 1.2, clamp(1 - (lt - drv) * 1.5));
      } });
    cue(st, 'whoosh'); cue(st + skip, 'boing', { gain: 0.4 }); cue(st + drv, 'pop', { gain: 0.6 });
  }

  return { shots: S, cues: CUES };
}
