#!/bin/bash
# ============================================================
#  🎉 Celebrate — 起動スクリプト
#  このファイルをダブルクリックするだけでアプリが起動します
# ============================================================

# スクリプト自身のディレクトリに移動
cd "$(dirname "$0")/celebrate-app" || exit 1

# nvm をロード（Node.js のバージョン管理）
export NVM_DIR="$HOME/.nvm"
# shellcheck source=/dev/null
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

echo ""
echo "  🎉 Celebrate アプリを起動中..."
echo "  http://localhost:3000 でアクセスできます"
echo "  終了するには Ctrl+C を押してください"
echo ""

# ブラウザを少し遅れて開く（サーバー起動を待つ）
(sleep 3 && open "http://localhost:3000") &

# 開発サーバー起動
npm run dev
