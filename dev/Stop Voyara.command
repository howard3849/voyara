#!/bin/zsh

PORT="${PORT:-8787}"
PIDS="$(lsof -tiTCP:"$PORT" -sTCP:LISTEN 2>/dev/null | sort -u)"

if [ -z "$PIDS" ]; then
  echo "No Voyara server is listening on port $PORT."
else
  echo "Stopping process(es) on port $PORT: $PIDS"
  echo "$PIDS" | xargs kill 2>/dev/null || true
  sleep 1

  REMAINING="$(lsof -tiTCP:"$PORT" -sTCP:LISTEN 2>/dev/null | sort -u)"
  if [ -n "$REMAINING" ]; then
    echo "Force-stopping remaining process(es): $REMAINING"
    echo "$REMAINING" | xargs kill -9 2>/dev/null || true
  fi

  echo "Voyara local server stopped."
fi
