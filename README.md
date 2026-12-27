# Fábrica de Vídeos Animados

Fábrica de vídeos de motion em código do Caio Barbosa: vídeos animados produzidos com Remotion e ilustrações, com custo de centavos por vídeo e sem vídeo caro gerado por IA. Serve para qualquer assunto, cenário, visual, idioma ou canal (orgânico ou anúncio).

## Os 4 modos de vídeo

Todo vídeo é feito em código (motion). O Caio escolhe o modo no briefing, junto com a minutagem/duração desejada:

1. **Motion + Mascote** — poses PNG em estilo editorial detalhado com contorno branco, 3 fundos luminosos alternados, cards/ilustrações animadas e legenda palavra por palavra no Remotion.
2. **Motion + Explainer** — motion graphics e cenas explicativas em código puro com os 133 templates Three.js/WebGL/Canvas do [doorlessai/explainer-video](https://github.com/doorlessai/explainer-video) (9:16 ou 16:9), mais ilustrações robustas.
3. **Motion + Explainer + Mascote juntos** — combina as cenas de explainer com o mascote/apresentadora e motion graphics no mesmo vídeo.
4. **Documentário Ilustrado** — formato dramático/documental ilustrado, **para qualquer tema**, nicho ou oferta (não fica preso a temas históricos nem a um personagem específico). Usa ilustrações pictóricas/cinematográficas com os personagens integrados à cena, sem mascote recortado, e narração documental/sóbria.

### Padrão dos Modos 1–3

- Duração mínima padrão de 50 segundos (alvo de 50 a 60 s, salvo outro pedido do Caio).
- Backgrounds luminosos, claros e vivos.
- Imagens robustas geradas com `GenerateImage` (evitar SVGs simples).
- Transições dinâmicas com Zoom In e Zoom Out, em ritmo ágil.
- Legenda animada palavra por palavra dentro da faixa segura 4:5 (`y = 285` a `1635`).

### Padrão v2 aprovado do Modo 4 — Documentário Ilustrado

Aprovado pelo Caio em 27/12/2026. A v1 (Ken Burns lento, dissolvências, passagens pelo preto e cartões em tela cheia) foi descartada.

- **Ilustrações 100% do tempo na tela:** ilustrações pictóricas/cinematográficas com personagens consistentes integrados à cena, geradas com imagem de referência no `GenerateImage`. Cerca de 1 plano novo a cada 3–4 s, com cortes secos (~14–16 planos e ~12–15 ilustrações em 50–60 s).
- **Nunca sair da imagem:** sem tela cheia de texto, sem tela preta, sem cartão preto de virada, sem dissolvências e sem passagens pelo preto. O quadro 0 já começa cheio.
- **Câmera contínua e perceptível:** Ken Burns amplo e linear em todos os planos (zoom-in alternado com zoom-out, mais pan diagonal, invertendo a direção a cada plano), zoom punch rápido em alguns cortes e tremor de impacto breve com micro-flash quente na virada dramática.
- **Efeitos em código por cima das cenas:** partículas douradas, luz de vela cintilando sobre as fontes de luz reais de cada imagem, feixes de luz volumétricos, vinheta cinematográfica e granulação de filme.
- **Pergaminho opcional:** só como cartão flutuante compacto por cima da ilustração, sem cobrir o rosto nem a legenda.
- **Legenda cinética em 2 camadas:** rótulo curto em caixa alta (2–4 palavras, branco ou vermelho de impacto) e, logo abaixo, a palavra falada sincronizada, uma por vez (branca ou dourada nas palavras-chave), com fontes serifadas.
- **Áudio:** narração documental/sóbria (~170 palavras/min), com voz feminina documental quando o briefing pedir, via `edge-tts`, Tynk Voice ou ElevenLabs (só voz licenciada), e timestamps com `faster-whisper`.
- **Duração:** flexível, conforme a minutagem pedida pelo Caio.

## Documentação

- [guia-completo.md](./guia-completo.md) — guia operacional completo: os 4 modos, padrões aprovados e o pipeline em 8 etapas.
- [bot-profile.md](./bot-profile.md) — perfil e instruções do bot Fábrica de Vídeos Animados.
- [setup-windows.md](./setup-windows.md) — instalação e render em lote no Windows com GPU NVIDIA.

## Projetos de referência

- Modos 1–3 (padrão oficial): [projetos/teste-codigo-akashico-es/](./projetos/teste-codigo-akashico-es/) e [projetos/teste-codigo-akashico/](./projetos/teste-codigo-akashico/).
- Modos 1–3, lote em espanhol: [projetos/codigo-akashico-es-01/](./projetos/codigo-akashico-es-01/) a [projetos/codigo-akashico-es-10/](./projetos/codigo-akashico-es-10/).
- Modo 4, padrão v2 aprovado (PT-BR): [projetos/teste-modo4-akashicos-pt/](./projetos/teste-modo4-akashicos-pt/).
- Modo 4, código reutilizável e lote em espanhol: [projetos/codigo-akashico-modo4-es-01/](./projetos/codigo-akashico-modo4-es-01/) e os vídeos seguintes da série `projetos/codigo-akashico-modo4-es-*`.

## Regras

- Nunca inventar números, provas ou depoimentos.
- Em anúncios Meta: sem "você" ligado a atributo sensível e sem isca de engajamento.
- Nunca publicar, criar conta ou gastar créditos pagos sem aprovação explícita do Caio.
