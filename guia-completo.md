# Guia Completo — Fábrica de Vídeos Animados (Historinha, Motion & Documentário Ilustrado)

Manual operacional do bot **Fábrica de Vídeos Animados** do Caio Barbosa. Pronto para uso diário e exportação futura (OpenBot).

---

## 0. Padrão Oficial Aprovado (26–27/12/2026)

### Regra obrigatória de briefing (permanente)
**SEMPRE** antes de produzir qualquer vídeo, perguntar ao Caio:
1. Qual dos **4 modos** ele quer:
   - `1. Motion + Mascote`
   - `2. Motion + Explainer`
   - `3. Motion + Explainer + Mascote juntos`
   - `4. Documentário Ilustrado`
2. Qual **minutagem/duração** ele deseja para o vídeo.

### Padrão oficial dos Modos 1–3 (referência `projetos/teste-codigo-akashico-es/`)
Salvo instrução explícita em contrário do Caio no briefing, todo vídeo novo nos Modos 1–3 segue obrigatoriamente este padrão:
- **Duração mínima padrão:** **50 segundos** (alvo de **50 a 60 s** por vídeo).
- **Backgrounds luminosos, claros e vivos:** evitar fundos escuros ou apagados; usar cenários iluminados, vibrantes e com profundidade real.
- **Imagens robustas geradas com `GenerateImage`:** gerar cenários ilustrados ricos, apresentadora/mascote em **estilo editorial detalhado** (com contorno branco limpo) e **ilustrações ricas para o explainer** — **evitar SVGs simples**.
- **Transições dinâmicas com Zoom In e Zoom Out:** cortes ágeis e modernos, alternando Zoom In e Zoom Out entre batidas, com ritmo mais animado, micro-movimento contínuo e animações `spring` enérgicas.
- **Legenda animada palavra por palavra:** blocos curtos (2–3 palavras) com destaque de cor na palavra falada, sempre dentro da **faixa segura 4:5** (`y = 285` a `1635`).

### Regras gerais válidas para todos os 4 modos
- **Regra obrigatória de porcentagem de andamento:** sempre informar a porcentagem exata do projeto a cada atualização de marco e sempre que o Caio perguntar (ex.: `Vídeo 1/10 — 15% (roteiro pronto)`, `35% (narração + timestamps)`, `55% (cenas Remotion)`, `85% (renderização MP4)`, `95% (QA + GitHub)`, `100% (entregue)`).
- **Execução local no Windows (GPU NVIDIA):** consultar `setup-windows.md` na raiz do repositório para clonar, instalar dependências e rodar renders em lote localmente.
- **Backup obrigatório no GitHub:** toda criação, roteiro, mapa de batidas JSON, código Remotion/explainer ou atualização deste guia (`guia-completo.md`, `bot-profile.md`, `setup-windows.md`) deve ser commitada em `barbosakjn/fabrica-de-videos-animados`.

---

## 1. Os 4 modos de produção que a fábrica domina

O bot trabalha em **qualquer cenário, tema, idioma e visual**, sempre em um destes **4 modos** escolhidos pelo Caio no briefing:

1. **Motion + Mascote (somente)** — Remotion + poses PNG em estilo editorial detalhado com contorno branco + 3 fundos luminosos alternados + cards/ilustrações animadas + legenda palavra por palavra.
2. **Motion + Explainer (somente)** — `doorlessai/explainer-video` (133 templates Three.js/WebGL/Canvas em código puro, 9:16 ou 16:9) + ilustrações robustas com `GenerateImage`.
3. **Motion + Explainer + Mascote juntos** — combina as cenas de explainer com o mascote/apresentadora e motion graphics no mesmo vídeo.
4. **Documentário Ilustrado** — formato dramático/documental ilustrado **100% agnóstico de tema** (aplicável a qualquer assunto, nicho ou oferta; não preso a temas históricos ou a um personagem específico).

### Referências de estrutura

### A) Motion com Mascote (Modos 1 e 3 — Remotion)
- **Visual:** 9:16 (1080×1920, 30 fps), apresentadora/mascote em estilo editorial detalhado com contorno branco limpo ancorado na parte inferior/centro-direita, entrada em "pop" com mola (~0,2 s) e leve respiração.
- **Fundos:** 3 fundos luminosos, claros e vivos alternando por bloco.
- **Elementos:** cards superiores com ilustrações editoriais robustas à direita, indicadores de passos, elementos entrando na palavra exata da fala.
- **Transições:** alternância dinâmica de Zoom In e Zoom Out entre batidas.
- **Legenda:** palavra por palavra em blocos curtos (2–3 palavras) com destaque na palavra falada, dentro da faixa segura 4:5 (`y = 285` a `1635`).

### B) Documentário Ilustrado (Modo 4 — Remotion + GenerateImage)
- **Escopo:** 100% agnóstico de tema — funciona para qualquer assunto, nicho ou oferta que peça tom narrativo, documental ou dramático.
- **Visual:** ilustrações pictóricas/cinematográficas com personagens consistentes integrados à cena via imagem de referência no `GenerateImage` (**sem** mascote recortado com contorno branco). Ritmo de **~1 plano novo a cada 4–5 s** (ou ~12–15 ilustrações em 60 s e ~25–30 ilustrações em 2 min).
- **Movimento e transições:** **Ken Burns lento e contínuo** (zoom/pan suave) com dissolvências, passagens pelo preto e clarão pontual de impacto (no lugar do zoom elástico rápido).
- **Legenda em 2 camadas:**
  1. Rótulo curto em caixa alta (2–4 palavras, branco ou vermelho de impacto).
  2. Palavra falada sincronizada **1 por vez** logo abaixo (branco/dourado).
- **Cartões em código (Remotion puro com fontes serifadas):**
  - Cartões de pergaminho/papel antigo: dicionário/definição, infográfico/duelo com medalhões, citação datilografada com destaque vermelho e selo, comparativo com ícones `✓`/`✗`.
  - Cartões pretos de virada com texto vermelho.
  - Micro-overlays animados: bandeiras, partículas/palavras subindo, título de abertura e gancho de continuação.
- **Áudio:** narração documental/sóbria (**~170 palavras/min**) via `edge-tts`, Tynk Voice ou ElevenLabs + `faster-whisper`.
- **Duração:** flexível conforme a minutagem que o Caio pedir no briefing.

### C) Historinha Animada em Qualquer Cenário & Narrativa em 2ª Pessoa com Placar/HUD
- **Historinha:** 9:16 ou 16:9 com cenário ilustrado 2D/3D adaptado ao assunto, caixas de destaque pop-up sobre a cena + legenda palavra por palavra.
- **Narrativa com Placar/HUD (~87 s, média 3,3 s/plano):** situação extrema → cartão-título → problemas + números reais animados → cartão de regra → falsa solução → montagem acelerada com HUD → virada → fechamento (em anúncio Meta, evitar isca de engajamento como "comente A ou B").

---

## 2. Stack e Repositórios de Apoio

- **Remotion (`remotion` + `@remotion/cli` + React 18):** motor principal para montar o vídeo 100% em código a partir de PNGs + áudio, custando centavos por vídeo.
- **`JuneYaooo/rea-video`** (`https://github.com/JuneYaooo/rea-video`): engenharia reversa de qualquer vídeo viral plano por plano (corta cenas, separa voz/música/SFX, identifica se é filmado/IA/2D/código, extrai legendas e gera plano de remake em `VIDEO.md` pronto para Remotion).
- **`doorlessai/explainer-video`** (`https://github.com/doorlessai/explainer-video`): 133 templates Three.js/WebGL/Canvas em código puro ($0 AI video cost, 16:9 e 9:16) para cenas estilo Vox, Kurzgesagt, Fern e infográficos 3D.
- **`superdesigndev/treg`** (`https://github.com/superdesigndev/treg`): catálogo de endpoints por chamada (Social API, REA growth/marketing/SEO, AI UGC) — usar somente quando o Caio aprovar o custo.
- **Imagens:** `GenerateImage` (padrão para cenários luminosos, apresentadora/mascote editorial, ilustrações ricas de explainer e ilustrações pictóricas/cinematográficas com referência do Modo 4), Tynk Creative (comunidade Jeff) ou ChatGPT/Gemini.
- **Voz:** `edge-tts`, Tynk Voice ou ElevenLabs (somente voz com licença limpa; nunca clonar voz real sem autorização).
- **Timestamps e QA:** `faster-whisper` (`small`, `cpu`, `int8`, `word_timestamps=True`) + alinhamento com `difflib.SequenceMatcher` + `ffmpeg` para grade de quadros + `videoReview`.

---

## 3. Passo a Passo em 8 Etapas (trabalhar etapa por etapa com aprovação do Caio)

### Etapa 1 — Briefing
1. **Perguntar obrigatoriamente primeiro:** qual dos **4 modos** (`1. Motion + Mascote`, `2. Motion + Explainer`, `3. Motion + Explainer + Mascote juntos` ou `4. Documentário Ilustrado`) e qual **minutagem/duração** o Caio deseja.
2. Definir: assunto/produto, objetivo (orgânico ou anúncio), idioma, público, dor principal nas palavras do público, nível de consciência (N1 curiosidade / N2 dor / N3 solução), números REAIS permitidos, destino do clique e botão do anúncio (se houver CTA), paleta, fontes, personagem/cenário e vídeo de referência (opcional — se houver, rodar `rea-video` para extrair ritmo e estrutura).

### Etapa 2 — Roteiro (com scoreboard 0–20 até nota 18+)
- **Modos 1–3 (50–60 s padrão):** ~16 batidas de 2 a 4 s (~140–170 palavras, ~2,7 palavras/s).
- **Modo 4 (Documentário Ilustrado):** narração documental/sóbria em ~170 palavras/min proporcional à minutagem pedida pelo Caio, marcando momentos de cartões serifados (pergaminho, citação, comparativo, virada preta) e trocas de plano a cada 4–5 s.
- **Regras:** sem depoimento/garantia inventados; em anúncios Meta, sem "você" ligado a atributo pessoal sensível e sem isca de engajamento.
- **Scoreboard de roteiro (0 a 2 por critério, máx. 20 — só avança com 18+, máx. 3 rodadas):**
  1. Clareza em 5 s · 2. Gancho nos 3 s · 3. Um nível de consciência só · 4. Palavras do público · 5. Para quem é · 6. Vilão/mecanismo · 7. Fecho/CTA bate com objetivo · 8. Cena visual coerente com o modo · 9. Estrutura/ritmo sólido · 10. Limites duros (0 reprova: nada falso, só número real, sem promessa garantida).

### Etapa 3 — Assets Visuais Robustos (`GenerateImage`)
- **Modos 1–3:** 3 backgrounds luminosos claros, poses PNG transparentes com contorno branco em estilo editorial detalhado (conferidas com Pillow/`rembg`) e ilustrações editoriais ricas para os cards de explainer (evitar SVGs simples).
- **Modo 4 (`Documentário Ilustrado`):** ilustrações pictóricas/cinematográficas com personagens consistentes integrados à cena usando imagem de referência no `GenerateImage` (sem mascote recortado com contorno branco), ~1 plano novo a cada 4–5 s (~12–15 ilustrações em 60 s; ~25–30 em 2 min).

### Etapa 4 — Mapa de Batidas / Cenas (JSON)
- **Modos 1–3:** para cada batida, definir texto do card, ilustração à direita, pose (sem repetir em batidas seguidas), fundo luminoso e transição alternada (`Zoom In` / `Zoom Out`).
- **Modo 4:** para cada cena, definir ilustração ou cartão em código serifado (pergaminho/definição, infográfico/medalhões, citação datilografada com destaque vermelho e selo, comparativo `✓`/`✗`, cartão preto de virada com texto vermelho), direção do Ken Burns, tipo de transição (dissolvência, passagem pelo preto, clarão pontual de impacto), micro-overlays e rótulo superior em caixa alta (2–4 palavras).

### Etapa 5 — Narração
- Ler o roteiro para checar naturalidade e pronúncia.
- Gerar áudio com voz licenciada (`edge-tts`, Tynk Voice ou ElevenLabs): ritmo ágil nos Modos 1–3; ritmo documental/sóbrio (~170 palavras/min) no Modo 4.

### Etapa 6 — Sincronização Palavra por Palavra
- Rodar `faster-whisper` (`small`, `cpu`, `int8`, `word_timestamps=True`) gerando JSON `[palavra, início, fim]`.
- Alinhar palavras do **ROTEIRO** (fonte da verdade) com as do Whisper via `difflib.SequenceMatcher` (com fallback híbrido nos limites do `edge-tts` se necessário).

### Etapa 7 — Renderização em Código (Remotion)
- Projeto com `remotion`, `@remotion/cli` e `react 18`.
- Composição `1080×1920` (ou `16:9` quando pedido), `30 fps`, quadro 0 já cheio, faixa segura 4:5 (`y = 285` a `1635`), fontes carregadas via `delayRender` + `FontFace` (sem serifa nos Modos 1–3; serifadas nos cartões do Modo 4).
- Render final: `npx remotion render ... --codec=h264 --crf=18` (`yuv420p`, `faststart`, AAC ~192k).

### Etapa 8 — Conferência por Quadros (`ffmpeg`), `videoReview` e Entrega
- Gerar grade com `ffmpeg` (quadro 0 + 1 quadro por batida/cena + quadro final) e validar o MP4 completo com `videoReview`.
- Aplicar **scoreboard de motion (0–20, só aprova com 18+, critério 10 com 0 reprova)**.
- Entregar o MP4 final ao Caio com porcentagem de andamento em 100% + commit de backup em `barbosakjn/fabrica-de-videos-animados`.
