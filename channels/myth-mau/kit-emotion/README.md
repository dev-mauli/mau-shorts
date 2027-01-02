# Myth Mau kit: everyday emotion (Hindi, warm devotional flat 2D)

The house format since 2026-12-05 (approved by Pandurang after the Urmila test Short).
A COMPLETE project template built on the faceless-shorts Inside Out engine, not a patch:
copy this whole folder to ~/faceless-shorts/<short-name>/ and add data/, renders/, review/.

## Story shape (every video)
1. 0-6 s HOOK FROM EVERYDAY LIFE: a feeling the viewer knows, shown in a modern Indian home ("क्या आपने कभी महसूस किया है...").
2. THE MYTH that holds that feeling, told simply and warmly, one vivid moment, named source; folk versions flagged ("लोक कथाओं में...").
3. THE CONNECTION back to the viewer's own life ("आज भी हर घर में एक उर्मिला है...") with 1-2 concrete modern images.
4. A SOFT QUESTION for the comments + a warm closing line (namaste / diya).

## Files
- script.json: the Urmila example (lang "hi", voice, music "devotional", lines + caps with one *yellow word each).
- src/shots.js: the Urmila example shot list (25 shots, one per line). Rewrite per video.
- src/core/myth.js: the look. glow, stars, skyNight, mandala (light, sparse), petals, diya (lit 0..1), woman({modern, saree, border, blouse,
  hands: diya|down|fold|up|eat|rest, eyes: open|down|closed|cam, mouth: soft|smile|sad, tear, tilt, ghost, holding}), walker (back-view
  silhouette: bow, hair, saree), lakshman (front, bow in right hand, eyes open|wide), palace + URMILA_WIN, ground, tree, forestNight, hut,
  sunsetSky, wall, windowNight, lampHang, table, plate, clock, trunk, icon(brush|cap|plane|tiffin|clothes|tea), house, nameText (Tiro
  Devanagari for elegant names, 'Deva' 900 or 'Inter'), frame (ornate folk-tale border), zzz, star5, bed.
- src/core/lib.js: palette C incl. the devotional colours (night, saffron, flame, gold, maroon, dskin, dhair, capHi ...).
- src/core/captions.js + timing.js: Devanagari captions ('Deva' = Noto Sans Devanagari 900), Unicode word matching.
- src/main.js: soft cuts (warm flash 0.22, punch-in 0.05; per shot `punch`, `noFlash`).
- tools/voice_hi.py: Kokoro with script.json "lang": "hi" and "।" as a sentence end. tools/words_hi.py: word timing by Devanagari length.
- tools/mix.py: adds music "devotional" (original tanpura drone + bansuri-like Bhairavi phrases) and cues bell, chime, ignite, crickets.
- Older gods/props live in ../kit/kit.js (Paper Atlas engine). Port a component into myth.js in THIS look (flat, warm, dignified) when a story needs it.

## Lessons from QA
- Back-view silhouettes: round head + small bun, never a pointed top (reads as a hood).
- Keep mandalas light (alpha ≤ 0.4) and behind faces; never let petals cover a face.
- Write numbers as words in caps too ("चौदह"): Latin digits fall back to another font.
- Keep key action above y 1250 (caption zone 1250-1550).

## Added 2026-12-06 (Shabari run)
- woman(): new options hairC (grey hair for elders; braid beads follow it), ascetic (no sindoor/gold/jhumka; rudraksha mala + chandan tilak), wrinkle 0..1, prop(hx, hy) draws any prop at the chest hands (basket, covered dish).
- lakshman(): skin/skinD/dhoti/dhotiD/cloth/smile/blessing (left hand raised in abhaya) params. ram(o): Shri Ram in vanvas (shyam blue skin, yellow pitambar, jata, bow) on the same rig.
- sage(): rishi teacher (white beard + jata, saffron robe, rudraksha, tripundra; hand 'bless'|'down').
- basket(x,y,s,n) fruit basket · berTree · lakeDawn (Pampa lake, lotuses) · lotusFlat · door(x,y,w,h,open,lit) · phone(x,y,s,t,ring,label) · heart · coveredDish · steam.
- Lesson: in the 'Deva' caption font the anusvara on ईं ("गईं") is invisible; reword (e.g. "छू लिए") or avoid ईं in caps.
- Lesson: kneeling figure = woman({showLegs:false, tilt ≤ 0.32}) on a folded saree lap ellipse; keep the bow gentle.

## Added 2026-12-07 (Dhruva run)
- child(o): a boy (big head, small body). prince (dhoti, angavastra, small mukut; crown:false = forest top-knot + rudraksha) or modern (shirt/shorts). hands down|reach|fold|lap|hold(prop) · eyes open|down|closed|cam|up · mouth soft|smile|sad|open · tear · seated (cross-legged) · bob · glowA.
- king(o): seated king (crown, moustache, maroon angavastra), arm rest|hold (child on his knee), eyes open|down|side. throne(x,y,s): simhasana. hall(t, fy): palace interior (pillars, arches, lamps, carpet).
- vishnu(o): four-armed Shri Vishnu, shyam blue, kirita mukut, urdhva pundra, makara kundala, kaustubha, vaijayanti, pitambar; upper right chakra (viewer's left), upper left shankha, lower right padma (bless 0..1 lifts it), lower left on the gada. Parts: chakra(x,y,r,rot,a), shankh(x,y,s,rot), gadaFlat(x,y,s,rot).
- poleSky(t,{cx,cy,rot,trail,bright}): night sky wheeling round the still Dhruva tara. adultShadow(x,y,h,point): a parent's shadow on the wall. sunHot, snow, report (test paper, red cross, no digits), trophy, books, cloud.
- woman(): new options crown (queen's mukut), flip (mirror the figure), hands 'stop' (palm out) and 'touch' (right hand to touch=[x,y] local), mouth 'stern' (with angled brows), unmarried (no sindoor/mangalsutra).
- Lesson: a raised 'stop' palm must point at the person it addresses: mirror the woman with flip:true rather than letting the arm cross another figure (it landed on the king's face).
- Lesson: kneeling with showLegs:false: put the saree lap ellipse right under the torso (y + ~0.18*s*1000) and on the floor line, or she floats.
- Lesson: 156 Hindi words at hm_omega x1.08 ≈ 58.6 s with lead 0.4 / gap 0.28 / outro 1.1; 190+ words runs ~76 s.

## Added 2026-12-08 (Sudama run)
- hero(o): standing/seated man on the lakshman scale. look 'krishna' (shyam blue, pitambar, kirita + mor pankh, makara kundala, urdhva pundra, vanamala, bansuri at the waist) · 'sudama' (thin, patched off-white dhoti, worn angavastra, shaved head + shikha, tulsi mala, chandan tilak, light beard) · 'modern' (shirt/trousers, short hair, moustache option, shirt/shirtD/pants colours). hands down|hold|behind|around(aroundX)|open|eat|phone|fold · eyes open|down|closed|happy|cam|up · mouth soft|smile|grin|sad|open · tear · walk · seated · flip · prop(x,y).
- child(): new skin/skinD and feather (child Krishna: blue skin + mor pankh in the top knot).
- peacockFeather · flute · potli(open) · chivda (flattened rice) · giftBox · kalash · thaal · dwarka(t) (golden palace by the sea at sunset) · gateway (huge palace torana) · pothi (palm-leaf manuscript) · ashramDay(t).
- Lesson: in a side-hug ('around') keep the hand at shoulder height (y ≈ -92 local) or the arm crosses the friend's chin.
- Lesson: 152 Hindi words at hm_omega x1.08 with lead 0.4 / gap 0.26 / outro 1.0 ≈ 58.5 s.

## Added 2026-12-09 (Karna run)
- hero(): new look 'epic' (any value other than krishna/sudama/modern) = bare-chested Mahabharata figure with hair cap + top knot, tilak, small gold studs. New options: kavach (Karna's golden scale breastplate with sun boss), kundal (Karna's sun earrings), crown, longHair, moustache (now also for epic), beard (colour, e.g. elders), hairC, skinC/skinDC, dhoti/dhotiD, clothC (angavastra), big (broader build, e.g. Bhima 1.15), wrinkle (face lines), shake (trembling px), janeu:false, bend (bow from the waist, upper body only, radians). hands 'bow' (bow upright at left hand), 'gada' (mace upright at right side), 'staff', 'point', 'bless'. mouth 'smirk' | 'stern' (angled brows).
- Cast presets used: Karna {kavach, kundal, longHair, moustache, maroon dhoti}, Arjuna {skinC '#A8724F', white dhoti, saffron cloth, hands bow}, Duryodhana {crown, yellow dhoti, maroon cloth, gada}, Bhima {big 1.15, green dhoti, gada}, Adhiratha {grey hairC + beard, wrinkle, off-white dhoti, staff}, Kripacharya = sage({robe '#F6F1E4'}).
- arena(t, fy, {crowdA}) rangabhumi at golden hour · crowd(y, t, {turn}) front-row silhouettes · tarazu(x,y,s,tilt,leftFn,rightFn) balance scale · target(x,y,s,hits) · chabuk (whip) · mukut (crown alone) · jhola (cloth bag) · glint · farm · site (building site) · cityNight.
- Lesson: a long-haired clean-shaven warrior reads as female at Shorts size; give male epic figures a moustache.
- Lesson: for a bow/pranam use bend (waist) not tilt (whole body tilts and looks like falling).
- Lesson: figures at s 0.55-0.65 in two-shots read too small on a phone; use s 0.75-0.85 with feet around y 1300.
- Lesson: 151 Hindi words at hm_omega x1.08 with lead 0.4 / gap 0.22 / outro 1.0 ≈ 58.9 s (159 words ran 62.5 s).

## Added 2026-12-10 (Yashoda / Damodara run)
- gokulHome(t, fy, {warm}): Gokul mud-wall home interior (lime band, mandana motif, arched niche, earthen floor). chulha(x,y,s,t,boil): clay stove with a milk pot that rises and spills over (boil 0..1).
- matki(x,y,s,broken): clay pot of curd; broken 0..1 flies shards and spills curd. makhan(x,y,r): butter lump. ulukhal(x,y,s,{upturned}): wooden mortar (upturned = a seat). ropeCoil(x,y,s). chhadi(x,y,len,rot): thin cane.
- waistRope(cx,cy,rx,gap,{knots,tail,glowA}): rope round a child's waist; gap (radians) leaves the "two fingers short" opening; knots for joined ropes; tail runs to a mortar. Also works as a big ring round a name card (rx 470 clears a 150 px Tiro word).
- monkey(x,y,s,t,{flip,eat}): friendly grey langur, black face. sweat(fx,fy,k,t,a): drops at the temples. fallingFlowers(x,y,t,a,n): jasmine falling from hair. cosmos(t,cx,cy): deep-space galaxy swirl + planets on rings.
- child(): new gold:true = gold necklace without crown (Bal Krishna: prince, crown:false, gold, feather, blue skin, yellow dhoti). woman(): new handProp(hx,hy) draws a prop at the right hand in any pose (e.g. a cane).
- Lesson: woman hands 'fold' at s ~0.95 reads as crossed arms; for a devotional intro use hands 'diya'.
- Lesson: 173 words at hf_alpha x1.07 ran 64.9 s; 158 words at hf_alpha x1.08 with lead 0.4 / gap 0.22 / outro 1.0 = 59.8 s (voice ends 58.6 s). Aim for ~150 words with hf_alpha.

## Added 2026-12-11 (Bharata / Ram's paduka run)
- paduka(x,y,s,{a,glowA,rot}): Shri Ram's pair of gold-rimmed wooden sandals (toe knobs, heel inlay, soft glow). chhatra(x,y,s,a): royal white umbrella canopy (origin = pole top). mithai(x,y,s): steel plate of laddoos. chair(x,y,s): wooden dining chair (the "empty place kept" image).
- hero(): new hands 'head' (both hands steady prop on the head; prop drawn after the head at (0,-500)) and 'stop' (palm out, refusing; use flip so the palm faces what is refused).
- hero(): bare-armed (non-modern) figures now get a skinD outline on arms and namaste palms. Lesson: on a bare chest, skin-on-skin folded hands vanish and read as crossed arms.
- Cast presets used: prince Bharata {epic, moustache, maroon dhoti, gold cloth}; Bharata in valkala {epic, moustache, dhoti '#9C7A54', cloth '#B08A5E'}; Ram = ram().
- Lesson: keep a refusing palm clear of the throne (it read as touching it); 4-word caption chunks wrap to two lines: keep chunks ≤ 3 words, short ones.
- Lesson: 152 Hindi words at hm_omega x1.08 with lead 0.35 / gap 0.2 / outro 1.0 = 58.9 s (164 words ran 63.7 s).

## Added 2026-12-12 (Arjuna / Gita ch. 1-2 run)
- chariot(x,y,s,t,{riders(deckY), horses, flag, wheelRot, trot, flagA}): Arjuna's ratha in side view (horses right): carved maroon/gold side panel hides riders' legs, spoked wheel, four white horses (Gita 1.14), kapidhvaja flag with hanumanEmblem (Gita 1.20). Riders stand at y = deckY - 580*s (hero) or sit at deckY - 445*s; Krishna (charioteer) at x 140, Arjuna at x -140, s ~0.6.
- horse(x,y,s,t,{trot,shade,toss}) white horse side view · hanumanEmblem(x,y,r) · gandiva(x,y,s,rot,a) Arjuna's bow alone (origin = grip) · kurukshetra(t, fy, {armiesA, sun, dust}) dawn battlefield with two armies (saffron vs maroon pennants) · armyRow(x0,x1,y,t,{...}) · studyDesk(x,y,s,t,{lamp}) desk + lamp cone + books + notebook · mango(x,y,s,a) (the "fruit" of action).
- tools/mix.py: new cue 'shankh' (conch call, dur ~2 s).
- Cast presets: Arjuna {epic, skinC '#A8724F', white dhoti, saffron cloth, moustache, crown}; Drona {epic, white hairC + beard, wrinkle, saffron dhoti, bow, flip}; Bhishma {epic, white hair + beard, crown, white dhoti, gold cloth, hands down}; Kaurava cousins {crown, gada}; modern son {shirt '#4C6FB5'}.
- Lesson: shankh() rotated by PI reads as a fish; keep rot ~0.35 with the spire to the right and draw sound rings from the mouth (left).
- Lesson: sweat() forehead y = figure y - s*270 (s*340 lands on a crown). Bhishma with a bow crossed a cousin's face in a three-shot: give the centre figure hands 'down'.
- Lesson: hero seated:true without a chariot rail shows the legs and reads as standing; put a rail (maroon panel) up to the lap (~y + 0.2*s*1000).
- Lesson: 159 Hindi words at hm_omega x1.08 with lead 0.35 / gap 0.2 / outro 0.8 = 59.4 s (voice ends 58.4 s); 197 words ran 71 s. Lines under ~0.8 s ("कर्म करो,") should be merged into the next line.

## Added 2026-12-13 (Bhishma's vow run)
- yamunaDusk(t, fy, {sun, reeds}): the Yamuna at dusk (banded sky, low sun, far-bank trees, river with ripples + sun path, near bank + reeds); sun:0 = the same bank at night (indigo, stars, moon path). Figures stand with feet ~fy+150.
- nauka(x,y,s,t,{oar}): small wooden ferry boat, bobbing (origin = waterline). jaal(x,y,s): fisherman's net drying between two poles.
- Fixed: woman({hands:'fold'}) threw a ReferenceError (MO/skinD undefined); now outlines the namaste palms with dskinD.
- Cast presets: young Devavrata {epic, moustache, white dhoti, gold cloth, crown (crown:false after he renounces)}; standing Shantanu {epic, crown, moustache, saffron dhoti, maroon cloth} (matches king()); fisher chief Dasharaja {epic, grey hairC + beard, wrinkle, blue-grey dhoti, janeu:false, staff/point}; Satyavati = woman({unmarried, teal saree}).
- Renouncing the throne = hero hands 'hold' with prop mukut at the chest (bare-headed). Oath = hands 'bless' (right hand raised).
- Lesson: hero mouth 'stern' adds angled brows and reads as anger; for resolve or a vow use 'soft'.
- Lesson: don't stand a figure in front of studyDesk (legs show through); put the desk beside him. Keep icon badges off the window/moon.
- Lesson: 150 Hindi words at hm_omega x1.08 with lead 0.35 / gap 0.2 / outro 0.9 = 59.2 s (180 words ran 69.8 s).

## Added 2026-12-14 (Rantideva run)
- hero(): seated is now cross-legged on the floor (sukhasana: wide folded-leg lap, shins crossed, one foot on top) instead of two leg blocks that read as standing. Put the lap bottom (y + ~0.25*s*1000) on the mat/floor line or the figure floats.
- hero(): new hands 'give' (right arm offers a prop forward at shoulder height, prop at (372,-60) local; flip to give leftward) and 'cup' (cupped palms at the chest). Lesson: on a bare chest 'cup' still reads as crossed arms; for a guest asking for food or water use hands 'hold' with bowl() instead.
- dog(x,y,s,t,{flip,color,dark,wag,eat}) friendly street dog · roti(x,y,s,a) · pattal(x,y,s,food) leaf plate · kheer(x,y,s,steamT) katori · lota(x,y,s,{tilt,water,pour,t}) brass water pot with a pouring stream · bowl(x,y,s,water) clay bowl · lightForm(x,y,s,t,a) a robed figure of golden light with halo and lotus seat (guests revealed as deities, no specific iconography) · diyaField(t,k,y0,n) diyas lighting one by one across the ground.
- Cast presets: King Rantideva {epic, crown, moustache, off-white dhoti, maroon cloth}; queen = woman({crown, maroon saree}) with a maroon lap ellipse when kneeling; guests: elder {grey hair + beard, wrinkle, white dhoti}, poor men {janeu:false, earth-tone dhoti, bowl}.
- Lesson: a faint lightForm behind a figure's head reads as a ghost; use a plain glow there.
- Lesson: 157 Hindi words at hm_omega x1.08 with lead 0.35 / gap 0.2 / outro 0.85 = 58.9 s (188 words ran ~70 s, 162 ran 60.8 s). Caption chunks of 4+ syllable-heavy words ("अड़तालीस दिन तक") wrap: keep them to 2 short words.

## Added 2026-12-15 (Bhagiratha / Ganga's descent run)
- shiva(o): Mahadev on the hero rig (ash-blue skin, blue throat under the chin, jata bun with gold bands + crescent moon + Ganga springing from it, Vasuki round the neck with hood at the right shoulder, rudraksha, tripundra + third eye, tiger-skin dhoti, trishul with damru planted at viewer's left). Takes hero options (seated, eyes, hands default 'bless') + gangaA, trishul, glowA. Use eyes 'down' for a calm open look.
- hero(): new hands 'up' (urdhvabahu, both arms raised in tapas). hands 'fold' on bare-chested figures is now a high pranam with shaded palms (no longer reads as crossed arms).
- himalaya(t, fy, {dawn, starsA, moon}): layered snowy peaks under night or dawn sky. agni(x,y,s,t,a): small sacrificial fire on stones (pancha-tapa = four agni + sunHot overhead). gangaStream(pts, w, t, {a, flow, sparkle}): Ganga as a flowing ribbon of pale-blue light along a polyline (no figure). ashMound(x,y,s,lit). soulLights(x,y,t,k,n,seed): lights rising (liberation). brahmaLotus(x,y,s,t,open): Brahma's boon as a great lotus of light (no four-headed figure needed).
- Cast presets: Bhagiratha {epic, moustache, beard '#2A1C18', saffron dhoti, cloth '#F6F1E4'}; Amshuman {epic, white hair + beard, wrinkle, white dhoti, saffron cloth}; Dilipa {grey hair + beard, maroon dhoti, gold cloth}; modern father {modern, grey hair, moustache, wrinkle, shirt '#8E6A4A'}.
- Lesson: an overlay on hero's neck must stay below the chin (head-local y > -172), or it covers the mouth. Put the desk lamp away from a seated figure's hand (hero x ≥ desk x + 80).
- Lesson: chariot() always draws Arjuna's Hanuman flag: pass flag:false for any other king. child hands 'reach' reads as cheering; for receiving use 'hold' with a prop.
- Lesson: 154 Hindi words at hm_omega x1.08 with lead 0.35 / gap 0.2 / outro 0.85 = 58.7 s (171 words ran 65.5 s).

## Added 2026-12-16 (Gajendra Moksha run)
- elephant(o): side-view elephant facing right (flip for left), origin = ground under the body. king (gold forehead plate + maroon jhool with gold fringe) or plain herd (king:false, lighter grey). trunkA 0 hanging … 1 raised and curled back (or trunkA0/trunkK for exact angle/curl, e.g. 1.45/-0.03 drooping, -0.5/-0.06 offering forward) · lotus 0..1 in the trunk tip (returns tip [x,y]) · eyes open|wide|closed|up|down · tear · shake · tilt · legLift · glowA. Front near leg is at x + 195*s.
- croc(x,y,s,t,{open,flip,a,body}): crocodile head at the waterline facing left (jaw hinge = origin, snout reaches -270*s), scute ridge trailing behind. To bite a leg put the hinge at legX + 200*s. Dissolve with a + soulLights (no violence).
- trikutaLake(t, y0, {dawn 0..1, lotuses, moon}): three-peaked mountain lake that blends night ↔ golden morning (animate dawn for a day/night time-lapse). waterFront(t, y0, {a, color, hi, x0, x1}): water drawn OVER wading figures. splash(x,y,k,s,seed). chai(x,y,s,steamT): glass of cutting chai (works as hero hands 'give' prop).
- Cast presets: modern father {modern, shirt '#8E6A4A', moustache, hairC '#4A4242', wrinkle 0.35}; son {shirt '#4C6FB5'}; mother = woman({modern, teal saree}).
- Lesson: a flying chakra must not cross a figure's head on its way (it read as hitting the elephant); aim it at the crocodile's back, away from the hero, and keep Vishnu on the far side.
- Lesson: a counter in front of a standing woman must reach the frame bottom or the saree shows under it. Keep badges off the window.
- Lesson: 155 Hindi words at hm_omega x1.08 with lead 0.35 / gap 0.2 / outro 0.85 = 56.8 s.

## Added 2026-12-17 (Kausalya's blessing run)
- akshat(x,y,t,k,{n,fall,spread,seed,a}): unbroken rice grains falling from a blessing hand (k 0..1 progress).
- rakshaWrist(x,y,s,t,{k,skin,skinD,sleeve,herb,hands,glowA}): close-up forearm from the left with a red-gold raksha thread being tied (k 0..1) by a mother's two hands (bangles, maroon sleeves off-frame); herb:true adds the Vishalyakarani sprig at the knot. sleeve '#4C6FB5' + hands 0 = modern son's wrist (no hands).
- suitcase(x,y,s,open,color): modern suitcase (open shows clothes). achaar(x,y,s,a): glass jar of mango pickle with red cloth lid.
- walker(): new bun:false for a modern short-haired man seen from behind (the jata bun read wrong on a modern son).
- Cast presets: Kausalya = woman({crown, maroon saree, saffron blouse, wrinkle 0.35}); prince Ram (before vanvas) = hero({epic, skinC '#4E6FA8', skinDC '#3F5C90', yellow dhoti, saffron cloth, crown}); modern mother = woman({modern, teal saree, wrinkle 0.3}).
- Lesson: woman hairC other than C.dhair draws grey braid beads that show over a figure standing behind her; keep C.dhair and use wrinkle for age.
- Lesson: a blessing hand on a bowed head: aim 'touch' at the crown top (local ~[355,-460] at s 0.82 with Ram ~430 px away), or the arm crosses his face.
- Lesson: 156 Hindi words at hf_alpha x1.04 with lead 0.35 / gap 0.24 / outro 0.9 = 56.3 s. 'उसका आशीर्वाद ही' and 4-word chunks wrap: keep long words alone in a chunk.

## Added 2026-12-18 (Nala-Damayanti run)
- pasa(x,y,s,rot,face): long ivory four-sided die (pips, no digits). chaupar(x,y,s,t,roll): cross-shaped maroon/gold dice board seen at a slant with gotis; roll 0..1 tumbles two pasa onto it (the Mahabharata dice game, no gambling glamour).
- shopFront(x,y,s,shutter,lit,t): small modern shop with a rolling shutter (1 = down, padlock) and lit shelves when open (business failed / "we'll start again").
- rain(t,a,n,seed) soft slanted streaks · umbrella(x,y,s,color,len,rot): open umbrella over a couple (origin = canopy centre).
- sharedCloth(x1,y1,x2,y2,t): one shawl band lying across two people's shoulders, hanging down the outer arms (Nala and Damayanti sharing her single garment).
- Cast presets: Nala {epic, crown, moustache, saffron dhoti, maroon cloth}; Nala in the forest {epic, moustache, off-white dhoti + cloth, no crown}; Damayanti = woman({maroon saree, saffron blouse}, crown in the palace only); modern husband {modern, shirt '#8E6A4A', moustache}; modern wife = woman({modern, teal saree}).
- Lesson: woman hands 'touch' on a man to her LEFT: use flip:true with touch [~300, -60] (unflipped, the arm crosses her own chest and lands at his neck). Target his shoulder (y ≈ -60 local), not -110.
- Lesson: hero 'point' always points to the viewer's right: put the pointer on the left of the thing pointed at, never with another figure's face in between.
- Lesson: the chaupar at slant 0.55 read as an upright striped column in front of the king; 0.36 reads as a board on the floor.
- Lesson: 161 Hindi words at hf_alpha x1.07 with lead 0.35 / gap 0.2 / outro 0.8 = 58.9 s (166 words at x1.05 / gap 0.22 ran 61.4 s).

## Added 2026-12-19 (Parvati's tapas run)
- woman(): new eyes 'up' (pupils raised, looking upward / dreaming).
- leafFall(t, {x0,x1,y0,y1,n,a,seed,green}): dry leaves drifting and turning (giving up even leaves → Aparna). kneelLap(x,y,s,color,shade): folded saree lap for woman({showLegs:false}) kneeling at the same x,y. rockSeat(x,y,w): flat snowy Himalayan rock, origin = top centre.
- Cast presets: Parvati the princess = woman({unmarried, crown, saree '#B8323A', blouse gold}); Parvati in tapas = woman({unmarried, ascetic, saree '#9C7A54', blouse '#B08A5E'}); Mena = woman({crown, saree '#6E3A78', hairC '#7A7070', wrinkle 0.5}); Shiva disguised as the old jatila brahmin = hero({epic, white hairC + beard, wrinkle 0.6, off-white dhoti, saffron cloth, hands staff}); Saptarishis = 3 sage() in front + 4 smaller behind; modern daughter = woman({modern, unmarried, saree '#C2557A', blouse '#F2C230'}).
- Lesson: shiva({seated}) at s ~0.6 sits ~145 px above y: put rockSeat top at y + ~0.24*s*1000 or he floats above the rock.
- Lesson: mother and daughter both in red + crown read as the same person; give the elder a different saree colour and greying hair.
- Lesson: draw snow() before a close figure (and a clipped second layer over the water) so flakes don't dot her face. 'इसलिए देवताओं ने' wraps: keep long words alone in a chunk.
- Lesson: 158 Hindi words at hf_alpha x1.07 with lead 0.35 / gap 0.2 / outro 0.8 = 56.1 s.

## Added 2026-12-20 (Trijata run)
- woman(): new skinC/skinDC (any skin tone; temporarily swaps C.dskin/C.dskinD) and knots:3 (three jata knots on top instead of the bun + gajra: Trijata). Trijata preset = woman({skinC '#8A5A44', skinDC '#6E4434', hairC '#9A928A', knots 3, wrinkle 0.6, unmarried, saree '#2F5A4A', blouse '#6E1F2C'}) – an old rakshasi shown with dignity, no fangs.
- lakshman()/ram(): new eyes 'closed'. Lying figure = ctx.rotate(-PI/2) around the chest origin (head to the left); s 0.62 from above, 0.8 for a face close-up.
- ashokaTree(x,y,h,t,{flowers,a}) Ashoka vatika tree with orange-red flower clusters · pushpaka(x,y,s,t,{riders,a}) golden flying vimana with shikhara, rail panel and swan prow (riders(0) drawn in local space between pavilion and rail; women at y -270, s 0.36) · bindArrows(x,y,len,t,{n,rot,a,seed}) glowing nagapasha arrow shafts (no wounds; n 4 at a 0.85, more reads as a cage) · dreamCloud(x,y,r,a,contents) thought bubble with clipped contents · hospital(t,fy) night corridor (red-cross sign, ward door, tube light) · bench(x,y,w) steel waiting bench (origin = seat top) · trainInside(t,{wx,wy}) compartment with passing night lights.
- FIXED: glow() now multiplies the current globalAlpha (it used to overwrite it, so a glow inside a fading group showed at full strength as a big moon-like disc).
- Lesson: a woman seated on a bench: skip kneelLap (it reads as a rubber ring); draw the saree as a straight panel from y + 0.13*s*1000 to the floor and put the hips (y + 0.15*s*1000) on the seat top.
- Lesson: kneeling with kneelLap: put the lap (y + 0.2*s*1000) on the ground line or she floats in front of a tree trunk.
- Lesson: rakshasi crowd = woman() under ctx.filter 'brightness(0.16)' + a spear line: menacing shapes without faces or violence.
- Lesson: 152 Hindi words at hf_alpha x1.08 with lead 0.3 / gap 0.18 / outro 0.6 = 58.9 s (192 words ran 72 s, 162 ran 62 s). 4-word chunks and 'चारों ओर राक्षसियाँ' / 'आपकी ज़िंदगी की' wrap: split them.
- Note: a full 59 s render takes ~9 min in the cloud workspace; run capture.mjs video in the background.

## Added 2026-12-21 (Arjuna's anger run)
- shivir(t, fy, {openX, openW, dim, camp}): royal war tent at night (striped indigo cloth, scalloped valance, lamps, carpet; doorway onto the camp; openW 0 = closed). divan(x,y,w,s): low royal seat, origin = seat top; a seated hero at s 0.98 sits at divan y - 230.
- talwar(x,y,s,rot,a,hilt): straight sword, blade up at rot 0. hero(): new hands 'sword' with draw 0..1 (hand on the hilt → sword held upright beside him; scabbard at the hip). Never aim it at anyone. New bandage:true = clean cloth dressings for a wounded warrior (no blood).
- harshWords(x,y,w,h,t,{text,tail,a,color,sc}): jagged red burst for angry words (scribble lines, or a short word like "तू"); low a + color '#7E3444' = an old quarrel remembered.
- charanSparsh(x,y,s,t,{flip,k}): side-view man bowing with his head at someone's feet (origin = ground under the head; the standing figure's near foot ≈ x + 95*s).
- FIXED: captions font now 'Deva, Inter': "?" fell back to a thin serif because the Devanagari subset has no "?".
- Cast presets: Yudhishthira {epic, moustache, beard '#2A1C18', maroon dhoti, cloth '#F2E3C2', crown, bandage}; elder brother (modern) {shirt '#4E8A6A', moustache}.
- Lesson: an 'around' arm must start with the two figures already ~300 px apart (aroundX 300 → 330), or the forearm crosses the friend's chin.
- Lesson: a big word between two crowned figures needs x at the exact gap centre, or it touches a crown/feather.
- Lesson: 160 Hindi words at hm_omega x1.08 with lead 0.3 / gap 0.17 / outro 0.7 = 59.5 s (voice ends 58.6 s; 169 words ran 62.8 s, 194 ran 71 s).

## Added 2026-12-22 (Ganesha circles his parents run)
- ganesha(o): Shri Ganesha on the hero rig (round belly, yellow dhoti, red angavastra, janeu) with ganeshaHead(): front-view elephant head, flapping ears, gold mukut, red tilak, small kind eyes (open|closed|down|happy|up), broken tusk on his right (viewer's left), trunk curling to the viewer's right; trunkUp 0..1 (defaults to 0.5 with hands 'fold' so the trunk clears the palms), modakA puts a modak at the trunk tip. Takes hero options (hands, walk, flip, s).
- hero(): new options belly (round belly drawn before the arms, waistband redrawn), headless + headFn (draw any head in head-local space).
- kartikeya(o): young crowned Kumara (red dhoti, gold angavastra, no moustache) holding the vel (hands 'staff'); vel(x,y,s,rot,a) alone.
- peacock(x,y,s,t,{fly,flip,rider}): Kartikeya's peacock, side view; fly 1 = wings beating, train streaming; rider(x,y) draws a seated figure on its back. mushak(x,y,s,t,{flip,modakA}): Ganesha's mouse with a saddle cloth. modak(x,y,s,a).
- asana(x,y,s,a,color): square seat mat at a slant. prithvi(x,y,r,t,a): the earth as a flat turning globe. orbit(cx,cy,rx,ry,k,{part:'back'|'front'}) + orbitPt(...,u): golden pradakshina ring; draw 'back' before the figures and 'front' after, and draw a figure walking the ring before or after the centre figures by orbitPt().back.
- Shot pattern: parents seated on asanas (Shiva y = base - 0.25*s*1000, Parvati kneeling y = base - 0.2*s*1000); a figure on the ring at y = ringY - 0.58*s*1000.
- Lesson: Ganesha with hands 'hold' + a prop reads as crossed arms; use 'fold'. A desk lamp must not cross the standing figure (desk x ≥ figure x + 470).
- Lesson: 'इंतज़ार करता रहा?', 'उनकी परिक्रमा की', 'जो माता-पिता की', 'फिर हाथ जोड़कर बोले', 'हमारी दुनिया बसी है', 'आज भी आप ही हैं' wrap at 128 px: keep long words in 1-2 word chunks.
- Lesson: 149 Hindi words at hm_omega x1.08 with lead 0.3 / gap 0.16 / outro 0.7 = 58.9 s (163 words ran 64.6 s).

## Added 2026-12-23 (Vishwamitra run)
- hero(): new options jata (round coiled rishi bun with a rudraksha band; never pointed), mala (rudraksha mala on a bare chest), tripundra (three ash lines + red bindu instead of the red tilak). Rishi preset: {epic, jata, mala, tripundra, longHair, beard, hairC = beard colour, saffron dhoti, cloth '#F6C774'}; grey the beard across shots (lerp '#2A1C18' → '#B8B0A6') to show ages of tapas.
- wallCalendar(x,y,s,ticks,{cross,fall,t}): month grid with gold ticks, one big red cross, ticks dropping away (no digits). paper(x,y,s,rot,a): loose notebook sheet for scattering.
- tapasAura(x,y,r,t,{a,shatter}): glow + rays of tapas behind a seated rishi; shatter 0..1 breaks it into falling gold shards (tapas lost in a moment). Also works faintly behind a modern figure ("a Vishwamitra in all of us").
- morningPark(t, fy): dawn city park (railing, trees, walking path); walkers' feet ~fy-440 at s 0.78 (hero y 640).
- Cast presets: King Vishwamitra {epic, crown, moustache, beard '#2A1C18', maroon dhoti, gold cloth}; Vasishtha = sage({robe '#F6F1E4', robeD '#D8CDB2'}); Rambha = woman({crown, unmarried, saree '#C2557A', blouse gold}); a curse shown as her turning grey via ctx.filter grayscale + brightness 0.72, no harm shown.
- Lesson: poleSky's bright pole star at cx 540 sits right on a centred figure's head (reads as a halo-star); put it at cx 860, cy 220. Draw snow() before a close figure.
- Lesson: 'फिर टहलने निकलते', 'अपनी गलती मानी', 'आपने कितनी बार', 'फिर शुरुआत की?' wrap at 128 px: keep these to 1-2 words per chunk.
- Lesson: 157 Hindi words at hm_omega x1.08 with lead 0.3 / gap 0.17 / outro 0.7 = 58.4 s (192 words ran 69.6 s). A line under 0.8 s ("और प्रण लिया,") shares a shot with the next line.

## Added 2026-12-24 (Draupadi's akshaya patra run)
- akshayaPatra(x,y,s,t,{full,grain,sun,glowA,tilt,a}): the sun-given copper vessel (gold rim + band, sun emblem); full 0..1 heaps rice + saag with steam; grain 0..1 = ONE rice grain + saag bit glinting on the rim (close-up at s 3.2: grain at x+74*s, y-162*s). Works as woman hands 'diya' prop (s ~0.62) or hero hands 'hold' prop (draw at hy + 130, s ~0.72).
- pateela(x,y,s,{lid,dal,scrape}): modern steel cooking pot (lid lifts off; empty inside with scrape marks, or dal). kitchenModern(t,{cy,lamp,win}) + kitchenCounter(cy): modern kitchen backdrop; draw figures between them so the counter sits in front.
- rishiLine(x0,y0,s0,x1,y1,s1,n,t,{walk,leave,a}): a long line of small saffron-robed disciples from far to near (crowds like "ten thousand"); leave 0..1 drains them toward the far end. lightRipple(x,y,k,{n,r,a,color,sy}): golden rings of contentment spreading out (sy < 1 flattens them over water).
- Cast presets: Draupadi in vanvas = woman({maroon saree, saffron blouse}, no crown); Durvasa = hero({epic, jata, mala, tripundra, longHair, white beard + hairC, wrinkle 0.55, saffron dhoti, cloth '#F6C774', staff}) shown calm, never angry; sages bathing = sage() at s ~0.42 with waterFront over them.
- Lesson: 'जो उनके खाने तक', 'उनके खाने के बाद', 'भगवान को दावत नहीं' wrap at 128 px: keep these to 2 words per chunk. 'बोलीं' and 'पहुँचे' render fine in 'Deva'.
- Lesson: 163 Hindi words at hf_alpha x1.08 with lead 0.3 / gap 0.15 / outro 0.6 = 59.3 s (170 ran 61.3 s, 243 ran 83.8 s). hf_alpha is ~0.36 s/word: aim for ~160 words.

## Added 2026-12-25 (Hanuman speaks softly to Sita run)
- hanuman(o): Shri Hanuman on the hero rig (saffron-orange vanara, red dhoti, yellow angavastra, janeu, thick tail curling up behind on the viewer's right with a round loop + tuft; tail:false hides it). hanumanHead(): round head (no pointed top), light heart-shaped face + rounded muzzle, small kind eyes (open|down|closed|happy|up|cam), mouth soft|smile|open|sad, gold mukut, kundal, white U + red urdhva tilak. Takes hero options (hands 'gada' | 'fold' | 'chin' | 'open' | 'down', seated, flip).
- hero(): new hands 'chin' (thinking: right hand under the chin, left forearm across the lap).
- lankaNight(t, fy, {towers, moon}): Ashoka vatika at night with far golden Lanka towers. branchCanopy(x,y,s,t,{front}): big branch + leaf clusters + ashoka flowers for a sitter (draw front:false before and front:true after the figure; seated hanuman y = branch y - 0.22*s*1000).
- soundRipple(x,y,t,{a,color,dir,n,r}): soft arcs of gentle speech (golden) or loud speech (color '#FF8A5A', faster t). rakshasiGuard(x,y,s,t,{a,flip,spear}): faceless dark guard with spear. ravanaShadow(x,y,s,a): ten-crowned-head shadow with a dim red glow (suspicion/fear, no face, no weapon).
- Shot pattern for an imagined "what if": the same set with a cool blue overlay (alpha 0.28) + dark vignette.
- Lesson: a thin smooth tail beside a standing figure reads as a bow: keep it thick (≥ 50 px at s 1) and finish with a clear loop + tuft.
- Lesson: ravanaShadow on the night sky is invisible without the red glow behind it; put the heads above the tree line (y ≈ 300, s 0.9).
- Lesson: frightened woman = eyes 'open' + mouth 'sad' (sad brows); mouth 'stern' reads as angry.
- Lesson: 155 Hindi words at hm_omega x1.08 with lead 0.3 / gap 0.15 / outro 0.5 = 58.9 s (176 words ran 66.3 s).

## Added 2026-12-26 (Kunti sets baby Karna afloat run)
- babyKarna(x,y,s,t,{eyes,glowA,kavach,kundal,wrap,mouth}): swaddled newborn, front view (origin = bundle centre); kavach 0..1 = golden scale mail at the chest with sun boss + sweeping glint, kundal 0..1 = golden sun earrings. As a held baby: woman({hands:'diya', prop:(hx,hy)=>babyKarna(hx, hy-70, 0.62)}).
- pitari(x,y,s,t,{bed,baby,babyY,wax,glowA,a}): wax-coated wicker basket-box with a maroon cloth band (origin = bottom centre); bed 0..1 sheet + pillow, baby 0..1 lying inside (babyY lifts him for a lowering shot), wax 0..1 sheen + sweeping glint. Floats well on yamunaDusk({sun:0}) with lightRipple({color '#8FD3FF', sy 0.28}).
- bus(x,y,s,t,{move,lit,rider,color}): modern intercity bus side view facing right (origin = ground under the middle); rider(wx,wy) draws a passenger clipped in the 3rd window (hero s 0.36 at wy+160). busStand(t,fy): city bus stand at night (skyline, road, platform, street lamp).
- Cast presets: young Kunti = woman({unmarried, crown, saree '#8E2F5A', sareeD '#6E2246', blouse gold}); her old nurse (dhai) = woman({modern, unmarried, saree '#6E5A48', blouse '#A08060', wrinkle 0.6}); Radha = woman({modern, saree '#2F6B4F', blouse saffron}); Adhiratha = hero({epic, grey hairC + beard, moustache, wrinkle 0.5, off-white dhoti, saffron cloth}); grown Karna = hero({epic, kavach, kundal, longHair, moustache, maroon dhoti, gold cloth}).
- Waving goodbye = woman({hands:'touch', touch:[270 + sin(lt*9)*40, -330]}). Surya without a figure = sunHot + mandala; at night put it away from the moon (x ~330) and never above a figure's head.
- Lesson: waterFront() over a small floating basket reads as a blue column; skip it and use lightRipple rings instead.
- Lesson: kneeling with kneelLap: y = floor - 0.2*s*1000 - 95*s so the lap sits on the floor (s 0.9 on floor 1180 → y 915).
- Lesson: 158 Hindi words at hf_alpha x1.08 with lead 0.3 / gap 0.15 / outro 0.6 = 58.9 s (169 words ran 63.5 s).

## Added 2026-12-27 (Guha keeps watch run)
- kushaMat(x,y,s,{w,h,k}): kusha grass mat on the earth (k 0..1 = grass spreading). Sleeping pair pattern: kushaMat at (x+60s, y-95s), then Sita = woman rotated -PI/2 at (x, y-250s) and Ram = hero rotated -PI/2 at (x, y+60s), heads to the left (s 0.36 wide, 0.6-0.66 close).
- Cast presets: Nishadraj Guha = hero({epic, skinC '#7A4E34', skinDC '#5E3A26', moustache, beard '#2A1C18', crown, dhoti '#3E6B4A', clothC '#C8923A', hands bow}); his kinsmen = the same without crown/beard under ctx.filter brightness(0.28); Ram in vanvas = hero({epic, skinC '#4E6FA8', yellow dhoti, saffron cloth, hands bow}); Lakshmana = hero({epic, moustache, saffron dhoti, yellow cloth, hands bow}).
- Sick-child bed: child() rotated -PI/2 on bed() pillow + a blanket rr; wet cloth (patti) = small pale rr on the forehead; clock() hands racing for a long night.
- Lesson: hero hands 'bless' at s ~0.95 reads as a wave; for gentle refusal/acceptance use hands 'hold' with the prop (lota).
- Lesson: clean-shaven Lakshmana close-up (with earrings + bindu) reads soft/feminine: give him a thin moustache. Draw a glow BEFORE the figure or it hazes the face.
- Lesson: 'हम सब धनुष लेकर' and 'अब आप आराम कीजिए' wrap at 128 px: keep them to 1-2 word chunks. Avoid ईं ('आईं') in caps; reword.
- Lesson: 161 Hindi words at hm_omega x1.08 with lead 0.3 / gap 0.16 / outro 0.7 = 59.5 s (voice ends 58.7 s; 185 words would run ~68 s).

## Added 2026-12-28 (Sukanya and Chyavana run)
- anthill(x,y,s,t,{h,glints}): valmika mound grown over a rishi in tapas (origin = ground centre); h 0..1 lets it crumble to reveal a figure drawn before it; glints = two small shining points (the rishi's eyes, shown only as light). crumbs(x,y,w,k): falling earth crumbs.
- handsHold(x,y,s,t,{his,hers,sleeve,sareeC,wrinkle,glowA}): close-up of an old couple's clasped hands (his from the right with a sleeve, hers from the left with bangles on top).
- chashma(x,y,s,rot,{open}): reading glasses (works as a woman handProp). varmala(x1,y1,x2,y2,drop,{a,r}): wedding garland hung between two shoulder points. photoFrame(x,y,w,h,contents): wall photo with clipped contents (crossfade young → old). hospitalBed(x,y,s) + bedBlanket(x,y,s,x0): ward bed; draw a lying figure (hero rotated -PI/2) between them.
- Cast presets: princess Sukanya = woman({unmarried, crown, saree '#2F6B9A', sareeD '#24547A', blouse gold}) (married after the wedding: drop unmarried); old Chyavana = hero({epic, jata, mala, tripundra, longHair, white beard + hairC '#E6E1D8', wrinkle 0.8, saffron dhoti, cloth '#F6C774', eyes closed}); King Sharyati = hero({epic, crown, moustache, beard, maroon dhoti, gold cloth}); the Ashvins and young Chyavana share ONE preset (epic, crown, kundal, moustache, yellow dhoti, white cloth) holding a kalash (physicians); old modern couple = woman({modern, saree '#8E2F5A', hairC '#A9A199', wrinkle 0.5}) + hero({modern, hairC '#CFC8C0', moustache, wrinkle 0.55, shirt '#8E6A4A'}).
- Lesson: ell()'s 6th argument is ROTATION, not alpha: ell(..., color, 0.5) drew a big diagonal plank. Put alpha in an rgba colour.
- Lesson: two figures side by side with hero hands 'open' cross arms over each other's faces; give them 'hold' + a prop instead. A faded figure at the frame edge (alpha 0.35) reads as a ghost: leave it out.
- Lesson: kneelLap in daylight read as a rubber ring under a woman offering water; for serving a seated rishi a standing woman with hands 'diya' + lota prop reads better.
- Lesson: 165 Hindi words at hf_alpha x1.08 with lead 0.3 / gap 0.13 / outro 0.6 = 58.0 s (221 words would run ~78 s, 174 ran 62.1 s).

## Added 2026-12-29 (Kunti's prayer run)
- oneRoom(t, fy, {bulb, diyaGlow, dx}): old one-room rented home at night in a power cut (lime wall, barred window, dead bulb, tin trunk, bedding roll, diya light pooled on the floor). Family-on-the-floor pattern: hero({modern, seated}) s 0.6 at y fy-150, woman kneeling s 0.6 at y fy-177 + kneelLap, two child({seated, hands 'lap'}) s 0.5 at y fy-140, plate + roti + diya in the middle.
- bigHouse(x, y, s, t, {lit, rooms(i,wx,wy,ww,wh)}): modern two-storey house at night with four big windows; rooms() draws inside each window (clipped) - e.g. each family member alone on a phone (hero hands 'phone' s 0.28).
- featherLight(x, y, s, t, a): Krishna's presence as a glowing mor pankh with blue/gold glow (no figure) - for memories and "he was with them".
- Cast presets: Kunti as the widowed queen mother = woman({unmarried, ascetic (no bindi, sindoor or jewellery; chandan tilak + rudraksha), saree '#F2EDE2', sareeD '#D8CDB2', blouse '#E6D8BC', hairC '#8A8480', wrinkle 0.5}); Krishna = hero({look 'krishna'}) with hands 'down'; chariot(..., {flag:false}) for Krishna's own ratha.
- Lesson: hero({look 'krishna', hands 'hold'}) reads as crossed arms, and 'bless' at s 0.8 reads as waving: use 'down' for a calm, listening Krishna.
- Lesson: at chariot s 0.62 the horses need the chariot at x ≤ 520 or they are cut at the frame edge and read as a tablecloth. A fallen pennant on an empty field read as an oar: show the quiet survivors as small silhouettes against the sun instead.
- Lesson: a seated mother on a hospital bench at s 0.62 next to standing adults at 0.7 reads as a child: use the same s (0.7) and a saree panel from the seat (y+0.13*s*1000) to the floor; a daughter's 'touch' on her shoulder = flip:true, touch ≈ [(dx - shoulderX)/s, (shoulderY - dy)/s].
- Lesson: 'कौन सा दिन लाया?' wraps at 128 px: split into '*कौन सा | *दिन लाया?'.
- Lesson: 165 Hindi words at hf_alpha x1.08 with lead 0.3 / gap 0.12 / outro 0.45 = 58.9 s (192 words ran ~69 s).

## Added 2026-12-30 (Yudhishthira and the dog run)
- vajra(x,y,s,rot,a): Indra's gold thunderbolt (origin = grip, upright). hero(): new hands 'vajra' (right hand holds it upright, same arm as 'staff'). Indra preset = hero({epic, crown, kundal, moustache, dhoti '#F2C230', dhotiD '#D9A520', clothC '#F6F1E4', hands 'vajra'}); in chariot(..., {flag:false, riders}) at s 0.62 on a bank of cloud() 'rgba(246,231,200,0.85)'.
- footprints(pts, t, {k, paws, a, glowA, s0, s1, n}): human footprints with paw prints beside them along a polyline from far to near (k 0..1 draws the trail). On snow use a mid-blue ground ('#9EABD6') and s1 ≥ 2 or they vanish.
- handsHold(): new bangles:false + sareeC as a shirt sleeve = a son's hand holding his old father's hand.
- Cast presets: Yudhishthira on the Mahaprasthana = hero({epic, moustache, beard '#2A1C18', dhoti '#9C7A54', dhotiD '#7E6040', clothC '#B08A5E'}) (bark garments, no crown); Dharma revealed = lightForm(); the dog = dog({color '#C8925A'}) with flip:true to face a figure on its left.
- Procession pattern: walker() silhouettes (color '#3A2848') along a winding snow path on himalaya({dawn:1}); a figure "falling" = tilt + fade + soulLights (no harm shown).
- Lesson: on a back-view procession the dog (side view) must stay ≥ 90 px inside the frame edge at s 0.5 or it reads as cut off.
- Lesson: 157 Hindi words at hm_omega x1.08 with lead 0.3 / gap 0.15 / outro 0.6 = 58.96 s (171 words would run ~64 s).

## Added 2026-12-31 (Uddalaka teaches Shvetaketu with salt run)
- namak(x,y,s,{a,salt,tilt}): green leaf cup (dona) with a heap of salt (salt 0 = empty cup for sipping; works as hero 'give'/'eat' prop). saltFall(x,y,k,{n,fall,spread}): crystals pouring in a stream.
- jalPatra(x,y,s,t,{salt,dissolve,cut,level,marks,sparkle,ripple}): wide clay water vessel (origin = bottom centre, ~250*s tall); cut 1 = cutaway showing the water inside with three dashed dip levels (level 0|1|2 highlighted, marks = tasted levels with a white tick), sparkle = salt shown as twinkles through the water.
- waterDrop(x,y,r,t,{sparkle}): one big teardrop with twinkling salt inside ("हर बूँद में"). trolley(x,y,s,color): upright trolley bag. laptop(x,y,s,glowA). sofa(x,y,w): living-room sofa (origin = seat top; a seated hero s 0.85 at sofa y - 200).
- Cast presets: Uddalaka = hero({epic, jata, mala, tripundra, longHair, beard + hairC '#D8D2C8', wrinkle 0.5, saffron dhoti, cloth '#F6C774'}); Shvetaketu = hero({epic, moustache, white dhoti, saffron cloth}); boy at the gurukul = child({prince, crown:false, white dhoti, seated, hands 'fold'}); guru = Uddalaka preset with a black beard + white robes.
- Lesson: ctx.filter 'brightness(0)' around hero() did not give a solid shadow here (a translucent giant with a face read as a ghost); show pride with props instead (growing stacks of pothis) and a smirk.
- Lesson: a prop pouring by itself reads as floating; give it a hand (hero 'give' + prop tilt) and aim the stream from the hand (hand ≈ x + 268, y - 43 at s 0.72).
- Lesson: 'मुझे और सिखाइए' wraps at 128 px: split '*मुझे और | *सिखाइए'.
- Lesson: 145 Hindi words at hm_omega x1.08 with lead 0.3 / gap 0.15 / outro 0.6 = 57.7 s (166 words ran 65 s, 150 ran 60.2 s).

## Added 2027-01-01 (Sita's chudamani run)
- chudamani(x,y,s,t,{glowA,a,spin}): Sita's head-jewel (gold petals, pearl ring, ruby centre, pearl drop, hook; rotating glints). Works as a woman 'diya'/'touch' handProp (s 0.3-0.4) or hero 'hold' prop (s 0.5).
- aanchalKnot(x,y,s,t,{k,saree,sareeD,border}): close-up of a saree end with a knot, two bangled hands untying it; k 0..1 opens the flaps and reveals the chudamani.
- palm(x,y,s,rot,{skin,skinD,sleeve,bangles,cup}): palm-up hand + forearm for hand-to-hand close-ups (Hanuman's orange hand setting the jewel in Ram's blue palm).
- cow(x,y,s,t,{flip,calf,headRot,walk,color,shade}): gentle Indian cow (hump, dewlap, curved horns, red tilak) facing right; calf:true = small calf (use a brown color so cow and calf don't merge into one white blob). Cow head ≈ x + 385*s; flipped calf head ≈ x - 300*s.
- dabba(x,y,s,{open,ladoo,a}) steel tiffin with laddoos · kameez(x,y,s,{color,check,rot}) folded shirt (woman 'diya' prop) · yarnBall(x,y,s,a) wool + needles (hand-knit sweater) · knit(x,y,w,h) V-stitch texture.
- Cast: Sita in Lanka = woman({saree '#D9A520', sareeD '#B8862E', border maroon, blouse maroon}); bride Sita = woman({saree '#C8323A', blouse gold}) with chudamani at her hair parting; Ram = hero({epic, skinC '#4E6FA8', yellow dhoti, saffron cloth}).
- Lesson: frame(x,y,w,h) takes the TOP-LEFT corner, not the centre. varmala between two people reads as a string from her face: hang it round one neck (x1/x2 ≈ neck ± 45, drop 55).
- Lesson: hanuman({flip:true}) throws the tail loop to the left, over the figure beside him; keep him unflipped with the other figure on his left. 'और गला भर आया?' and 'कोई निशानी दीजिए' wrap at 128 px: split them.
- Lesson: 163 Hindi words at hf_alpha x1.08 with lead 0.3 / gap 0.14 / outro 0.5 = 58.8 s (168 words ran 60.2 s, 195 ran 69.3 s).

## Added 2027-01-02 (Bhima carries his family out of the lac house run)
- blaze(x,y,w,h,t,{a,n,seed,sparks}): flat layered fire (red, saffron, gold tongues) with glow and rising sparks. origin = base centre.
- lacPalace(x,y,s,t,{fire}): the house of lac as a two-storey maroon haveli (jharokhas, chhatris with small curved tops, no onion domes) with fire 0..1 climbing it.
- tunnelCut(t,{k,fire,fy}): night cross-section: burning lac house above, earth layers, the secret suranga to a forest exit; k 0..1 walks the family along it behind Bhima's diya.
- wetCloth(x,y,s,t,{drip,color}): soaked angavastra bundle dripping water (works as hero 'hold' prop at hy + 60). banyan(x,y,h,t): vat-vriksha with aerial roots.
- bhimaCarry({x,y,s,t,stage,run,k1,k2,k3}): Bhima carrying his family (Adi Parva CL): stage 1 Kunti on his left shoulder, 2 + the twins at his hips, 3 + Yudhishthira and Arjuna held in his arms (forearms drawn over their waists); run 0..1 bobs and walks. Presets exported: BHIMA, KUNTI (widowed, white saree), BRO.{yudh, arjuna, nakula, sahadeva}.
- Lesson: palace() has a big central dome that reads as a mosque/Taj under a warm filter: use lacPalace (haveli with chhatris) for Mahabharata-era palaces.
- Lesson: a lap ellipse under a woman seated on a shoulder reads as a plate: drop it and draw a small knee fold in her own saree colour plus a hanging end.
- Lesson: held figures' forearms must wrap at waist height (y ~ +110 local) or they cross the faces of figures below; keep all held faces clear.
- Lesson: 164 Hindi words at hm_omega x1.08 with lead 0.3 / gap 0.12 / outro 0.45 = 58.7 s (179 words ran 65.1 s, 210 ran 75.2 s).
