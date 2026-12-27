# Código Akáshico — Vídeo 10/10 em espanhol — Modo 4 (Documentário Ilustrado, padrão v2 aprovado)

**Tema (adaptado de `codigo-akashico-es-10`):** A paz que pode surgir no silêncio da oração, mesmo quando não aparecem visões. Os Registros Akáshicos não se medem só pelo que se vê. Tom sereno e acolhedor, sem promessa de cura, sem contato com falecidos e sem sofrimento grave.

Gancho: "¿Buscas paz en medio de la ansiedad y el vacío, incluso si en tu primera oración no ves nada?"

## Especificações
- Vertical 1080×1920, 30 fps, 1597 quadros, **53,23 s** (áudio 53,21 s), H.264 yuv420p CRF 18, AAC 192k, faststart
- Quadro 0 cheio; nenhuma tela preta (blackdetect sem ocorrências); ilustrações 100% do tempo
- Voz gratuita: edge-tts **es-MX-DaliaNeural**, `--rate=+8% --pitch=-2Hz`
- Timestamps: faster-whisper small + difflib (154 palavras pelo whisper e 4 pelo edge-tts), 158 palavras
- Sem CTA

## Visual
- **15 ilustrações**, uma por plano, cortes secos, protagonista integrada e consistente, enquadramentos variados
- Ken Burns contínuo alternado, zoom punch em cortes de impacto, tremor na virada em 15,52 s ("Pero no ver nada no significa que el silencio esté vacío.")
- VFX: partículas douradas, luz de vela, feixes de luz, vinheta, granulação
- Pergaminho flutuante compacto "LA PAZ / también puede ser una respuesta." (38,54–40,71 s), y 1372–1618
- Legenda cinética em 2 camadas em espanhol

## Enquadramento
- Início, meio e fim dos 15 planos conferidos no MP4 renderizado.
- Planos 3, 6 e 9 reenquadrados pela câmera (`reframe` em `shotplan.json`).
- Plano 11 `il11-imagen.jpg` (35,73–38,53 s): o fim do plano cortava o topo da cabeça. Ajuste final: `yFrom` 460 e `yTo` 750, sem expor borda e com o topo da cabeça visível no início, no meio e no fim. Sem imagem nova.

## Roteiro (ES)
> ¿Buscas paz en medio de la ansiedad y el vacío, incluso si en tu primera oración no ves nada? Es una pregunta sincera y merece respeto. Muchas personas abren sus Registros Akáshicos esperando visiones espectaculares. Y cuando no ven imágenes, sienten que no pasó nada. Pero no ver nada no significa que el silencio esté vacío. A veces, la primera señal real es una paz serena en el corazón. Una respiración más calmada. Un descanso interior que llega despacio. El silencio y la oración pueden traer esa quietud. No hace falta forzar una visión. Puedes quedarte en la oración y notar cómo todo se aquieta. Si llega una imagen, recíbela con calma. Si no llega, la paz también puede ser una respuesta. Los Registros Akáshicos no se miden solo por lo que se ve. También se reconocen por lo que se siente en silencio. Quizá, al terminar tu oración, esa paz serena ya estaba ahí, esperando ser escuchada.

## Pipeline
```
edge-tts --voice es-MX-DaliaNeural --rate=+8% --pitch=-2Hz -f narracao.txt --write-media assets/voz+8%.mp3
python3 scripts/tighten_pauses.py 'assets/voz+8%.mp3' public/narracao.mp3 0.5
python3 scripts/edge_word_boundaries.py
python3 scripts/align_hybrid.py
python3 scripts/build_scenes.py
npx remotion render src/index.ts Modo4Documentario renders/codigo-akashico-modo4-es-10-final.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p --audio-bitrate=192k
```

O MP4, as ilustrações e o áudio ficam no projeto local. O backup no GitHub guarda roteiro, código, mapa de planos e timestamps, como nos vídeos anteriores do Modo 4.
