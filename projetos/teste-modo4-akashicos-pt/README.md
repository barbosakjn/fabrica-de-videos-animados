# Teste oficial — Modo 4: Documentário Ilustrado (PT-BR, 25 s)

Primeiro teste do **Modo 4 — Documentário Ilustrado** da Fábrica de Vídeos Animados, em **português do Brasil**.
O pedido original era em espanhol; o Caio pediu PT-BR e **voz feminina documental** antes de qualquer produção em espanhol. Nada foi produzido em `teste-modo4-akashicos-es/`.

**Tema:** Registros Akáshicos — por que tantas pessoas tentam abrir os Registros Akáshicos e só encontram silêncio, e o que realmente destrava a escuta espiritual.
**Referência estética:** decupagem de `/workspace/decupagem-fb-video/` (documentário ilustrado: pintura cinematográfica, cartões de pergaminho com moldura dourada, cartão preto de virada com texto vermelho, legenda em 2 camadas).

## Especificações
- Vertical 1080×1920, 30 fps, 761 quadros, **25,37 s** (vídeo 25,367 s), H.264 yuv420p CRF 18, AAC 192k, faststart
- Quadro 0 já cheio (sem tela preta inicial)
- Faixa segura 4:5 (y 285–1635) para legendas e cartões
- Voz: edge-tts **pt-BR-ThalitaMultilingualNeural**, `--rate=-7% --pitch=-2Hz` (feminina, sóbria, documental), 25,34 s, 67 palavras (~165 palavras/min)
- Timestamps: faster-whisper small, `language="pt"`, + difflib contra `narracao.txt` (`scripts/align_hybrid.py`). 64 palavras do whisper; 3 ("Akáshicos" ×2, "destrava") pelo limite de palavra do edge-tts (`scripts/edge_word_boundaries.py`)

## Estrutura (src/scenes.json)
| # | Tempo | Plano |
|---|-------|-------|
| 1 | 0,00–4,92 | Ilustração aberta: biblioteca antiga, vitral geométrico, protagonista escrevendo (Ken Burns zoom in lento) |
| 2 | 4,92–8,42 | Ilustração média: oração diante do caderno (Ken Burns zoom out lento) — dissolvência |
| 3 | 8,42–10,52 | Cartão preto de virada: "O SILÊNCIO / NÃO É UM FRACASSO" (vermelho) — passagem pelo preto |
| 4 | 10,52–13,28 | Pergaminho dicionário: SILÊNCIO — "O limiar onde cessa o ruído da mente e começa a escuta interior." — clarão dourado pontual na entrada |
| 5 | 13,28–16,32 | Close: rosto em silêncio (Ken Burns zoom in) — dissolvência |
| 6 | 16,32–19,38 | Pergaminho comparativo: ✗ FORÇAR IMAGENS vs ✓ CALMA, ORAÇÃO E ATENÇÃO INTERIOR |
| 7 | 19,38–22,30 | Médio-aberto de costas diante do vitral geométrico (Ken Burns zoom out) |
| 8 | 22,30–25,37 | Close do manuscrito luminoso (Ken Burns zoom in) |

Legenda em 2 camadas: rótulo curto em caixa alta (Cinzel, branco ou vermelho) + palavra falada 1 por vez logo abaixo (EB Garamond, dourado sobre ilustração, marrom sobre pergaminho, branco no cartão preto).

## Ilustrações
7 ilustrações pictóricas geradas com GenerateImage (9:16), protagonista consistente por imagem de referência (integrada à cena, sem recorte e sem contorno branco). Usadas 5 no corte; `cena06-escuta-final.jpg` e `cena07-vela.jpg` ficaram de reserva. Sem texto gerado por IA, sem animais, sem tarô/cartas, vitral apenas geométrico com cruzes.

## Regras editoriais
"Registros Akáshicos"; tom espiritual-religioso respeitoso; zero tarô/cartas/signos/astrologia/zodíaco/magia/animais; sem CTA; final reflexivo.

## Roteiro (PT-BR)
> Muitas pessoas tentam abrir os Registros Akáshicos e só encontram silêncio. Fecham os olhos, esperam uma visão, e nada chega. O silêncio não é um fracasso. É o limiar onde cessa o ruído da mente. O que destrava a escuta não é forçar imagens. É a calma, a oração e a atenção interior. Quando o ruído se aquieta, os Registros Akáshicos deixam de ser uma porta fechada.

## Render
```
npx remotion render src/index.ts Modo4DocumentarioPT renders/teste-modo4-akashicos-pt-raw.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/teste-modo4-akashicos-pt-raw.mp4 -c copy -movflags +faststart renders/teste-modo4-akashicos-pt-final.mp4
```
node_modules é symlink para `teste-codigo-akashico/node_modules`. Fontes serifadas (Cinzel, Cormorant Garamond, EB Garamond) em `public/fonts/`, carregadas com FontFace + delayRender.

## V2 — ajuste após feedback do Caio (27/12/2026)

Feedback da v1: "quase zero de movimento" e "por que saiu das imagens e veio texto na tela?".

- Reaproveitados: `public/narracao.mp3` (pt-BR-ThalitaMultilingualNeural, feminina documental) e as 7 ilustrações. Código e mapa da v1 guardados em `v1-backup/`.
- **Ilustrações 100% do tempo** (frames 0–760). Removidos o cartão preto de virada e os 2 pergaminhos em tela cheia, as dissolvências, as passagens pelo preto e o fade final.
- **7 planos com cortes secos**: 0–3,60 s biblioteca · 3,60–7,20 s oração · 7,20–10,83 s vela · 10,83–14,47 s close · 14,47–18,10 s manuscrito · 18,10–21,73 s vitral · 21,73–25,37 s escuta.
- **Ken Burns linear e amplo** com overscan de 1,5× (nunca aparece borda): zoom 1,00→1,20 / 1,22→1,03 alternado + pan diagonal de ~100 px em X e ~72–76 px em Y, invertendo a direção a cada plano. Zoom punch 1,04→1,00 em 3 frames nos cortes de 7,20 s, 10,83 s e 21,73 s.
- **Tremor de impacto** em 8,62 s ("O silêncio não é um fracasso."): 9 frames, ±13 px em X e ±10 px em Y com decaimento exponencial + micro-flash quente (screen, 19%) por 4 frames.
- **VFX em código**: 58 partículas douradas em 3 profundidades; flicker de vela (halo quente em screen seguindo a vela) nos planos 1, 2, 3, 5 e 7; god rays diagonais deslizando nos planos 1, 4, 5, 6 e 7; vinheta; granulação SVG feTurbulence por frame.
- **Pergaminho flutuante compacto** "SILÊNCIO" (definição) de 10,95 a 13,35 s, y 1372–1618 (246 px), sobre o close, sem cobrir o rosto.
- **Legenda em 2 camadas** em y≈1062–1275 (acima do pergaminho, dentro da faixa 4:5): rótulo Cinzel branco/vermelho #E63946 + palavra falada com pop 0,82→1,08→1,00, branca ou dourada #F5C85B nas palavras-chave.
- Render: `renders/teste-modo4-akashicos-pt-v2.mp4`; grade: `frames/qa-contact-sheet-v2.png`.

```
npx remotion render src/index.ts Modo4DocumentarioPT renders/teste-modo4-akashicos-pt-v2-raw.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/teste-modo4-akashicos-pt-v2-raw.mp4 -c copy -movflags +faststart renders/teste-modo4-akashicos-pt-v2.mp4
```
