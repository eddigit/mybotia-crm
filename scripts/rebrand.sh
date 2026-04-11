#!/usr/bin/env bash
# =============================================================================
# scripts/rebrand.sh — MyBotIA CRM Rebranding Script
# =============================================================================
# Remplace TOUTES les occurrences de twenty/Twenty/TWENTY par mybotia/MyBotIA/MYBOTIA
# dans les fichiers texte, les noms de fichiers, et les noms de dossiers.
#
# Usage:
#   ./scripts/rebrand.sh            # exécution complète
#   ./scripts/rebrand.sh --dry-run  # compte les occurrences sans modifier
#   ./scripts/rebrand.sh --verify   # vérifie qu'il ne reste aucune occurrence
#
# Créateur : G. Korzec / MyBotIA
# =============================================================================

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DRY_RUN=false
VERIFY_ONLY=false
LOG_FILE="$REPO_ROOT/scripts/rebrand.log"

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Parse args
for arg in "$@"; do
  case $arg in
    --dry-run) DRY_RUN=true ;;
    --verify) VERIFY_ONLY=true ;;
  esac
done

log() { echo -e "${BLUE}[rebrand]${NC} $1"; }
warn() { echo -e "${YELLOW}[rebrand]${NC} $1"; }
success() { echo -e "${GREEN}[rebrand]${NC} $1"; }
error() { echo -e "${RED}[rebrand]${NC} $1"; }

# =============================================================================
# EXCLUSIONS — ces chemins ne sont pas touchés
# =============================================================================
EXCLUDE_DIRS=(
  ".git"
  "node_modules"
  ".yarn"
  "dist"
  # NOTE: do NOT add "build" here. --exclude-dir=build matches ANY directory
  # named "build", including source code paths like
  # packages/mybotia-sdk/src/cli/utilities/build/ which contain the SDK's
  # build-time CLI logic (not compiled artifacts). Excluding that tree caused
  # 45 orphan twenty-shared/* imports to silently survive the first rebrand.
  # Ensure local mybotia-front/build artifacts are cleaned before running.
  ".next"
  "coverage"
  ".turbo"
  ".nx"
)

# Construire les args d'exclusion pour find et grep/ripgrep
FIND_EXCL=""
GREP_EXCL="--exclude-dir=.git --exclude-dir=node_modules --exclude-dir=.yarn --exclude-dir=dist --exclude-dir=.next --exclude-dir=coverage --exclude-dir=.turbo --exclude-dir=.nx"

for dir in "${EXCLUDE_DIRS[@]}"; do
  FIND_EXCL="$FIND_EXCL -not -path '*/$dir/*' -not -name '$dir'"
done

# Fichiers à exclure du remplacement de contenu
EXCLUDE_FILES=(
  "ATTRIBUTION.md"         # seule mention autorisée de Twenty
  "*.png" "*.jpg" "*.jpeg" "*.gif" "*.svg" "*.ico" "*.webp"  # binaires image
  "*.woff" "*.woff2" "*.ttf" "*.eot"                          # fonts
  "*.mp4" "*.mp3" "*.wav"                                      # média
  "*.zip" "*.tar" "*.gz" "*.bz2"                              # archives
  "*.pdf" "*.docx" "*.xlsx"                                    # documents
  "yarn.lock" "package-lock.json"                              # lock files (gros + auto-générés)
)

# =============================================================================
# FONCTION : Remplacement dans les fichiers texte (version rapide via grep -rIl)
# =============================================================================
replace_in_files() {
  log "Remplacement du contenu des fichiers texte..."

  local count=0

  # Extensions texte à traiter
  local INCLUDES=(
    --include="*.ts" --include="*.tsx" --include="*.js" --include="*.jsx" --include="*.mjs" --include="*.cjs"
    --include="*.json" --include="*.jsonc"
    --include="*.md" --include="*.mdx"
    --include="*.yml" --include="*.yaml"
    --include="*.env" --include="*.env.example" --include="*.env.local" --include="*.env.production"
    --include="*.sh" --include="*.bash"
    --include="*.po" --include="*.pot"
    --include="*.toml"
    --include="*.graphql" --include="*.gql"
    --include="*.html" --include="*.htm"
    --include="*.css" --include="*.scss" --include="*.less"
    --include="*.xml"
    --include="*.txt"
    --include="*.ini" --include="*.cfg" --include="*.conf"
    --include="*.cjs" --include="*.mts" --include="*.cts"
    --include="Dockerfile" --include="*.dockerfile"
    --include="*.prisma"
    --include="*.tf" --include="*.tfvars"
    --include="*.hbs" --include="*.ejs" --include="*.njk"
    --include="*.py"
    --include="*.rb"
    --include="*.java"
    --include="*.go"
    --include="*.rs"
  )

  # Trouver tous les fichiers texte contenant "twenty" (case-insensitive, ignore binaires)
  mapfile -t FILES_WITH_TWENTY < <(
    grep -rIl $GREP_EXCL "${INCLUDES[@]}" -i 'twenty' "$REPO_ROOT" 2>/dev/null | \
    grep -v 'ATTRIBUTION.md' | \
    grep -v '/scripts/rebrand.sh'
  )

  log "Fichiers contenant 'twenty': ${#FILES_WITH_TWENTY[@]}"

  if $DRY_RUN; then
    for f in "${FILES_WITH_TWENTY[@]}"; do
      echo "  [DRY] $f"
      count=$((count + 1))
    done
    log "Total fichiers à modifier: $count"
    return
  fi

  for file in "${FILES_WITH_TWENTY[@]}"; do
    count=$((count + 1))
    # Remplacements dans l'ordre : du plus spécifique au plus général
    sed -i \
      -e 's|twentyhq/twenty|eddigit/mybotia-crm|g' \
      -e 's|TWENTYHQ/TWENTY|EDDIGIT/MYBOTIA-CRM|g' \
      -e 's|twentyhq|eddigit|g' \
      -e 's|TWENTYHQ|EDDIGIT|g' \
      -e 's|twenty-inc|mybotia|g' \
      -e 's|Twenty Inc\.|MyBotIA|g' \
      -e 's|Twenty Inc|MyBotIA|g' \
      -e 's|@twenty/|@mybotia/|g' \
      -e 's|TWENTY_SERVER_URL|MYBOTIA_SERVER_URL|g' \
      -e 's|TWENTY_|MYBOTIA_|g' \
      -e 's|twenty_metadata|mybotia_metadata|g' \
      -e 's|twenty_core|mybotia_core|g' \
      -e 's|create-twenty-app|create-mybotia-app|g' \
      -e 's|twenty-docker|mybotia-docker|g' \
      -e 's|twenty-front-component-renderer|mybotia-front-component-renderer|g' \
      -e 's|twenty-front|mybotia-front|g' \
      -e 's|twenty-server|mybotia-server|g' \
      -e 's|twenty-website-new|mybotia-website-new|g' \
      -e 's|twenty-website|mybotia-website|g' \
      -e 's|twenty-client-sdk|mybotia-client-sdk|g' \
      -e 's|twenty-companion|mybotia-companion|g' \
      -e 's|twenty-docs|mybotia-docs|g' \
      -e 's|twenty-e2e-testing|mybotia-e2e-testing|g' \
      -e 's|twenty-emails|mybotia-emails|g' \
      -e 's|twenty-oxlint-rules|mybotia-oxlint-rules|g' \
      -e 's|twenty-sdk|mybotia-sdk|g' \
      -e 's|twenty-shared|mybotia-shared|g' \
      -e 's|twenty-ui|mybotia-ui|g' \
      -e 's|twenty-utils|mybotia-utils|g' \
      -e 's|twenty-apps|mybotia-apps|g' \
      -e 's|twenty-zapier|mybotia-zapier|g' \
      -e 's|twenty-cli|mybotia-cli|g' \
      -e 's|twentyCRM|myBotIACRM|g' \
      -e 's|TwentyCRM|MyBotIACRM|g' \
      -e 's|TWENTY CRM|MYBOTIA CRM|g' \
      -e 's|Twenty CRM|MyBotIA CRM|g' \
      -e 's|twenty crm|mybotia crm|g' \
      -e 's|twenty\.com|mybotia.com|g' \
      -e 's|app\.twenty\.com|crm.mybotia.com|g' \
      -e 's|Twenty HQ|MyBotIA|g' \
      -e 's|TwentyHQ|MyBotIA|g' \
      -e 's|TWENTY|MYBOTIA|g' \
      -e 's|Twenty|MyBotIA|g' \
      -e 's|twenty|mybotia|g' \
      "$file" 2>/dev/null || true

    # Progress toutes les 100 files
    if (( count % 100 == 0 )); then
      log "  Progression: $count/${#FILES_WITH_TWENTY[@]} fichiers traités..."
    fi
  done

  log "Fichiers modifiés: $count"
}

# =============================================================================
# FONCTION : Renommage des packages (dossiers dans packages/)
# =============================================================================
rename_packages() {
  log "Renommage des packages (twenty-* → mybotia-*)..."

  local packages_dir="$REPO_ROOT/packages"

  # Renommer dans l'ordre (aucune dépendance de chemin dans packages/)
  declare -A RENAMES=(
    ["create-twenty-app"]="create-mybotia-app"
    ["twenty-apps"]="mybotia-apps"
    ["twenty-cli"]="mybotia-cli"
    ["twenty-client-sdk"]="mybotia-client-sdk"
    ["twenty-companion"]="mybotia-companion"
    ["twenty-docker"]="mybotia-docker"
    ["twenty-docs"]="mybotia-docs"
    ["twenty-e2e-testing"]="mybotia-e2e-testing"
    ["twenty-emails"]="mybotia-emails"
    ["twenty-front"]="mybotia-front"
    ["twenty-front-component-renderer"]="mybotia-front-component-renderer"
    ["twenty-oxlint-rules"]="mybotia-oxlint-rules"
    ["twenty-sdk"]="mybotia-sdk"
    ["twenty-server"]="mybotia-server"
    ["twenty-shared"]="mybotia-shared"
    ["twenty-ui"]="mybotia-ui"
    ["twenty-utils"]="mybotia-utils"
    ["twenty-website"]="mybotia-website"
    ["twenty-website-new"]="mybotia-website-new"
    ["twenty-zapier"]="mybotia-zapier"
  )

  for old_name in "${!RENAMES[@]}"; do
    new_name="${RENAMES[$old_name]}"
    old_path="$packages_dir/$old_name"
    new_path="$packages_dir/$new_name"

    if [ -d "$old_path" ]; then
      if $DRY_RUN; then
        echo "  [DRY] mv packages/$old_name → packages/$new_name"
      else
        mv "$old_path" "$new_path"
        log "  ✓ packages/$old_name → packages/$new_name"
      fi
    elif [ -d "$new_path" ]; then
      warn "  (déjà renommé) packages/$new_name"
    fi
  done
}

# =============================================================================
# FONCTION : Renommer les fichiers contenant "twenty" dans leur nom
# =============================================================================
rename_files() {
  log "Renommage des fichiers contenant 'twenty' dans leur nom..."

  local count=0

  # Trouver et renommer les fichiers (bottom-up pour éviter conflits de chemin)
  while IFS= read -r filepath; do
    filename=$(basename "$filepath")
    dirpath=$(dirname "$filepath")
    new_filename=$(echo "$filename" | \
      sed 's/twentyhq/eddigit/g' | \
      sed 's/twenty-crm/mybotia-crm/g' | \
      sed 's/twenty/mybotia/g' | \
      sed 's/Twenty/MyBotIA/g' | \
      sed 's/TWENTY/MYBOTIA/g')

    if [ "$filename" != "$new_filename" ]; then
      count=$((count + 1))
      if $DRY_RUN; then
        echo "  [DRY] $filepath → $dirpath/$new_filename"
      else
        mv "$filepath" "$dirpath/$new_filename"
      fi
    fi
  done < <(find "$REPO_ROOT" -type f $FIND_EXCL 2>/dev/null | grep -i 'twenty' | sort -r)

  log "Fichiers renommés: $count"
}

# =============================================================================
# FONCTION : Renommer les dossiers contenant "twenty" dans leur nom
# (sauf packages/ qui est géré par rename_packages)
# =============================================================================
rename_dirs() {
  log "Renommage des dossiers contenant 'twenty' dans leur nom..."

  local count=0

  # Bottom-up pour les dossiers imbriqués
  while IFS= read -r dirpath; do
    # Skip packages/ — géré séparément
    [[ "$dirpath" == "$REPO_ROOT/packages/"* ]] && continue
    [[ "$dirpath" == "$REPO_ROOT/packages" ]] && continue

    dirname=$(basename "$dirpath")
    parentpath=$(dirname "$dirpath")
    new_dirname=$(echo "$dirname" | \
      sed 's/twentyhq/eddigit/g' | \
      sed 's/twenty-crm/mybotia-crm/g' | \
      sed 's/twenty/mybotia/g' | \
      sed 's/Twenty/MyBotIA/g' | \
      sed 's/TWENTY/MYBOTIA/g')

    if [ "$dirname" != "$new_dirname" ]; then
      count=$((count + 1))
      if $DRY_RUN; then
        echo "  [DRY] DIR $dirpath → $parentpath/$new_dirname"
      else
        mv "$dirpath" "$parentpath/$new_dirname"
      fi
    fi
  done < <(find "$REPO_ROOT" -type d $FIND_EXCL 2>/dev/null | grep -i 'twenty' | sort -r)

  log "Dossiers renommés: $count"
}

# =============================================================================
# FONCTION : Mise à jour du nx.json (références packages)
# =============================================================================
update_nx_config() {
  if $DRY_RUN; then return; fi
  log "Mise à jour nx.json..."
  local nx_file="$REPO_ROOT/nx.json"
  if [ -f "$nx_file" ]; then
    sed -i \
      -e 's/@twenty\//@mybotia\//g' \
      -e 's/twenty-/mybotia-/g' \
      "$nx_file" || true
  fi
}

# =============================================================================
# FONCTION : Vérification finale — ZÉRO occurrence de twenty
# =============================================================================
verify_no_twenty() {
  log "=== Vérification finale — Recherche d'occurrences résiduelles ==="

  local found=0

  # Recherche case-insensitive dans les fichiers texte, sauf ATTRIBUTION.md et .git
  while IFS= read -r match; do
    # Filtrer les faux positifs (fichiers binaires, etc.)
    echo "  RESIDUEL: $match"
    found=$((found + 1))
  done < <(
    grep -rI $GREP_EXCL \
      --include="*.ts" --include="*.tsx" --include="*.js" --include="*.jsx" \
      --include="*.json" --include="*.md" --include="*.yml" --include="*.yaml" \
      --include="*.env" --include="*.env.*" --include="*.sh" --include="*.po" \
      --include="*.toml" --include="*.graphql" --include="*.gql" \
      --include="*.html" --include="*.css" --include="*.scss" \
      -i 'twenty' \
      "$REPO_ROOT" 2>/dev/null | \
    grep -v 'ATTRIBUTION.md' | \
    grep -v '\.git/' | \
    grep -v 'scripts/rebrand.sh' | \
    head -50
  )

  # Vérifier aussi les noms de fichiers et dossiers
  while IFS= read -r path; do
    echo "  CHEMIN RÉSIDUEL: $path"
    found=$((found + 1))
  done < <(
    find "$REPO_ROOT" $FIND_EXCL -iname "*twenty*" 2>/dev/null | \
    grep -v 'ATTRIBUTION.md' | \
    grep -v '\.git/'
  )

  if [ "$found" -eq 0 ]; then
    success "✓ ZÉRO occurrence de 'twenty' trouvée — Rebranding complet!"
    return 0
  else
    error "✗ $found occurrences résiduelles trouvées — Vérifier ci-dessus"
    return 1
  fi
}

# =============================================================================
# MAIN
# =============================================================================
cd "$REPO_ROOT"

echo ""
echo "============================================="
echo "  MyBotIA CRM — Script de Rebranding"
echo "  Créateur: G. Korzec / MyBotIA"
echo "============================================="
echo ""

if $VERIFY_ONLY; then
  verify_no_twenty
  exit $?
fi

if $DRY_RUN; then
  warn "MODE DRY-RUN — Aucune modification ne sera effectuée"
  echo ""
fi

log "Répertoire de travail: $REPO_ROOT"
echo "" >> "$LOG_FILE" 2>/dev/null || true
echo "=== Rebrand $(date) ===" >> "$LOG_FILE" 2>/dev/null || true

# Étape 1 : Renommer les packages (avant de modifier les fichiers)
rename_packages

# Étape 2 : Renommer les autres dossiers (bottom-up)
rename_dirs

# Étape 3 : Renommer les fichiers
rename_files

# Étape 4 : Remplacer le contenu des fichiers texte
replace_in_files

# Étape 5 : Mise à jour des configs Nx
update_nx_config

echo ""
if ! $DRY_RUN; then
  log "Rebranding terminé."
  echo ""
  # Vérification automatique
  verify_no_twenty
fi

echo ""
success "Done. MyBotIA CRM — Votre CRM, votre code, votre produit."
echo ""
