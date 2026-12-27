"""Encurta pausas longas entre frases (ritmo mais ágil) sem alterar a voz."""
import re, subprocess, sys
import numpy as np

src, dst = sys.argv[1], sys.argv[2]
keep = float(sys.argv[3]) if len(sys.argv) > 3 else 0.40
sr = 24000
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"],
                     capture_output=True, check=True).stdout
a = np.frombuffer(raw, dtype=np.float32)
log = subprocess.run(["ffmpeg", "-hide_banner", "-i", src, "-af", "silencedetect=noise=-40dB:d=0.30", "-f", "null", "-"],
                     capture_output=True, text=True).stderr
starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]
ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
pieces, cursor, cuts = [], 0, []
dur = len(a) / sr
for s, e in zip(starts, ends):
    if e - s <= keep:
        continue
    # keep 'keep' seconds of the pause, centered-ish: half at start, half at end
    cut_from = s + keep / 2
    cut_to = e - keep / 2
    if e >= dur - 0.05:  # trailing silence: keep keep seconds then end
        cut_from, cut_to = s + keep, e
    cuts.append([round(cut_from, 4), round(cut_to, 4)])
    pieces.append(a[cursor:int(cut_from * sr)])
    cursor = int(cut_to * sr)
pieces.append(a[cursor:])
out = np.concatenate(pieces)
# short fade at very end
fade = int(0.05 * sr)
out[-fade:] *= np.linspace(1, 0, fade)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-",
                "-c:a", "libmp3lame", "-b:a", "192k", dst], input=out.astype(np.float32).tobytes(), check=True)
import json, os
json.dump({"cuts": cuts}, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "pause_cuts.json"), "w"), indent=1)
print(f"{dur:.3f}s -> {len(out)/sr:.3f}s, pauses={len(starts)}")
