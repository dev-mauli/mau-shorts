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
