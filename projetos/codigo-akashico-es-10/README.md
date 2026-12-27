# Código Akáshico — Vídeo 10 em espanhol (leva de 10)

Produção em código (Remotion) da Fábrica de Vídeos Animados em **espanhol LatAm neutro**, sobre buscar paz em meio à ansiedade e ao vazio, mesmo sem "ver nada" (124 comentários; destaque com 193 curtidas na pesquisa). Último vídeo da leva.

**Tema:** Buscar paz em meio à ansiedade e ao vazio, mesmo sem "ver nada".
**Gancho:** ¿Buscas paz en medio de la ansiedad y el vacío, incluso si en tu primera oración no ves nada?
**Ângulo:** acolher quem abre seus Registros Akáshicos esperando visões espetaculares e não vê imagens; explicar que o primeiro sinal real costuma ser a paz serena no coração, a respiração mais calma e o descanso interior trazidos pelo silêncio e pela oração.
**Salvaguarda editorial:** sem promessa de cura de ansiedade, pânico, depressão ou qualquer condição emocional/clínica; sem menção a pessoas falecidas ou luto; sem dramatizar sofrimento. Tom sereno, respeitoso e acolhedor.
**Encerramento:** frase reflexiva serena, sem CTA.

## Especificações
- **Formato**: Vertical 9:16 (`1080×1920`, `30 fps`, `53,0s`, 1590 quadros, H.264 `yuv420p` CRF 18 + AAC 192 kbps + `faststart`)
- **Faixa segura**: 4:5 (`y = 285..1635`), quadro 0 já preenchido
- **Idioma e voz**: `edge-tts` `es-MX-DaliaNeural`, `--rate="+10%" --pitch="+2Hz"`
- **Pausas**: `scripts/tighten_pauses.py` encurta as pausas entre frases para ~0,42s (voz original 58,0s → 51,1s)
- **Timestamps**: `faster-whisper` (`small`, `language="es"`, `temperature=0`) + `difflib` contra `narracao.txt` (158 palavras), similaridade 0,959 (`scripts/align_robust.py`)
- **Batidas**: 16, alternando Zoom In e Zoom Out, sem repetir pose em batidas seguidas

## Visual
- Kit luminoso aprovado (vídeo 1): 3 backgrounds claros (`bg1-vitral`, `bg2-biblioteca`, `bg3-santuario`), 5 poses editoriais da apresentadora, 5 ilustrações editoriais (`livro`, `vela`, `caderno`, `prece`, `ampulheta`).
- Todos os 16 cards superiores têm ilustração editorial à direita.
- Legenda animada palavra por palavra em blocos de 2–3 palavras, com destaque dourado na palavra falada.
- Regras: "Registros Akáshicos", nunca "coche", zero animais, zero tarô/arcanos/naipes/signos/astrologia/baralho/cartas, encerramento reflexivo sem CTA.

## Roteiro completo (ES)
¿Buscas paz en medio de la ansiedad y el vacío, incluso si en tu primera oración no ves nada? Es una pregunta sincera y merece respeto. Muchas personas abren sus Registros Akáshicos esperando visiones espectaculares. Y cuando no ven imágenes, sienten que no pasó nada. Pero no ver nada no significa que el silencio esté vacío. A veces, la primera señal real es una paz serena en el corazón. Una respiración más calmada. Un descanso interior que llega despacio. El silencio y la oración pueden traer esa quietud. No hace falta forzar una visión. Puedes quedarte en la oración y notar cómo todo se aquieta. Si llega una imagen, recíbela con calma. Si no llega, la paz también puede ser una respuesta. Los Registros Akáshicos no se miden solo por lo que se ve. También se reconocen por lo que se siente en silencio. Quizá, al terminar tu oración, esa paz serena ya estaba ahí, esperando ser escuchada.

## Render
```
ln -sfn ../teste-codigo-akashico/node_modules node_modules
edge-tts --voice es-MX-DaliaNeural --rate="+10%" --pitch="+2Hz" --file narracao.txt --write-media voz-dalia-10.mp3
python3 scripts/tighten_pauses.py voz-dalia-10.mp3 public/narracao.mp3 0.42
../.venv-bg/bin/python scripts/align_robust.py   # ambiente com faster-whisper
npx remotion render src/index.ts CodigoAkashicoES renders/tmp.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/tmp.mp4 -c copy -movflags +faststart renders/codigo-akashico-es-10-final.mp4
```
Assets (`public/`) reaproveitados de `projetos/codigo-akashico-es-01/` (não versionados aqui por tamanho).
