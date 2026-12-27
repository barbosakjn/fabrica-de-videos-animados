# Código Akáshico — Vídeo 2 em Espanhol (LatAm neutro)

Vídeo 2 da leva de 3 vídeos de 50–60s da Fábrica de Vídeos Animados, baseado na **dor #2 em espanhol** da pesquisa (220 comentários sobre medo de abrir os Registros Akáshicos).

**Tema:** "¿Da miedo abrir tus Registros Akáshicos? Cómo superar el temor antes de empezar"

## Especificações
- **Formato**: Vertical 9:16 (`1080×1920`, `30 fps`, `57,6s`, 1728 quadros, H.264 `yuv420p` CRF 18 + AAC 192 kbps + `faststart`)
- **Faixa segura**: 4:5 (`y = 285..1635`), quadro 0 já preenchido
- **Voz**: `es-MX-DaliaNeural` via `edge-tts` (`--rate="+10%" --pitch="+2Hz"`)
- **Timestamps**: `faster-whisper` (`small`, `language="es"`) + `difflib` contra `narracao.txt`, com correção manual de 4 trechos desalinhados pelo Whisper
- **Modo**: Motion + Explainer + apresentadora mulher (5 poses editoriais com contorno branco)

## Visual
- Kit luminoso aprovado da v2 (`teste-codigo-akashico-es`): 3 backgrounds claros (`bg1-vitral`, `bg2-biblioteca`, `bg3-santuario`) com parallax, luz volumétrica e partículas douradas.
- 15 batidas com transições dinâmicas alternadas de **Zoom In** e **Zoom Out**.
- **Todos os 15 cards superiores têm ilustração editorial à direita**: `livro.png`, `vela.png`, `caderno.png` + 2 ilustrações novas geradas com GenerateImage (`puerta.png`: porta dourada acolhedora de luz; `escudo.png`: coração-escudo dourado com vela, símbolo de paz e proteção).
- Legenda animada palavra por palavra em espanhol.
- Regras: usa "Registros Akáshicos", nunca "coche", zero animais, zero tarô/arcanos/naipes/signos/astrologia/baralho/cartas, encerramento reflexivo sem CTA.

## Roteiro completo (ES)
> ¿Te da miedo abrir tus Registros Akáshicos? Tal vez ni lo has intentado, porque ese temor te detiene. Y está bien sentirlo.
>
> Muchas veces el miedo nace de lo que escuchamos, o de no saber qué encontrar. Pero abrir tus Registros Akáshicos puede ser un momento de oración, silencio y encuentro con Dios.
>
> Para superar el temor, prueba tres pasos.
>
> Primero, reconoce el miedo sin juzgarte: “tengo temor, y aun así quiero aprender”.
>
> Segundo, prepara un espacio de paz. Enciende una vela, respira lento y ora pidiendo protección y claridad.
>
> Tercero, entra con una intención limpia. Pide comprender, no controlar. Y si sientes incomodidad, abre los ojos, respira y vuelve a tu presente.
>
> El miedo no es una señal para huir. Es una invitación a acercarte despacio, con respeto y el corazón sereno. Cuando el temor se aquieta, queda espacio para escuchar en paz.

## Como renderizar
```bash
ln -s /workspace/fabrica-videos-animados/teste-codigo-akashico/node_modules node_modules
npx remotion render src/index.ts CodigoAkashicoES renders/codigo-akashico-es-02-final.mp4 --codec h264 --crf 18 --pixel-format yuv420p --audio-codec aac --audio-bitrate 192k
```
Os assets visuais (`public/bgs`, `public/poses`, `public/explainer`) e a narração (`public/narracao.mp3`) ficam fora do repositório por serem binários; os backgrounds, poses e 3 ilustrações originais estão no kit da v2 local.
