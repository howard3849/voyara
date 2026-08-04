#!/bin/zsh

PROJECT_DIR="/Users/Admin/Library/Mobile Documents/com~apple~CloudDocs/Projects/Itinerary Explorer"
PORT="${PORT:-8787}"

cd "$PROJECT_DIR" || {
  echo "Could not open project folder:"
  echo "$PROJECT_DIR"
  echo
  read "?Press Return to close..."
  exit 1
}

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not installed or is not available in PATH."
  echo "Install Node.js 20 or later, then try again."
  echo
  read "?Press Return to close..."
  exit 1
fi

if [ ! -d "node_modules" ]; then
  echo "Installing project dependencies..."
  npm install || {
    echo
    echo "npm install failed."
    read "?Press Return to close..."
    exit 1
  }
fi

echo "Starting Itinerary Dashboard at http://localhost:${PORT}"
echo "Leave this Terminal window open while using the app."
echo "Press Control-C here to stop the server."
echo

npm start &
SERVER_PID=$!

cleanup() {
  kill "$SERVER_PID" >/dev/null 2>&1
}
trap cleanup INT TERM EXIT

for i in {1..30}; do
  if curl -fsS "http://localhost:${PORT}" >/dev/null 2>&1; then
    open "http://localhost:${PORT}"
    wait "$SERVER_PID"
    exit $?
  fi
  sleep 1
done

echo
echo "The server did not become ready within 30 seconds."
echo "Check the error messages above."
wait "$SERVER_PID"
