# Código Akáshico — Vídeo 1 em espanhol (leva de 3)

Produção em código (Remotion) da Fábrica de Vídeos Animados em **espanhol LatAm neutro**, baseada na dor #1 em espanhol da pesquisa (422 comentários: "no pude ver nada / no obtuve respuestas") + pedido de passo a passo (220 comentários).

**Tema:** Por qué intentas abrir tus Registros Akáshicos y no ves ni sientes nada — y el paso a paso real para empezar con calma.

## Especificações
- **Formato**: Vertical 9:16 (`1080×1920`, `30 fps`, `53,0s`, 1590 quadros, H.264 `yuv420p` CRF 18 + AAC 192 kbps + `faststart`)
- **Faixa segura**: 4:5 (`y = 285..1635`), quadro 0 já preenchido
- **Idioma e voz**: `edge-tts` `es-MX-DaliaNeural`, `--rate="+10%" --pitch="+2Hz"`
- **Pausas**: `scripts/tighten_pauses.py` encurta as pausas entre frases para ~0,42s (voz original 59,9s → 52,6s), deixando o ritmo mais ágil sem acelerar a voz
- **Timestamps**: `faster-whisper` (`small`, `language="es"`) + `difflib` contra `narracao.txt` (149 palavras)
- **Batidas**: 16, alternando Zoom In e Zoom Out

## Visual
- Kit luminoso aprovado da v2 (`teste-codigo-akashico-es`): 3 backgrounds (`bg1-vitral`, `bg2-biblioteca`, `bg3-santuario`), 5 poses editoriais da apresentadora (sem repetir seguida), ilustrações `livro`, `vela`, `caderno`.
- **Melhoria**: todos os 16 cards superiores têm ilustração editorial à direita.
- 2 ilustrações novas geradas com GenerateImage: `ampulheta.png` (ampulheta dourada com luz serena) e `prece.png` (mãos em prece com luz dourada), recortadas com rembg.
- Regras: "Registros Akáshicos", nunca "coche", zero animais, zero tarô/cartas/signos/astrologia, encerramento reflexivo sem CTA.

## Roteiro completo (ES)
> ¿Intentaste abrir tus Registros Akáshicos y no viste ni sentiste nada? No te frustres. Suele pasar cuando esperas una visión enorme, y lo que llega es mucho más sutil. A veces la mente analiza demasiado y quiere controlar cada sensación. Ese ruido apaga la calma, y parece que no hay nada. Pero no ver no significa que estés cerrado. Significa que buscas con prisa. Empieza con calma, en tres pasos. Primero, respira hondo y baja el ritmo. Deja que los pensamientos pasen, sin pelear con ellos. Segundo, haz una sola pregunta clara, sincera y abierta. Tercero, anota la primera idea que llegue, sin juzgarla. Puede ser una palabra, una sensación o una imagen suave. No la descartes porque no fue espectacular. La claridad no siempre llega como un destello. A veces llega bajito, como una certeza tranquila. Y quizá descubras que la respuesta ya estaba ahí, esperando en silencio.

## Render
```
npx remotion render src/index.ts CodigoAkashicoES renders/codigo-akashico-es-01-final.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-es-01-final.mp4 -c copy -movflags +faststart out.mp4
```
Assets (`public/`) reaproveitados de `projetos/teste-codigo-akashico-es/` (não versionados aqui por tamanho), mais as 2 ilustrações novas.
