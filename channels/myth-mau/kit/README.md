# Myth Mau kit (Hindi)
Copy over a fresh paper-atlas project (same relative paths): kit.js -> src/core/kit.js, everything else as-is.
- index.html + src/main.js: load Noto Sans Devanagari ('NotoDeva', 700/800) from fonts/ and fail if it doesn't load.
- src/core/timing.js + captions.js: Unicode-aware word matching so Wd('यमराज', i) and Hindi caption chunks work.
- tools/voice_hi.py: voice.py with lang="hi" for h* voices (hm_omega default) and "।" as a sentence end.
- tools/words_hi.py: no-Whisper word timing by Devanagari length inside exact line times (words.py drops Hindi words).
- kit.js: Paper Atlas + Myth Mau components (Shiva, Parvati, Samudra Manthan props; run 2: boy, rishi, cow, yama, yamaGate, havan, diya, horse, palace, coins, moon, askBubble; run 3: warrior (Barbarik, bow + quiver, namaste), krishna, arrow, peepalLeaf, peepalTree, balance, army, shyam (Khatu Shyam form), infinity, medallion, gada, hill). sunburst/halo now multiply the outer globalAlpha (crossfades work). All text uses NotoDeva; no letter-spacing on Devanagari; slip pins sit in the corner.
