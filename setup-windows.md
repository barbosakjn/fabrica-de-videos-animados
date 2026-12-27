# Guia de Instalação e Render em Lote no Windows (com GPU NVIDIA)

Passo a passo direto para clonar o repositório `barbosakjn/fabrica-de-videos-animados` no Windows, instalar todas as dependências e renderizar vídeos em lote aproveitando a placa de vídeo **NVIDIA** dedicada.

---

## 1. Pré-requisitos (instalar via PowerShell com `winget`)

Abra o **PowerShell** (pode ser como usuário normal; confirme a janela do Windows se pedir) e rode:

```powershell
winget install --id Git.Git -e --source winget
winget install --id OpenJS.NodeJS.LTS -e --source winget
winget install --id Python.Python.3.11 -e --source winget
winget install --id Gyan.FFmpeg -e --source winget
```

Feche e abra o PowerShell novamente para atualizar o `PATH`, depois valide:

```powershell
git --version
node -v
npm -v
python --version
ffmpeg -version
nvidia-smi
```

> **Dica:** `nvidia-smi` confirma que o driver da sua placa NVIDIA está ativo. Se quiser acelerar o `faster-whisper` e o `rembg` na GPU, mantenha o driver NVIDIA atualizado (CUDA 12.x já vem suportado nos drivers recentes).

---

## 2. Clonar o repositório

Escolha uma pasta local **fora** do OneDrive/Dropbox (para o Remotion não travar com sincronização de nuvem), por exemplo `C:\projetos`:

```powershell
mkdir C:\projetos -Force
cd C:\projetos
git clone https://github.com/barbosakjn/fabrica-de-videos-animados.git
cd fabrica-de-videos-animados
```

*(Como o repositório é privado, o Git pedirá login no GitHub pelo navegador ou via GitHub CLI `gh auth login`.)*

---

## 3. Instalar o ambiente Python (`edge-tts`, `faster-whisper`, `rembg`, `pillow`)

Na raiz de `C:\projetos\fabrica-de-videos-animados`, crie um ambiente virtual único para todos os projetos:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install edge-tts faster-whisper pillow rembg[gpu] onnxruntime-gpu
```

> Se não tiver o CUDA Toolkit instalado ou der erro no `onnxruntime-gpu`, rode a versão CPU (funciona normalmente e ainda é rápida para áudios de 60s):
> ```powershell
> pip install edge-tts faster-whisper pillow rembg
> ```

---

## 4. Instalar dependências do Remotion (Node.js)

Entre em qualquer pasta de projeto (por exemplo `projetos\codigo-akashico-es-01`) e instale uma vez:

```powershell
cd projetos\codigo-akashico-es-01
npm install
```

> **Dica de economia de espaço:** os projetos usam as mesmas versões de `remotion`, `@remotion/cli` e `react`. Depois de rodar `npm install` em um projeto, você pode rodar `npm install` nos outros (o cache local do npm instala em poucos segundos).

---

## 5. Renderizar um vídeo localmente (aproveitando a GPU NVIDIA)

Dentro da pasta do projeto (ex.: `projetos\codigo-akashico-es-01`):

1. **(Opcional) Regerar áudio e timestamps em espanhol:**
   ```powershell
   ..\..\.venv\Scripts\python.exe scripts\gerar_audio.py
   ..\..\.venv\Scripts\python.exe scripts\alinhar_timestamps.py
   ```
   *(Se o script usar `WhisperModel("small", device="cpu", compute_type="int8")`, na GPU NVIDIA você pode trocar para `device="cuda", compute_type="float16"` para rodar em ~1 segundo.)*

2. **Renderizar o MP4 final (`1080×1920`, `30 fps`, H.264 + AAC):**
   ```powershell
   mkdir renders -Force
   npx remotion render src/index.ts VideoFinal renders/final.mp4 --codec=h264 --crf=18 --gl=angle --concurrency=4
   ```
   - `--gl=angle` usa a GPU NVIDIA no Windows para acelerar a composição WebGL/Canvas do Chromium.
   - Ajuste `--concurrency=4` (ou `6`–`8` em PCs com 16–32 GB de RAM) para renderizar bem mais rápido que no servidor.

3. **Gerar grade de quadros QA com FFmpeg (opcional):**
   ```powershell
   mkdir frames -Force
   ffmpeg -y -i renders/final.mp4 -vf "fps=1/3.5,scale=360:-1,tile=4x4" frames/qa-contact-sheet.png
   ```

---

## 6. Renderizar vários projetos em lote (script PowerShell)

Salve ou rode diretamente na raiz de `C:\projetos\fabrica-de-videos-animados`:

```powershell
$projetos = @(
  "codigo-akashico-es-01",
  "codigo-akashico-es-02",
  "codigo-akashico-es-03",
  "codigo-akashico-es-04",
  "codigo-akashico-es-05",
  "codigo-akashico-es-06",
  "codigo-akashico-es-07",
  "codigo-akashico-es-08",
  "codigo-akashico-es-09",
  "codigo-akashico-es-10"
)

$raiz = Get-Location
foreach ($nome in $projetos) {
  $dir = Join-Path $raiz "projetos\$nome"
  if (-not (Test-Path $dir)) { continue }
  Write-Host "`n=== Renderizando $nome ===" -ForegroundColor Cyan
  Set-Location $dir
  if (-not (Test-Path "node_modules")) { npm install }
  New-Item -ItemType Directory -Force -Path "renders" | Out-Null
  npx remotion render src/index.ts VideoFinal "renders\$nome-final.mp4" --codec=h264 --crf=18 --gl=angle --concurrency=4
}
Set-Location $raiz
Write-Host "`nLote finalizado!" -ForegroundColor Green
```

### 6.1 Projetos do Modo 4 — Documentário Ilustrado

Os projetos do Modo 4 que já estão no repositório usam outros IDs de composição, então têm um lote próprio. Rode na raiz de `C:\projetos\fabrica-de-videos-animados`:

```powershell
$projetosModo4 = @(
  @{ nome = "teste-modo4-akashicos-pt";      composicao = "Modo4DocumentarioPT" },
  @{ nome = "codigo-akashico-modo4-es-01";   composicao = "Modo4Documentario" },
  @{ nome = "codigo-akashico-modo4-es-02";   composicao = "Modo4Documentario" },
  @{ nome = "codigo-akashico-modo4-es-03";   composicao = "Modo4Documentario" },
  @{ nome = "codigo-akashico-modo4-es-04";   composicao = "Modo4Documentario" },
  @{ nome = "codigo-akashico-modo4-es-05";   composicao = "Modo4Documentario" },
  @{ nome = "codigo-akashico-modo4-es-06";   composicao = "Modo4Documentario" },
  @{ nome = "codigo-akashico-modo4-es-07";   composicao = "Modo4Documentario" },
  @{ nome = "codigo-akashico-modo4-es-08";   composicao = "Modo4Documentario" },
  @{ nome = "codigo-akashico-modo4-es-09";   composicao = "Modo4Documentario" },
  @{ nome = "codigo-akashico-modo4-es-10";   composicao = "Modo4Documentario" }
)

$raiz = Get-Location
foreach ($proj in $projetosModo4) {
  $nome = $proj.nome
  $dir = Join-Path $raiz "projetos\$nome"
  if (-not (Test-Path $dir)) { continue }
  Write-Host "`n=== Renderizando $nome ($($proj.composicao)) ===" -ForegroundColor Cyan
  Set-Location $dir
  if (-not (Test-Path "node_modules")) { npm install }
  New-Item -ItemType Directory -Force -Path "renders" | Out-Null
  npx remotion render src/index.ts $proj.composicao "renders\$nome-final.mp4" --codec=h264 --crf=18 --gl=angle --concurrency=4
}
Set-Location $raiz
Write-Host "`nLote do Modo 4 finalizado!" -ForegroundColor Green
```

- Caminhos: cada projeto fica em `projetos\<nome>`, com o ponto de entrada em `src/index.ts` e a composição definida em `src/Root.tsx`.
- IDs conferidos em `src/Root.tsx`: `Modo4DocumentarioPT` no teste em português (`projetos\teste-modo4-akashicos-pt`) e `Modo4Documentario` em `projetos\codigo-akashico-modo4-es-01` a `projetos\codigo-akashico-modo4-es-10`.
- O Modo 4 carrega as ilustrações, a narração (`public\narracao.mp3`) e as fontes serifadas (`public\fonts\`) da pasta `public` de cada projeto. Confira se essa pasta está presente antes de renderizar.
- Quando um novo vídeo do Modo 4 for commitado, acrescente uma linha com o nome da pasta e o ID de composição do `src/Root.tsx` dele.

---

## 7. Atualizar o repositório com novidades

Sempre que novos vídeos ou scripts forem commitados pela Fábrica de Vídeos Animados, basta rodar na raiz do repo:

```powershell
git pull origin main
```
