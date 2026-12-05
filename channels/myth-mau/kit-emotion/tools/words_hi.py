"""Word timings for Hindi: spread each line's real start/end (from voice_hi.py) across its words by spoken length."""
import json, re, unicodedata
from pathlib import Path
P = Path('.'); L = json.loads((P / 'data/lines.json').read_text())
out = []
for ln in L['lines']:
    ws = [w for w in re.split(r'\s+', ln['text'].strip()) if w]
    # weight = letters that make a sound (consonants/vowels count 1, matras 0.6), plus a little per word
    def wt(w):
        n = 0.0
        for ch in w:
            c = unicodedata.category(ch)
            if c == 'Lo': n += 1.0
            elif c in ('Mn', 'Mc'): n += 0.6
        return n + 0.8 + (0.9 if re.search(r'[,।?!]$', w) else 0)
    W = [wt(w) for w in ws]; tot = sum(W); t = ln['start']; span = ln['end'] - ln['start']
    for w, x in zip(ws, W):
        d = span * x / tot; out.append({'w': re.sub(r'[,।?!.]', '', w), 'line': ln['i'], 's': round(t, 3), 'e': round(t + d, 3)}); t += d
(P / 'data/words.json').write_text(json.dumps(out, ensure_ascii=False, indent=0))
print(len(out), 'words -> data/words.json')
