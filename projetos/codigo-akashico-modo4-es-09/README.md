# Código Akáshico — Vídeo 9/10 em espanhol — Modo 4 (Documentário Ilustrado, padrão v2 aprovado)

**Tema (mesmo do vídeo anterior `codigo-akashico-es-09`):** Bloqueios que se repetem no trabalho e na economia, e como os Registros Akáshicos ajudam a olhar os padrões com calma, sem promessa de dinheiro fácil. Gancho: "¿Sientes que repites siempre los mismos bloqueos en tu trabajo o tu economía y no entiendes por qué?"

## Especificações
- Vertical 1080×1920, 30 fps, 1593 quadros, **53,10 s** (áudio 53,06 s completo), H.264 yuv420p CRF 18, AAC 192k, faststart
- Quadro 0 cheio; nenhuma tela preta (blackdetect sem ocorrências); ilustrações 100% do tempo
- Voz: edge-tts **es-MX-DaliaNeural** (feminina), `--rate=+8% --pitch=-2Hz`; pausas entre frases encurtadas para ~0,5 s (57,10 s → 53,04 s). 164 palavras
- Corte de pausas conferido contra os limites de palavra do edge-tts: nenhum corte toca uma palavra
- Timestamps: faster-whisper small, `language="es"` + difflib (162 whisper + 2 pelo edge-tts)
- Código de legenda idêntico ao do vídeo 8 (rótulo em uma linha: `whiteSpace: nowrap` e redução de fonte se passar de 960 px)

## Visual
- **15 ilustrações novas**, uma própria por plano (15 planos, cortes secos), geradas com GenerateImage (9:16) com a protagonista consistente por referência. Nenhuma imagem reutilizada.
- Enquadramentos e ações variados: plano aberto na mesa de trabalho, close do rosto intrigado, corpo inteiro na porta olhando de volta, médio fechando o livro de contas, plongée da bolsa e das moedas, lateral em oração, por trás do ombro sobre as notas, perfil com o queixo na mão, corpo inteiro caminhando, médio com as mãos abertas, lateral baixa junto à janela, escrevendo a pergunta, observando o caderno, de pé junto à janela e caminho entre muros.
- Durações dos planos entre **2,93 s e 4,53 s**.
- Ken Burns amplo alternado, zoom punch em alguns cortes, tremor de impacto em 11,96 s ("Pero abrir tus Registros Akáshicos...")
- VFX: partículas douradas, flicker de vela sobre as velas reais, feixes de luz das janelas, vinheta, granulação
- Pergaminho flutuante compacto "EMPIEZA" (37,24–41,97 s), y 1372–1618, sem cobrir o rosto nem a legenda
- Legenda cinética em 2 camadas em espanhol. Todos os rótulos cabem em uma linha.


## Correção de enquadramento (antes da entrega)
- Sem novas imagens. Reenquadramento só pela câmera (`reframe` no `shotplan.json`).
- Plano 4 `il04-formula.jpg` (11,83–15,47 s): rosto cortado no topo. Câmera deslocada para baixo: y 610 → 375.
- Plano 6 `il06-oracion.jpg` (18,40–21,33 s): topo da cabeça e parte do rosto cortados no início. y 490 → 270.
- Conferência de início, meio e fim dos 15 planos. Também ajustados:
  - plano 5 `il05-dinero.jpg`: escala 0,82 → 0,98 e y 160 → 280, para mostrar o topo da cabeça sem perder a bolsa e as moedas;
  - plano 7 `il07-calma.jpg`: y 430 → 710;
  - plano 8 `il08-patrones.jpg`: dy +515;
  - plano 9 `il09-pasos.jpg`: dy +430 (o rosto estava cortado);
  - plano 10 `il10-control.jpg`: y 455 → 230;
  - plano 12 `il12-pregunta.jpg`: y 700 → 455;
  - plano 13 `il13-anota.jpg`: dy +425.
- Planos 1, 2, 3, 11, 14 e 15 mantidos. O plano 2 é um close intencional, com o rosto inteiro visível.
- `build_scenes.py` passou a aceitar `reframe.yFrom`, `reframe.yTo`, `reframe.scaleFrom` e `reframe.scaleTo`.
- Movimento de câmera mantido (zoom e pan). Margem mínima até a borda, já com o tremor, acima de 36 px em todos os planos.

## Roteiro (ES, de `codigo-akashico-es-09/narracao.txt`, sem alteração de texto)
> ¿Sientes que repites siempre los mismos bloqueos en tu trabajo o tu economía y no entiendes por qué? A veces cambia el empleo o la relación, pero la misma situación vuelve. Es natural buscar una respuesta rápida. Pero abrir tus Registros Akáshicos no es una fórmula mágica de prosperidad, ni una promesa de dinero fácil. Es un espacio de oración, silencio y reflexión guiada. Allí puedes mirar con calma los patrones que se repiten en el trabajo, en las finanzas y hasta en los vínculos. Ver el patrón no lo borra de inmediato, pero te da discernimiento para elegir pasos nuevos. No se trata de controlar el resultado, sino de comprender lo que antes pasaba desapercibido. Empieza con un momento de silencio, una oración sencilla y una pregunta honesta sobre lo que se repite. Anota lo que llegue, sin juzgarlo, y obsérvalo con paciencia. Tal vez la claridad no llegue como una respuesta inmediata, sino como una nueva manera de mirar tu propio camino.

## Pipeline
```
edge-tts --voice es-MX-DaliaNeural --rate=+8% --pitch=-2Hz -f narracao.txt --write-media assets/voz+8%.mp3
python3 scripts/tighten_pauses.py 'assets/voz+8%.mp3' public/narracao.mp3 0.5
python3 scripts/edge_word_boundaries.py
/workspace/fabrica-videos-animados/.venv-bg/bin/python scripts/align_hybrid.py
python3 scripts/build_scenes.py
npx remotion render src/index.ts Modo4Documentario renders/codigo-akashico-modo4-es-09-raw.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-modo4-es-09-raw.mp4 -c copy -movflags +faststart renders/codigo-akashico-modo4-es-09-final.mp4
```
