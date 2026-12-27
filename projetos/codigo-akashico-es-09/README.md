# Código Akáshico — Vídeo 9 em espanhol (leva de 10)

Produção em código (Remotion) da Fábrica de Vídeos Animados em **espanhol LatAm neutro**.

**Tema:** Bloqueios repetidos em trabalho, dinheiro e relacionamentos.
**Gancho:** ¿Sientes que repites siempre los mismos bloqueos en tu trabajo o tu economía y no entiendes por qué?

**Ângulo:** abrir os Registros Akáshicos não é fórmula mágica de prosperidade nem promessa de dinheiro fácil; é um espaço de oração, silêncio e reflexão guiada para perceber padrões que se repetem e ganhar discernimento para escolher passos novos.

## Especificações
- **Formato**: Vertical 9:16 (`1080×1920`, `30 fps`, `56,4s`, 1692 quadros, H.264 `yuv420p` CRF 18 + AAC ~192 kbps + `faststart`)
- **Faixa segura**: 4:5 (`y = 285..1635`), quadro 0 já preenchido
- **Idioma e voz**: `edge-tts` `es-MX-DaliaNeural`, `--rate="+10%" --pitch="+2Hz"`
- **Duração da voz**: 56,06s. Dentro do alvo de 51–58s, então `scripts/tighten_pauses.py` não foi aplicado.
- **Timestamps**: `faster-whisper` (`small`, `language="es"`) + `difflib` contra `narracao.txt` (164 palavras), via `scripts/align_hybrid.py`. 162 palavras vieram do whisper; 2 usaram o limite de palavra do edge-tts (`scripts/edge_word_boundaries.py`).
- **Batidas**: 16, alternando Zoom In e Zoom Out

## Visual
- Kit luminoso aprovado (`codigo-akashico-es-01/public/`): 3 backgrounds claros, 5 poses editoriais da apresentadora (sem repetir seguida), ilustrações `livro`, `vela`, `caderno`, `ampulheta`, `prece`, mais `balanza` e `farol` de `codigo-akashico-es-03/public/explainer/`.
- Todos os 16 cards superiores têm ilustração editorial à direita.
- Regras: "Registros Akáshicos", nunca "coche", zero animais, zero tarô/cartas/signos/astrologia, encerramento reflexivo sem CTA.

## Roteiro completo (ES)
> ¿Sientes que repites siempre los mismos bloqueos en tu trabajo o tu economía y no entiendes por qué? A veces cambia el empleo o la relación, pero la misma situación vuelve. Es natural buscar una respuesta rápida. Pero abrir tus Registros Akáshicos no es una fórmula mágica de prosperidad, ni una promesa de dinero fácil. Es un espacio de oración, silencio y reflexión guiada. Allí puedes mirar con calma los patrones que se repiten en el trabajo, en las finanzas y hasta en los vínculos. Ver el patrón no lo borra de inmediato, pero te da discernimiento para elegir pasos nuevos. No se trata de controlar el resultado, sino de comprender lo que antes pasaba desapercibido. Empieza con un momento de silencio, una oración sencilla y una pregunta honesta sobre lo que se repite. Anota lo que llegue, sin juzgarlo, y obsérvalo con paciencia. Tal vez la claridad no llegue como una respuesta inmediata, sino como una nueva manera de mirar tu propio camino.

## Render
```
npx remotion render src/index.ts CodigoAkashicoES renders/codigo-akashico-es-09-raw.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-es-09-raw.mp4 -c copy -movflags +faststart renders/codigo-akashico-es-09-final.mp4
```
Assets (`public/`) reaproveitados de `projetos/codigo-akashico-es-01/` e `projetos/codigo-akashico-es-03/` (não versionados aqui por tamanho).

## Correção visual (26/12/2026)
- A apresentadora entrava translúcida nas trocas de batida (`poseOpacity` ia de 0,15 a 1). Agora ela fica sempre com `opacity: 1`; a entrada anima só escala e posição com spring. Sem `<Sequence>` sobreposto. O flash dourado fica atrás da apresentadora.
