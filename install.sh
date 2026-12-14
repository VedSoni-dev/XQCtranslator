#!/usr/bin/env sh
# Installs the xQc Translator skill for Claude Code and Codex (macOS / Linux / Git Bash).
set -e
SRC="$(cd "$(dirname "$0")" && pwd)/skills/xqc-translator"
for DEST in "$HOME/.claude/skills" "$HOME/.codex/skills"; do
  mkdir -p "$DEST"
  rm -rf "$DEST/xqc-translator"
  cp -R "$SRC" "$DEST/xqc-translator"
  echo "🧃 installed -> $DEST/xqc-translator"
done
echo "Done. Restart Claude Code / Codex, then yap at it."
