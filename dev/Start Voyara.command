#!/bin/zsh

PROJECT_DIR="/Users/Admin/Library/Mobile Documents/com~apple~CloudDocs/Projects/Itinerary Explorer"
PORT="${PORT:-8787}"
URL="http://localhost:${PORT}"

cd "$PROJECT_DIR" || {
  echo "Could not open Voyara project folder:"
  echo "$PROJECT_DIR"
  read "?Press Return to close..."
  exit 1
}

if curl -fsS "$URL" >/dev/null 2>&1; then
  open "$URL"
  exit 0
fi

if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 is required for the local development launcher."
  read "?Press Return to close..."
  exit 1
fi

echo "Starting Voyara 0.3.0 at $URL"
echo "Leave this window open. Press Control-C to stop."
python3 -m http.server "$PORT" --bind 127.0.0.1 &
SERVER_PID=$!
trap 'kill $SERVER_PID >/dev/null 2>&1' INT TERM EXIT

for i in {1..30}; do
  if curl -fsS "$URL" >/dev/null 2>&1; then
    open "$URL"
    wait "$SERVER_PID"
    exit $?
  fi
  sleep 1
done

echo "Voyara did not start within 30 seconds."
wait "$SERVER_PID"
