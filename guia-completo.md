# Guia Completo — Fábrica de Vídeos Animados (Historinha & Motion com Mascote)

Manual operacional do bot **Fábrica de Vídeos Animados** do Caio Barbosa. Pronto para uso diário e exportação futura (OpenBot).

---

## 0. Padrão Oficial Aprovado (26/12/2026 — Referência `projetos/teste-codigo-akashico-es/`)

Salvo instrução explícita em contrário do Caio no briefing, todo vídeo novo da fábrica segue obrigatoriamente este padrão:
- **Duração mínima padrão:** **50 segundos** (alvo de **50 a 60 s** por vídeo).
- **Backgrounds luminosos, claros e vivos:** evitar fundos escuros ou apagados; usar cenários iluminados, vibrantes e com profundidade real.
- **Imagens robustas geradas com `GenerateImage`:** gerar cenários ilustrados ricos, apresentadora/mascote em **estilo editorial detalhado** (com contorno branco limpo) e **ilustrações ricas para o explainer** — **evitar SVGs simples**.
- **Transições dinâmicas com Zoom In e Zoom Out:** cortes ágeis e modernos, alternando Zoom In e Zoom Out entre batidas, com ritmo mais animado, micro-movimento contínuo e animações `spring` enérgicas.
- **Legenda animada palavra por palavra:** blocos curtos (2–3 palavras) com destaque de cor na palavra falada, sempre dentro da **faixa segura 4:5** (`y = 285` a `1635`).
- **3 modos de vídeo com motion mantidos:** (1) `Motion + Mascote`, (2) `Motion + Explainer`, (3) `Motion + Explainer + Mascote juntos`.
- **Regra obrigatória de porcentagem de andamento:** sempre informar a porcentagem exata do projeto a cada atualização de marco e sempre que o Caio perguntar (ex.: `Vídeo 1/10 — 15% (roteiro pronto)`, `35% (narração + timestamps)`, `55% (cenas Remotion)`, `85% (renderização MP4)`, `95% (QA + GitHub)`, `100% (entregue)`).
- **Execução local no Windows (GPU NVIDIA):** consultar `setup-windows.md` na raiz do repositório para clonar, instalar dependências e rodar renders em lote localmente.
- **Backup obrigatório no GitHub:** toda criação, roteiro, mapa de batidas JSON, código Remotion/explainer ou atualização deste guia deve ser commitada em `barbosakjn/fabrica-de-videos-animados`.

---

## 1. Os 3 modos de produção que a fábrica domina

O bot trabalha em **qualquer cenário, tema, idioma e visual**, sempre em um destes 3 modos escolhidos no briefing:
1. **Motion + Mascote (somente)** (Remotion + 10 poses PNG com contorno branco + cards/ícones + legenda palavra por palavra).
2. **Motion + Explainer (somente)** (`doorlessai/explainer-video`, 133 templates Three.js/WebGL/Canvas em código puro, 9:16 ou 16:9).
3. **Motion + Explainer + Mascote juntos** (combina as cenas de explainer com o mascote e motion graphics no mesmo vídeo).

### Referências de estrutura

### A) Motion com Mascote (estilo Jeff / Tynk — Remotion)
- **Visual:** 9:16 (1080×1920, 30 fps), mascote 2D cartoon com contorno branco grosso ancorado na parte inferior/direita (~800 px de altura, linha de chão ~1500 px), entrada em "pop" com mola (~0,2 s) e leve respiração.
- **Fundos:** 3 fundos fixos que alternam por bloco (ex.: claro, escuro, cor da marca) + 1 cor de destaque; a solução fica sempre na mesma cor.
- **Elementos:** cards, pilhas de order bumps, relógio, livro, calendário, tags de preço e botão de CTA entrando na palavra exata da fala.
- **Legenda:** palavra por palavra com destaque na palavra falada, dentro da faixa segura 4:5 (`y = 285` a `1635`).
- **Referência analisada:** vídeo de 1:01 ("Dizem que low ticket não dá lucro"), paleta neon verde-amarelo/preto/branco com retícula halftone, 3 checkouts empilhando extras e CTA de quiz.

### B) Historinha Animada em Qualquer Cenário
- **Visual:** 9:16 ou 16:9 com qualquer cenário ilustrado 2D/3D que combine com o assunto do vídeo (escritório, cidade, cozinha, espaço, consultório, rua, etc.), onde a história e a metáfora visual acontecem na tela inteira, com ou sem HUD fixo de personagens reagindo no rodapé.
- **Texto:** combina caixas de destaque pop-up sobre a cena + legenda palavra por palavra logo acima dos mascotes.
- **Ritmo:** cortes rápidos, poses expressivas, virada concreta com prova real e CTA visual com cursor clicando no botão.

### C) Narrativa em 2ª Pessoa com Placar/HUD (estilo Saveo House)
- **Esqueleto (~87 s, média 3,3 s/plano, montagem 1–2 s na escalada):**
  1. `0–4 s`: "Você acabou de [situação extrema/desejável]. Mas [o difícil começa agora]."
  2. `4–10 s`: cartão-título com a frase-marca da série.
  3. `10–35 s`: problema 1 + número concreto animado; problema 2 + regra real.
  4. `35–40 s`: cartão escuro "Regra 1".
  5. `40–55 s`: novo ato / falsa solução.
  6. `55–61 s`: montagem acelerada (1–2 s por corte) com contador/HUD subindo.
  7. `61–72 s`: virada — nome do erro + consequência + barra de risco sobe.
  8. `72–81 s`: placar, detalhe humano de respiro, dilema.
  9. `81–87 s`: fechamento. **Atenção:** escolha binária nos comentários ("comente A ou B") funciona em **orgânico**, mas **evitar em anúncio pago na Meta** (regra de engagement bait).

---

## 2. Stack e Repositórios de Apoio

- **Remotion (`remotion` + `@remotion/cli` + React 18):** motor principal para montar o vídeo 100% em código a partir de PNGs + áudio, custando centavos por vídeo.
- **`JuneYaooo/rea-video`** (`https://github.com/JuneYaooo/rea-video`): engenharia reversa de qualquer vídeo viral plano por plano (corta cenas, separa voz/música/SFX, identifica se é filmado/IA/2D/código, extrai legendas e gera plano de remake em `VIDEO.md` pronto para Remotion).
- **`doorlessai/explainer-video`** (`https://github.com/doorlessai/explainer-video`): 133 templates Three.js/WebGL/Canvas em código puro ($0 AI video cost, 16:9 e 9:16) para cenas estilo Vox, Kurzgesagt, Fern e infográficos 3D.
- **`superdesigndev/treg`** (`https://github.com/superdesigndev/treg`): catálogo de endpoints por chamada (Social API, REA growth/marketing/SEO, AI UGC) — usar somente quando o Caio aprovar o custo.
- **Imagens:** Tynk Creative (comunidade Jeff), ChatGPT/Gemini ou gerador nativo de imagens.
- **Voz:** Tynk Voice ou ElevenLabs (somente voz com licença limpa; nunca clonar voz real sem autorização).
- **Timestamps e QA:** `faster-whisper` (`small`, `cpu`, `int8`, `word_timestamps=True`) + alinhamento com `difflib.SequenceMatcher` + `ffmpeg` para gerar grade de quadros.

---

## 3. Passo a Passo em 8 Etapas (trabalhar etapa por etapa com aprovação do Caio)

### Etapa 1 — Briefing
Definir: assunto/produto, objetivo (orgânico ou anúncio), idioma, público, dor principal nas palavras do público, nível de consciência (N1 curiosidade / N2 dor / N3 solução), números REAIS permitidos, destino do clique e botão do anúncio, paleta (3 fundos + 1 destaque), fonte sem serifa grossa (`.woff2`), descrição do mascote e vídeo de referência (opcional — se houver, rodar `rea-video` para extrair ritmo e estrutura).

### Etapa 2 — Roteiro em 16 Batidas (~150 palavras, ~55 s)
- 1 fala por linha = 16 batidas de 2 a 4 s (~2,7 palavras/s).
- **Estrutura N2 (dor):** batidas 1–4 dor vivida · 5–7 custo · 8–10 vilão ("não era X, era Y" — o vilão é o método/situação, nunca a pessoa) · 11–13 fatos reais impessoais · 14–16 CTA concreto.
- **Estrutura N1 (curiosidade):** laço aberto → revelação → repetir 2–3× → fecho → CTA.
- **Regras:** mascote fala em 1ª pessoa só sobre comportamento antigo; solução impessoal; sem depoimento/garantia; sem "você" ligado a atributo pessoal sensível (política da Meta).
- **Scoreboard de roteiro (0 a 2 por critério, máx. 20 — só avança com 18+, máx. 3 rodadas):**
  1. Clareza em 5 s · 2. Gancho nos 3 s · 3. Um nível de consciência só · 4. Palavras do público · 5. Para quem é · 6. Vilão/mecanismo · 7. CTA bate com destino · 8. Cena visual (mascote vive a dor) · 9. Estrutura modelada de referência que escala · 10. Limites duros (0 reprova: nada falso, só número real, sem promessa garantida).

### Etapa 3 — Kit do Mascote (10 Poses) + Cenas Ilustradas
- **Prompt do personagem base (fundo transparente):**
  > Personagem mascote em estilo adesivo cartoon, corpo inteiro, de pé, levemente cabeçudo, traço limpo, cores chapadas com sombra suave, contorno branco grosso em volta do corpo todo. [descrição]. Fundo transparente. Sem texto, sem logo.
- **Kit de 10 poses** (anexando o base para consistência):
  01 apontando para cima · 02 lupa no olho · 03 surpresa, mãos no rosto · 04 pensando, mão no queixo · 05 coçando a cabeça · 06 rindo · 07 braços cruzados · 08 polegar para cima · 09 mãos abertas ("não sei") · 10 apontando para o lado (para o botão).
- Conferir cada PNG por script (Pillow): fundo realmente transparente, sem restos entre braço e corpo, recorte rente (`mascote_01_*.png` … `mascote_10_*.png`).
- Para **historinhas com cenário**: gerar também os cenários de fundo e os personagens/elementos da história na mesma paleta e traço, adaptados livremente ao tema de cada vídeo.

### Etapa 4 — Mapa de Batidas (JSON)
Para cada batida:
- `texto`: até ~6 palavras, com 1 destaque entre `** **`.
- `pose`: `01`–`10` (nunca repetir a mesma pose em 2 batidas seguidas; usar 8+ poses no vídeo).
- `fundo`: A claro / B escuro / C cor da marca (trocar fundo = trocar bloco).
- `elemento`: `relogio`, `livro`, `card`, `cards`, `calendario`, `seta_volta`, `botao` + `entra` (nº da palavra da batida em que entra).

### Etapa 5 — Narração
- Ler o roteiro em voz alta para checar naturalidade; se travar na fala, ajustar antes de gravar.
- Gerar áudio com voz licenciada (Tynk Voice / ElevenLabs).

### Etapa 6 — Sincronização Palavra por Palavra
- Rodar `faster-whisper` (`small`, `cpu`, `int8`, `word_timestamps=True`) gerando JSON `[palavra, início, fim]`.
- Alinhar palavras do **ROTEIRO** (fonte da verdade) com as do Whisper via `difflib.SequenceMatcher` (interpolando palavras sem par; converter números por extenso em algarismos quando fizer sentido).

### Etapa 7 — Renderização em Código (Remotion)
- Projeto com `remotion`, `@remotion/cli` e `react 18` em pasta local fora de nuvem sincronizada.
- Composição `1080×1920`, `30 fps`, duração mínima padrão de **50–60 s** (fim do áudio + ~20 quadros), com transições dinâmicas de **Zoom In e Zoom Out** entre batidas.
- **Regras obrigatórias de layout:**
  - Enquadramento 4:5 seguro: tudo (título, mascote, elemento, legenda) dentro de `y = 285` a `1635`.
  - **Quadro 0 cheio:** 1ª batida já começa com texto + mascote + elemento visíveis (para thumbnail e 1º segundo sem som).
  - Elemento deslizante fica invisível até o frame exato de entrada.
  - Fonte carregada com `delayRender` + `FontFace` dentro de `useEffect`.
  - Texto dentro de cards reduz tamanho automaticamente conforme número de caracteres.
  - Render final: `npx remotion render ... --codec=h264 --crf=18` (e `--quadro N` para prévia rápida em PNG).

### Etapa 8 — Conferência por Quadros (ffmpeg) e Entrega
- Gerar grade com `ffmpeg`: quadro 0 + 1 quadro do meio de cada batida + antes/depois da entrada de elementos + quadro final.
- Ler letra por letra e aplicar **scoreboard de motion (0–20, só aprova com 18+, critério 10 com 0 reprova)**:
  1. Estrutura no nível · 2. Quadro 0 legível sem som · 3. Uma ideia por tela (≤6 palavras, 1 destaque) · 4. Pose casa com fala, sem repetir · 5. Elemento entra na palavra certa e texto cabe · 6. Batidas de 2–4 s e fundo marcando bloco · 7. Fecho e botão batem com anúncio · 8. Legenda sincronizada e sem erro · 9. Tudo na faixa 4:5 · 10. Limites duros.
- Entregar MP4 final + nota antes→depois + texto principal e título do anúncio (quando for tráfego pago).
