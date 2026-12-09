#!/bin/bash
set -e
cd "$(dirname "$0")"
PORT="${PORT:-8765}"
echo "启动国投高新在线模拟笔试服务 (http://127.0.0.1:${PORT})..."
exec python3 server.py
