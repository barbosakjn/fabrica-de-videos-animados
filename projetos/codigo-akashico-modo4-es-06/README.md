# Código Akáshico — Vídeo 6/10 em espanhol — Modo 4 (Documentário Ilustrado, padrão v2 aprovado)

**Tema (mesmo do vídeo anterior `codigo-akashico-es-06`):** Autonomia espiritual diante de cursos caros sobre os Registros Akáshicos. Gancho: "Si acceder a tus Registros Akáshicos es algo íntimo y sencillo, ¿por qué tantos cursos cuestan una fortuna?"

## Especificações
- Vertical 1080×1920, 30 fps, 1556 quadros, **51,87 s** (áudio 51,82 s completo), H.264 yuv420p CRF 18, AAC 192k, faststart
- Quadro 0 cheio; nenhuma tela preta (blackdetect sem ocorrências); ilustrações 100% do tempo
- Voz: edge-tts **es-MX-DaliaNeural** (feminina), `--rate=+8% --pitch=-2Hz`; pausas entre frases encurtadas para ~0,5 s (56,18 s → 51,84 s). 147 palavras
- Corte de pausas conferido contra os limites de palavra do edge-tts: nenhum corte toca uma palavra
- Timestamps: faster-whisper small, `language="es"` + difflib (145 whisper + 2 "Akáshicos" pelo edge-tts)

## Visual
- **14 ilustrações novas**, uma própria por plano (14 planos, cortes secos), geradas com GenerateImage (9:16) com a protagonista consistente por referência. Nenhuma imagem reutilizada.
- 14 planos porque 15 obrigaria um plano abaixo de 2,5 s. Durações entre **2,50 s e 4,70 s**. Três planos ficam um pouco acima de 4,5 s (4,70 s, 4,67 s e 4,53 s), porque dividi-los criaria planos curtos demais.
- Ken Burns amplo alternado, zoom punch em alguns cortes, tremor de impacto em 16,40 s ("Pero abrir tus Registros Akáshicos...")
- VFX: partículas douradas, flicker de vela sobre as velas reais, feixes de luz das janelas, vinheta, granulação. Os planos em casa (il08 e il09) não têm vela, então o flicker fica desligado neles.
- Pergaminho flutuante compacto "TRES PASOS" (24,80–27,91 s), y 1372–1618, sem cobrir o rosto nem a legenda
- Legenda cinética em 2 camadas em espanhol. Rótulos em uma linha, com o código corrigido do vídeo 5 (`whiteSpace: nowrap` e redução de fonte se passar de 960 px).

## Roteiro (ES, de `codigo-akashico-es-06/narracao.txt`)
> Si acceder a tus Registros Akáshicos es algo íntimo y sencillo, ¿por qué tantos cursos cuestan una fortuna? Es una pregunta honesta, y merece una respuesta serena. A veces se complica lo que es simple: se suman pasos, secretos y promesas, como si hiciera falta un intermediario. Pero abrir tus Registros Akáshicos no exige depender de un guru. Es un momento de oración, silencio y escucha interior, que puedes vivir en tu casa. Empieza con un método claro, en tres pasos. Primero, busca un rincón tranquilo y respira con calma. Segundo, haz una oración breve y sincera, con tus propias palabras. Tercero, escribe una pregunta abierta y anota lo que llegue, sin juzgarlo. No necesitas entregar tu poder a nadie para empezar. La claridad se cultiva con constancia, no con un precio alto. Y quizá lo más valioso sea recordar que ese camino íntimo ya te pertenece.

## Pipeline
```
edge-tts --voice es-MX-DaliaNeural --rate=+8% --pitch=-2Hz -f narracao.txt --write-media assets/voz+8%.mp3
python3 scripts/tighten_pauses.py 'assets/voz+8%.mp3' public/narracao.mp3 0.5
python3 scripts/edge_word_boundaries.py
/workspace/fabrica-videos-animados/.venv-bg/bin/python scripts/align_hybrid.py
python3 scripts/build_scenes.py
npx remotion render src/index.ts Modo4Documentario renders/codigo-akashico-modo4-es-06-raw.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-modo4-es-06-raw.mp4 -c copy -movflags +faststart renders/codigo-akashico-modo4-es-06-final.mp4
```
