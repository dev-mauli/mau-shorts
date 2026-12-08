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
