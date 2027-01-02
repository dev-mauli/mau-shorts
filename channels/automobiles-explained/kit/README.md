# Automobiles Explained: house kit

A complete Inside Out project (faceless-shorts skill engine) restyled for car explainers.
Example: "Should You Warm Up Your Car?" (58 s, 20 shots). Copy this whole folder to
~/faceless-shorts/<short-name>/, make data/ renders/ review/, then rewrite script.json + src/shots.js.

## Look
- Flat 2D, the skill's Inside Out palette. Real-world shots: snowy/sunny streets, flat pastel houses, grey road.
- X-ray shots (K.xray background): everything cyan line-art on navy, yellow = fuel/spark/active part.
- Red = danger or myth busted. One yellow caption word per chunk.

## Car components (src/core/car.js, import * as V)
- V.car({x,y,s,old,xray,color,shade,rot,frost,bob,lights,flip,t,inject}): side-view car facing right,
  origin = ground under its centre, ~760x330 px at s 1. old = rounded vintage car; xray = cyan see-through
  car with driver and pumping 3-cylinder engine bay.
- V.exhaust(x,y,t,a,dark,s) puffs · V.snowStreet(t,gy,flakes) · V.snowfall(t,a,n) · V.driveRoad(t,gy,speed)
- V.thermometer(x,y,s,level,label) · V.gauge(x,y,s,v,[l,r],title,redEnd) · V.bar(x,y,w,v,label,fill) · V.check(x,y,s,a) · V.snowflake
- X-ray parts: V.engineBay · V.carburetor(x,y,s,t,air,fuel,cold) · V.chip (ECU) · V.sensor · V.cylinder(x,y,s,py,oil,wash,t) · V.spray
- V.windshield(t,ice,clearR,hx,hy) first-person view with ice layer · V.scraper · V.winterWear (beanie+scarf over K.man)
- V.xtag(text,x,y,tx,ty,size,sc,K.pill): label with a CYAN pointer line, for x-ray backgrounds (K.tag's ink line vanishes on navy)

## Lessons
- K.tag's ink pointer line is invisible on the x-ray navy: use V.xtag there.
- Gauge labels sit inside the dial (radius 105); the title goes under the dial.
- Engine blocks must sit above the front wheel arch (wheel top is about y -125 at s 1) or the wheel hides them.

## Added 2026-12-08 (Stop Holding Your Car on the Clutch)
- V.hill(t,{ang,px,py,fly,scroll}) sunny city scene with a road rising right; returns yAt(x). fly = flyover on pillars. V.onSlope(x,yAt,ang,fn,lift) draws fn on the slope; V.brakeGlow(x,y,s,a) red brake-light glow on a V.car.
- V.clutchPack(x,y,s,t,{clamp,fw,ds,heat,wear,dust,hi}) x-ray side cross-section: flywheel, friction disc (yellow linings), pressure plate, diaphragm spring, shafts; spin shown as scrolling stripes (disc slower than flywheel = slipping). Returns {discX,flyX,plateX} for xtags.
- V.pedals(x,y,s,[clutch,brake,gas],hl,labels) front-view pedals on V.footwell(); V.handbrake(x,y,s,up,hl) side-view lever; V.gearPlate(x,y,s,from,to,k) H-pattern top view; V.manualBook(x,y,s) owner's manual.
- Lesson: V.car at s 0.65 is ~500 px long; two cars on a 1080 slope need x ≈ 260 and 820 or they touch / get cut by the frame.
- Lesson: pedal arms reach -420*s above the pads: ctx.clip() to their panel when drawing pedals inside a card.
- Lesson: gearPlate on footwell needs its own lighter plate (#3A404D) or it vanishes into the dark background.

## Added 2026-12-09 (Stop Warming Up Your Car Like This)
- V.fogStreet(t,gy,fog) foggy north-Indian winter morning (flat-roof blocks with water tanks, low sun, footpath, no snow) + V.fogBands(t,a,gy) drifting haze; use these instead of snowStreet for Indian winter.
- V.oilCircuit(x,y,s,t,k) x-ray engine front section: sump, oil pump, crank, cylinder, cams; amber oil travels the gallery as k goes 0..1. Returns {pump,crank,cams,sump} screen points for xtags.
- V.jug(x,y,s,level,t) measuring jug with yellow fuel, 50/100/150/200 ml marks (level 0.5 = 100 ml).
- V.glowLight(x,y,s,on) dashboard glow-plug lamp (coil icon, amber when on) for diesel cold starts.
- V.mistShield(t,mist,clear,vent) first-person windscreen on a foggy road, misted inside, demister clears it bottom-up.
- Lesson: V.gauge needle at v < 0.12 covers the left label (C / 0 / E): start needles at 0.15, or pass '' for that label.
- Lesson: don't put a check mark on a gauge centre; park it at the dial's upper-right (x+170, y-230).

## Added 2026-12-10 (Your AC Clears a Foggy Windscreen Faster)
- V.acPanel(x,y,s,{ac,def,fresh,recirc,temp,hl,press}) dashboard climate panel (~900x510): A/C, DEFROST, FRESH, RECIRC buttons with yellow lamps + COLD/WARM temp knob (temp -1..1). Returns button centres and knob for fingers/rings/X marks.
- V.finger(x,y,s,k) pointing index finger rising from below, tip at (x,y), k = press. V.drop(x,y,r,col,edge) teardrop. V.yArrow(x,y,len,ang,a) flat yellow arrow (K.arrow is red = danger only).
- V.hvacBox(x,y,s,t,{flow,wet,cond,drip,dry,heat,hl}) x-ray AC unit behind the dash: blower → EVAPORATOR (fins, yellow when hl 'evap') → heater core (pink when warm) → duct up to the windscreen; water rides in, beads on the fins, runs out the drain. Returns {evap,heat,drain,out,inlet}.
- V.breath(x,y,t,a,len) breath puffs drifting right · V.glassMacro(t,vap,k) close-up: vapour dots meet a cold glass slab and bead into droplets · V.acDrip(x,gy,s,t,k) AC condensate dripping under a parked V.car + puddle.
- Lesson: highlight rings around the acPanel knob need r ≈ 128 or they cover the button labels (knob centre is panel y+190).
- Lesson: a K.tag below a car sits right on top of the caption zone: use a small pill (46), keep it left of the rear wheel, and set the shot's cam y ≈ 1300 so the push-in moves it up, not down.

## Added 2026-12-11 (What Really Kills Your Car Battery)
- V.battery(x,y,s,{charge,corr,hl,label}) real-world 12 V battery (~550x440, origin = bottom centre): red + / black – terminals, yellow 12V label, charge strip (red below 0.35), corr = white-green terminal crust, hl 'pos'|'neg'|'both' yellow rings. Returns {pos,neg} terminal tops.
- V.batteryX(x,y,s,t,{rate,clock,cold,wear,hl}) x-ray lead-acid cross-section: 6 cells of lead plates in acid, yellow reaction sparks (rate; pass an integrated clock when slowing them), cold = frost rim + snowflakes, wear = plates eaten + red sludge, hl 'plates'|'acid'. Returns {plate,acid,sludge,pos,neg}.
- V.summerStreet(t,gy,heat) hot Indian summer street (big sun, flat-roof blocks) · V.heatWaves(t,a,gy,x0,x1,col) shimmer · V.fogRoad(t,gy,speed,fog) moving car on the foggy winter street.
- V.oilPour(x,y,s,t,thick) oil can pouring into a dish: thick 0 = thin fast stream, 1 = fat slow blobs + heaped pool (~420x640 at s 1).
- V.starterCircuit(x,y,s,t,{amps,spin,flow,hl}) x-ray battery → cable → starter motor → flywheel ring gear; amps 1..2 = more/bigger/faster current dots. Returns {bat,cable,starter,fly}.
- V.tester(x,y,s,k,ok,leads) handheld battery tester with bars + check; leads = V.battery's return to clip red/black leads. V.wireBrush · V.spanner (jaw at x,y) · V.bolt yellow lightning bolt.
- Lesson: wireBrush bristles point to -y: rotate by PI and place it ~150 px above the terminal so the bristles touch it.
- Lesson: a shot whose prop slides in from off-screen at lt 0 opens on an empty frame for ~0.3 s: pop it in place instead.
- Lesson: starterCircuit at s 0.95 centred on x 560 clips the flywheel at the right edge: x 500, s 0.9.
- Lesson: caption chunks must be 1-3 words; check every line's caps (4-word chunks slipped through in the first draft).

## Added 2026-12-12 (Coasting in Neutral Wastes Fuel)
- V.drivetrain(x,y,s,t,{eng,whl,gear,inject,flow,hl}) x-ray side section: 2-cylinder engine with injectors (yellow spray) → input shaft → gearbox (input gear top, output gear below; gear 0 = output gear slid out of mesh = neutral, 1 = meshed, yellow) → output shaft → wheel. flow = yellow arrows wheel → engine (engine braking / overrun). hl 'inj'|'gear'|'wheel'|'engine'. Returns {inj,engine,gear,gearIn,wheel,crank,box}.
- V.brakeDisc(x,y,s,t,{spin,squeeze,heat,hl}) x-ray brake disc + caliper (pads yellow; heat 0..1 turns disc/pads red with red heat waves for brake fade). Returns {pads,disc}.
- V.ghat(t,{ang,py,scroll}) Indian ghat road: layered green hills, yellow/white parapet stones, dashed centre line; returns yAt(x). V.carDown(x,yAt,ang,{s,rot,glow,old}) a car facing left rolling DOWN that slope, with bright brake lights (glow). V.tacho(x,y,s,v) rev counter (0-8).
- Lesson: V.drivetrain spans x -480..+770 (local): at s 0.8 centre it at x 430 or the wheel is cut off at the right edge.
- Lesson: bigText with C.ink fill on a yellow disc renders as a blob (ink outline + ink fill): use plain ctx.fillText for dark digits.
- Lesson: a pill timed on the last word of a split line may show for only 0.5 s before the next cut: time it on an earlier word.
- Lesson: brakeDisc heat waves rise ~400*s above the hub: keep pills at least 450*s above the disc centre.

## Added 2026-12-13 (Your Brake Pedal Shakes for a Reason)
- V.absLamp(x,y,s,on) dashboard (ABS) warning lamp, amber when on (~360x260).
- V.roadTop(off,x0,x1) top-down road with grass verges and a centre dash scrolling by off · V.carTop(x,y,s,{ang,steer,glow,lock,color}) car seen from above, nose up, front wheels steer, lock = red-outlined front wheels · V.cone(x,y,s) red/white cone from above.
- V.steerWheel(x,y,s,rot,col) front-view steering wheel (~400 px).
- V.absUnit(x,y,s,t,{ease,pump,hl}) x-ray ABS hydraulic unit: brake line in top-left, out right, release valve lifts with ease (pressure dots thin out), pump with eccentric lobe. Returns {valve,pump,inlet,outlet}.
- V.pressureGraph(x,y,w,h,k,n) x-ray brake-pressure plot (rise then saw-tooth pulses), k = drawn fraction. V.speedSensor(x,y,s,ang,lit,t) wheel-speed sensor probe with yellow signal arcs.
- Lesson: a skidding carTop must stop ~300 px short of the cone or it reads as a crash.
- Lesson: speedSensor below-left of a brakeDisc crosses a left-aligned label at y 950: right-align labels there.
- Lesson: "SCREECH!" on an ABS hook implies a skid: use "SLAM!" for hard-stop hooks.
- Lesson: an xtag pill placed at y > 1150 crowds the caption once the camera pushes in: keep pills at y <= 1080.

## Added 2026-12-14 (Never Open a Hot Radiator Cap)
- V.steam(x,y,t,a,s,n,col) soft white puffs rising straight up · V.bonnetUp(x,y,s,k,col,sh) raised bonnet + dark bay opening on a V.car (draw after it).
- V.bay(t,{cap,lift,level,hl,steam}) engine bay seen from above (bumper at the bottom): engine, upper hose, radiator with chrome pressure cap (cap = twist angle, lift 1 = cap gone, open neck), coolant tank with MAX/MIN marks (level 0..1, pink coolant), hl 'cap'|'tank'. Returns {cap,tank,max,min,hose}.
- V.handTop(x,y,s,rot,grip) hand seen from above with sleeve trailing down · V.cloth(x,y,s,rot) thick folded towel.
- V.coolingX(x,y,s,t,{flow,heat,air,hl}) x-ray cooling loop: engine block + water jacket → upper hose → radiator (cap on top) → lower hose + pump; dots yellow (hot) cooling to cyan down the radiator; air arrows from the front (right). Returns {engine,radiator,cap,hoseU,pump}.
- V.capX(x,y,s,t,{press,open,boil,hl,squeeze}) x-ray cross-section of a radiator pressure cap on its filler neck: spring, seal plate, coolant; press = yellow pressure arrows, open lifts the cap away with steam, boil = bubbles + red walls. Returns {spring,seal,cap,neck}.
- V.cooker(x,y,s,t,{whistle,hiss,flame}) Indian aluminium pressure cooker on a stove (cyan flames); whistle lifts the weight with steam + sound arcs. V.eruption(x,y,s,t,k) steam column + pink coolant drops out of an open neck.
- Lesson: side-by-side cap + cooker at 1080 wide cuts the cap off once the camera pushes in: stack them vertically (cap ~y 430, "=" ~690, cooker ~1160 at s 0.62).
- Lesson: xtag pills placed at x 930 run off the right edge; keep their centre <= 880 for 6-letter words at size 52.
- Lesson: a prop timed on the last word of a line ("manual") shows < 0.5 s: time it on the first word of the clause ("check").

## Added 2026-12-15 (You're Following Too Close)
- V.sunRoad(t,gy,speed) sunny Indian street (summerStreet, no shimmer) with lane dashes scrolling: for moving side-view cars in good weather.
- V.signPost(x,y,s,hl) roadside signpost (blue arrow board) drawn standing on the verge of a top-down V.roadTop scene, base at (x,y); hl = yellow ring. V.markLine(y,x0,x1,a) dashed yellow line across the road at the post: the 3-second-rule marker.
- V.gapBracket(x,y0,y1,col,a) vertical gap bracket between two top-down cars (yellow ok / red danger). V.rain(t,a,n) slanted rain streaks. V.shoe(x,y,s,rot) brown shoe + trouser leg resting on a V.pedals pad.
- Lesson: top-down carTop at s 0.55 is too small to read on a phone; use s 0.7-0.85 for two cars in one lane (lead y ~380, ours ~960).
- Lesson: to-scale top-down distance: carTop length 420*s px = ~4 m, so at s 0.35 1 m = 36.75 px (22 m = 809 px fits above a car at y 1120).
- Lesson: when one car closes on another, compute the stop point from both cars' half-lengths (210*s); our first draft overlapped the cars and read as a crash. No shock lines between nose-to-tail cars either: they imply an impact.
- Lesson: a shoe on the GAS pedal hides V.pedals' own GAS label: pass labels=false and draw CLUTCH/BRAKE/GAS yourself (GAS at x+390).
- Lesson: caption chunks that start with a repeated word ("one thousand one, one thousand two") match the wrong spoken word; start chunks on the distinct word (ONE *THOUSAND | *ONE | *TWO | *THREE).
- Lesson: the top-down road verges are 0-170 px; a signpost at x 95 s 0.95 fits; bigger crosses the road edge line.

## Added 2026-12-16 (Your Tyres Are Already 78% Nitrogen)
- V.GAS palette (n2 blue, o2 pink, green kiosk) · V.mol(x,y,s,'n2'|'o2',rot) gas molecule (N2 bigger blue, O2 smaller pink) · V.airJar(x,y,s,t,{label,labelCol,o2,out}) glass jar of 28 molecules (6 oxygen), out 0..1 = oxygen flies out the open top · V.airPie(x,y,s,k) 78/21/1 air pie.
- V.n2Station(x,y,s,hl) green N2 kiosk at a tyre shop (hose at x+110s, y-300s) · V.inflator(x,y,s,text,hl,press) digital air machine with -/+ buttons (returns plus/minus/hose) · V.pgauge(x,y,s,v,ang) handheld dial tyre gauge, chuck tip at (x,y), v = psi/60.
- V.tyreSide(x,y,s,{rot,valve,cap,green}) big wheel side view, returns {valve} tip · V.placard(x,y,s,hl,front,rear) door-pillar tyre-pressure sticker scene (fills frame) · V.sidewall(x,y,s,text,hl) sidewall close-up with text bent along the arc.
- V.tyreX(x,y,s,t,{leakO,leakN,hl}) x-ray tyre-wall macro: inside molecules, cyan rubber chains, O2 (fast) and N2 (slow) squeezing through.
- Lesson: V.gauge's '0' / '40' labels both sit at the dial bottom and read as one number: pass ['',''] and show the reading in a pill under the dial when a small difference matters.
- Lesson: sidewall text at 70 px runs off both edges; 52 px at R 900 fits "MAX PRESS 300 kPa (44 PSI)".
- Lesson: pgauge at angle -0.9 near a wheel at x 500 clips the dial on the right after the push-in: use -1.2 (more upright).

## Added 2026-12-17 (Stop Using High Beam in Fog)
- V.NF night-fog palette · V.nightFog(t,gy,fog,speed) foggy Indian street at NIGHT (dark blocks, lit windows, street lamp, scrolling lane dashes) · V.nightHaze(t,a,gy) flat fog veil + bands for night · V.veil(a,col) plain veil for any scene (e.g. top-down fog).
- V.beam(cx,gy,s,mode,a,k) headlight cone from a V.car (draw BEFORE the car): 'low' cut-off dipping to the road, 'high' long + tilted up, 'fog' low and wide from the bumper; k grows it. Returns the lamp point.
- V.glareWall(x,y,w,h,a) flat stacked glow = lit fog · V.bounceBack(x0,y0,x1,y1,t,a,n,spread) yellow arrows returning to the driver.
- V.nightPov(t,{beam,glare,edge,edgeHl,fog,icon}) first-person night windscreen: glare 1 = white wall, edge = road edge lines visible (edgeHl turns them yellow).
- V.beamIcon(x,y,s,'high'|'low'|'fog',on,hl) dashboard lamp symbols (blue high, green low/fog) · V.dashPanel() dark dash for them (pair with V.finger).
- V.droplet(x,y,r,a,lit) / V.dropletField(t,n,a,rmin,rmax,region) x-ray fog droplets · V.scatterRay(x,y,r,k1,k2,n,len) yellow ray hits a droplet and scatters every way.
- V.carFront(x,y,s,{lamps,fog,glare}) car seen from the front (~620x400), bumper fog lamps at (±235, -64)*s, glare = yellow rays.
- Engine fix (captions.js): a chunk's first word is now matched only AFTER the previous chunk's words, so a repeated word ("don't GO brighter. GO lower") no longer starts the next chunk early.
- Lesson: side-view car at s 0.7 left the top half of night shots empty; s 0.9 at x 320 fills the frame and the beams read on a phone.
- Lesson: V.bar's ink labels vanish on night/dark scenes: pass '' and draw white bigText labels above the bars.
- Lesson: top-down stopwatch + pill between two cars: lead car y 330, ours y 1040, stopwatch y 640 s 0.4, pill y 815 size 50, or the pill sits on our car.
- Lesson: grab the cover a few frames after a cut; on the cut itself the white flash washes it out.

## Added 2026-12-18 (Petrol in a Diesel Car Ruins It Like This)
- V.FS forecourt palette · V.fuelStation(t,gy) sunny Indian fuel-station forecourt (canopy on pillars, low blocks, concrete floor; no brand) · V.dispenser(x,y,s,{label,col,shade,digits,nozzle,hl}) fuel pump (PETROL green / DIESEL dark), returns {hose,top}.
- V.nozzle(x,y,s,rot,{slim,col,label,hl}) fuel nozzle, origin = spout tip pointing along rot; slim:false = thick diesel spout. Returns {hose}. V.hose(x0,y0,x1,y1,sag) sagging hose between dispenser and nozzle.
- V.carFlap(x,y,s,open,label) fuel flap on a side-view V.car (call after the car), returns the neck point for a nozzle tip.
- V.fillerNeck(s,{hw,len}) cutaway filler pipe along +x from the mouth (rotate the frame yourself, draw the nozzle after it so the spout shows in the bore).
- V.hpPumpX(x,y,s,t,{fluid,film,grind,flecks,hl}) x-ray high-pressure fuel pump: barrel, plunger on a cam, yellow lubricating film; grind = red walls + sparks + rattle, flecks = metal bits. Returns {film,plunger,out,cam,top}.
- V.filmMacro(t,{film,petrol,grind}) x-ray macro of two toothed metal surfaces with a yellow fuel film; pale petrol streaks wash it away; grind closes the gap with sparks.
- V.fuelSystemX(x,y,s,t,{flow,flecks,dmg,hl}) x-ray tank → pump → rail → 4 injectors in the engine; flecks ride pump→injectors, dmg turns pump/injectors red. Returns {tank,pump,rail,inj[4],engine}.
- V.jerry(x,y,s,text,col,sh) fuel can · V.phone(x,y,s,{t,text,sub,ring}) phone calling with ring arcs · V.ignition(x,y,s,a,{hl}) key switch, angles in V.IGN {OFF,ACC,ON,START}, returns label centres · V.tankDrain(x,y,s,t,level,flow) x-ray tank draining into a can · V.pumpPart / V.injectorPart loose replacement parts · V.speech(text,x,y,size,tx,ty,sc) speech bubble.
- Lesson: an x-ray car sliding in from x 1500 leaves an empty first frame: start it from x 800 (already partly in frame).
- Lesson: nozzles at s 1.25 and hpPumpX at s 0.95 read too small on a phone; use nozzle s 1.4-2.0 and hpPumpX s 1.15 (centre y 780, top pill at y 220).
- Lesson: yellow at alpha 0.45 on x-ray navy reads as muddy olive; use alpha 0.75 for diesel/fuel fills.
- Lesson: a red X on a dial label hides the word: scale it to 0.2 and offset it so the yellow label still reads.
- Lesson: ignition at s 1.3 puts START near the right edge: centre the dial at x 480.
- Lesson: a shot whose first prop drops in on a later word opens blank: show its pill or a placeholder prop (spanner) from lt 0.05.

## Added 2026-12-19 (Driving With the Handbrake On Does This)
- V.brakeLamp(x,y,s,on,word) dashboard parking-brake lamp: (!) in a circle with brackets + BRAKE, RED when on (~360x300). Pairs with V.absLamp on V.dashPanel.
- V.drumBrake(x,y,s,t,{spin,press,heat,cable,hl}) x-ray rear drum brake, front view: drum ring (rotating dots), two shoes with yellow linings that push out with press, return spring, anchor, expander, cable from below-left (yellow with cable), heat = red drum/linings + heat waves; hl 'shoes'|'drum'|'cable'. Returns {shoe, shoeL, drum, cable}.
- V.parkCable(x,y,s,t,pull,hl) parking-brake lever + cable overlaid on an x-ray V.car with the same x,y,s: lever lifts, yellow pulses run back to the rear wheel; hl 'lever'|'cable'|'wheel'. Returns {lever, cable, wheel}.
- V.padMacro(t,{glaze,heat,slip}) x-ray macro of a brake lining on a sliding drum/disc surface: rough yellow lining melts flat, amber and shiny (glaze), red rub glow, white slip marks. Returns {lining, surface}.
- V.fluidLine(x,y,s,t,{boil,flow}) x-ray brake fluid pipe (amber fluid) between master and wheel cylinders; boil = white vapour bubbles + red walls. Spans ~1100*s px: use s <= 0.86 centred at 540 or the end caps clip after the push-in.
- Lesson: a red brake lamp can also mean low brake fluid: label it "RED = CHECK HANDBRAKE", not "RED = HANDBRAKE ON".
- Lesson: a pill at y 1140 with size 84 on a zoom 0.12 shot touches the caption once the camera pushes in: y <= 1070, size <= 76.
- Lesson: pills near x 760 at size 64 with 13+ letters ("STILL PARKED!") run off the right edge: centre at x <= 710, size 58.

## Added 2026-12-20 (Your Back Seatbelt Saves the Driver Too)
- V.cabinX(x,y,s,{rear:'belt'|'none',fwd,push,lean,hl,hang,roll,shake}) x-ray side cabin: dash, wheel, engine, front + rear seats, belted cyan driver (yellow belt), rear passenger; fwd 0..1 throws an unbelted rear passenger into the front seat, push shoves the front seatback (turns red) + driver, lean = belted forward lean. hl 'rear'|'driver'|'rearBelt'|'driverBelt'. Returns {rearHead,rearChest,rearHip,drvHead,drvChest,drvHip,seatTop,rearSeat,front}.
- V.barrierX(x,gy,s) x-ray crash barrier (red stripes) · V.roadX(gy,off) x-ray road line + scrolling dashes. Crash recipe: car fixed at x 470 s 1.15, barrier at x 1004 s 0.8 + rem*1800 so it rushes in and touches the nose on the impact word.
- V.carPeople(x,y,s,{rearBelt,frontBelt,rearTilt,rearMouth,hl}) profile heads + shoulders in a modern V.car's windows (call right after V.car, same x,y,s); belt true = dark, 'hl' = yellow. Returns {rearHead,frontHead}.
- V.seatFabric() grey upholstery background · V.beltBuckle(x,y,s,k,hl) buckle close-up, tongue on webbing slides in as k 0..1 (use s 1.5 at x 440 y 860) · V.weight(x,y,s,text,col) gym weight block · V.manBelt(x,y,s,k,hl) yellow sash + lap belt over a front-view K.man (hl 'hips'|'chest'|'both' dashed rings) · V.studyCard(x,y,s,rot) CRASH STUDY paper.
- Lesson: belt webbing in BELT grey vanishes on seatFabric: the buckle uses a lighter WEB grey and a rim on the housing.
- Lesson: a profile-head belt must cross the shoulder high (y +24..+50 local) or the window bottom clips it away.
- Lesson: write caps with exactly one * per chunk and 1-3 words, then assert it in a script before CHECK (several chunks slipped through without a yellow word).

## Added 2026-12-21 (Never Fill Past the First Click)
- tools/respace.py: run right after words.py when Whisper is unavailable. Finds the real pauses in narration.wav, matches them to commas/full stops and re-times data/words.json, so captions and reveals stay on their words (`py tools/respace.py .`).
- V.nozzleX(x,y,s,t,{flow,level,suck,pull,trip,hl}) x-ray automatic nozzle in a filler neck: sensing hole, air tube, diaphragm, shut-off valve; level ~0.75 covers the hole, trip 1 = valve shut (red). hl 'hole'|'valve'. Returns {hole,valve,dia,tube,tip}. Best at s 0.93, y 800.
- V.tankX(x,y,s,t,{level,nozzle,flow,can,vap,purge,flood,spill,space,hl}) x-ray petrol tank + filler neck, with optional charcoal canister, vapour line and purge line to the engine; flood = liquid climbs into the canister, spill = leak at the neck, space = dashed empty space. With can: s 0.95 at x 530; without: s 1.1 at x 680, y 785.
- V.canisterX(x,y,s,t,{vap,liq}) charcoal canister close-up · V.engineLamp(x,y,s,on) amber check-engine lamp · V.nozzleHand(x,y,s,k) fist on a V.nozzle grip (same x,y,s, rot 0; k = squeeze).
- V.dispenser takes dsize (digit size; 54 for "₹2000", 60 touches the screen edges); V.nozzle takes grip (grip colour, lighter on navy).
- Lesson: V.dispenser's nozzle:true covers its digits; when the number matters draw V.nozzle(x, y-130, 0.52, PI/2) in the holster instead.
- Lesson: K.pill with C.ink background disappears on x-ray navy: use white background + ink text.
- Lesson: V.yArrow in yellow vanishes on yellow fuel: pass C.white.

## Added 2026-12-22 (Fast Charging Won't Kill Your EV Battery)
- V.car({..., ev:true, level, hl, heat}) x-ray EV: no engine bay; 6-cell floor battery pack between the wheels (level = yellow fill, hl = cell index or 'all', heat = red pack rim), small front motor + orange HV cable. V.evCell(x,y,s,i) = screen point of cell i (for xtags).
- V.EV palette (teal EV car `color: V.EV.car, shade: V.EV.carShade`, green kiosk, wall cream) · V.evPort(x,y,s,open) front-fender charge port on a modern V.car, returns socket · V.evCable(x0,y0,x1,y1,sag,ang,s) thick cable ending in a plug at the socket.
- V.dcCharger(x,y,s,{kw,sub,pct,hl}) DC fast-charger kiosk (~330x880, origin bottom centre): screen with big kW + battery % bar; holster at (x-20s, y-300s). V.wallBox(x,y,s,on) home wall charger, returns cable exit · V.homeWall(t,gy) Indian house front (cream wall, window, potted plant, porch).
- V.battIcon(x,y,s,pct,{col,text,rim,shake}) big flat battery icon (~560x280) with % text · V.miniCar(x,y,s,col) tiny car icon for crowd/study grids.
- V.cellMacro(t,{clock,rate,n,jam,hl}) x-ray lithium-ion cell: cathode, dashed separator, 10 graphite layers; yellow ions travel over and slide between layers; jam = red ions pile at the graphite surface (lithium plating). Returns {graphite,cathode,surface}.
- V.chargeCurve(x,y,w,h,k,mark80) x-ray charge-power curve (flat to 80 %, then tapers) with 0/80/100 % axis + POWER label; k = battery % drawn, mark80 = dashed yellow 80 % line. Returns the dot point.
- Lesson: cam pushes toward x 600+ crop a charger/wall box standing at x 890-910; keep cam x 540 and zoom <= 0.06 when a prop sits at the right edge.
- Lesson: a pill at y 1150 duplicating the caption word ("ON PURPOSE") collides with the caption after the push-in: drop it and put a check next to the top pill instead.
- Lesson: show a tapered kW on the charger screen once the battery is past 80 %, or the picture contradicts the narration.
- Lesson: bolts placed at y 260 near x 840 land on summerStreet's sun; keep decorations below y 450 on sunny scenes.

## Added 2026-12-23 (Your Car Hangs on a Tiny Pin in Park)
- V.selector(x,y,s,{at,lit,hl,red,shake}) automatic P R N D selector, top view (~420x760): at 0..3 slides the knob (P top), lit = yellow letter, red = stuck knob. Returns {knob, letter(i)}.
- V.pawlX(x,y,s,t,{rot,drop,load,ratchet,hl,wheel}) x-ray parking pawl: notched parking gear on the output shaft to a wheel, pawl on a spring-loaded pivot above; a notch sits at the top when rot = 0 mod PI/6, drop 1 = pawl tooth in the notch, load = red strain arrows + red gear, ratchet = pawl bouncing on spinning teeth with sparks; hl 'pawl'|'gear'|'notch'. Best at s 0.9, x 430, y 800. Returns {tip,gear,pivot,wheel,notch,arm}.
- V.autoPedals(x,y,s,[brake,gas],hl,labels) two-pedal automatic footwell (wide BRAKE + GAS); pair with V.shoe.
- V.inset(x,y,r,a,fn) round x-ray inset window (navy disc, cyan rim) over any scene; fn draws inside, clipped. Good for "what's happening inside" over a real-world shot.
- Lesson: a red X over a word pill ("BRAKES") hides the word: put a small X (scale ~0.17) just right of the pill instead.
- Lesson: an inset or tag timed on the last word of a line ("pin") shows for < 0.6 s; time it on an early word of the clause ("that", "metal").
- Lesson: an x-ray car on a slope with road py 1150 sits in the caption zone; use py ~1010 and inset at y ~360.

## Added 2026-12-24 (Red Dashboard Light Means Stop Now)
- V.LAMP palette (red, amber, green, blue, off, tile, rim) · V.lampTile(x,y,s,col,on,icon,hl) generic 360x260 dashboard lamp tile (same look as absLamp), icon(col) draws at the origin, hl = yellow ring.
- V.oilLamp / V.tempLamp(x,y,s,on,hl) red oil-pressure (oil can) and coolant-temperature (thermometer in waves) lamps · V.iconOil / V.iconTemp / V.engineIcon(col) the bare symbols.
- V.cluster(t,{speed,rpm,on:{low,high,engine,oil,temp},hl}) full-frame instrument cluster: speedo + rev counter + a strip of 5 lamps at y 1040; returns lamp centres.
- V.trafficLight(x,y,s,{r,a,g}) traffic signal (~240x700, pole below) · V.lampLegend(x,y,s,k,hl) INFO / CHECK SOON / STOP SAFELY colour card (k = rows shown).
- V.filmMacro now takes o.col / o.hi (e.g. V.CC.oil, V.CC.oilHi) for an oil film instead of yellow fuel.
- Lesson: cluster with cam pushed to x 730 cuts the speedo off on the left; use cam [600, 900-960], zoom <= 0.1.
- Lesson: the cluster rev needle at rpm 0.25-0.3 lies on the "2" label: use 0.37.
- Lesson: coolingX at s 0.95 clips its engine at the left edge after the punch-in; use s 0.84.
- Lesson: a traffic light that lights all three lamps reads wrong; light one at a time.
- Lesson: manualBook next to V.ignition at x 360 s 0.95 needs x >= 820, y 840 or it covers START.

## Added 2026-12-25 (Stop Braking Into Speed Breakers)
- V.car({..., pitch, glow, springs}) pitch = body nose-dive angle in rad (+ = front down; wheels stay put), glow = brake-light glow that follows the pitched body, springs = {hl:'front'|'rear'|'both', red} x-ray coil springs from each wheel up to the (pitched) body.
- V.coil(x0,y0,x1,y1,w,n,col,lw) generic coil spring between two points.
- V.speedBump(bx,gy,s,hl) side-view striped speed breaker on the wheel ground line (gy = car y + 24*s) · V.bumpZ(x,bx,s) its height · V.carOnBump(o) a V.car riding over it (tilts with the wheel heights, o.jolt kicks it up, o.pitch adds nose dive) · V.bumpTop(y) top-down striped breaker for V.roadTop.
- V.suspX(x,y,s,t,{pre,bx,bump,spin,hl,travel,slam}) x-ray quarter-car: body rail, top mount + bump stop, coil spring round a shock absorber, lower arm, wheel on a road that moves (body fixed in frame). pre = travel already used (braking dive), a hump at bx scrolls under the wheel; pre + bump > 1 bottoms out (red, kick). travel = bracket (yellow, red when short). hl 'spring'|'shock'|'both'|'body'. Best s 0.85 at x 600, y 740. Returns {spring,shock,stop,wheel,body,gap,comp,bottom}.
- V.sparks(x,y,t,a,s) scrape sparks spraying back-left.
- Lesson: suspX labels go on the LEFT (x 230-280); "SHOCK ABSORBER" needs size 36 at x 275 or it runs off the left edge.
- Lesson: K.shockLines / K.burst drawn over a car body read as grey scratches on the door: use bigText ("THUD!") + a jolt instead.
- Lesson: V.yArrow draws from x to x+len; on a 0.08 push-in keep x+len <= 800 or the head is cut off.
- Lesson: K.ARM.point puts the hand at the face (reads as scratching): use K.ARM.wave + finger for "here's the trick".
- Lesson: approaching-bump shots with bx 760 cut the car's rear off at the left; use bx 860 and keep the car's x >= 400.

## Added 2026-12-26 (Don't Fill Your Tyres to This Number)
- V.tyreSection(x,y,s,t,{b,air,hl,wear,bracket,off}) x-ray front cross-section of a tyre on its rim standing on the road (origin = contact centre on the road line, rim top y -430*s): b 0..1 = over-inflation bulge (tread crowns, contact shrinks to ~28 %), air = yellow pressure arrows, bracket = contact-width bracket under the road (yellow, red when b > 0.5), hl 'contact'|'tread'|'side', wear = red worn centre. Best s 1.25 at x 540, y 1000-1060. Returns {contact,tread,side,inside,rim,w}.
- V.treadTop(x,y,s,wear,edgeWear) tread strip seen from above (~520x820): wear rubs the centre flat (red-grey band) for over-inflation wear.
- V.sidewall now takes lit (6th arg): light grey embossed text, readable on a phone (the old dark text vanished in the contact sheet).
- Lesson: an xtag pointing at the tyreSection contact edge from above crosses the whole tyre; put the pill below the road on the right (x 820, y ~1058) instead.
- Lesson: a big number over the sidewall duplicates the caption right under it ("51 PSI" twice): use a small pill above the arc and push the camera into the text.
- Lesson: V.weight's label overflows at 6+ letters ('WEIGHT'); use 'KG' or another short word.
- Lesson: a "SHOWN EXAGGERATED" note (cyan, 34 px) keeps exaggerated x-ray deformations honest.

## Added 2026-12-27 (Stop Resting Your Hand on the Gear Lever)
- V.GL interior palette · V.cabin(t,{speed,wheel,rightHand}) cabin seen from behind a right-hand-drive driver: windscreen with scrolling road, dash, steering wheel on the right, centre console; returns {stick} = gear-stick base point. Pass rightHand:false (the right hand sits at the frame edge and reads as a blob after the push-in).
- V.gearStick(x,y,s,{lean,hl,red,wob}) manual gear stick + boot + knob with H pattern (origin = boot base), returns knob centre · V.restHand(kx,ky,s,k,press) driver's LEFT hand resting on the knob, arm from the lower right; k 0..1 brings it in, press squashes it.
- V.shiftX(x,y,s,t,{spin,slide,engage,press,wear,hl}) x-ray selector cutaway: knob + lever through the floor pivot → shift rail → selector fork whose pad sits in the groove of the sliding collar between two gears on the spinning shaft. slide ±1 engages a gear (dog teeth yellow with engage), press = red arrow on the knob + red rub glow and flecks at the groove, wear = red pad/groove. hl 'lever'|'fork'|'groove'|'collar'|'shaft'|'gears'|'rail'. Best s 0.78 at (540, 900). Returns {knob,pivot,rail,fork,pad,groove,collar,shaft,gearL,gearR}.
- V.forkMacro(t,{press,wear,spin}) x-ray macro: fork arm + pad in the collar groove, walls scroll (spinning), pad rubs the right wall (red glow, flecks), wear eats pad and notches the wall. Returns {pad,wall,fork}. Put the SHOWN EXAGGERATED note at the top (y 140): at y 1225 it sits on the caption.
- V.wheelHands(x,y,s,rot,hl) steering wheel with both hands at quarter to three (driver view), hl = yellow rings on the hands; works inside V.inset at s 0.5.
- Lesson: V.restHand at the same scale as gearStick hides the whole knob; use hand s ≈ 0.8 × stick s.
- Lesson: pills at y 300 over V.gearPlate at s 1.2-1.25 (y 820) cover the 1/3/5 labels: put them at y 170.
- Lesson: a top-down car dodging a cone must stay clear until the cone is past its tail: lane = 760 - 380*clamp(sin(PI*q)*1.6), cone x 760, or it reads as a hit.
- Lesson: a pill timed on the last word of a short line ("shift") never shows before the cut; time it on the first word of the clause ("only").
- Lesson: pills at x 840 with 8+ letters at size 60 clip the right edge after the push-in; keep x <= 780.

## Added 2026-12-28 (The Tiny Arrow Next to Your Fuel Gauge)
- V.FG fuel-gauge palette · V.pumpIcon(x,y,s,{hose,hoseHl}) dashboard pump symbol with the hose on 'left'|'right' (returns hose point) · V.fuelArrow(x,y,s,dir,col,hl) the filler-side triangle (dir -1 left / +1 right, hl = yellow ring).
- V.fuelGauge(x,y,s,{level,dir,hose,hl:'gauge'|'icon'|'arrow',hlA,hoseHl,arrowYellow}) big E–F fuel gauge, origin = needle pivot (face y -360..+440 local), pump symbol + arrow below the pivot; returns {arrow,icon,hose,tip,top}. V.fuelDash(t,o) = full-frame dash with it at (540, 760).
- V.forecourtTop(t) top-down fuel-station forecourt (island at x 540, dispensers at y 470 / 1010, returns their left/right hose points) · V.flapTop(x,y,s,side,{open,hl,red}) fuel flap on a top-down V.carTop (side -1 left / +1 right) · V.hoseTop(x0,y0,x1,y1,k,col,mid) top-down hose with nozzle dot.
- Lesson: top-down forecourt cars at carTop s 0.75 read too small on a phone; use s 1.0 (lanes x 330 / 750, park y 898 so the rear-quarter flap lines up with the lower dispenser) and a 0.14-0.2 push-in.
- Lesson: an xtag pill above the fuel gauge's left side covers the E label; put it below the arrow (y ~1135, size 50).

## Added 2026-12-29 (Filling Fuel in the Morning Won't Get You More)
- V.fuelStation(t, gy, {dawn, sun:[x,y], sunS}) now takes a dawn sky (peach, low orange sun) or a midday yellow sun; old calls are unchanged. V.MF palette · V.sunDisc(x,y,s,t,dawn).
- V.clock(x,y,s,h,label,lsize) wall clock (h in hours, 6 = 6 o'clock) with a big label under it; lsize is scaled by s, so use lsize 120-140 at s 0.45-0.6 or the label is unreadable.
- V.thermoX(x,y,s,level,hl) x-ray thermometer (cyan outline, yellow column) · V.measureX(x,y,s,t,level) x-ray measuring cylinder of petrol, returns {top,side} · V.litreBox(x,y,s,t,{warm,label,hl}) x-ray 1 L box of fuel molecules (warm spreads them, 49 → 36) · V.dotGrid(x,y,w,h,k,one) 1000-dot grid with one yellow dot.
- V.ugTankX(t,{gy,ch,td,sun,sunA,air,fuel,fuelHl,hl:'ground'|'tank',hlA,flow}) x-ray forecourt cutaway: canopy + dispenser outline above ground, soil bands, buried yellow petrol tank with fill pipe, sun on an arc (sun 0 dawn .. 1 afternoon), air thermometer (right) and tank thermometer. Returns {tank,pipe,ground,sun,airT,fuelT,disp,gy,ty}.
- Lesson: ugTankX with gy 640 put the tank in the caption zone; use gy 470, td 400 (tank y 710-1030) and keep pills at y <= 1150.
- Lesson: a "SHOWN EXAGGERATED" note at y 1215 sits under the caption; put it at y 150.
- Lesson: V.autoPedals labels are hidden by V.shoe on GAS: pass labels=false and draw BRAKE (390, 600) / GAS (900, 820) yourself.
- Lesson: a tyre that pops in on "tyres" leaves 1.5 s of empty frame after the line starts; show the main prop from lt 0.05.
- Lesson: the pgauge dial at valve angle -0.9 rises into a centred top pill; put the pill at x 370 and the check on the left (190, 330).

## Added 2026-12-30 (Premium Petrol Won't Make Most Cars Faster)
- V.combustX(x,y,s,t,{py,mix,spark,flame,knock,ring,heat,hc,boost,shake,hl}) x-ray combustion chamber: head with intake/exhaust valves + centre spark plug, piston on a true slider-crank (py 0 bottom .. 1 top), yellow air-fuel dots (heat turns some red), spark arc, yellow flame front from the plug, knock = red self-ignition pockets in both far corners, ring = red shock rings, hc = high-compression (piston rises higher), boost = yellow turbo arrows into the intake. hl 'plug'|'piston'|'chamber'. Best s 0.7 at (540, 720). Returns {plug,piston,chamber,cornerL,cornerR,intake,crank,ptop}.
- V.shield(x,y,s,text,col,t,hits,sub) octane shield badge (big number + small sub label, e.g. 'OCTANE' / 'RON'); hits = red knock zigzags bouncing off it.
- V.fuelPage(x,y,s,hl,line1,line2) owner's manual open at a FUEL page with a highlighted octane line; returns {line}. Label it "EXAMPLE PAGE".
- V.dispenser takes any label ('REGULAR' / 'PREMIUM' fit at 54 px); premium violet #7A4FD0 / #6340B0 keeps red for danger.
- Lesson: the '≠' glyph doesn't render in Inter Black here: draw an equals sign from two ink bars with a red slash.
- Lesson: combustX at s 0.6 reads too small on a phone; 0.7 at y 720 fits with pills at y <= 260 above the plug and the crank dipping into the caption zone (fine, not key action).
- Lesson: a dispenser with nozzle:true hides 'RON 95' digits behind the holstered nozzle; drop the nozzle when the screen text matters.

## Added 2026-12-31 (Never Put Your Feet on the Dashboard)
- V.dashX(x,y,s,{t,xray,feet,kick,lurch,pitch,hipX,bag,fire,wire,sensor,belt,legRed,hl,hlA,eyes,mouth,shake,wheelRot}) front-passenger side cutaway (car faces right, origin = cabin floor; spans local x -460..600, y -800..+190): seat, dashboard with the airbag module under its top, windscreen, roof, front wheel, and a passenger. Real look (shirt, jeans, skin, white bag) or xray (cyan, yellow bag). feet 0..1 lifts the shoes onto the dash top (curved path, two-bone legs), kick 0..1 folds the legs back so the knee lands by the face, lurch moves the body into the bag, bag 0..1 inflates from the module (aims at the head when feet are down), fire = inflator flash, wire = yellow pulses sensor → inflator, belt 0..1 draws sash + lap belt. hl 'module'|'dash'|'feet' (red ring, hlCol)|'floorFeet'|'chest'|'back'. Best at (450, 1110) s 1. Returns {foot,knee,head,chest,hip,module,bagC,back,dashTop,sensor,inflator}.
- V.tripScenery(off, gy) sunny highway backdrop (sun, two hill bands, trees and lane dashes scrolling by off) for dashX real shots (gy = DY + 220).
- V.timeBars(x,y,w,rows,k,dark) labelled race bars [[label, v, col, valueText]] on x-ray (dark) or light backgrounds.
- Lesson: a dashboard block that stops above the floor reads as a box on a stalk; take it down to the floor line.
- Lesson: a pill timed on the last word of a line ("face") shows < 0.5 s; time it on an earlier word ("knees").
- Lesson: a red pill at x 700, y 230 on tripScenery sits on the sun (880, 260); keep top pills at x <= 520 there.
- Lesson: in xtags, hide a bigText (WHY?) before the tag pops at the same spot, not 0.2 s after.

## Added 2027-01-01 (Stop Grinding Your Car Into Reverse)
- V.spurGear(x,y,r,n,rot,col,{add,lw,fill,blur,dir}) generic x-ray spur gear (front view, trapezoid teeth, hub + 4 holes); blur = white motion arcs for a fast spin.
- V.turnArrow(x,y,R,dir,a,a0,col) curved yellow rotation arrow around a gear (dir +1 clockwise, -1 anticlockwise).
- V.reverseX(x,y,s,t,{inRot,outRot,idRot,idle,clash,blur,arrows,hl,ok}) x-ray reverse gear set: input gear (left, FROM ENGINE) and reverse gear (right, TO WHEELS) apart, idler slides up into the gap (idle 0..1; at 1 all three mesh with correct tooth phase and counter-rotate), clash = red gears + sparks + shake at the idler/input contact (use idle ~0.9 with the input spinning), ok = meshed idler yellow, arrows = turn arrows (input CW, idler ACW, output CW). Best s 0.95 at (540, 760); works in V.inset at s 0.4-0.55. Returns {inG,idler,out,contact,meshY}.
- Lesson: V.gearPlate at s 1.2, y 820 puts its bottom labels (2, 4, R) under the caption: use s 1.05 at y 660 with top pills at y 130 (top labels sit at ~y 235).
- Lesson: V.shoe on the clutch pad hides the CLUTCH label; pass labels=false and draw CLUTCH above the pedal arm (290, 240), BRAKE/GAS at y 1030. A right-aligned label left of the shoe gets cut off by the push-in.
- Lesson: swap a top pill in place (REVERSE → NO SYNCHRO, OR → 1ST FOR A MOMENT) instead of stacking a second pill that lands on the plate or the caption.
- Lesson: a sheet's timestamp covers the top-left corner; check top pills in a full-size frame before "fixing" them.

## Added 2027-01-02 (Your Indicator Ticking Fast Means This)
- V.TURN palette (green tell-tale, amber lamps, dead grey) · V.blinkOn(t, rate) flasher ON half at rate flashes/min · V.blinkTimes(t0,t1,rate) ON times for 'tock' cues (ticks synced to the blinking).
- V.iconTurn(col,dir) / V.turnLamp(x,y,s,on,dir,hl) green turn-arrow tell-tale tile (dir -1 left, +1 right) on V.dashPanel.
- V.blinkers(x,y,s,{on,dead,hl,red}) amber front / side-repeater / rear indicator lamps on a modern side-view V.car (same x,y,s); returns their screen points. V.topBlink(x,y,s,{side,on,dead,red,ang}) the same on a top-down V.carTop.
- V.bulbX(x,y,s,{on,broken,led}) x-ray indicator bulb close-up: filament glows, broken 0..1 snaps it red and darkens the glass; led = LED chips instead of a filament.
- V.flasherX(x,y,s,{t,rate,on,dead,meter,hl,labels}) x-ray flasher circuit: 12V battery → FLASHER box (chip + watching eye) → FRONT / SIDE / REAR bulbs with current dots; dead bulb red, meter = CURRENT bar (red when a bulb is out). Best s 0.94 at (460, 780): wider cuts 12V on the left or FRONT on the right.
- Lesson: iconTurn's arrow is drawn pointing left at scale 1; check arrow direction in a full-size frame (first draft pointed the wrong way).
- Lesson: flasher-circuit shots need cam x ≈ 520; a push toward x 640 crops the bulb labels.
- Lesson: a pill that appears on the last word of a line ("speeds up") shows < 0.6 s; time it on the word before ("drop").
