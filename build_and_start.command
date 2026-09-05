#!/bin/zsh

# ------------------------------------------------------------------------------
# Root Launcher: Portfolio Build & Start
# Delegates to scripts/build_and_start.command
# Double-click this file in Finder to run!
# ------------------------------------------------------------------------------

DIR="$(cd "$(dirname "$0")" && pwd)"
exec "$DIR/scripts/build_and_start.command"
