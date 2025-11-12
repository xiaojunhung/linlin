#!/bin/bash

# 推送生日賀卡網站到 GitHub 的腳本
# 使用方式：./push-to-github.sh

echo "🚀 準備推送到 GitHub..."
echo ""
echo "請先確認你已經在 GitHub 上創建了 repository"
echo "然後將下面的 GitHub repository URL 貼上："
echo ""
read -p "請輸入你的 GitHub repository URL (例如: https://github.com/你的用戶名/birthday-card.git): " REPO_URL

if [ -z "$REPO_URL" ]; then
    echo "❌ 未輸入 repository URL，操作已取消"
    exit 1
fi

echo ""
echo "📦 連接遠程倉庫..."
git remote add origin "$REPO_URL" 2>/dev/null || git remote set-url origin "$REPO_URL"

echo ""
echo "📤 推送到 GitHub..."
git branch -M main
git push -u origin main

echo ""
echo "✅ 推送完成！"
echo ""
echo "接下來啟用 GitHub Pages："
echo "1. 前往你的 GitHub repository 頁面"
echo "2. 點擊 Settings（設置）"
echo "3. 在左側選單中找到 Pages"
echo "4. 在 Source 選擇 'Deploy from a branch'"
echo "5. 選擇 'main' 分支和 '/ (root)' 文件夾"
echo "6. 點擊 Save"
echo "7. 等待幾分鐘後，你的網站就會在以下網址上線："
echo "   https://你的用戶名.github.io/repository名稱/"


