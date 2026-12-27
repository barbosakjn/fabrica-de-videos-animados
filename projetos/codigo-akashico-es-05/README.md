# Código Akáshico — Vídeo 5 em espanhol (leva de 10)

Produção em código (Remotion) da Fábrica de Vídeos Animados em **espanhol LatAm neutro**. Tema: dormir no meio da meditação ou mente acelerada ao tentar acessar os Registros Akáshicos (subtema recorrente dentro dos 422 comentários em ES sobre não conseguir acessar).

**Gancho:** ¿Intentas acceder a tus Registros Akáshicos y siempre te quedas dormido a la mitad?

**Ângulo:** tirar a culpa de quem dorme ou se distrai e passar 3 ajustes simples: (1) postura sentada com a coluna ereta em vez de deitado, (2) horário sem exaustão física, (3) oração breve e consciente com o caderno aberto ao lado para ancorar o foco.

## Especificações
- **Formato**: Vertical 9:16 (`1080×1920`, `30 fps`, `53,0s`, 1590 quadros, H.264 `yuv420p` CRF 18 + AAC 192 kbps + `faststart`)
- **Faixa segura**: 4:5 (`y = 285..1635`), quadro 0 já preenchido
- **Idioma e voz**: `edge-tts` `es-MX-DaliaNeural`, `--rate="+10%" --pitch="+2Hz"`
- **Pausas**: `scripts/tighten_pauses.py` (voz original 58,8s → 51,9s)
- **Timestamps**: `faster-whisper` (`small`, `language="es"`) + `difflib` contra `narracao.txt` (158 palavras)
- **Batidas**: 16, alternando Zoom In e Zoom Out

## Visual
- Kit luminoso aprovado reaproveitado de `projetos/codigo-akashico-es-01/`: 3 backgrounds (`bg1-vitral`, `bg2-biblioteca`, `bg3-santuario`), 5 poses editoriais da apresentadora (sem repetir seguida) e 5 ilustrações editoriais (`livro`, `vela`, `caderno`, `ampulheta`, `prece`).
- Todos os 16 cards superiores têm ilustração editorial à direita.
- Regras: "Registros Akáshicos", nunca "coche", zero animais, zero tarô/cartas/signos/astrologia, encerramento reflexivo sem CTA.

## Roteiro completo (ES)
> ¿Intentas acceder a tus Registros Akáshicos y siempre te quedas dormido a la mitad? No te culpes. Le pasa a mucha gente, y no significa que estés haciendo algo mal. A veces el cuerpo está cansado, o la mente se acelera y se pierde el hilo. Dormirte o distraerte no cierra tu conexión. Solo pide un ajuste más amable. Prueba tres cambios sencillos. Primero, siéntate con la espalda recta, en lugar de acostarte. Así el cuerpo se mantiene despierto sin tensión. Segundo, elige un horario en el que no estés agotado. Si llegas rendido, el sueño gana antes de que empiece la calma. Tercero, haz una oración breve y consciente, con el cuaderno abierto al lado. Esa página te ayuda a anclar el foco cuando la mente quiere irse. Si aun así te distraes, vuelve con suavidad, sin pelear. La presencia no se fuerza: se cuida. Y quizá descubras que quedarte presente también es una forma de escuchar.

## Render
```
npx remotion render src/index.ts CodigoAkashicoES renders/codigo-akashico-es-05-final.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-es-05-final.mp4 -c copy -movflags +faststart out.mp4
```
Assets (`public/`) reaproveitados de `projetos/codigo-akashico-es-01/` (não versionados aqui por tamanho).
