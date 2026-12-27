
import subprocess, re
src = "voz-dalia-10.mp3"
txt = open("/tmp/sil03.txt").read().split()
vals = [float(x) for x in txt if re.match(r"^[0-9.]+$", x)]
pairs = list(zip(vals[0::2], vals[1::2]))
dur = float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",src]).decode())
keep = 0.62
segs = []
cur = 0.0
for s, e in pairs:
    if e >= dur - 0.05:
        # trailing: keep 0.55s
        segs.append((cur, min(dur, s + 0.55)))
        cur = dur
        break
    mid_end = s + keep
    segs.append((cur, mid_end))
    cur = e
if cur < dur:
    segs.append((cur, dur))
parts = []
fc = []
for i,(a,b) in enumerate(segs):
    fc.append(f"[0:a]atrim=start={a:.4f}:end={b:.4f},asetpts=PTS-STARTPTS[a{i}]")
    parts.append(f"[a{i}]")
fc.append("".join(parts) + f"concat=n={len(segs)}:v=0:a=1[out]")
cmd = ["ffmpeg","-y","-i",src,"-filter_complex",";".join(fc),"-map","[out]","-ar","24000","-ac","1","-b:a","96k","public/narracao.mp3"]
subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
print("segments", len(segs))
