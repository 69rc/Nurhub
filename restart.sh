#!/bin/bash

echo "🧹 Clearing caches..."
rm -rf node_modules/.cache .expo

echo "🚀 Starting Expo with clear cache..."
NODE_OPTIONS='--no-experimental-detect-module' npx expo start --clear

echo "✅ Server started! Press 'i' for iOS or 'a' for Android"
