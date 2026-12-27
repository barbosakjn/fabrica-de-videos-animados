# Código Akáshico — Vídeo 4/10 em espanhol — Modo 4 (Documentário Ilustrado, padrão v2 aprovado)

**Tema (mesmo do vídeo anterior `codigo-akashico-es-04`):** Ver imágenes o símbolos extraños en los Registros Akáshicos y no entender qué significan.

## Especificações
- Vertical 1080×1920, 30 fps, 1681 quadros, **56,03 s** (áudio 56,02 s completo), H.264 yuv420p CRF 18, AAC 192k, faststart
- Quadro 0 cheio; nenhuma tela preta (blackdetect sem ocorrências); ilustrações 100% do tempo
- Voz: edge-tts **es-MX-DaliaNeural** (feminina), `--rate=+8% --pitch=-2Hz`; pausas entre frases encurtadas para ~0,5 s (61,6 s → 56,0 s). 165 palavras ≈ 177 palavras/min
- Corte de pausas conferido contra os limites de palavra do edge-tts: nenhum dos 15 cortes toca uma palavra
- Timestamps: faster-whisper small, `language="es"` + difflib

## Visual
- **15 ilustrações novas**, uma própria por plano (15 planos, cortes secos), geradas com GenerateImage (9:16) com a protagonista consistente por referência. Nenhuma imagem reutilizada.
- Cortes distribuídos de forma uniforme: planos entre **3,10 s e 4,23 s**.
- Ken Burns amplo alternado, zoom punch em alguns cortes, tremor de impacto em 25,30 s ("lo que de verdad llegó. Mejor no fuerces la interpretación.")
- VFX: partículas douradas, flicker de vela sobre as velas reais, feixes de luz das janelas, vinheta, granulação
- Pergaminho flutuante compacto "ANÓTALO" (28,96–30,87 s), y 1372–1618, sem cobrir o rosto nem a legenda
- Legenda cinética em 2 camadas em espanhol. Rótulos conferidos contra o trecho falado de cada plano.

## Correção
- O rótulo "IMAGEN, COLOR, SENSACIÓN" (9,73–13,87 s) quebrava em duas linhas e ficava sobre a palavra falada. Foi trocado por "IMÁGENES SUTILES", em uma linha. O código do rótulo agora usa `whiteSpace: nowrap` e reduz fonte e espaçamento se o texto passar de 960 px.

## Roteiro (ES, de `codigo-akashico-es-04/narracao.txt`)
> ¿Abres tus Registros Akáshicos, ves imágenes extrañas y no entiendes qué significan? No te preocupes. La claridad casi nunca llega como una frase literal. A veces aparece como una imagen, un color, una sensación o un símbolo que parece no tener sentido. Eso no quiere decir que lo estés haciendo mal. Quiere decir que lo que recibes es más sutil, y pide tiempo. Si intentas descifrarlo en el momento, la mente se pone a inventar y se pierde lo que de verdad llegó. Mejor no fuerces la interpretación. Anota en tu cuaderno lo que surgió, tal como lo viste. Sin corregirlo, sin buscarle un significado inmediato. Luego, en silencio y en oración, vuelve a leerlo con calma. Muchas veces el sentido se aclara después, cuando ya no estás tratando de controlarlo. Una imagen extraña no es un error. Puede ser una forma suave de mostrarte algo que todavía no sabes nombrar. Y quizá, al revisarlo con paciencia, descubras que entendiste más de lo que creías.

## Pipeline
```
edge-tts --voice es-MX-DaliaNeural --rate=+8% --pitch=-2Hz -f narracao.txt --write-media assets/voz+8%.mp3
python3 scripts/tighten_pauses.py 'assets/voz+8%.mp3' public/narracao.mp3 0.5
python3 scripts/edge_word_boundaries.py
/workspace/fabrica-videos-animados/.venv-bg/bin/python scripts/align_hybrid.py
python3 scripts/build_scenes.py
npx remotion render src/index.ts Modo4Documentario renders/codigo-akashico-modo4-es-04-raw.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-modo4-es-04-raw.mp4 -c copy -movflags +faststart renders/codigo-akashico-modo4-es-04-final.mp4
```
Ilustrações finais em `public/il*.jpg`; narração final em `public/narracao.mp3` (ficam no box; o backup no GitHub segue o padrão de código, roteiro, JSON e README).
