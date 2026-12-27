"""Mapeia os WordBoundary do edge-tts (áudio original) para o áudio com pausas encurtadas.
Usado como referência cruzada do alinhamento faster-whisper + difflib."""
import json, re, subprocess
import numpy as np

BASE = "/workspace/fabrica-videos-animados/codigo-akashico-es-07"
src = f"{BASE}/voz-dalia-10.mp3"
keep = 0.42
sr = 24000
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"],
                     capture_output=True, check=True).stdout
a = np.frombuffer(raw, dtype=np.float32)
dur = len(a) / sr
log = subprocess.run(["ffmpeg", "-hide_banner", "-i", src, "-af", "silencedetect=noise=-40dB:d=0.30", "-f", "null", "-"],
                     capture_output=True, text=True).stderr
starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]
ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
cuts = []
for s, e in zip(starts, ends):
    if e - s <= keep:
        continue
    cut_from = s + keep / 2
    cut_to = e - keep / 2
    if e >= dur - 0.05:
        cut_from, cut_to = s + keep, e
    cuts.append((cut_from, cut_to))

def mapped(t):
    shift = 0.0
    for cf, ct in cuts:
        if t >= ct:
            shift += ct - cf
        elif t > cf:
            shift += t - cf
    return t - shift

wb = json.load(open(f"{BASE}/scripts/edge_word_boundaries.json", encoding="utf-8"))
tokens = [t for t in open(f"{BASE}/narracao.txt", encoding="utf-8").read().split() if t not in ("—", "-", "–")]
assert len(wb) == len(tokens), (len(wb), len(tokens))
def norm(w):
    return re.sub(r"[^\wà-ÿÀ-ŸñÑ]", "", w.lower())
out = []
for i, (tok, w) in enumerate(zip(tokens, wb)):
    if norm(tok) != norm(w["text"]):
        print("MISMATCH", i, tok, w["text"])
    st = mapped(w["start"])
    en = mapped(w["start"] + w["dur"])
    out.append({"index": i, "word": tok, "start": round(st, 3), "end": round(en, 3)})
json.dump(out, open(f"{BASE}/scripts/edge_mapped_check.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print("cuts", len(cuts), "mapped words", len(out), "last_end", out[-1]["end"])
