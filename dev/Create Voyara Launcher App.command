#!/bin/zsh

PROJECT_DIR="/Users/Admin/Library/Mobile Documents/com~apple~CloudDocs/Projects/Itinerary Explorer"
APP_PATH="$HOME/Applications/Voyara.app"
mkdir -p "$HOME/Applications"

SCRIPT=$(cat <<APPLESCRIPT
on run
  do shell script "cd " & quoted form of "$PROJECT_DIR" & " && if ! curl -fsS http://localhost:8787 >/dev/null 2>&1; then nohup python3 -m http.server 8787 --bind 127.0.0.1 > /tmp/voyara-server.log 2>&1 & fi"
  delay 1
  open location "http://localhost:8787"
end run
APPLESCRIPT
)

printf "%s" "$SCRIPT" > /tmp/voyara-launcher.applescript
osacompile -o "$APP_PATH" /tmp/voyara-launcher.applescript
rm -f /tmp/voyara-launcher.applescript
open "$HOME/Applications"
echo "Created $APP_PATH"
read "?Press Return to close..."
