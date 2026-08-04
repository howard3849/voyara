#!/bin/zsh

SCRIPT_DIR="$(cd -- "$(dirname -- "$0")" && pwd)"
PROJECT_DIR="$(cd -- "$SCRIPT_DIR/.." && pwd)"
APP_PATH="$HOME/Applications/Voyara.app"
PORT="${PORT:-8787}"

mkdir -p "$HOME/Applications"

if [ ! -d "$PROJECT_DIR" ]; then
  echo "Voyara project folder was not found:"
  echo "$PROJECT_DIR"
  echo
  read "?Press Return to close..."
  exit 1
fi

SCRIPT=$(cat <<APPLESCRIPT
on run
  set homeDir to POSIX path of (path to home folder)
  set projectDir to homeDir & "Library/Mobile Documents/com~apple~CloudDocs/Projects/Voyara"
  set appVersion to do shell script "tr -d '[:space:]' < " & quoted form of (projectDir & "/VERSION")
  set baseURL to "http://127.0.0.1:${PORT}"
  set appURL to baseURL & "/?release=" & appVersion
  do shell script "PIDS=$(lsof -tiTCP:${PORT} -sTCP:LISTEN 2>/dev/null); if [ -n \"$PIDS\" ]; then echo \"$PIDS\" | xargs kill 2>/dev/null || true; sleep 1; fi; cd " & quoted form of projectDir & " && nohup python3 -m http.server ${PORT} --bind 127.0.0.1 > /tmp/voyara-server.log 2>&1 &"
  delay 1
  open location appURL
end run
APPLESCRIPT
)

TMP_SCRIPT="/tmp/voyara-launcher.applescript"
printf "%s" "$SCRIPT" > "$TMP_SCRIPT"

rm -rf "$APP_PATH"
osacompile -o "$APP_PATH" "$TMP_SCRIPT"
rm -f "$TMP_SCRIPT"

open "$HOME/Applications"
echo "Created $APP_PATH"
echo "The launcher opens a version-specific URL to prevent stale cached releases."
echo
read "?Press Return to close..."
