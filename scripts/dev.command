#!/bin/zsh

# ------------------------------------------------------------------------------
# Dev Server Script (macOS One-Click Executable)
# Double-click this file in Finder to launch the development server!
# ------------------------------------------------------------------------------

clear

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
if [[ "$SCRIPT_DIR" == */scripts ]]; then
  PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
else
  PROJECT_ROOT="$SCRIPT_DIR"
fi

cd "$PROJECT_ROOT" || {
  echo "❌ Error: Failed to navigate to project directory: $PROJECT_ROOT"
  exit 1
}

echo "========================================================"
echo "⚡  Portfolio Development Server"
echo "========================================================"
echo "📂 Project root: $PROJECT_ROOT"
echo "🕒 Starting at:  $(date '+%Y-%m-%d %H:%M:%S')"
echo "--------------------------------------------------------"

# Ensure user environment is loaded
if [ -f "$HOME/.zprofile" ]; then
  source "$HOME/.zprofile" 2>/dev/null
fi
if [ -f "$HOME/.zshrc" ]; then
  source "$HOME/.zshrc" 2>/dev/null
fi

export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" 2>/dev/null
export PATH="$HOME/.nvm/versions/node/v24.11.0/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"

NODE_BIN=$(which node 2>/dev/null)
NPM_BIN=$(which npm 2>/dev/null)

if [ -z "$NODE_BIN" ] || [ -z "$NPM_BIN" ]; then
  echo "❌ Error: Node or NPM was not found in PATH."
  echo "Current PATH: $PATH"
  echo "Press any key to exit..."
  read -k 1 -s
  exit 1
fi

echo "🟢 Node Version: $("$NODE_BIN" -v)"
echo "🟢 NPM Version:  $("$NPM_BIN" -v)"
echo "--------------------------------------------------------"
echo "🌐 Local URL: http://localhost:3000"
echo "ℹ️  Press Ctrl + C in this window to stop the dev server."
echo "========================================================"
echo ""

npm run dev
