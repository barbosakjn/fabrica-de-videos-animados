# Código Akáshico — Vídeo 6 em espanhol (leva de 10)

Produção em código (Remotion) da Fábrica de Vídeos Animados em **espanhol LatAm neutro**, baseada na dor de autonomia espiritual vs. cursos caríssimos (33 comentários ES sobre comercialização + destaque com 291 curtidas: "La mercantilización de la espiritualidad nos mantiene perezosos, además de que seguimos entregando el poder a otros.").

**Tema:** Autonomia espiritual vs. cursos caríssimos sobre Registros Akáshicos.
**Gancho:** Si acceder a tus Registros Akáshicos es algo íntimo y sencillo, ¿por qué tantos cursos cuestan una fortuna?

## Especificações
- **Formato**: Vertical 9:16 (`1080×1920`, `30 fps`, `55,2s`, 1656 quadros, H.264 `yuv420p` CRF 18 + AAC 192 kbps + `faststart`)
- **Faixa segura**: 4:5 (`y = 285..1635`), quadro 0 já preenchido
- **Idioma e voz**: `edge-tts` `es-MX-DaliaNeural`, `--rate="+10%" --pitch="+2Hz"`
- **Duração da voz**: 55,18s. `scripts/tighten_pauses.py` foi testado, mas encurtava a narração para 50,02s (abaixo do alvo de 51–58s), então a voz original foi mantida.
- **Timestamps**: `faster-whisper` (`small`, `language="es"`) + `difflib` contra `narracao.txt` (147 palavras), via `scripts/align_hybrid.py`. 145 palavras vieram do whisper; as 2 ocorrências de "Akáshicos" (que o whisper transcreve como "acásicos") usaram o limite de palavra do próprio edge-tts (`scripts/edge_word_boundaries.py`).
- **Batidas**: 16, alternando Zoom In e Zoom Out

## Visual
- Kit luminoso aprovado da v2 / vídeo 1 (`codigo-akashico-es-01/public/`): 3 backgrounds (`bg1-vitral`, `bg2-biblioteca`, `bg3-santuario`), 5 poses editoriais da apresentadora (sem repetir seguida), ilustrações `livro`, `vela`, `caderno`, `ampulheta`, `prece`.
- Todos os 16 cards superiores têm ilustração editorial à direita.
- Regras: "Registros Akáshicos", nunca "coche", zero animais, zero tarô/cartas/signos/astrologia, encerramento reflexivo sem CTA.

## Roteiro completo (ES)
> Si acceder a tus Registros Akáshicos es algo íntimo y sencillo, ¿por qué tantos cursos cuestan una fortuna? Es una pregunta honesta, y merece una respuesta serena. A veces se complica lo que es simple: se suman pasos, secretos y promesas, como si hiciera falta un intermediario. Pero abrir tus Registros Akáshicos no exige depender de un guru. Es un momento de oración, silencio y escucha interior, que puedes vivir en tu casa. Empieza con un método claro, en tres pasos. Primero, busca un rincón tranquilo y respira con calma. Segundo, haz una oración breve y sincera, con tus propias palabras. Tercero, escribe una pregunta abierta y anota lo que llegue, sin juzgarlo. No necesitas entregar tu poder a nadie para empezar. La claridad se cultiva con constancia, no con un precio alto. Y quizá lo más valioso sea recordar que ese camino íntimo ya te pertenece.

## Render
```
npx remotion render src/index.ts CodigoAkashicoES renders/codigo-akashico-es-06-raw.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-es-06-raw.mp4 -c copy -movflags +faststart renders/codigo-akashico-es-06-final.mp4
```
Assets (`public/`) reaproveitados de `projetos/codigo-akashico-es-01/` (não versionados aqui por tamanho).
