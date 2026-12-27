# Código Akáshico — Vídeo 4 em espanhol (leva de 10)

Produção em código (Remotion) da Fábrica de Vídeos Animados em **espanhol LatAm neutro**, baseada na dor de ver imagens/símbolos estranhos nos Registros Akáshicos e não entender o que significam (162 comentários em ES na pesquisa).

**Tema:** Ver imágenes/símbolos extraños en los Registros Akáshicos y no entender nada.
**Gancho:** ¿Abres tus Registros Akáshicos, ves imágenes extrañas y no entiendes qué significan?
**Ângulo:** a clareza raramente vem como frase literal; anotar o que surgiu no caderno e revisar depois em silêncio e oração, sem forçar interpretação.

## Especificações
- **Formato**: Vertical 9:16 (`1080×1920`, `30 fps`, `54,0s`, 1620 quadros, H.264 `yuv420p` CRF 18 + AAC 192 kbps + `faststart`)
- **Faixa segura**: 4:5 (`y = 285..1635`), quadro 0 já preenchido
- **Idioma e voz**: `edge-tts` `es-MX-DaliaNeural`, `--rate="+10%" --pitch="+2Hz"`
- **Pausas**: `scripts/tighten_pauses.py` encurta as pausas entre frases para ~0,42s (voz original 60,5s → 53,9s), ritmo ágil sem acelerar a voz
- **Timestamps**: `faster-whisper` (`small`, `language="es"`, `temperature=0`) + `difflib` contra `narracao.txt` (165 palavras), com verificação de similaridade (`scripts/align_robust.py`)
- **Batidas**: 16, alternando Zoom In e Zoom Out

## Visual
- Kit luminoso aprovado da v2 / vídeo 1: 3 backgrounds (`bg1-vitral`, `bg2-biblioteca`, `bg3-santuario`), 5 poses editoriais da apresentadora (sem repetir seguida), 5 ilustrações editoriais (`livro`, `vela`, `caderno`, `prece`, `ampulheta`).
- Todos os 16 cards superiores têm ilustração editorial à direita.
- Regras: "Registros Akáshicos", nunca "coche", zero animais, zero tarô/cartas/signos/astrologia, encerramento reflexivo sem CTA.

## Roteiro completo (ES)
> ¿Abres tus Registros Akáshicos, ves imágenes extrañas y no entiendes qué significan? No te preocupes. La claridad casi nunca llega como una frase literal. A veces aparece como una imagen, un color, una sensación o un símbolo que parece no tener sentido. Eso no quiere decir que lo estés haciendo mal. Quiere decir que lo que recibes es más sutil, y pide tiempo. Si intentas descifrarlo en el momento, la mente se pone a inventar y se pierde lo que de verdad llegó. Mejor no fuerces la interpretación. Anota en tu cuaderno lo que surgió, tal como lo viste. Sin corregirlo, sin buscarle un significado inmediato. Luego, en silencio y en oración, vuelve a leerlo con calma. Muchas veces el sentido se aclara después, cuando ya no estás tratando de controlarlo. Una imagen extraña no es un error. Puede ser una forma suave de mostrarte algo que todavía no sabes nombrar. Y quizá, al revisarlo con paciencia, descubras que entendiste más de lo que creías.

## Render
```
ln -sfn ../teste-codigo-akashico/node_modules node_modules
npx remotion render src/index.ts CodigoAkashicoES renders/codigo-akashico-es-04-final.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-es-04-final.mp4 -c copy -movflags +faststart out.mp4
```
Assets (`public/`) reaproveitados de `projetos/codigo-akashico-es-01/` (não versionados aqui por tamanho).
