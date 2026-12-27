import json
import re
import wave
import subprocess
import difflib
import numpy as np
from faster_whisper import WhisperModel

AUDIO_PATH = "/workspace/fabrica-videos-animados/teste-codigo-akashico-es/public/narracao.mp3"
WAV_PATH = "/tmp/narracao_es_16k.wav"
SCRIPT_PATH = "/workspace/fabrica-videos-animados/teste-codigo-akashico-es/narracao.txt"
OUT_WORDS = "/workspace/fabrica-videos-animados/teste-codigo-akashico-es/src/timestamps.json"

subprocess.run(
    ["ffmpeg", "-y", "-i", AUDIO_PATH, "-ac", "1", "-ar", "16000", "-f", "wav", WAV_PATH],
    check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL
)
with wave.open(WAV_PATH, "rb") as wf:
    frames = wf.readframes(wf.getnframes())
    audio_np = np.frombuffer(frames, dtype=np.int16).astype(np.float32) / 32768.0
audio_duration = len(audio_np) / 16000.0

with open(SCRIPT_PATH, "r", encoding="utf-8") as f:
    script_text = f.read().strip()

raw_tokens = [t for t in script_text.split() if t not in ("—", "-", "–")]

def norm(w):
    return re.sub(r"[^\wà-ÿÀ-ŸñÑ]", "", w.lower())

model = WhisperModel("small", device="cpu", compute_type="int8")
segments, info = model.transcribe(audio_np, language="es", word_timestamps=True)

whisper_words = []
for seg in segments:
    if seg.words:
        for w in seg.words:
            txt = w.word.strip()
            if txt:
                whisper_words.append({
                    "word": txt,
                    "norm": norm(txt),
                    "start": float(w.start),
                    "end": float(w.end),
                })

script_norms = [norm(w) for w in raw_tokens]
whisper_norms = [w["norm"] for w in whisper_words]

matcher = difflib.SequenceMatcher(None, script_norms, whisper_norms)
aligned = [None] * len(raw_tokens)

for tag, i1, i2, j1, j2 in matcher.get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1):
            ww = whisper_words[j1 + k]
            aligned[i1 + k] = (ww["start"], ww["end"])
    elif tag == "replace":
        s_len = i2 - i1
        w_start = whisper_words[j1]["start"]
        w_end = whisper_words[j2 - 1]["end"]
        span = max(0.05, w_end - w_start)
        for k in range(s_len):
            aligned[i1 + k] = (
                w_start + span * k / s_len,
                w_start + span * (k + 1) / s_len,
            )

n = len(aligned)
for idx in range(n):
    if aligned[idx] is None:
        prev_end = 0.0
        for p in range(idx - 1, -1, -1):
            if aligned[p] is not None:
                prev_end = aligned[p][1]
                break
        next_start = audio_duration
        next_idx = n
        for q in range(idx + 1, n):
            if aligned[q] is not None:
                next_start = aligned[q][0]
                next_idx = q
                break
        gap_count = next_idx - idx
        span = max(0.08, next_start - prev_end)
        step = span / gap_count
        aligned[idx] = (prev_end, prev_end + step)

result = []
for i, tok in enumerate(raw_tokens):
    st, en = aligned[i]
    if i > 0 and st < result[i - 1]["start"]:
        st = result[i - 1]["end"]
    if en <= st:
        en = st + 0.08
    result.append({
        "index": i,
        "word": tok,
        "start": round(st, 3),
        "end": round(en, 3),
    })

payload = {
    "duration": round(float(audio_duration), 3),
    "language": info.language,
    "wordCount": len(result),
    "words": result,
}
with open(OUT_WORDS, "w", encoding="utf-8") as f:
    json.dump(payload, f, ensure_ascii=False, indent=2)

print(f"WHISPER ES ALIGNED: {len(result)} words, duration={audio_duration:.3f}s, last_end={result[-1]['end']:.3f}s")
for w in result:
    print(f"  [{w['index']:02d}] {w['word']:16s} {w['start']:5.2f}s -> {w['end']:5.2f}s")
