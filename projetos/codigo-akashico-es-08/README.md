# Código Akáshico — Vídeo 8 em espanhol (leva de 10)

Produção em código (Remotion) da Fábrica de Vídeos Animados em **espanhol LatAm neutro**, sobre conflito religioso e ceticismo (54 comentários de conflito religioso + 148 de ceticismo na pesquisa).

**Tema:** Conflito religioso e ceticismo.
**Gancho:** ¿Te preguntas si abrir tus Registros Akáshicos va en contra de Dios o de tu fe?
**Ângulo:** responder com transparência e profundo respeito religioso — não se trata de rituais estranhos nem de substituir Deus ou a própria fé, mas de um momento de oração, silêncio e escuta interior, sem atacar crenças nem cair em esoterismo.
**Encerramento:** frase reflexiva serena, sem CTA.

## Especificações
- **Formato**: Vertical 9:16 (`1080×1920`, `30 fps`, `53,0s`, 1590 quadros, H.264 `yuv420p` CRF 18 + AAC 192 kbps + `faststart`)
- **Faixa segura**: 4:5 (`y = 285..1635`), quadro 0 já preenchido
- **Idioma e voz**: `edge-tts` `es-MX-DaliaNeural`, `--rate="+10%" --pitch="+2Hz"`
- **Pausas**: `scripts/tighten_pauses.py` encurta as pausas entre frases para ~0,42s (voz original 57,1s → 51,0s)
- **Timestamps**: `faster-whisper` (`small`, `language="es"`, `temperature=0`) + `difflib` contra `narracao.txt` (162 palavras), similaridade 0,970 (`scripts/align_robust.py`)
- **Batidas**: 16, alternando Zoom In e Zoom Out, sem repetir pose em batidas seguidas

## Visual
- Kit luminoso aprovado (vídeo 1): 3 backgrounds claros (`bg1-vitral`, `bg2-biblioteca`, `bg3-santuario`), 5 poses editoriais da apresentadora, 5 ilustrações editoriais (`livro`, `vela`, `caderno`, `prece`, `ampulheta`).
- Todos os 16 cards superiores têm ilustração editorial à direita.
- Legenda animada palavra por palavra em blocos de 2–3 palavras, com destaque dourado na palavra falada.
- Regras: "Registros Akáshicos", nunca "coche", zero animais, zero tarô/arcanos/naipes/signos/astrologia/baralho/cartas, encerramento reflexivo sem CTA.

## Roteiro completo (ES)
¿Te preguntas si abrir tus Registros Akáshicos va en contra de Dios o de tu fe? Es una duda sincera y merece respeto. Abrir los Registros Akáshicos no es un ritual extraño, ni un intento de sustituir a Dios o a tu propia fe. Es un momento de oración, de silencio y de escucha interior. No te pide abandonar lo que crees, ni cambiar tu camino espiritual. Puedes hacerlo desde tu propia fe, con respeto. Muchas personas temen alejarse de Dios. Ese temor es comprensible. Pero la oración también es silencio, y también es quedarse quieto para escuchar. Si tu fe te acompaña, no tienes que dejarla atrás. Puedes llevarla contigo, pedir claridad y permanecer en paz. No se trata de creer en algo nuevo, ni de alejarte de lo sagrado. Se trata de escuchar con el corazón abierto, sin atacar lo que otros creen. Y quizá, en ese silencio sereno, descubras que tu fe y tu escucha interior pueden caminar juntas.

## Render
```
ln -sfn ../teste-codigo-akashico/node_modules node_modules
edge-tts --voice es-MX-DaliaNeural --rate="+10%" --pitch="+2Hz" --file narracao.txt --write-media voz-dalia-10.mp3
python3 scripts/tighten_pauses.py voz-dalia-10.mp3 public/narracao.mp3 0.42
python scripts/align_robust.py   # ambiente com faster-whisper
npx remotion render src/index.ts CodigoAkashicoES renders/tmp.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/tmp.mp4 -c copy -movflags +faststart renders/codigo-akashico-es-08-final.mp4
```
Assets (`public/`) reaproveitados de `projetos/codigo-akashico-es-01/` (não versionados aqui por tamanho).
