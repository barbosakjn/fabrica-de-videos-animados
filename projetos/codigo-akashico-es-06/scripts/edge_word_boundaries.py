"""Coleta os limites de palavra (WordBoundary) do próprio edge-tts para a mesma voz/configuração.
Usado como referência de tempo quando o faster-whisper perde trechos (ver align_hybrid.py)."""
import asyncio, json
import edge_tts

BASE = "/workspace/fabrica-videos-animados/codigo-akashico-es-06"
text = open(f"{BASE}/narracao.txt", encoding="utf-8").read().strip()

async def main():
    c = edge_tts.Communicate(text, "es-MX-DaliaNeural", rate="+10%", pitch="+2Hz", boundary="WordBoundary")
    out = []
    with open("/tmp/es06-wb.mp3", "wb") as f:
        async for chunk in c.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                out.append({"text": chunk["text"], "start": chunk["offset"] / 1e7, "end": (chunk["offset"] + chunk["duration"]) / 1e7})
    json.dump(out, open(f"{BASE}/scripts/edge_word_boundaries.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(out), "boundaries")
    for w in out:
        print(f"{w['text']:16s} {w['start']:6.2f} {w['end']:6.2f}")

asyncio.run(main())
