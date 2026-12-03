# Baixa os únicos ícones que ainda vêm do servidor da Riot (Data Dragon):
# os símbolos das árvores Precisão e Determinação. Depois, em
# js/core/assets.js, troque USE_LOCAL para true e o site fica 100% offline.
$ErrorActionPreference = "Stop"
Set-Location (Join-Path $PSScriptRoot "..")
$base = "https://ddragon.leagueoflegends.com/cdn/img"
$files = @(
  "perk-images/Styles/7201_Precision.png",
  "perk-images/Styles/7204_Resolve.png"
)
foreach ($f in $files) {
  $dest = Join-Path "assets/img" $f
  New-Item -ItemType Directory -Force -Path (Split-Path $dest) | Out-Null
  Write-Host "-> $f"
  Invoke-WebRequest -Uri "$base/$f" -OutFile $dest
}
Write-Host "Pronto. Agora defina USE_LOCAL = true em js/core/assets.js"
