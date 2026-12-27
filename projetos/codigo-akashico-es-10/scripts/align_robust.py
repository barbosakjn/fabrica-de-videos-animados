"""Alinha timestamps palavra por palavra (faster-whisper small + difflib) com verificação.
O whisper pode, de forma intermitente, perder trechos; por isso repete a transcrição até
que a similaridade com o roteiro seja >= 0.95 e nenhum bloco interpolado passe de 6 palavras."""
import json, re, wave, subprocess, difflib, sys
import numpy as np
from faster_whisper import WhisperModel

BASE = "/workspace/fabrica-videos-animados/codigo-akashico-es-10"
AUDIO = f"{BASE}/public/narracao.mp3"
WAV = "/tmp/narracao_es10_16k.wav"
subprocess.run(["ffmpeg", "-y", "-i", AUDIO, "-ac", "1", "-ar", "16000", "-f", "wav", WAV],
               check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
with wave.open(WAV) as wf:
    audio = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
dur = len(audio) / 16000.0
tokens = [t for t in open(f"{BASE}/narracao.txt", encoding="utf-8").read().split() if t not in ("—", "-", "–")]
def norm(w):
    return re.sub(r"[^\wà-ÿÀ-ŸñÑ]", "", w.lower())
sn = [norm(t) for t in tokens]
model = WhisperModel("small", device="cpu", compute_type="int8")

best = None
for attempt in range(24):
    segs, info = model.transcribe(audio, language="es", word_timestamps=True, temperature=0.0)
    ww = [{"word": w.word.strip(), "start": float(w.start), "end": float(w.end)} for s in segs for w in (s.words or []) if w.word.strip()]
    wn = [norm(w["word"]) for w in ww]
    sm = difflib.SequenceMatcher(None, sn, wn, autojunk=False)
    ratio = sm.ratio()
    aligned = [None] * len(tokens)
    max_interp = 0
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                aligned[i1 + k] = (ww[j1 + k]["start"], ww[j1 + k]["end"])
        elif tag == "replace" and j2 > j1:
            ws, we = ww[j1]["start"], ww[j2 - 1]["end"]
            span = max(0.05, we - ws)
            for k in range(i2 - i1):
                aligned[i1 + k] = (ws + span * k / (i2 - i1), ws + span * (k + 1) / (i2 - i1))
    # fill remaining gaps by interpolation between neighbours
    n = len(aligned)
    idx = 0
    while idx < n:
        if aligned[idx] is None:
            j = idx
            while j < n and aligned[j] is None:
                j += 1
            max_interp = max(max_interp, j - idx)
            prev_end = aligned[idx - 1][1] if idx > 0 else 0.0
            next_start = aligned[j][0] if j < n else dur
            step = max(0.05, next_start - prev_end) / (j - idx)
            for k in range(idx, j):
                aligned[k] = (prev_end + step * (k - idx), prev_end + step * (k - idx + 1))
            idx = j
        else:
            idx += 1
    print(f"attempt {attempt}: whisper_words={len(ww)} ratio={ratio:.3f} max_interp_block={max_interp}", flush=True)
    if best is None or ratio > best[0]:
        best = (ratio, aligned, max_interp)
    if ratio >= 0.95 and max_interp <= 6:
        break
ratio, aligned, max_interp = best
res = []
for i, tok in enumerate(tokens):
    st, en = aligned[i]
    if i > 0 and st < res[i - 1]["start"]:
        st = res[i - 1]["end"]
    if en <= st:
        en = st + 0.08
    res.append({"index": i, "word": tok, "start": round(st, 3), "end": round(en, 3)})
json.dump({"duration": round(dur, 3), "language": "es", "wordCount": len(res), "words": res},
          open(f"{BASE}/src/timestamps.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print(f"SAVED ratio={ratio:.3f} words={len(res)} last_end={res[-1]['end']}")
for w in res:
    print(f"{w['index']:3d} {w['word']:16s} {w['start']:6.2f} {w['end']:6.2f}")
