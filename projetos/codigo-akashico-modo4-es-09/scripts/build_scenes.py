"""Monta src/scenes.json (Modo 4 v2) a partir de src/shotplan.json + src/timestamps.json.
Reutilizável nos vídeos 2–10: basta editar shotplan.json (planos, rótulos, tremores, pergaminhos).
- Cortes secos no início da palavra indicada por fromWord (plano 1 começa no frame 0).
- Ken Burns linear amplo alternado: pares zoom-in 1.00→1.20, ímpares zoom-out 1.22→1.03,
  pan diagonal ~100 px em X e ~72–76 px em Y, invertendo a direção a cada plano.
- Opcional por plano: "punch": true (zoom punch 1,04→1,00 em 3 frames), "reframe": {dx, dy}
  (desloca o enquadramento quando a mesma ilustração volta em outro momento).
Uso: python3 scripts/build_scenes.py"""
import json, math, os, subprocess

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 30
plan = json.load(open(f"{BASE}/src/shotplan.json", encoding="utf-8"))
ts = json.load(open(f"{BASE}/src/timestamps.json", encoding="utf-8"))
words = ts["words"]
adur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                             f"{BASE}/public/narracao.mp3"], capture_output=True, text=True).stdout.strip())
total = math.ceil(adur * FPS - 1e-6)

def frame_of_word(i):
    # corta um pouco antes do início da palavra (até 0,12 s), sem cortar a palavra anterior
    st = words[i]["start"]
    prev_end = words[i - 1]["end"] if i > 0 else 0
    t = max(prev_end, st - 0.12) if st - prev_end < 0.3 else st - 0.12
    return int(round(t * FPS))

DIRS = [(-50, 50, 38, -38), (52, -52, -36, 36), (48, -50, -34, 40), (-50, 50, 36, -36),
        (-48, 50, -36, 36), (-52, 52, -34, 36), (50, -50, 36, -36)]
shots = []
n = len(plan["shots"])
for k, s in enumerate(plan["shots"]):
    sf = 0 if k == 0 else frame_of_word(s["fromWord"])
    ef = total if k == n - 1 else frame_of_word(plan["shots"][k + 1]["fromWord"])
    zin = (k % 2 == 0)
    x0, x1, y0, y1 = DIRS[k % len(DIRS)]
    rf = s.get("reframe", {})
    kb = {"scaleFrom": 1.0 if zin else 1.22, "scaleTo": 1.20 if zin else 1.03,
          "xFrom": x0 + rf.get("dx", 0), "xTo": x1 + rf.get("dx", 0),
          "yFrom": y0 + rf.get("dy", 0), "yTo": y1 + rf.get("dy", 0)}
    z = rf.get("zoom", 0)
    kb["scaleFrom"] = round(kb["scaleFrom"] + z, 3)
    kb["scaleTo"] = round(kb["scaleTo"] + z, 3)
    # Reenquadramento opcional: yFrom/yTo absolutos (px) e scaleFrom/scaleTo absolutos,
    # para manter rosto/cabeça dentro do quadro ao longo de todo o plano sem expor bordas.
    if "yFrom" in rf:
        kb["yFrom"] = rf["yFrom"]
    if "yTo" in rf:
        kb["yTo"] = rf["yTo"]
    if "scaleFrom" in rf:
        kb["scaleFrom"] = rf["scaleFrom"]
    if "scaleTo" in rf:
        kb["scaleTo"] = rf["scaleTo"]
    shot = {"id": k + 1, "type": "illustration", "src": s["src"], "startFrame": sf, "endFrame": ef,
            "start": round(sf / FPS, 4), "end": round(ef / FPS, 4), "plan": s.get("plan", ""),
            "kenBurns": kb, "direction": ("zoom-in" if zin else "zoom-out") + f" + pan ({x0}->{x1}, {y0}->{y1})",
            "candle": s.get("candle"), "rays": s.get("rays"),
            "transitionIn": "none (quadro 0 cheio)" if k == 0 else ("corte seco + zoom punch 3 frames" if s.get("punch") else "corte seco"),
            "fromWord": s["fromWord"]}
    if k > 0:
        shot["punch"] = bool(s.get("punch"))
    shots.append(shot)

labels = []
for k, s in enumerate(plan["shots"]):
    labels.append({"start": shots[k]["start"], "end": shots[k]["end"], "label": s["label"], "color": s.get("color", "white")})

shakes = []
for sh in plan.get("shakes", []):
    at = sh["at"] if "at" in sh else words[sh["atWord"]]["start"]
    shakes.append({"at": round(at, 3), "frames": 9, "amplitudePx": [13, 10], "decay": "exponencial",
                   "warmFlash": {"frames": 4, "opacity": 0.19}, "note": sh.get("note", "")})
parchments = []
for p in plan.get("parchments", []):
    st = p["start"] if "start" in p else words[p["fromWord"]]["start"] - 0.1
    en = p["end"] if "end" in p else words[p["toWord"]]["start"] - 0.05
    parchments.append({"start": round(st, 3), "end": round(en, 3), "top": p.get("top", 1372), "height": p.get("height", 246),
                       "title": p["title"], "body": p["body"], "highlight": p.get("highlight")})

out = {"mode": "4 — Documentário Ilustrado (padrão v2 aprovado)", "language": plan.get("language", "es"),
       "voice": plan.get("voice", ""), "fps": FPS, "width": 1080, "height": 1920,
       "durationInFrames": total, "durationSeconds": round(total / FPS, 4), "audioSeconds": round(adur, 4),
       "safeZone4x5": {"yMin": 285, "yMax": 1635}, "captionTop": plan.get("captionTop", 1062),
       "note": "Ilustrações 100% do tempo, cortes secos, Ken Burns amplo com overscan 1.5x, VFX em código, pergaminho apenas como overlay compacto flutuante. Coordenadas de vela/luz em fração da imagem original.",
       "overscan": 1.5, "shots": shots, "shakes": shakes, "parchments": parchments,
       "captionLabels": labels, "captionKeywordsGold": plan.get("captionKeywordsGold", []),
       "forbidden": ["tela cheia de texto", "tela preta", "dissolvências", "passagens pelo preto", "cartão preto de virada"]}
json.dump(out, open(f"{BASE}/src/scenes.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
json.dump(out, open(f"{BASE}/src/beats.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
for s in shots:
    print(s["id"], s["src"], s["start"], s["end"], round(s["end"] - s["start"], 2), s["direction"])
print("shakes", shakes)
print("parchments", parchments)
print("frames", total, "audio", adur)
