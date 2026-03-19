#!/bin/bash

# Autonomous Agent Wallet - Quick Start Script

set -e

echo "🚀 Autonomous Agent Wallet - Starting Setup"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 18+"
    exit 1
fi

echo "✅ Node.js $(node --version)"

# Install dependencies
if [ ! -d "node_modules" ]; then
    echo ""
    echo "📦 Installing dependencies..."
    npm install
else
    echo "✅ Dependencies already installed"
fi

# Create logs directory
mkdir -p logs

echo ""
echo "🔧 Configuration:"
cat src/config.js | grep -E "evmPrivateKey|maxTxValueUsd|maxDailySpendUsd|networks:" | head -5
echo ""

# Check if running in demo mode
if [ "$DEMO_MODE" = "1" ]; then
    echo "🎬 Running in DEMO MODE (5 minutes)"
    DEMO_MODE=1 node src/index.js
else
    echo "🤖 Starting agent in continuous mode..."
    echo "   (Ctrl+C to stop)"
    echo ""
    node src/index.js
fi
