# Código Akáshico — Vídeo 3 em Espanhol (LatAm Neutro)

Produção em código (Remotion) da Fábrica de Vídeos Animados: **"¿Es tu mente o son tus Registros Akáshicos? Cómo distinguir pensamientos de la claridad real"**.

Baseado nas dores reais em espanhol da pesquisa (`relatorio.md`): dúvida se é a própria mente/imaginação (176 comentários) e não entender as visões/símbolos (162 comentários). Nenhum número, prova ou depoimento é citado no vídeo.

## Especificações
- **Formato**: Vertical 9:16 (`1080×1920`, `30 fps`, `54,6s`, 1638 quadros, H.264 `yuv420p` CRF 18 + AAC 192 kbps + `faststart`)
- **Faixa segura**: 4:5 (`y = 285..1635`), quadro 0 já preenchido
- **Idioma e voz**: Espanhol LatAm neutro via `edge-tts` (`es-MX-DaliaNeural`, `--rate="+10%" --pitch="+2Hz"`); pausas entre frases encurtadas para ~0,62s com `scripts/tighten_pauses.py` (áudio final 54,57s)
- **Timestamps**: `faster-whisper` (`small`, `language="es"`) + `difflib` contra `narracao.txt` (147 palavras)
- **Batidas**: 16, transições alternadas Zoom In / Zoom Out

## Visual (padrão oficial v2 luminoso)
- 3 backgrounds luminosos reaproveitados do kit aprovado: `bg1-vitral.jpg`, `bg2-biblioteca.jpg`, `bg3-santuario.jpg`, com parallax, raios de sol e partículas douradas.
- 5 poses editoriais da apresentadora (`apresentadora_01..05.png`), sem repetir a mesma pose em batidas seguidas.
- **Todos os 16 cards superiores têm ilustração editorial à direita**: `livro.png`, `vela.png`, `caderno.png` + 2 novas geradas com GenerateImage (`balanza.png`, balança dourada de clareza; `farol.png`, lanterna dourada de luz serena), recortadas com `scripts/process_extra.py`.
- Legenda animada palavra por palavra em espanhol.
- Regras: usa "Registros Akáshicos", nunca "coche", zero animais, zero tarô/arcanos/naipes/signos/astrologia/baralho/cartas, encerramento reflexivo sem CTA.

## Assets
Os backgrounds, poses e ilustrações `livro/vela/caderno` são os mesmos de `projetos/teste-codigo-akashico-es/` (não versionados aqui por serem binários). As duas ilustrações novas ficam em `public/explainer/` local.

## Roteiro completo (ES)
> ¿Es tu mente o son tus Registros Akáshicos? Esa duda aparece cuando llega una idea y no sabes de dónde viene. La mente suele hablar rápido. Repite lo que quieres escuchar, discute y se llena de ruido. La claridad de los Registros Akáshicos llega distinta: más serena, más simple y sin pelear contigo. Observa tres señales. Primero, el tono. Si la idea te apura o te inquieta, suele ser la mente. Si llega con calma, préstale atención. Segundo, el centro. La mente se va por mil caminos. La claridad vuelve a tu pregunta. Tercero, el tiempo. Anótala y déjala reposar. Si al día siguiente sigue clara y te trae paz, confía en ella. No hace falta forzar una visión. A veces la respuesta no se ve: se siente como una certeza tranquila. Distinguir no es dudar de ti. Es aprender a escuchar lo que llega en silencio.

## Render
```
npm install
npx remotion render src/index.ts CodigoAkashicoES03 renders/codigo-akashico-es-03-final.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p --audio-codec=aac --audio-bitrate=192k
```
