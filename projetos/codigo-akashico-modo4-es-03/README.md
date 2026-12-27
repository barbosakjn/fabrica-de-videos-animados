# Código Akáshico — Vídeo 3/10 em espanhol — Modo 4 (Documentário Ilustrado, padrão v2 aprovado)

**Tema (mesmo do vídeo anterior `codigo-akashico-es-03`):** ¿Es tu mente o son tus Registros Akáshicos? Cómo distinguir pensamientos de la claridad real.

## Especificações
- Vertical 1080×1920, 30 fps, 1595 quadros, **53,17 s** (áudio 53,12 s completo), H.264 yuv420p CRF 18, AAC 192k, faststart
- Quadro 0 cheio; nenhuma tela preta (blackdetect sem ocorrências); ilustrações 100% do tempo
- Voz: edge-tts **es-MX-DaliaNeural** (feminina), `--rate=+8% --pitch=-2Hz`; pausas entre frases encurtadas para ~0,5 s (60,2 s → 53,2 s). 147 palavras ≈ 166 palavras/min
- Corte de pausas conferido contra os limites de palavra do edge-tts: nenhum dos 19 cortes toca uma palavra
- Timestamps: faster-whisper small, `language="es"` + difflib

## Visual
- **15 ilustrações novas**, uma própria por plano (15 planos, cortes secos), geradas com GenerateImage (9:16) com a protagonista consistente por referência. Nenhuma imagem reutilizada.
- Duração dos planos: de 2,60 s a 5,50 s; nenhum abaixo de 2,5 s. Dois planos passam de 4 s (5,50 s em "LLEGA DISTINTA" e 4,83 s no encerramento) para ficar em 15 ilustrações.
- Ken Burns amplo alternado, zoom punch em alguns cortes, tremor de impacto em 12,38 s ("La claridad de los Registros Akáshicos llega distinta")
- VFX: partículas douradas, flicker de vela sobre as velas reais, feixes de luz das janelas, vinheta, granulação
- Pergaminho flutuante compacto "TRES SEÑALES" (17,66–19,91 s), y 1372–1618, sem cobrir o rosto nem a legenda
- Legenda cinética em 2 camadas em espanhol. Rótulos conferidos contra o trecho falado de cada plano; três rótulos ajustados para coincidir com o que é dito no plano: "TE APURA O INQUIETA", "ANÓTALA Y REPOSA", "TE TRAE PAZ".

## Roteiro (ES, de `codigo-akashico-es-03/narracao.txt`)
> ¿Es tu mente o son tus Registros Akáshicos? Esa duda aparece cuando llega una idea y no sabes de dónde viene. La mente suele hablar rápido. Repite lo que quieres escuchar, discute y se llena de ruido. La claridad de los Registros Akáshicos llega distinta: más serena, más simple y sin pelear contigo. Observa tres señales. Primero, el tono. Si la idea te apura o te inquieta, suele ser la mente. Si llega con calma, préstale atención. Segundo, el centro. La mente se va por mil caminos. La claridad vuelve a tu pregunta. Tercero, el tiempo. Anótala y déjala reposar. Si al día siguiente sigue clara y te trae paz, confía en ella. No hace falta forzar una visión. A veces la respuesta no se ve: se siente como una certeza tranquila. Distinguir no es dudar de ti. Es aprender a escuchar lo que llega en silencio.

## Pipeline
```
edge-tts --voice es-MX-DaliaNeural --rate=+8% --pitch=-2Hz -f narracao.txt --write-media assets/voz+8%.mp3
python3 scripts/tighten_pauses.py 'assets/voz+8%.mp3' public/narracao.mp3 0.5
python3 scripts/edge_word_boundaries.py
/workspace/fabrica-videos-animados/.venv-bg/bin/python scripts/align_hybrid.py
python3 scripts/build_scenes.py
npx remotion render src/index.ts Modo4Documentario renders/codigo-akashico-modo4-es-03-raw.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-modo4-es-03-raw.mp4 -c copy -movflags +faststart renders/codigo-akashico-modo4-es-03-final.mp4
```
Ilustrações finais em `public/il*.jpg`; narração final em `public/narracao.mp3` (ficam no box; o backup no GitHub segue o padrão de código, roteiro, JSON e README).
