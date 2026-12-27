"""Limites de palavra (WordBoundary) do edge-tts, mesma voz/configuração da narração final.
Voz feminina documental PT-BR: pt-BR-ThalitaMultilingualNeural, rate=-7%, pitch=-2Hz."""
import asyncio, json
import edge_tts

BASE = "/workspace/fabrica-videos-animados/teste-modo4-akashicos-pt"
text = open(f"{BASE}/narracao.txt", encoding="utf-8").read().strip()

async def main():
    c = edge_tts.Communicate(text, "pt-BR-ThalitaMultilingualNeural", rate="-7%", pitch="-2Hz", boundary="WordBoundary")
    out = []
    async for chunk in c.stream():
        if chunk["type"] == "WordBoundary":
            out.append({"text": chunk["text"], "start": chunk["offset"] / 1e7, "end": (chunk["offset"] + chunk["duration"]) / 1e7})
    json.dump(out, open(f"{BASE}/scripts/edge_word_boundaries.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(out), "boundaries")
    for w in out:
        print(f"{w['text']:16s} {w['start']:6.2f} {w['end']:6.2f}")

asyncio.run(main())
