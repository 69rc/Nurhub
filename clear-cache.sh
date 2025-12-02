#!/bin/bash

echo "🧹 Clearing Metro bundler cache..."
rm -rf node_modules/.cache

echo "🧹 Clearing Expo cache..."
rm -rf .expo

echo "🧹 Clearing watchman cache..."
watchman watch-del-all 2>/dev/null || echo "Watchman not installed, skipping..."

echo "✅ Cache cleared! Now restart your app with: npm start -- --clear"
