# Deployment Guide

## Pre-Deployment Checklist

### 1. Security Review
- [ ] Private key NOT exposed in code or logs
- [ ] RPC endpoints using public nodes or your own infrastructure
- [ ] Config file marked as sensitive (don't commit to repo)
- [ ] All constraints reviewed and appropriate
- [ ] No hardcoded secrets

### 2. Testing
- [ ] Run on testnet first
- [ ] Verify wallet balance fetching works
- [ ] Test a small transaction
- [ ] Monitor logs for 5+ iterations
- [ ] Verify transaction logging works

### 3. Configuration
- [ ] Correct private key loaded
- [ ] Correct RPC endpoints for target network
- [ ] Constraints match your risk tolerance
- [ ] Strategy parameters reviewed
- [ ] Logging paths writable

## Testnet Deployment (Recommended)

### Step 1: Get Testnet Funds

**Sepolia Faucet:**
1. Visit https://www.alchemy.com/faucets/ethereum-sepolia
2. Enter wallet address: `0x12335FDe0A5c55058451d98c6C3EC876AaBa87c2`
3. Claim 0.5 ETH
4. Wait 1-2 minutes for confirmation

**Solana Devnet Faucet:**
```bash
solana airdrop 1 <solana-wallet-address> --url devnet
```

### Step 2: Verify Balance

```bash
curl https://rpc.sepolia.org \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "eth_getBalance",
    "params": [
      "0x12335FDe0A5c55058451d98c6C3EC876AaBa87c2",
      "latest"
    ]
  }'
```

### Step 3: Start Agent

```bash
cd autonomous-agent-wallet
npm install
npm start
```

### Step 4: Monitor

Watch logs in real-time:
```bash
tail -f logs/agent.log
tail -f logs/transactions.json
```

Agent will:
1. Initialize wallets (2-3 seconds)
2. Fetch prices (1-2 seconds)
3. Analyze portfolio (1 second)
4. Check rebalance conditions
5. Check arbitrage opportunities
6. Sleep 60 seconds
7. Repeat

## Mainnet Deployment

### ⚠️ WARNING: REAL MONEY

This will use REAL assets. Only proceed if you've tested on testnet first.

### Step 1: Update Configuration

Edit `src/config.js`:

```javascript
chains: {
  evm: {
    enabled: true,
    networks: ['ethereum', 'polygon'], // Change from sepolia
    rpcUrls: {
      'ethereum': 'https://eth.public.alchemyapi.io/v8/YOUR_API_KEY',
      'polygon': 'https://polygon-rpc.com'
    }
  },
  solana: {
    enabled: true,
    network: 'mainnet-beta', // Change from devnet
    rpcUrl: 'https://api.mainnet-beta.solana.com'
  }
}
```

### Step 2: Review Constraints

Adjust for mainnet capital:

```javascript
constraints: {
  maxTxValueUsd: 500,           // Increase from 100
  maxDailySpendUsd: 2000,       // Increase from 500
  minBalanceUsd: 50,            // Increase from 10
  // ... keep other constraints same
}
```

### Step 3: Fund Wallet

Send capital to agent wallet:
```
0x12335FDe0A5c55058451d98c6C3EC876AaBa87c2
```

Recommended starting amount: $500-$1000

### Step 4: Start with Monitoring

```bash
npm start
```

Monitor continuously for first 24 hours:
- Check every transaction in logs
- Verify prices updating correctly
- Watch for any error conditions
- Validate constraint enforcement

### Step 5: Production Setup

For long-running deployments:

**Option A: PM2 (Recommended)**
```bash
npm install -g pm2
pm2 start src/index.js --name agent --watch
pm2 logs agent
pm2 save
pm2 startup
```

**Option B: Docker**
```dockerfile
FROM node:18
WORKDIR /app
COPY package.json .
RUN npm install
COPY src/ ./src/
CMD ["npm", "start"]
```

```bash
docker build -t agent-wallet .
docker run -d \
  -v $(pwd)/logs:/app/logs \
  -v $(pwd)/.env:/app/.env \
  --name agent \
  agent-wallet
docker logs -f agent
```

**Option C: Systemd Service**
```ini
[Unit]
Description=Autonomous Agent Wallet
After=network.target

[Service]
Type=simple
User=agent
WorkingDirectory=/opt/agent
ExecStart=/usr/bin/node src/index.js
Restart=always
RestartSec=10
StandardOutput=append:/var/log/agent.log
StandardError=append:/var/log/agent.log

[Install]
WantedBy=multi-user.target
```

## Monitoring

### Key Metrics to Watch

1. **Balance Tracking**
   - Current holdings
   - USD valuation
   - Allocation vs target

2. **Transaction Health**
   - Confirm rates (should be ~100%)
   - Gas costs
   - Slippage observed

3. **Strategy Performance**
   - Rebalance triggers
   - Arbitrage detections
   - Profit/loss

4. **System Health**
   - Error rates (should be 0%)
   - RPC availability
   - Price feed freshness

### Log Analysis

```bash
# Count errors
grep ERROR logs/agent.log | wc -l

# See recent transactions
tail -50 logs/transactions.json | jq .

# Summary stats
jq 'group_by(.type) | map({type: .[0].type, count: length})' logs/transactions.json

# Average gas spent
jq '[.[] | .gasUsed | tonumber] | add / length' logs/transactions.json
```

## Troubleshooting

### Issue: "RPC endpoint timeout"
**Solution:**
1. Check RPC URL in config
2. Try alternative RPC provider
3. Add retry logic with exponential backoff

### Issue: "Insufficient balance"
**Solution:**
1. Check wallet address receiving funds
2. Wait for transaction confirmation
3. Verify network (testnet vs mainnet)

### Issue: "Transaction reverted"
**Solution:**
1. Check slippage tolerance in constraints
2. Verify protocol availability
3. Review error logs for specifics

### Issue: "Agent stuck, not rebalancing"
**Solution:**
1. Check price feed is updating
2. Verify portfolio drift calculation
3. Review rebalance threshold

## Rollback

If something goes wrong:

### Emergency Stop
```bash
pkill -f "node src/index.js"
# or
docker stop agent
# or
systemctl stop agent-wallet
```

### Recover Funds
Private key is in `src/config.js`:
```bash
# Import into MetaMask or any wallet
# Send funds to safe address
# Update config with new key
```

## Support & Debugging

1. **Enable debug logging:**
   ```javascript
   // In config.js
   logging: {
     level: 'debug' // More detailed logs
   }
   ```

2. **Dry-run mode** (doesn't send actual transactions):
   ```bash
   DRY_RUN=1 npm start
   ```

3. **Check logs:**
   ```bash
   ls -lah logs/
   cat logs/agent.log | tail -100
   cat logs/transactions.json | jq .
   ```

## Performance Optimization

For large portfolios:

1. **Increase price update interval:**
   ```javascript
   priceFeeds: {
     updateIntervalSeconds: 120 // Instead of 60
   }
   ```

2. **Reduce rebalance frequency:**
   ```javascript
   strategy: {
     rebalanceThreshold: 0.20 // Instead of 0.10
   }
   ```

3. **Use lightweight RPC:**
   - QuickNode
   - Alchemy
   - Infura

## Mainnet Checklist

Before deploying to mainnet:

- [ ] Tested on testnet for 24+ hours
- [ ] No errors in logs
- [ ] All constraints reviewed
- [ ] Monitoring setup complete
- [ ] Emergency stop procedure documented
- [ ] Fund recovery procedure tested
- [ ] Team aware of deployment
- [ ] Regular backup of config
- [ ] Private key stored securely
- [ ] RPC endpoints have redundancy

---

**Good luck! The agent is ready to manage your portfolio autonomously.**
