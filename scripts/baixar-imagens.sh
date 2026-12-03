#!/usr/bin/env bash
# Baixa os únicos ícones que ainda vêm do servidor da Riot (Data Dragon):
# os símbolos das árvores Precisão e Determinação. Depois, em
# js/core/assets.js, troque USE_LOCAL para true e o site fica 100% offline.
set -euo pipefail
cd "$(dirname "$0")/.."
BASE="https://ddragon.leagueoflegends.com/cdn/img"
FILES=(
  "perk-images/Styles/7201_Precision.png"
  "perk-images/Styles/7204_Resolve.png"
)
for f in "${FILES[@]}"; do
  mkdir -p "assets/img/$(dirname "$f")"
  echo "→ $f"
  curl -fsSL "$BASE/$f" -o "assets/img/$f"
done
echo "Pronto. Agora defina USE_LOCAL = true em js/core/assets.js"
