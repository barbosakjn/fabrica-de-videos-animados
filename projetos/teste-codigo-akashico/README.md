# Teste 01 — Código Akáshico (Registros Akáshicos)

Primeiro vídeo de teste da **Fábrica de Vídeos Animados**, baseado no tema #1 da pesquisa de comentários do público (`/workspace/pesquisa-codigo-akashico/relatorio.md`).

## Briefing & Regras Atendidas
- **Tema**: Como acessar os Registros Akáshicos passo a passo — e por que tanta gente tenta e não sente nem vê nada.
- **Modo**: Motion + Explainer em código puro (Remotion + SVG/React) com avatar de apresentadora (6 poses PNG transparentes com contorno branco limpo, zero repetição consecutiva) + narração feminina natural em PT-BR (`pt-BR-FranciscaNeural`, `edge-tts`).
- **Formato**: Vertical 9:16 (`1080×1920`, `30 fps`, H.264 `yuv420p` + AAC `+faststart`), duração `24,32s`, faixa segura 4:5 (`y = 285..1635`), quadro 0 preenchido.
- **Legenda**: Palavra por palavra em blocos de 2–3 palavras com destaque dourado, sincronizada via `faster-whisper` (`small`, `cpu`, `int8`) + `difflib.SequenceMatcher`.
- **Regras do projeto**:
  - Tom espiritual-religioso respeitoso.
  - Zero animais.
  - Zero menção ou elemento visual de tarô, arcanos, naipes, signos, astrologia, baralho ou cartas.
  - Paleta azul-noite profundo e dourado com 3 fundos alternados (vitral, biblioteca e raios de vela) + livro aberto, vela e caderno.
  - Sem CTA no final (encerramento reflexivo).

## Roteiro Final (61 palavras)
> Já tentou acessar os Registros Akáshicos e não sentiu nem viu nada? O erro comum é tentar forçar imagens na mente. Siga três passos simples: Primeiro, silêncio e respiração calma. Segundo, uma pergunta clara, sem cobrar visões. Terceiro, escuta sutil e anote num caderno. Silêncio, intenção e escuta abrem esse caminho. A clareza não se força — ela se revela na calma.

## Scoreboards
- **Roteiro**: 20/20
- **Motion (QA por grade de quadros)**: 18/20 (v1) → 20/20 (v2)

## Como reproduzir
```bash
npm install
# 1) Recortar poses e gerar contorno branco
../.venv-bg/bin/python scripts/process_poses.py
# 2) Gerar narração e timestamps palavra por palavra
edge-tts --voice pt-BR-FranciscaNeural --rate="+5%" --file narracao.txt --write-media public/narracao.mp3
../.venv-bg/bin/python scripts/align_whisper.py
# 3) Renderizar MP4 final
npx remotion render src/index.ts CodigoAkashico renders/teste-codigo-akashico-final.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p
```
