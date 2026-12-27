# Teste Código Akáshico — Versão em Espanhol (LatAm Neutro)

Produção em código (Remotion) da Fábrica de Vídeos Animados em **espanhol LatAm neutro**, atendendo à dor #1 da pesquisa em espanhol ("intento abrir mis Registros Akáshicos y no veo ni siento nada" + pedido de passo a passo).

## Especificações
- **Formato**: Vertical 9:16 (`1080×1920`, `30 fps`, `24,0s`, H.264 `yuv420p` CRF 18 + AAC 192 kbps + `faststart`)
- **Faixa segura**: 4:5 (`y = 285..1635`), quadro 0 já preenchido
- **Idioma e voz**: Espanhol LatAm neutro via `edge-tts` (`es-MX-DaliaNeural`, `--rate="+10%" --pitch="+2Hz"`)
- **Timestamps**: `faster-whisper` (`small`, `language="es"`) + `difflib` contra `narracao.txt`

## Upgrades visuais aplicados
1. **3 backgrounds luminosos de alta produção** (`public/bgs/`): vitral geométrico banhado em sol, biblioteca sagrada iluminada e santuário luminoso com livro dourado — paleta azul-safira/azul-celeste luminoso, marfim/creme quente e dourado solar (longe de fundos escuros).
2. **Parallax + luz volumétrica + partículas douradas** em 2 planos de profundidade.
3. **Transições dinâmicas de Zoom In e Zoom Out** alternadas entre as 8 batidas, com `spring` elástico e clarão solar suave.
4. **5 novas poses editoriais** da apresentadora mulher (recorte transparente + contorno branco nítido, sem reaproveitar poses anteriores) e **3 ilustrações robustas de explainer** (livro dourado, vela dourada e caderno com caneta dourada), sem SVGs simples.
5. **Regras respeitadas**: usa "Registros Akáshicos", nunca "coche", zero animais, zero tarô/cartas/signos/astrologia, encerramento reflexivo sem CTA.

## Roteiro completo (ES)
> ¿Intentaste abrir tus Registros Akáshicos y no sentiste nada? No pasa nada, suele ocurrir porque tu mente analiza demasiado. Hazlo en tres pasos. Primero, respira hondo y calma el ruido. Segundo, haz una sola pregunta clara. Tercero, anota la primera idea sin juzgarla. A veces la respuesta ya está ahí, esperando en silencio.
