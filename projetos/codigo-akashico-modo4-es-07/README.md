# Código Akáshico — Vídeo 7/10 em espanhol — Modo 4 (Documentário Ilustrado, padrão v2 aprovado)

**Tema (mesmo do vídeo anterior `codigo-akashico-es-07`):** O que perguntar nos Registros Akáshicos para descobrir o propósito. Gancho: "¿Sientes que te falta dirección y no sabes qué preguntar en tus Registros Akáshicos para descubrir tu propósito?"

## Especificações
- Vertical 1080×1920, 30 fps, 1643 quadros, **54,77 s** (áudio 54,74 s completo), H.264 yuv420p CRF 18, AAC 192k, faststart
- Quadro 0 cheio; nenhuma tela preta (blackdetect sem ocorrências); ilustrações 100% do tempo
- Voz: edge-tts **es-MX-DaliaNeural** (feminina), `--rate=+8% --pitch=-2Hz`; pausas entre frases encurtadas (61,42 s → 54,69 s)
- Timestamps: faster-whisper small, `language="es"` + difflib; 3 palavras alinhadas pelo edge-tts como fallback
- Código de legenda idêntico ao do vídeo 6 (rótulo em uma linha: `whiteSpace: nowrap` e redução de fonte se passar de 960 px)

## Visual
- **16 ilustrações novas**, uma própria por plano (16 planos, cortes secos), geradas com GenerateImage (9:16) com a protagonista consistente por referência. Nenhuma imagem reutilizada.
- Durações dos planos entre **2,53 s e 4,90 s**. Três planos ficam um pouco acima de 4,5 s (4,60 s, 4,80 s e 4,90 s), porque dividi-los criaria planos curtos demais.
- Ken Burns amplo alternado, zoom punch em alguns cortes, tremor de impacto em 29,24 s ("Mejor entra en silencio y haz una oración sencilla.")
- VFX: partículas douradas, flicker de vela sobre as velas reais, feixes de luz das janelas, vinheta, granulação
- Pergaminho flutuante compacto "PREGUNTAS" (17,50–21,31 s), y 1372–1618, sem cobrir o rosto nem a legenda. O título foi encurtado de "PREGUNTAS ABIERTAS" porque esse texto quebrava em duas linhas e encostava no corpo do cartão.
- O plano "LUZ DEL SIGUIENTE PASO" (il15) foi regenerado em plano médio e reenquadrado (`reframe.dy = 260`) para o rosto permanecer visível durante o Ken Burns.
- Legenda cinética em 2 camadas em espanhol. Todos os rótulos cabem em uma linha.

## Roteiro (ES, de `codigo-akashico-es-07/narracao.txt`)
> ¿Sientes que te falta dirección y no sabes qué preguntar en tus Registros Akáshicos para descubrir tu propósito? No busques una predicción lista ni una respuesta mágica. El propósito rara vez llega como un mapa cerrado. Se revela cuando preguntas con respeto. Prueba con preguntas abiertas. Por ejemplo: ¿qué dones ya viven en mí? ¿Qué me da paz cuando sirvo a otros? ¿Cuál es el siguiente paso que puedo dar? No preguntes qué va a pasar ni tu destino exacto. Buscar certezas puede cerrar la escucha. Mejor entra en silencio y haz una oración sencilla. Pide claridad, no control. Luego anota lo que surja, aunque sea breve. El discernimiento llega al revisar esas notas en oración. El propósito se confirma en pasos concretos: una conversación sincera, un gesto de servicio, una decisión fiel. No hace falta ver el camino entero. Basta con atender la luz del siguiente paso. Quizá tu propósito ya te hablaba en voz baja.

## Pipeline
```
edge-tts --voice es-MX-DaliaNeural --rate=+8% --pitch=-2Hz -f narracao.txt --write-media assets/voz+8%.mp3
python3 scripts/tighten_pauses.py 'assets/voz+8%.mp3' public/narracao.mp3 0.5
python3 scripts/edge_word_boundaries.py
/workspace/fabrica-videos-animados/.venv-bg/bin/python scripts/align_hybrid.py
python3 scripts/build_scenes.py
npx remotion render src/index.ts Modo4Documentario renders/codigo-akashico-modo4-es-07-raw.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-modo4-es-07-raw.mp4 -c copy -movflags +faststart renders/codigo-akashico-modo4-es-07-final.mp4
```
