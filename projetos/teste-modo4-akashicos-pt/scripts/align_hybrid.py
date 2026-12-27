"""Timestamps palavra por palavra: faster-whisper (small, language=pt) + difflib contra narracao.txt.
Cada palavra do roteiro usa o tempo do whisper quando ele reconheceu a palavra (e o início bate
com o limite do edge-tts em até 0,45 s); quando não, usa o limite de palavra do próprio edge-tts."""
import json, re, wave, subprocess, difflib
import numpy as np
from faster_whisper import WhisperModel

BASE = "/workspace/fabrica-videos-animados/teste-modo4-akashicos-pt"
WAV = "/tmp/narracao_modo4_pt_16k.wav"
subprocess.run(["ffmpeg", "-y", "-i", f"{BASE}/public/narracao.mp3", "-ac", "1", "-ar", "16000", "-f", "wav", WAV],
               check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
with wave.open(WAV) as wf:
    audio = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
dur = len(audio) / 16000.0
tokens = open(f"{BASE}/narracao.txt", encoding="utf-8").read().split()
def norm(w):
    return re.sub(r"[^\wà-ÿÀ-Ÿ]", "", w.lower())
sn = [norm(t) for t in tokens]
model = WhisperModel("small", device="cpu", compute_type="int8", cpu_threads=2)

def transcribe(a, offset=0.0, **kw):
    segs, _ = model.transcribe(a, language="pt", word_timestamps=True, temperature=0.0, **kw)
    return [{"word": w.word.strip(), "start": float(w.start) + offset, "end": float(w.end) + offset}
            for s in segs for w in (s.words or []) if w.word.strip()]

runs = []
for kw in ({}, {"condition_on_previous_text": False}, {"beam_size": 5}):
    runs.append(("full " + json.dumps(kw), transcribe(audio, **kw)))

half = dur / 2
runs.append(("halves", transcribe(audio[:int((half + 1) * 16000)], condition_on_previous_text=False)[:0] +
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
print("edge", len(edge), "tokens", len(tokens))
res, src_count = [], {"whisper": 0, "edge": 0}
for i, tok in enumerate(tokens):
    e = edge[i] if i < len(edge) else None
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
    else:
        raise SystemExit(f"sem tempo para {tok}")
    res.append({"index": i, "word": tok, "start": round(st, 3), "end": round(en, 3), "source": source})

# monotonic starts
for i in range(1, len(res)):
    if res[i]["start"] < res[i - 1]["start"]:
        res[i]["start"] = res[i - 1]["start"]
json.dump({"language": "pt", "voice": "pt-BR-ThalitaMultilingualNeural", "rate": "-7%", "pitch": "-2Hz",
           "audio_duration": round(dur, 3), "sources": src_count, "words": res},
          open(f"{BASE}/src/timestamps.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(src_count)
for w in res:
    print(f"{w['index']:2d} {w['word']:14s} {w['start']:6.2f} {w['end']:6.2f} {w['source']}")
