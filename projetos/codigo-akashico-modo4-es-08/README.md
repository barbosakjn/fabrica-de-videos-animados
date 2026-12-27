# Código Akáshico — Vídeo 8/10 em espanhol — Modo 4 (Documentário Ilustrado, padrão v2 aprovado)

**Tema (mesmo do vídeo anterior `codigo-akashico-es-08`):** Conflito religioso e ceticismo — se abrir os Registros Akáshicos vai contra Deus ou contra a fé. Gancho: "¿Te preguntas si abrir tus Registros Akáshicos va en contra de Dios o de tu fe?"

## Especificações
- Vertical 1080×1920, 30 fps, 1591 quadros, **53,03 s** (áudio 53,02 s completo), H.264 yuv420p CRF 18, AAC 192k, faststart
- Quadro 0 cheio; nenhuma tela preta (blackdetect sem ocorrências); ilustrações 100% do tempo
- Voz: edge-tts **es-MX-DaliaNeural** (feminina), `--rate=+8% --pitch=-2Hz`; pausas entre frases encurtadas para ~0,5 s (58,13 s → 52,95 s). 162 palavras
- Corte de pausas conferido contra os limites de palavra do edge-tts: nenhum corte toca uma palavra
- Timestamps: faster-whisper small, `language="es"` + difflib (160 whisper + 2 pelo edge-tts)
- Código de legenda idêntico ao do vídeo 7 (rótulo em uma linha: `whiteSpace: nowrap` e redução de fonte se passar de 960 px)

## Visual
- **15 ilustrações novas**, uma própria por plano (15 planos, cortes secos), geradas com GenerateImage (9:16) com a protagonista consistente por referência. Nenhuma imagem reutilizada.
- Enquadramentos e ações variados, para não repetir o mesmo plano médio sentado: plano aberto na entrada da capela, close do rosto, plongée sobre a mesa, perfil diante do vitral, lateral em oração, corpo inteiro de costas no claustro, livro junto ao peito, preocupação junto à janela, mão no peito, sentada no chão, porta iluminada, rosto para a luz, perfil diante do altar e da cruz, gesto aberto e caminho do jardim.
- Durações dos planos entre **2,53 s e 4,40 s**.
- Ken Burns amplo alternado, zoom punch em alguns cortes, tremor de impacto em 27,66 s ("Pero la oración también es silencio...")
- VFX: partículas douradas, flicker de vela sobre as velas reais, feixes de luz das janelas, vinheta, granulação
- Pergaminho flutuante compacto "ORACIÓN" (12,94–15,57 s), y 1372–1618, sem cobrir o rosto nem a legenda
- O plano "LO SAGRADO" (il13) foi regenerado com o perfil visível e reenquadrado (`reframe.dx = -110`, `dy = 370`) para o rosto e o topo da cabeça permanecerem no quadro.
- Legenda cinética em 2 camadas em espanhol. Todos os rótulos cabem em uma linha.

## Roteiro (ES, de `codigo-akashico-es-08/narracao.txt`)
> ¿Te preguntas si abrir tus Registros Akáshicos va en contra de Dios o de tu fe? Es una duda sincera y merece respeto. Abrir los Registros Akáshicos no es un ritual extraño, ni un intento de sustituir a Dios o a tu propia fe. Es un momento de oración, de silencio y de escucha interior. No te pide abandonar lo que crees, ni cambiar tu camino espiritual. Puedes hacerlo desde tu propia fe, con respeto. Muchas personas temen alejarse de Dios. Ese temor es comprensible. Pero la oración también es silencio, y también es quedarse quieto para escuchar. Si tu fe te acompaña, no tienes que dejarla atrás. Puedes llevarla contigo, pedir claridad y permanecer en paz. No se trata de creer en algo nuevo, ni de alejarte de lo sagrado. Se trata de escuchar con el corazón abierto, sin atacar lo que otros creen. Y quizá, en ese silencio sereno, descubras que tu fe y tu escucha interior pueden caminar juntas.

## Pipeline
```
edge-tts --voice es-MX-DaliaNeural --rate=+8% --pitch=-2Hz -f narracao.txt --write-media assets/voz+8%.mp3
python3 scripts/tighten_pauses.py 'assets/voz+8%.mp3' public/narracao.mp3 0.5
python3 scripts/edge_word_boundaries.py
/workspace/fabrica-videos-animados/.venv-bg/bin/python scripts/align_hybrid.py
python3 scripts/build_scenes.py
npx remotion render src/index.ts Modo4Documentario renders/codigo-akashico-modo4-es-08-raw.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-modo4-es-08-raw.mp4 -c copy -movflags +faststart renders/codigo-akashico-modo4-es-08-final.mp4
```
