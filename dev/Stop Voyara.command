#!/bin/zsh
pkill -f "python3 -m http.server 8787" >/dev/null 2>&1 || true
echo "Voyara local server stopped."
