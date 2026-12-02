"""Myth Mau: Hindi word timings without Whisper -> data/words.json [{w, line, s, e}] + data/words.txt.
words.py's fallback only weighs Latin letters (Devanagari words vanish), so this spreads each line's words inside the
line's exact voice start/end (data/lines.json from voice_hi.py) by Devanagari length: characters excluding punctuation
(vowel signs count a little less), + a constant, with a pause after commas and after full stops "।" / ? / !.
  py tools/words_hi.py <project>
"""
import json, re, sys, unicodedata
from pathlib import Path

PUNCT = re.compile(r'[\s,।॥?!.;:"\'“”‘’()\-–—]')
def weight(w):
    core = PUNCT.sub('', w)
    n = 0.0
    for ch in core:
        cat = unicodedata.category(ch)
        n += 0.45 if cat in ('Mn', 'Mc') else 1.0     # matras / virama / anusvara are shorter than full letters
    return n

def main():
    P = Path(sys.argv[1]); S = json.loads((P / 'script.json').read_text())
    L = json.loads((P / 'data/lines.json').read_text())['lines']; words = []
    for i, ln in enumerate(S['lines']):
        toks = [w for w in ln['text'].split() if PUNCT.sub('', w)]
        last = len(toks) - 1
        wts, pauses = [], []
        for k, w in enumerate(toks):
            p = 2.2 if re.search(r',$', w) else (3.6 if re.search(r'[।?!.]$', w) and k < last else 0.0)
            wts.append(weight(w) + 1.6 + p); pauses.append(p)
        lo, hi = L[i]['start'], L[i]['end']; tot = sum(wts); c = lo
        for w, wt, p in zip(toks, wts, pauses):
            d = (hi - lo) * wt / tot; speak = d - (hi - lo) * p / tot
            words.append({'w': PUNCT.sub('', w) or w, 'line': i, 's': round(c, 3), 'e': round(c + speak * 0.92, 3)}); c += d
    (P / 'data/words.json').write_text(json.dumps(words, ensure_ascii=False, indent=1))
    (P / 'data/words.txt').write_text('\n'.join(f"{w['s']:7.2f} {w['e']:7.2f}  L{w['line']:<2d} {w['w']}" for w in words))
    print(f'data/words.json: {len(words)} Hindi words spread inside the voice line times')

if __name__ == '__main__':
    main()
