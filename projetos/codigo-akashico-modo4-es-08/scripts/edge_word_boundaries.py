"""Limites de palavra (WordBoundary) do edge-tts para a narração final (antes do corte de pausas).
Uso: python scripts/edge_word_boundaries.py   (lê config.json na raiz do projeto)"""
import asyncio, json, os
import edge_tts

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cfg = json.load(open(f"{BASE}/config.json", encoding="utf-8"))
text = open(f"{BASE}/narracao.txt", encoding="utf-8").read().strip()

async def main():
    c = edge_tts.Communicate(text, cfg["voice"], rate=cfg["rate"], pitch=cfg["pitch"], boundary="WordBoundary")
    out = []
    async for chunk in c.stream():
        if chunk["type"] == "WordBoundary":
            out.append({"text": chunk["text"], "start": chunk["offset"] / 1e7, "end": (chunk["offset"] + chunk["duration"]) / 1e7})
    json.dump(out, open(f"{BASE}/scripts/edge_word_boundaries.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(out), "boundaries")

asyncio.run(main())
