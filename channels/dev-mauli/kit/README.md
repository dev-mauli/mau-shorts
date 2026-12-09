# Dev Mauli kit (for the faceless-shorts inside-out engine)
Restore into a fresh inside-out project:
- kit.js        -> src/core/kit.js   (Inside Out kit + DEV MAULI components: D palette, devBg, mono, card, cell, cellRow, pointer, codeCard, counter, bar, terminal, check, xMark, bug, cellField, gauge)
- src/main.js   -> src/main.js       (loads DMono fonts; softer 0.22 cut flash for the dark look)
- index.html    -> index.html        (@font-face DMono)
- fonts/Mono-Regular.ttf, fonts/Mono-Bold.ttf -> fonts/ (DejaVu Sans Mono)
Keep key visuals between y 250 and 1230 (captions 1250-1550). Code cards: size 44, <= 32 chars per line.
Added 2026-12-01 (network/system): dashLine, arrowHead, flowArrow, packet, isoBox, dbCyl, laptop, server, addressBar, keycap, padlock, keyGlyph, treeNode, treeEdge, layerStack, laneHeads. codeCard highlights GET as a keyword.
Added 2026-12-02 (SQL): sqlTable (table/index card with header, hlRow, hlCols, colA ghosting; returns rowY/colX), ghostChip (dashed 'missing' chip), rowBar (row-width segments). codeCard: SQL keywords (CREATE INDEX ON AND EXPLAIN ANALYZE), 'single-quoted' strings, -- comments, o.starColor tints '*'.
Not built yet (add when needed): stack/queue columns, graph nodes, load balancer / queue blocks.
Added 2026-12-06 (hashing): hashBox (hash() machine card with spinning ring), slotCol (vertical bucket array with index labels, states, values; returns y(i)), chain (linked-list nodes with arrows to the right of a slot), bigO (big mono O(...) label).
Added 2026-12-04 (numbers / floating point): fracBar (fraction bar with pieces + target marker), numLine (number line with ticks/labels), chip (CPU chip line art), bitTape (row of bit cells). codeCard keywords: double decimal var true false float. kit imports eo from lib.js.
Added 2026-12-05 (AI tools): aiGlyph (4-point sparkle), chatBubble (chat message card with optional AI avatar + typed reveal), dice (line-art die).
Added 2026-12-07 (rate limiting): token (amber coin), bucketSlot (token slot positions, 3 per row), tokenBucket (line-art bucket with n tokens, capLine/capLabel, pink outline via color), limitSign (speed-limit ring with value + unit). shots pattern: flow() scene = client -> bucket gate -> API with a token-bucket simulator (granted GETs carry a token, rejects bounce back as 429 on a higher lane).
Added 2026-12-08 (auth / JWT): tokenText (wrapped mono token with coloured parts + dots; returns charPos), eye (line-art eye, open 0..1), shield (line-art shield with check), machine (labelled process card with scan bar, e.g. base64url / HMAC-SHA256). shots pattern: partCard (one token part per card, label above) + chipLabel (outlined mono chip).
Added 2026-12-09 (indexes / B-tree): pageNode (B-tree page card of sorted key slots; returns kx(i) slot centres, gx(i) slot boundaries for child links, top/bot), pageLink (solid child pointer with arrow head). codeCard keyword: LIKE. shots pattern: tree() helper in shots.js = 4-level root -> L1 -> L2 -> leaf with an amber lookup path (path 0..4) and grow 0..1 build-up; cellField + counter for full-table-scan shots.
