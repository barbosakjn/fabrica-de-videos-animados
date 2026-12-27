# Código Akáshico — Vídeo 7 em espanhol (leva de 10)

Produção em código (Remotion) da Fábrica de Vídeos Animados em **espanhol LatAm neutro**, sobre descobrir o propósito de vida nos Registros Akáshicos (dor com 83 comentários em ES; destaque com 1.500 curtidas na pesquisa).

**Tema:** Descubrir el propósito de vida en los Registros Akáshicos.
**Gancho:** ¿Sientes que te falta dirección y no sabes qué preguntar en tus Registros Akáshicos para descubrir tu propósito?
**Ângulo:** perguntas abertas e respeitosas sobre vocação e próximo passo, sem previsões prontas nem respostas mágicas; silêncio, oração, discernimento e pequenos passos concretos.
**Encerramento:** frase reflexiva, sem CTA.

## Especificações
- **Formato**: Vertical 9:16 (`1080×1920`, `30 fps`, `54,0s`, 1620 quadros, H.264 `yuv420p` CRF 18 + AAC 192 kbps + `faststart`)
- **Faixa segura**: 4:5 (`y = 285..1635`), quadro 0 já preenchido
- **Idioma e voz**: `edge-tts` `es-MX-DaliaNeural`, `--rate="+10%" --pitch="+2Hz"`
- **Pausas**: `scripts/tighten_pauses.py` encurta as pausas entre frases para ~0,42s (voz original 60,3s → 52,4s)
- **Timestamps**: `scripts/align_robust.py` (faster-whisper small + difflib) foi executado, mas ficou abaixo da similaridade 0,95 e deslocou trechos (início e 35–39s). Os timestamps finais em `src/timestamps.json` vêm dos `WordBoundary` do próprio edge-tts, mapeados pelos mesmos cortes de pausa (`scripts/map_edge_boundaries.py`) e conferidos contra as pausas detectadas e contra o whisper nos trechos em que ele acertou.
- **Batidas**: 16, alternando Zoom In e Zoom Out, sem repetir pose seguida

## Visual
- Kit luminoso aprovado: 3 backgrounds claros (`bg1-vitral`, `bg2-biblioteca`, `bg3-santuario`), 5 poses editoriais da apresentadora.
- Ilustrações editoriais: `livro`, `vela`, `caderno`, `prece`, `ampulheta`, mais duas novas geradas para este tema: `bussola` (bússola dourada, fundo removido com rembg) e `caminho` (caminho iluminado entre rosas brancas, vinheta arredondada com borda dourada).
- Todos os 16 cards superiores têm ilustração editorial à direita.
- Regras: "Registros Akáshicos", nunca "coche", zero animais, zero tarô/cartas/signos/astrologia, encerramento reflexivo sem CTA.

## Roteiro completo (ES)
> ¿Sientes que te falta dirección y no sabes qué preguntar en tus Registros Akáshicos para descubrir tu propósito? No busques una predicción lista ni una respuesta mágica. El propósito rara vez llega como un mapa cerrado. Se revela cuando preguntas con respeto. Prueba con preguntas abiertas. Por ejemplo: ¿qué dones ya viven en mí? ¿Qué me da paz cuando sirvo a otros? ¿Cuál es el siguiente paso que puedo dar? No preguntes qué va a pasar ni tu destino exacto. Buscar certezas puede cerrar la escucha. Mejor entra en silencio y haz una oración sencilla. Pide claridad, no control. Luego anota lo que surja, aunque sea breve. El discernimiento llega al revisar esas notas en oración. El propósito se confirma en pasos concretos: una conversación sincera, un gesto de servicio, una decisión fiel. No hace falta ver el camino entero. Basta con atender la luz del siguiente paso. Quizá tu propósito ya te hablaba en voz baja.

## Render
```
ln -sfn ../teste-codigo-akashico/node_modules node_modules
edge-tts --voice es-MX-DaliaNeural --rate="+10%" --pitch="+2Hz" -f narracao.txt --write-media voz-dalia-10.mp3
python scripts/tighten_pauses.py voz-dalia-10.mp3 public/narracao.mp3 0.42
npx remotion render src/index.ts CodigoAkashicoES renders/codigo-akashico-es-07-final.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-es-07-final.mp4 -c copy -movflags +faststart out.mp4
```
Assets base (`public/`) reaproveitados de `projetos/codigo-akashico-es-01/` (não versionados aqui por tamanho).
