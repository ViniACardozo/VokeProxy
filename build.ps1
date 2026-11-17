$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$out = Join-Path $root "release-exe"
$published = Join-Path $root "VokeProxy.exe"
$runtimeDir = Join-Path $root "build\runtime"
$packageDir = Join-Path $root "build\package"
$packageAdminDir = Join-Path $packageDir "admin"
$nodeVersion = "v22.14.0"
$nodePath = Join-Path $runtimeDir "node.exe"
$nodeUrl = "https://nodejs.org/dist/$nodeVersion/win-x64/node.exe"
$checksumsUrl = "https://nodejs.org/dist/$nodeVersion/SHASUMS256.txt"

if (-not (Get-Command go -ErrorAction SilentlyContinue)) {
  throw "Go não encontrado no PATH."
}
New-Item -ItemType Directory -Force -Path $runtimeDir | Out-Null
if (-not (Test-Path -LiteralPath $nodePath)) { Invoke-WebRequest -UseBasicParsing -Uri $nodeUrl -OutFile $nodePath }
$checksumManifest = (Invoke-WebRequest -UseBasicParsing -Uri $checksumsUrl).Content
$expectedHash = [regex]::Match($checksumManifest, "(?m)^([a-f0-9]{64})\s+win-x64/node\.exe\s*$").Groups[1].Value
if (-not $expectedHash) { throw "Checksum oficial do Node.js $nodeVersion não encontrado." }
$actualHash = (Get-FileHash -LiteralPath $nodePath -Algorithm SHA256).Hash.ToLowerInvariant()
if ($actualHash -ne $expectedHash) { throw "SHA-256 do node.exe inválido; esperado $expectedHash, obtido $actualHash." }

New-Item -ItemType Directory -Force -Path $out | Out-Null
$payload = Join-Path $root "build\payload.zip"
$previousOS = $env:GOOS
$previousArch = $env:GOARCH
try {
  & (Join-Path $root "build\prepare-icon.ps1")
  Copy-Item -LiteralPath (Join-Path $root "build\voke-logo.png") -Destination (Join-Path $root "admin\voke-logo.png") -Force
  $rsrc = Join-Path (& go env GOPATH) "bin\rsrc.exe"
  if (-not (Test-Path -LiteralPath $rsrc)) { throw "Instale rsrc: go install github.com/akavel/rsrc@v0.10.2" }
  & $rsrc -arch amd64 -ico (Join-Path $root "build\voke.ico") -manifest (Join-Path $root "build\voke.manifest") -o (Join-Path $root "build\resources_windows_amd64.syso")
  if ($LASTEXITCODE -ne 0) { throw "Falha ao gerar recursos Windows." }
  Remove-Item -LiteralPath $packageDir -Recurse -Force -ErrorAction SilentlyContinue
  New-Item -ItemType Directory -Force -Path $packageAdminDir | Out-Null
  Copy-Item -LiteralPath $nodePath, (Join-Path $root "server.cjs"), (Join-Path $root "admin\dashboard.html"), (Join-Path $root "admin\voke-logo.png") -Destination $packageDir -Force
  Move-Item -LiteralPath (Join-Path $packageDir "dashboard.html") -Destination $packageAdminDir
  Move-Item -LiteralPath (Join-Path $packageDir "voke-logo.png") -Destination $packageAdminDir
  # Package only the runtime and UI. Local configuration and credentials stay out.
  Compress-Archive -Path (Join-Path $packageDir "*") -DestinationPath $payload -Force
  $env:GOOS = "windows"
  $env:GOARCH = "amd64"
  & go -C (Join-Path $root "build") build -tags "desktop,production" -trimpath -ldflags "-H windowsgui -s -w" -o (Join-Path $out "VokeProxy.exe") .
  if ($LASTEXITCODE -ne 0) { throw "Build do VokeProxy.exe falhou." }
  try {
    Copy-Item -LiteralPath (Join-Path $out "VokeProxy.exe") -Destination $published -Force
  } catch [System.IO.IOException] {
    $published = Join-Path $root "VokeProxy-desktop.exe"
    try {
      Copy-Item -LiteralPath (Join-Path $out "VokeProxy.exe") -Destination $published -Force
    } catch [System.IO.IOException] {
      $published = Join-Path $root ("VokeProxy-atualizado-" + (Get-Date -Format "yyyyMMdd-HHmmss") + ".exe")
      Copy-Item -LiteralPath (Join-Path $out "VokeProxy.exe") -Destination $published -Force
    }
    Write-Warning "Executavel anterior em uso. Nova versao publicada em $published."
  }
} finally {
  $env:GOOS = $previousOS
  $env:GOARCH = $previousArch
  if (Test-Path -LiteralPath $payload) { Remove-Item -LiteralPath $payload -Force }
  if (Test-Path -LiteralPath $packageDir) { Remove-Item -LiteralPath $packageDir -Recurse -Force }
}

Write-Host "Executavel desktop pronto: $published"
Write-Host "Distribua somente o executavel publicado. Windows 10/11 x64; nao requer Node ou Go."
Write-Host "Janela desktop com bandeja do sistema. Usa Microsoft WebView2, sem abrir navegador."
Write-Host "Os dados ficam em data ao lado do executavel."
