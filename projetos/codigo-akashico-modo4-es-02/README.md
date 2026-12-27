# Código Akáshico — Vídeo 2/10 em espanhol — Modo 4 (Documentário Ilustrado, padrão v2 aprovado)

**Tema (mesmo do vídeo anterior `codigo-akashico-es-02`):** ¿Da miedo abrir tus Registros Akáshicos? Cómo superar el temor antes de empezar.

## Especificações
- Vertical 1080×1920, 30 fps, 1573 quadros, **52,43 s** (áudio 52,40 s completo), H.264 yuv420p CRF 18, AAC 192k, faststart
- Quadro 0 cheio; nenhuma tela preta; ilustrações 100% do tempo
- Voz: edge-tts **es-MX-DaliaNeural** (feminina), `--rate=+8% --pitch=-2Hz`; pausas entre frases encurtadas para ~0,5 s (58,0 s → 52,4 s). 144 palavras ≈ 165 palavras/min
- Corte de pausas conferido contra os limites de palavra do edge-tts: nenhum corte toca uma palavra
- Timestamps: faster-whisper small, `language="es"` + difflib; 138 palavras pelo whisper, 6 pelo edge-tts

## Visual
- **18 ilustrações novas**, uma própria por plano (18 planos, cortes secos), geradas com GenerateImage (9:16) com a protagonista consistente por referência. Nenhuma imagem reutilizada.
- Ken Burns amplo alternado, zoom punch em alguns cortes, tremor de impacto em 12,22 s ("Pero abrir tus Registros Akáshicos...")
- VFX: partículas douradas, flicker de vela sobre as velas reais, feixes de luz das janelas, vinheta, granulação
- Pergaminho flutuante compacto "TRES PASOS" (17,30–20,35 s), y 1372–1618
- Legenda cinética em 2 camadas em espanhol; rótulos conferidos contra o trecho de cada plano

## Roteiro (ES, de `codigo-akashico-es-02/narracao.txt`)
> ¿Te da miedo abrir tus Registros Akáshicos? Tal vez ni lo has intentado, porque ese temor te detiene. Y está bien sentirlo. Muchas veces el miedo nace de lo que escuchamos, o de no saber qué encontrar. Pero abrir tus Registros Akáshicos puede ser un momento de oración, silencio y encuentro con Dios. Para superar el temor, prueba tres pasos. Primero, reconoce el miedo sin juzgarte: “tengo temor, y aun así quiero aprender”. Segundo, prepara un espacio de paz. Enciende una vela, respira lento y ora pidiendo protección y claridad. Tercero, entra con una intención limpia. Pide comprender, no controlar. Y si sientes incomodidad, abre los ojos, respira y vuelve a tu presente. El miedo no es una señal para huir. Es una invitación a acercarte despacio, con respeto y el corazón sereno. Cuando el temor se aquieta, queda espacio para escuchar en paz.

## Pipeline
```
edge-tts --voice es-MX-DaliaNeural --rate=+8% --pitch=-2Hz -f narracao.txt --write-media assets/voz+8%.mp3
python3 scripts/tighten_pauses.py 'assets/voz+8%.mp3' public/narracao.mp3 0.5
python3 scripts/edge_word_boundaries.py
/workspace/fabrica-videos-animados/.venv-bg/bin/python scripts/align_hybrid.py
python3 scripts/build_scenes.py
npx remotion render src/index.ts Modo4Documentario renders/codigo-akashico-modo4-es-02-raw.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-bitrate 192k
ffmpeg -i renders/codigo-akashico-modo4-es-02-raw.mp4 -c copy -movflags +faststart renders/codigo-akashico-modo4-es-02-final.mp4
```
Ilustrações finais em `public/il*.jpg`; narração final em `public/narracao.mp3`.
