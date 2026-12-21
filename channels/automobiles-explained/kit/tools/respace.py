"""Re-time data/words.json around the real pauses when Whisper isn't available.
Run after words.py:  py tools/respace.py .   Matches pauses inside a line (> 0.15 s) to its inner punctuation, then
spreads each phrase's words by length between the pauses."""
import json, re, subprocess, sys
from pathlib import Path
P = Path(sys.argv[1] if len(sys.argv) > 1 else '.')
out = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(P / 'data/narration.wav'), '-af', 'silencedetect=n=-35dB:d=0.12', '-f', 'null', '-'], capture_output=True, text=True).stderr
sil = list(zip([float(x) for x in re.findall(r'silence_start: ([\d.]+)', out)], [float(x) for x in re.findall(r'silence_end: ([\d.]+)', out)]))
lines = json.loads((P / 'data/lines.json').read_text())['lines']; words = json.loads((P / 'data/words.json').read_text()); new = []
for i, ln in enumerate(lines):
    ws = [w for w in words if w['line'] == i]; s, e = ln['start'], ln['end']
    for a, b in sil:                                     # trim silence at the line's edges
        if a <= s < b < e: s = b
        if s < a < e <= b + 0.05: e = a
    cuts = [k for k, w in enumerate(ws[:-1]) if re.search(r'[,.?!;:]$', w['w'])]
    npa = len([p for p in sil if p[0] > s + 0.15 and p[1] < e - 0.1 and p[1] - p[0] > 0.15])
    if npa < len(cuts): cuts = [k for k in cuts if re.search(r'[.?!]$', ws[k]['w'])]     # fewer pauses: sentence ends only
    inner = sorted(sorted([p for p in sil if p[0] > s + 0.15 and p[1] < e - 0.1 and p[1] - p[0] > 0.15], key=lambda p: p[0] - p[1])[:len(cuts)])
    segs = [(ws, s, e)]
    if cuts and len(inner) == len(cuts):
        segs, k0, t0 = [], 0, s
        for k, (a, b) in zip(cuts, inner): segs.append((ws[k0:k + 1], t0, a)); k0, t0 = k + 1, b
        segs.append((ws[k0:], t0, e)); print(f'line {i}: pauses at', [round(a, 2) for a, _ in inner])
    for g, a, b in segs:
        wt = [len(re.sub(r'\W', '', w['w'])) + 1.5 for w in g]; tot = sum(wt); t = a
        for w, q in zip(g, wt): d = (b - a) * q / tot; new.append({**w, 's': round(t, 3), 'e': round(t + d, 3)}); t += d
(P / 'data/words.json').write_text(json.dumps(new)); print('re-timed', len(new), 'words')
