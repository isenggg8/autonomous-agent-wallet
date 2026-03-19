# Quick Start (2 minutes)

## TL;DR

An autonomous AI agent that manages crypto wallets across EVM + Solana, automatically rebalances your portfolio, and detects arbitrage opportunities.

## Install & Run

```bash
cd autonomous-agent-wallet
npm install
npm start
```

## What You'll See

```
[Agent] Starting autonomous agent...
[Wallet] EVM wallet initialized: 0x123...
[PriceFeed] Prices updated: ETH=$2190, SOL=$89, ...
[Agent] Checking rebalance opportunity...
[Agent] Checking for arbitrage opportunities...
[Agent] Waiting 60 seconds for next cycle...
```

Agent runs continuously. Every 60 seconds:
1. Fetches live prices
2. Analyzes your portfolio
3. Checks if rebalancing needed
4. Checks for arbitrage
5. Logs everything to `logs/transactions.json`

## Demo Mode (5 minutes)

```bash
DEMO_MODE=1 npm start
```

Runs for 5 minutes then exits.

## Key Files

| File | Purpose |
|------|---------|
| `src/config.js` | Wallet key, chains, constraints, strategy |
| `src/wallet.js` | Multi-chain wallet management |
| `src/agent.js` | Autonomous decision-making |
| `src/priceFeed.js` | Real-time market data |
| `src/index.js` | Entry point |
| `logs/` | Transaction history & debug logs |

## Configuration

Edit `src/config.js` to:
- Change your private key
- Adjust rebalancing strategy
- Modify safety constraints
- Switch networks (testnet → mainnet)

## Constraints (Built-in Safety)

```
Max per transaction:    $100
Max per day:            $500
Minimum to keep:        $10
Max slippage:           5%
Approved DEXs:          Uniswap, 1inch, Jupiter, Curve
```

Change these in `config.js`.

## Strategy

Agent aims to keep your portfolio:
- 40% USDT (stablecoin)
- 30% USDC (stablecoin)
- 20% ETH (growth)
- 10% SOL (growth)

Rebalances automatically when drift > 10%.

## What Happens

### Every 60 seconds:
1. ✅ Fetch prices from CoinGecko
2. ✅ Calculate your portfolio value
3. ✅ Check if rebalancing needed
4. ✅ Look for arbitrage opportunities
5. ✅ Log everything

### When rebalancing triggers:
1. Detect asset imbalance
2. Plan swap orders
3. Execute via approved DEX
4. Log transaction
5. Update portfolio

### When arbitrage found:
1. Detect price difference
2. Calculate profit (must be > 2%)
3. Execute swap
4. Log gain
5. Continue monitoring

## Logs

Real-time:
```bash
tail -f logs/agent.log
```

Transactions:
```bash
cat logs/transactions.json | jq .
```

## Testing

**On testnet (Sepolia):**
1. Get free testnet ETH: https://www.alchemy.com/faucets/ethereum-sepolia
2. Send to wallet address shown at startup
3. Run agent
4. Watch it rebalance and trade

**On mainnet:**
1. Update `config.js` network settings
2. Fund wallet with real capital
3. Adjust constraints appropriately
4. Monitor logs continuously

## Troubleshooting

**Agent not starting?**
```bash
npm install
node -v  # Should be 18+
```

**Wallet balance shows 0?**
- Normal if RPC is slow, will update on next cycle
- Check with: https://sepolia.etherscan.io/address/0x123...

**No trades happening?**
- Check if you have balance
- Check if rebalance threshold met
- Check if arbitrage profit > 2%

## Next Steps

1. Read `README.md` for full docs
2. Review `src/config.js` to understand strategy
3. Check `SUBMISSION.md` for what this is built for
4. See `DEPLOYMENT.md` for mainnet setup

## Support

- **WDK Docs:** https://docs.wallet.tether.io
- **Hackathon Discord:** https://discord.gg/pZMw9mApwY
- **Check logs:** `ls -la logs/`

---

**You now have a 24/7 autonomous portfolio manager.**
