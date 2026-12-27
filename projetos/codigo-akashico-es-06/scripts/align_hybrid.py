"""Timestamps palavra por palavra: faster-whisper (small, es) + difflib contra narracao.txt.
O faster-whisper, nesta narração, às vezes pula ou traduz para inglês a segunda metade.
Por isso a transcrição também é feita por trechos cortados nas pausas entre frases, e cada
palavra do roteiro usa o tempo do whisper quando ele reconheceu a palavra; quando não,
usa o limite de palavra do próprio edge-tts (scripts/edge_word_boundaries.json)."""
import json, re, wave, subprocess, difflib
import numpy as np
from faster_whisper import WhisperModel

BASE = "/workspace/fabrica-videos-animados/codigo-akashico-es-06"
WAV = "/tmp/narracao_es06_16k.wav"
subprocess.run(["ffmpeg", "-y", "-i", f"{BASE}/public/narracao.mp3", "-ac", "1", "-ar", "16000", "-f", "wav", WAV],
               check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
with wave.open(WAV) as wf:
    audio = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
dur = len(audio) / 16000.0
tokens = open(f"{BASE}/narracao.txt", encoding="utf-8").read().split()
def norm(w):
    return re.sub(r"[^\wà-ÿÀ-ŸñÑ]", "", w.lower())
sn = [norm(t) for t in tokens]
model = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=2)

def transcribe(a, offset=0.0, **kw):
    segs, _ = model.transcribe(a, language="es", word_timestamps=True, temperature=0.0, **kw)
    return [{"word": w.word.strip(), "start": float(w.start) + offset, "end": float(w.end) + offset}
            for s in segs for w in (s.words or []) if w.word.strip()]

runs = []
for kw in ({}, {"condition_on_previous_text": False}, {"beam_size": 5}):
    runs.append(("full " + json.dumps(kw), transcribe(audio, **kw)))

# chunked transcription: cut at pauses >= 0.6 s (between sentences), group into ~12-20 s chunks
log = subprocess.run(["ffmpeg", "-hide_banner", "-i", WAV, "-af", "silencedetect=noise=-40dB:d=0.6", "-f", "null", "-"],
                     capture_output=True, text=True).stderr
ss = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]
se = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
cuts = [0.0] + [(s + e) / 2 for s, e in zip(ss, se) if e < dur - 0.05] + [dur]
bounds = [0.0]
for c in cuts[1:-1]:
    if c - bounds[-1] >= 12:
        bounds.append(c)
bounds.append(dur)
chunk_words = []
for a, b in zip(bounds, bounds[1:]):
    chunk_words += transcribe(audio[int(a * 16000):int(b * 16000)], offset=a, condition_on_previous_text=False)
runs.append(("chunked", chunk_words))

# For each script token, collect whisper times from runs where the token matched exactly
cands = [[] for _ in tokens]
for name, ww in runs:
    wn = [norm(w["word"]) for w in ww]
    sm = difflib.SequenceMatcher(None, sn, wn, autojunk=False)
    matched = 0
    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            for k in range(i2 - i1):
                cands[i1 + k].append((ww[j1 + k]["start"], ww[j1 + k]["end"], name))
                matched += 1
    print(f"{name}: whisper_words={len(ww)} exact_matches={matched}/{len(tokens)}", flush=True)

edge = json.load(open(f"{BASE}/scripts/edge_word_boundaries.json", encoding="utf-8"))
assert len(edge) == len(tokens), (len(edge), len(tokens))

res, src_count = [], {"whisper": 0, "edge": 0}
for i, tok in enumerate(tokens):
    e = edge[i]
    chosen = None
    for st, en, name in cands[i]:
        if abs(st - e["start"]) <= 0.45 and en > st:
            chosen = (st, en)
            break
    if chosen:
        src_count["whisper"] += 1
        st, en = chosen
        source = "whisper"
    else:
        src_count["edge"] += 1
        st, en = e["start"], e["end"]
        source = "edge-tts"
    res.append({"index": i, "word": tok, "start": st, "end": en, "source": source})

for i in range(len(res)):
    if i > 0 and res[i]["start"] < res[i - 1]["start"]:
        res[i]["start"] = res[i - 1]["end"]
    if res[i]["end"] <= res[i]["start"]:
        res[i]["end"] = res[i]["start"] + 0.08
    res[i]["start"] = round(res[i]["start"], 3)
    res[i]["end"] = round(res[i]["end"], 3)

json.dump({"duration": round(dur, 3), "language": "es", "wordCount": len(res), "sources": src_count,
           "words": res}, open(f"{BASE}/src/timestamps.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print("sources", src_count)
for w in res:
    print(f"{w['index']:3d} {w['word']:16s} {w['start']:6.2f} {w['end']:6.2f} {w['source']}")
