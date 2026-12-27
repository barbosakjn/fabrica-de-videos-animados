# Código Akáshico — Vídeo 5/10 em espanhol — Modo 4 (Documentário Ilustrado, padrão v2 aprovado)

**Tema (mesmo do vídeo anterior `codigo-akashico-es-05`):** ¿Intentas acceder a tus Registros Akáshicos y siempre te quedas dormido a la mitad? Três ajustes simples: postura sentada com a coluna ereta, horário sem esgotamento e oração breve com o caderno aberto ao lado.

## Especificações
- Vertical 1080×1920, 30 fps, 1622 quadros, **54,07 s** (áudio 54,05 s completo), H.264 yuv420p CRF 18, AAC 192k, faststart
- Quadro 0 cheio; nenhuma tela preta (blackdetect sem ocorrências); ilustrações 100% do tempo
- Voz: edge-tts **es-MX-DaliaNeural** (feminina), `--rate=+8% --pitch=-2Hz`; pausas entre frases encurtadas para ~0,5 s (59,9 s → 54,0 s). 158 palavras ≈ 175 palavras/min
- Corte de pausas conferido contra os limites de palavra do edge-tts: nenhum dos 16 cortes toca uma palavra
- Timestamps: faster-whisper small, `language="es"` + difflib

## Visual
- **15 ilustrações novas**, uma própria por plano (15 planos, cortes secos), geradas com GenerateImage (9:16) com a protagonista consistente por referência. Nenhuma imagem reutilizada.
- Cortes distribuídos de forma uniforme: planos entre **2,60 s e 4,37 s**.
- Ken Burns amplo alternado, zoom punch em alguns cortes, tremor de impacto em 16,91 s ("Solo pide un ajuste más amable.")
- VFX: partículas douradas, flicker de vela sobre as velas reais, feixes de luz das janelas, vinheta, granulação
- Pergaminho flutuante compacto "TRES CAMBIOS" (19,08–21,23 s), y 1372–1618, sem cobrir o rosto nem a legenda
- Legenda cinética em 2 camadas em espanhol. Rótulos conferidos contra o trecho falado de cada plano e medidos para caber em uma linha (o mais largo, "NO CIERRA TU CONEXIÓN", tem cerca de 901 px de 960 px úteis).
- O código do rótulo usa `whiteSpace: nowrap` e reduz fonte e espaçamento se o rótulo passar de 960 px, para não quebrar em duas linhas sobre a palavra falada.

## Roteiro (ES, de `codigo-akashico-es-05/narracao.txt`)
> ¿Intentas acceder a tus Registros Akáshicos y siempre te quedas dormido a la mitad? No te culpes. Le pasa a mucha gente, y no significa que estés haciendo algo mal. A veces el cuerpo está cansado, o la mente se acelera y se pierde el hilo. Dormirte o distraerte no cierra tu conexión. Solo pide un ajuste más amable. Prueba tres cambios sencillos. Primero, siéntate con la espalda recta, en lugar de acostarte. Así el cuerpo se mantiene despierto sin tensión. Segundo, elige un horario en el que no estés agotado. Si llegas rendido, el sueño gana antes de que empiece la calma. Tercero, haz una oración breve y consciente, con el cuaderno abierto al lado. Esa página te ayuda a anclar el foco cuando la mente quiere irse. Si aun así te distraes, vuelve con suavidad, sin pelear. La presencia no se fuerza: se cuida. Y quizá descubras que quedarte presente también es una forma de escuchar.

## Pipeline
```
edge-tts --voice es-MX-DaliaNeural --rate=+8% --pitch=-2Hz -f narracao.txt --write-media assets/voz+8%.mp3
python3 scripts/tighten_pauses.py 'assets/voz+8%.mp3' public/narracao.mp3 0.5
python3 scripts/edge_word_boundaries.py
/workspace/fabrica-videos-animados/.venv-bg/bin/python scripts/align_hybrid.py
python3 scripts/build_scenes.py
npx remotion render src/index.ts Modo4Documentario renders/codigo-akashico-modo4-es-05-raw.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-modo4-es-05-raw.mp4 -c copy -movflags +faststart renders/codigo-akashico-modo4-es-05-final.mp4
```
Ilustrações finais em `public/il*.jpg`; narração final em `public/narracao.mp3` (ficam no box; o backup no GitHub segue o padrão de código, roteiro, JSON e README).
