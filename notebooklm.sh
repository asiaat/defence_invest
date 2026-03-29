#!/bin/bash
# NotebookLM CLI Wrapper
# Usage: ./notebooklm.sh <command> [args]
# Example: ./notebooklm.sh research "target" --mode deep

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
VENV_BIN="$SCRIPT_DIR/.venv-notebooklm/bin"

exec "$VENV_BIN/python" -m notebooklm "$@"
