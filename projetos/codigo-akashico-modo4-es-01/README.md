# Código Akáshico — Vídeo 1/10 em espanhol — Modo 4 (Documentário Ilustrado, padrão v2 aprovado)

Primeiro vídeo do novo lote de 10 vídeos em espanhol no **Modo 4 — Documentário Ilustrado**, seguindo o padrão v2 aprovado pelo Caio (`projetos/teste-modo4-akashicos-pt/`, commit `2b6f203`). Pasta nova: não sobrescreve `codigo-akashico-es-01` (Motion + Explainer) nem o teste PT.

**Tema (mesmo do vídeo anterior `codigo-akashico-es-01`):** Por qué intentas abrir tus Registros Akáshicos y no ves ni sientes nada — y el paso a paso real para empezar con calma.

## Especificações
- Vertical 1080×1920, 30 fps, 1644 quadros, **54,80 s** (áudio 54,76 s completo), H.264 yuv420p CRF 18, AAC 192k estéreo, faststart
- Quadro 0 já cheio; nenhuma tela preta (blackdetect: 0 ocorrências); ilustrações 100% do tempo
- Faixa segura 4:5 (y 285–1635)
- Voz: edge-tts **es-MX-DaliaNeural** (feminina), `--rate=+8% --pitch=-2Hz`, tom documental; pausas entre frases encurtadas para ~0,5 s (`scripts/tighten_pauses.py`, 61,0 s → 54,7 s) sem acelerar a voz. 149 palavras ≈ 163 palavras/min
- Timestamps: faster-whisper small, `language="es"`, + difflib contra `narracao.txt`; fallback nos limites de palavra do edge-tts remapeados pelo corte de pausas (`scripts/align_hybrid.py`). 145 palavras pelo whisper, 4 pelo edge-tts

## Visual (padrão v2)
- 15 ilustrações pictóricas novas geradas com GenerateImage (9:16, 720×1280), protagonista consistente por imagem de referência (a mesma mulher do teste Modo 4: coque castanho, vestido azul, xale creme), integrada à cena, sem recorte. 16 planos com cortes secos (~2,1–4,5 s). Uma ilustração (il03) volta uma vez, mais tarde e reenquadrada, sem contradizer a narração. O plano RESPIRA HONDO usa il06 reenquadrada. Correção após revisão: o plano CERTEZA TRANQUILA ganhou ilustração própria e serena (il15-certeza-serena.jpg) no lugar de il05-ruido-calma.jpg, e o rótulo do plano de il05 passou a EL RUIDO INTERIOR. Regra para os próximos vídeos: não reutilizar imagem que contradiga a narração; preferir uma ilustração própria por plano.
- Ken Burns linear amplo com overscan 1,5×: zoom-in 1,00→1,20 / zoom-out 1,22→1,03 alternados + pan diagonal, invertendo a direção a cada plano.
- Zoom punch em alguns cortes; tremor de impacto + micro-flash quente em 17,08 s ("Pero no ver no significa que estés cerrado.").
- VFX: 58 partículas douradas, flicker de vela sobre as velas reais de cada imagem, feixes de luz saindo das janelas/porta iluminada, vinheta e granulação.
- Pergaminho flutuante compacto "TRES PASOS" (21,66–24,27 s), y 1372–1618, sobre a ilustração, sem cobrir rosto nem legenda.
- Legenda cinética em 2 camadas em espanhol (rótulo Cinzel caixa alta branco/vermelho + palavra falada com pop, dourado nas palavras-chave), y≈1062–1275.
- Sem tela cheia de texto, sem tela preta, sem dissolvência, sem avatar recortado.

## Regras editoriais
"Registros Akáshicos"; tom espiritual-religioso; sem tarô/cartas/signos/astrologia/zodíaco/magia; sem animais; sem CTA; final reflexivo; nunca "coche"; nenhum número, prova ou depoimento inventado.

## Roteiro (ES, adaptado de `codigo-akashico-es-01/narracao.txt`, mantido integral)
> ¿Intentaste abrir tus Registros Akáshicos y no viste ni sentiste nada? No te frustres. Suele pasar cuando esperas una visión enorme, y lo que llega es mucho más sutil. A veces la mente analiza demasiado y quiere controlar cada sensación. Ese ruido apaga la calma, y parece que no hay nada. Pero no ver no significa que estés cerrado. Significa que buscas con prisa. Empieza con calma, en tres pasos. Primero, respira hondo y baja el ritmo. Deja que los pensamientos pasen, sin pelear con ellos. Segundo, haz una sola pregunta clara, sincera y abierta. Tercero, anota la primera idea que llegue, sin juzgarla. Puede ser una palabra, una sensación o una imagen suave. No la descartes porque no fue espectacular. La claridad no siempre llega como un destello. A veces llega bajito, como una certeza tranquila. Y quizá descubras que la respuesta ya estaba ahí, esperando en silencio.

## Código reutilizável (vídeos 2–10)
- `config.json`: voz, rate, pitch, idioma.
- `src/Video.tsx`: motor do padrão v2; lê planos, tremores (`shakes`), pergaminhos (`parchments`, com título/texto/destaque), rótulos, palavras douradas e altura da legenda de `src/scenes.json`.
- `src/shotplan.json`: plano editorial do vídeo (ilustração, palavra inicial de cada plano, vela/luz em fração da imagem, rótulo e cor, punch, reframe, tremores, pergaminhos).
- `scripts/build_scenes.py`: gera `src/scenes.json`/`src/beats.json` a partir do shotplan + timestamps (cortes no início das palavras, Ken Burns alternado, duração pelo áudio).
- Para um novo vídeo: copiar esta pasta para `codigo-akashico-modo4-es-NN`, trocar `narracao.txt`, ilustrações e `src/shotplan.json`, e rodar: narração → tighten → edge boundaries → align → build_scenes → render.

## Pipeline
```
edge-tts --voice es-MX-DaliaNeural --rate=+8% --pitch=-2Hz -f narracao.txt --write-media assets/voz+8%.mp3
python3 scripts/tighten_pauses.py 'assets/voz+8%.mp3' public/narracao.mp3 0.5
python3 scripts/edge_word_boundaries.py
/workspace/fabrica-videos-animados/.venv-bg/bin/python scripts/align_hybrid.py
python3 scripts/build_scenes.py
npx remotion render src/index.ts Modo4Documentario renders/codigo-akashico-modo4-es-01-raw.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-modo4-es-01-raw.mp4 -c copy -movflags +faststart renders/codigo-akashico-modo4-es-01-final.mp4
```
node_modules é symlink para `teste-codigo-akashico/node_modules`. Grade de QA: `frames/qa-contact-sheet.png`.
