#!/bin/bash

# Workaround for Node.js v22 Babel module loading issue
# This script sets NODE_OPTIONS to disable experimental module detection

export NODE_OPTIONS="--no-experimental-detect-module"

echo "Starting Expo with Node.js compatibility flags..."
echo "Node version: $(node --version)"

npx expo start "$@"
