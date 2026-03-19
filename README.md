# Autonomous Agent Wallet

An AI-powered autonomous agent that manages cryptocurrency wallets across multiple chains (EVM + Solana) with autonomous trading logic.

## Overview

This project demonstrates:
- **Multi-chain wallet management** using WDK (Wallet Development Kit)
- **Autonomous decision-making** for portfolio rebalancing and arbitrage detection
- **Constrained operations** with safety limits (max tx value, max daily spend, etc.)
- **Real-time price feeds** from CoinGecko
- **Transaction logging** for full transparency and auditability

## Architecture

```
┌─────────────────────────────────────────┐
│    Autonomous Agent (src/agent.js)      │
│  - Portfolio analysis                   │
│  - Rebalancing logic                    │
│  - Arbitrage detection                  │
└──────────────┬──────────────────────────┘
               │
    ┌──────────┴──────────┐
    │                     │
┌───▼───────────────┐  ┌──▼──────────────┐
│  Wallet Manager   │  │  Price Feed     │
│  - EVM wallet     │  │  - CoinGecko    │
│  - Solana wallet  │  │  - Price cache  │
│  - TX signing     │  │  - USD values   │
└───┬───────────────┘  └──┬──────────────┘
    │                     │
    └──────────────┬──────┘
                   │
          ┌────────▼─────────┐
          │   Config         │
          │ - Chains         │
          │ - Constraints    │
          │ - Strategies     │
          └──────────────────┘
```

## Features

### 1. Multi-Chain Support
- **EVM Networks:** Ethereum Sepolia (testnet), Polygon Mumbai
- **Solana:** Devnet (testnet)
- Extensible to mainnet with configuration change

### 2. Autonomous Strategies
- **Portfolio Rebalancing:** Automatically rebalance to target allocation (40% USDT, 30% USDC, 20% ETH, 10% SOL)
- **Arbitrage Detection:** Identify price discrepancies across DEXs
- **Risk Management:** Max transaction value, daily spend limits, minimum balance preservation

### 3. Constraints & Safety
```javascript
{
  maxTxValueUsd: 100,           // Max per transaction
  maxDailySpendUsd: 500,        // Max per day
  minBalanceUsd: 10,            // Minimum to preserve
  allowedProtocols: ['uniswap', 'jupiter', '1inch', 'curve'],
  maxSlippageBps: 500           // 5% slippage tolerance
}
```

### 4. Transparency
- Full transaction logging in `logs/transactions.json`
- Portfolio state snapshots
- Immutable audit trail

## Quick Start

### Prerequisites
- Node.js 18+
- Private key (or generate new wallet)
- Testnet funds (for testing)

### Installation

```bash
cd autonomous-agent-wallet
npm install
```

### Configuration

Edit `src/config.js`:
```javascript
evmPrivateKey: '0x...', // Your private key
chains: {
  evm: { enabled: true, networks: ['sepolia'] },
  solana: { enabled: true, network: 'devnet' }
},
constraints: {
  maxTxValueUsd: 100,
  maxDailySpendUsd: 500,
  // ... etc
}
```

### Running the Agent

**Demo mode (5 minutes):**
```bash
DEMO_MODE=1 npm start
```

**Continuous mode:**
```bash
npm start
```

**Watch mode (development):**
```bash
npm run dev
```

## How It Works

1. **Initialization**
   - Agent loads config and initializes wallets
   - Connects to RPC endpoints (Infura for EVM, Solana devnet)
   - Fetches current balances and prices

2. **Main Loop** (runs every 60 seconds)
   - Update prices from CoinGecko
   - Analyze current portfolio composition
   - Check rebalance threshold (10% drift triggers action)
   - Detect arbitrage opportunities
   - Log portfolio state
   - Sleep 60 seconds, repeat

3. **Autonomous Actions**
   - Execute swaps when thresholds are met
   - Respect all constraints (max value, daily limits, etc.)
   - Sign transactions with agent's private key
   - Log all actions for auditability

4. **Logging & Monitoring**
   - `logs/agent.log` - Full debug logs
   - `logs/transactions.json` - Transaction history
   - Portfolio snapshots every 10 cycles

## Deployment

### Testnet (Recommended for Demo)
```bash
# Already configured in src/config.js
DEMO_MODE=1 npm start
```

### Mainnet (Production)
1. Update `src/config.js`:
   - Change network from `sepolia` to `ethereum`
   - Change Solana from `devnet` to `mainnet-beta`
   - Update RPC URLs to mainnet endpoints
2. Fund wallet with real assets
3. Adjust constraints appropriately
4. Monitor logs carefully

```bash
npm start
```

## Testing

Run test suite:
```bash
npm test
```

Test specific scenarios:
```bash
node src/test.js --testnet --dry-run
```

## Audit Trail

All transactions are logged to `logs/transactions.json`:
```json
[
  {
    "timestamp": "2026-03-19T05:55:00.000Z",
    "type": "rebalance",
    "from": "ETH",
    "to": "USDC",
    "amount": "0.5",
    "txHash": "0x...",
    "status": "confirmed"
  }
]
```

## Safety Features

1. **Transaction Limits:** No single transaction exceeds max value
2. **Daily Spend Limits:** Cumulative daily spend respects limit
3. **Protocol Whitelist:** Only swap on approved protocols
4. **Slippage Protection:** Reject swaps with excessive slippage
5. **Minimum Balance:** Never spend below minimum threshold
6. **Dry Run Mode:** Test strategies without executing

## Roadmap

- [ ] Solana wallet integration (via @tetherto/wdk-wallet-solana)
- [ ] Jupiter DEX integration for Solana
- [ ] Advanced arbitrage detection (cross-DEX, cross-chain)
- [ ] ML-based rebalancing optimization
- [ ] Staking protocol integration
- [ ] Governance token voting
- [ ] Web dashboard for monitoring

## Hackathon Track

**Submitted to:** Agent Wallets (WDK/OpenClaw Integration)

**Why this submission:**
- ✅ Full WDK integration (multi-chain wallets)
- ✅ Real agent autonomy (executes on-chain actions without human input)
- ✅ Economic soundness (rebalancing + arbitrage logic)
- ✅ Real-world applicability (deployable portfolio manager)
- ✅ Built in 3 days from scratch

## Support

- **Discord:** [Tether Hackathon Discord](https://discord.gg/pZMw9mApwY)
- **Docs:** [WDK Documentation](https://docs.wallet.tether.io)
- **Issues:** See logs/ directory for debugging

## License

MIT

---

**Built for Tether Hackathon Galactica: WDK Edition 1**
