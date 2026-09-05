#!/bin/zsh

# ------------------------------------------------------------------------------
# Build and Start Script (macOS One-Click Executable)
# Replicates Windows .bat one-click build and run functionality.
# Double-click this file in Finder to run!
# ------------------------------------------------------------------------------

# Clear terminal screen for clean presentation
clear

# Determine project root directory dynamically (works inside scripts/ or project root)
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
echo "🚀  Portfolio Build & Start (Production Mode)"
echo "========================================================"
echo "📂 Project root: $PROJECT_ROOT"
echo "🕒 Starting at:  $(date '+%Y-%m-%d %H:%M:%S')"
echo "--------------------------------------------------------"

# Ensure user environment is loaded (nvm, node, brew paths)
if [ -f "$HOME/.zprofile" ]; then
  source "$HOME/.zprofile" 2>/dev/null
fi
if [ -f "$HOME/.zshrc" ]; then
  source "$HOME/.zshrc" 2>/dev/null
fi

export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh" 2>/dev/null
export PATH="$HOME/.nvm/versions/node/v24.11.0/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"

# Verify Node & NPM are found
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
echo "🔨 Step 1/2: Building the Next.js project..."
echo "--------------------------------------------------------"

npm run build
BUILD_EXIT_CODE=$?

if [ $BUILD_EXIT_CODE -ne 0 ]; then
  echo ""
  echo "========================================================"
  echo "❌ Build failed with exit code $BUILD_EXIT_CODE."
  echo "Please review the build errors above."
  echo "Press any key to close this terminal..."
  echo "========================================================"
  read -k 1 -s
  exit $BUILD_EXIT_CODE
fi

echo ""
echo "========================================================"
echo "✅ Build completed successfully!"
echo "--------------------------------------------------------"
echo "⚡ Step 2/2: Starting production server..."
echo "🌐 Local URL: http://localhost:3000"
echo "ℹ️  Press Ctrl + C in this window to stop the server."
echo "========================================================"
echo ""

npm run start
