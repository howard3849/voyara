#!/bin/zsh

SCRIPT_DIR="$(cd -- "$(dirname -- "$0")" && pwd)"
PROJECT_DIR="$(cd -- "$SCRIPT_DIR/.." && pwd)"
PORT="${PORT:-8787}"
BASE_URL="http://127.0.0.1:${PORT}"

cd "$PROJECT_DIR" || {
  echo "Could not open Voyara project folder:"
  echo "$PROJECT_DIR"
  echo
  read "?Press Return to close..."
  exit 1
}

if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 is required for the Voyara local launcher."
  echo
  read "?Press Return to close..."
  exit 1
fi

# Always stop any process already listening on Voyara's port.
OLD_PIDS="$(lsof -tiTCP:"$PORT" -sTCP:LISTEN 2>/dev/null | sort -u)"
if [ -n "$OLD_PIDS" ]; then
  echo "Stopping existing process(es) on port $PORT: $OLD_PIDS"
  echo "$OLD_PIDS" | xargs kill 2>/dev/null || true

  for i in {1..10}; do
    if ! lsof -tiTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
      break
    fi
    sleep 0.2
  done

  STUBBORN_PIDS="$(lsof -tiTCP:"$PORT" -sTCP:LISTEN 2>/dev/null | sort -u)"
  if [ -n "$STUBBORN_PIDS" ]; then
    echo "Force-stopping remaining process(es): $STUBBORN_PIDS"
    echo "$STUBBORN_PIDS" | xargs kill -9 2>/dev/null || true
  fi
fi

VERSION="unknown"
if [ -f "$PROJECT_DIR/VERSION" ]; then
  VERSION="$(tr -d '[:space:]' < "$PROJECT_DIR/VERSION")"
fi

URL="${BASE_URL}/?release=${VERSION}"

echo "Starting Voyara $VERSION at $URL"
echo "Project: $PROJECT_DIR"
echo "Leave this Terminal window open while using Voyara."
echo "Press Control-C here to stop the local server."
echo

python3 -m http.server "$PORT" --bind 127.0.0.1 &
SERVER_PID=$!

cleanup() {
  kill "$SERVER_PID" >/dev/null 2>&1 || true
}
trap cleanup INT TERM EXIT

for i in {1..30}; do
  if curl -fsS "$BASE_URL/" >/dev/null 2>&1; then
    open "$URL"
    wait "$SERVER_PID"
    exit $?
  fi
  sleep 1
done

echo
echo "Voyara did not start within 30 seconds."
echo "Check the messages above for errors."
wait "$SERVER_PID"
