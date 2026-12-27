"""Timestamps palavra por palavra (Modo 4): faster-whisper (small, language=<config>) + difflib contra narracao.txt.
Fallback híbrido: limites de palavra do edge-tts (scripts/edge_word_boundaries.json, gerados sobre o áudio
ORIGINAL antes do corte de pausas) remapeados para o áudio final com scripts/pause_cuts.json.
Uso: /workspace/fabrica-videos-animados/.venv-bg/bin/python scripts/align_hybrid.py"""
import json, re, wave, subprocess, difflib, os
import numpy as np
from faster_whisper import WhisperModel

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cfg = json.load(open(f"{BASE}/config.json", encoding="utf-8"))
LANG = cfg.get("language", "es")
WAV = f"/tmp/narracao_{os.path.basename(BASE)}_16k.wav"
subprocess.run(["ffmpeg", "-y", "-i", f"{BASE}/public/narracao.mp3", "-ac", "1", "-ar", "16000", "-f", "wav", WAV],
               check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
with wave.open(WAV) as wf:
    audio = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
dur = len(audio) / 16000.0
tokens = open(f"{BASE}/narracao.txt", encoding="utf-8").read().split()
def norm(w):
    return re.sub(r"[^\wà-ÿÀ-Ÿ]", "", w.lower())
sn = [norm(t) for t in tokens]
model = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=4)

def transcribe(a, offset=0.0, **kw):
    segs, _ = model.transcribe(a, language=LANG, word_timestamps=True, temperature=0.0, **kw)
    return [{"word": w.word.strip(), "start": float(w.start) + offset, "end": float(w.end) + offset}
            for s in segs for w in (s.words or []) if w.word.strip()]

runs = []
for kw in ({}, {"condition_on_previous_text": False}, {"beam_size": 5}):
    runs.append(("full " + json.dumps(kw), transcribe(audio, **kw)))
half = dur / 2
runs.append(("halves",
             [w for w in transcribe(audio[:int((half + 1.0) * 16000)], condition_on_previous_text=False) if w["start"] < half] +
             [w for w in transcribe(audio[int((half - 1.0) * 16000):], offset=half - 1.0, condition_on_previous_text=False) if w["start"] >= half]))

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
    print("   ", " ".join(w["word"] for w in ww))

edge = json.load(open(f"{BASE}/scripts/edge_word_boundaries.json", encoding="utf-8"))
cuts_path = f"{BASE}/scripts/pause_cuts.json"
cuts = json.load(open(cuts_path))["cuts"] if os.path.exists(cuts_path) else []
def remap(t):
    shift = 0.0
    for a, b in cuts:
        if t >= b:
            shift += b - a
        elif t > a:
            shift += t - a
    return t - shift
edge = [{"start": remap(e["start"]), "end": remap(e["end"])} for e in edge]
print("edge", len(edge), "tokens", len(tokens), "cuts", len(cuts))

res, src_count = [], {"whisper": 0, "edge": 0}
for i, tok in enumerate(tokens):
    e = edge[i] if i < len(edge) and len(edge) == len(tokens) else None
    chosen = None
    for st, en, name in cands[i]:
        if e is None or abs(st - e["start"]) <= 0.45:
            if en > st:
                chosen = (st, en)
                break
    if chosen:
        src_count["whisper"] += 1
        st, en = chosen
        source = "whisper"
    elif e is not None:
        src_count["edge"] += 1
        st, en = e["start"], e["end"]
        source = "edge-tts"
    elif cands[i]:
        st, en, _ = cands[i][0]
        source = "whisper-unchecked"
        src_count["whisper"] += 1
    else:
        # interpola entre vizinhos depois
        res.append({"index": i, "word": tok, "start": None, "end": None, "source": "interp"})
        continue
    res.append({"index": i, "word": tok, "start": round(st, 3), "end": round(en, 3), "source": source})

for i, w in enumerate(res):
    if w["start"] is None:
        prev = next((res[j]["end"] for j in range(i - 1, -1, -1) if res[j]["end"] is not None), 0.0)
        nxt = next((res[j]["start"] for j in range(i + 1, len(res)) if res[j]["start"] is not None), dur)
        w["start"], w["end"] = round(prev, 3), round(min(nxt, prev + 0.4), 3)
        src_count["interp"] = src_count.get("interp", 0) + 1
for i in range(1, len(res)):
    if res[i]["start"] < res[i - 1]["start"]:
        res[i]["start"] = res[i - 1]["start"]
json.dump({"language": LANG, "voice": cfg["voice"], "rate": cfg["rate"], "pitch": cfg["pitch"],
           "audio_duration": round(dur, 3), "sources": src_count, "words": res},
          open(f"{BASE}/src/timestamps.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(src_count)
for w in res:
    print(f"{w['index']:3d} {w['word']:16s} {w['start']:6.2f} {w['end']:6.2f} {w['source']}")
