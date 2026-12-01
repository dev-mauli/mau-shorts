# Dev Mauli kit (for the faceless-shorts inside-out engine)
Restore into a fresh inside-out project:
- kit.js        -> src/core/kit.js   (Inside Out kit + DEV MAULI components: D palette, devBg, mono, card, cell, cellRow, pointer, codeCard, counter, bar, terminal, check, xMark, bug, cellField, gauge)
- src/main.js   -> src/main.js       (loads DMono fonts; softer 0.22 cut flash for the dark look)
- index.html    -> index.html        (@font-face DMono)
- fonts/Mono-Regular.ttf, fonts/Mono-Bold.ttf -> fonts/ (DejaVu Sans Mono)
Keep key visuals between y 250 and 1230 (captions 1250-1550). Code cards: size 44, <= 32 chars per line.
Added 2026-12-01 (network/system): dashLine, arrowHead, flowArrow, packet, isoBox, dbCyl, laptop, server, addressBar, keycap, padlock, keyGlyph, treeNode, treeEdge, layerStack, laneHeads. codeCard highlights GET as a keyword.
Not built yet (add when needed): SQL table rows, stack/queue columns, graph nodes, load balancer / queue blocks.
