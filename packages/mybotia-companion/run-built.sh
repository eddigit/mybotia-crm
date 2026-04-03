#!/bin/sh

set -e

echo "==> Packaging MyBotIA Desktop..."
SKIP_SIGN=1 npx electron-forge package

echo "==> Ad-hoc signing MyBotIA.app..."
codesign --force --deep --sign - out/MyBotIA-darwin-arm64/MyBotIA.app

echo "==> Starting local server..."
node src/server.js &
SERVER_PID=$!

trap "echo '==> Stopping server...'; kill $SERVER_PID 2>/dev/null" EXIT INT TERM

echo "==> Launching MyBotIA.app..."
./out/MyBotIA-darwin-arm64/MyBotIA.app/Contents/MacOS/MyBotIA
