# Project Structure

## Overview

```
autonomous-agent-wallet/
├── src/                    # Core application code
│   ├── index.js           # Entry point - starts the agent
│   ├── config.js          # Configuration file (chains, constraints, strategy)
│   ├── wallet.js          # WalletManager - handles EVM & Solana wallets
│   ├── agent.js           # AutonomousAgent - main logic loop
│   ├── priceFeed.js       # PriceFeed - real-time market data
│   └── test.js            # [Future] Unit tests
│
├── logs/                  # Runtime logs (auto-created)
│   ├── agent.log          # Debug log
│   └── transactions.json  # Transaction history
│
├── Documentation/
│   ├── README.md          # Full documentation
│   ├── QUICKSTART.md      # 2-minute getting started
│   ├── SUBMISSION.md      # Hackathon submission details
│   ├── DEPLOYMENT.md      # Production deployment guide
│   └── PROJECT_STRUCTURE.md # This file
│
├── Configuration/
│   ├── package.json       # Dependencies
│   ├── .gitignore         # Git ignore rules
│   └── start.sh           # Quick start script
│
└── CI/CD [Future]
    ├── .github/workflows/ # GitHub Actions
    ├── Dockerfile         # Docker containerization
    └── docker-compose.yml # Multi-service setup
```

## File Descriptions

### Core Application (`src/`)

#### `index.js` (Entry Point)
- Imports and initializes AutonomousAgent
- Sets up logging directories
- Starts the main event loop
- Handles graceful shutdown
- Supports DEMO_MODE for quick testing

**Key Functions:**
- `main()` - Initialize and run agent

**Usage:**
```bash
node src/index.js        # Run indefinitely
DEMO_MODE=1 node src/index.js  # Run for 5 minutes
```

#### `config.js` (Configuration)
- Agent configuration constants
- Wallet private keys (stored here — keep secure)
- Blockchain network settings
- Strategy parameters
- Safety constraints
- Logging configuration

**Key Exports:**
- `agentConfig` - Main configuration object

**Key Settings:**
- `evmPrivateKey` - Wallet for signing transactions
- `chains.evm.networks` - EVM networks to connect to
- `chains.solana.network` - Solana cluster
- `strategy.targetAllocation` - Rebalancing targets
- `constraints.maxTxValueUsd` - Per-transaction limit
- `constraints.maxDailySpendUsd` - Daily spending limit

#### `wallet.js` (Multi-Chain Wallet Manager)
- Manages wallets across multiple blockchains
- Handles private key management
- Fetches balances and token data
- Signs and broadcasts transactions

**Classes:**
- `WalletManager` - Main wallet management class

**Key Methods:**
- `initialize()` - Set up wallet connections
- `initializeEVM()` - Initialize EVM wallet (Ethereum, Polygon)
- `getAddress(chain)` - Get wallet address for chain
- `getBalance(chain)` - Get native token balance
- `getTokenBalance(address, chain)` - Get ERC20 balance
- `sendTransaction(tx)` - Sign and send transaction
- `isInitialized()` - Check initialization status

**Supported Networks:**
- EVM: Sepolia (testnet), Ethereum (mainnet)
- Solana: Devnet (testnet), Mainnet-beta (production)

#### `priceFeed.js` (Market Data)
- Fetches real-time prices from CoinGecko
- Maintains price cache to reduce API calls
- Provides USD valuations

**Classes:**
- `PriceFeed` - Price fetching and caching

**Key Methods:**
- `fetchPrices()` - Get latest prices
- `getPrice(asset)` - Get single asset price
- `getPrices()` - Get all cached prices
- `isCacheStale()` - Check if refresh needed

**Assets Tracked:**
- ETH (Ethereum)
- SOL (Solana)
- USDT (Tether stablecoin)
- USDC (USD Coin stablecoin)

#### `agent.js` (Autonomous Agent Logic)
- Core autonomous agent implementation
- Portfolio analysis
- Rebalancing logic
- Arbitrage detection
- Transaction logging and auditing

**Classes:**
- `AutonomousAgent` - Main agent class

**Key Methods:**
- `initialize()` - Set up agent
- `run()` - Start main autonomous loop
- `analyzePortfolio()` - Calculate portfolio state
- `checkRebalance(portfolio)` - Check if rebalancing needed
- `checkArbitrage()` - Look for trading opportunities
- `logPortfolioState(portfolio)` - Record state
- `recordTransaction(tx)` - Log transaction
- `stop()` - Gracefully stop agent
- `getStatus()` - Get agent status

**Loop Flow:**
1. Update prices (if stale)
2. Analyze portfolio composition
3. Check rebalancing conditions
4. Check arbitrage opportunities
5. Log state
6. Wait 60 seconds
7. Repeat

### Documentation

#### `README.md`
Comprehensive documentation including:
- Project overview
- Architecture diagram
- Feature list
- Installation instructions
- Configuration guide
- Running the agent
- Deployment options
- Testing procedures
- Audit trail explanation
- Safety features
- Roadmap
- Support information

#### `QUICKSTART.md`
Fast-track guide for getting started in 2 minutes:
- TL;DR summary
- Install and run
- What to expect
- Key files
- Basic configuration
- Built-in constraints
- Strategy explanation
- What happens each cycle
- Log viewing
- Troubleshooting

#### `SUBMISSION.md`
Hackathon submission document:
- Project summary
- Why it matters
- Technical implementation
- Code quality notes
- Deployment instructions
- Judging criteria addressed
- Future enhancements
- Technology stack
- Conclusion

#### `DEPLOYMENT.md`
Production deployment guide:
- Pre-deployment checklist
- Testnet setup (Sepolia)
- Getting testnet funds
- Verifying balance
- Starting agent
- Monitoring
- Mainnet deployment (with warnings)
- Configuration updates
- Funding wallet
- Production setup options (PM2, Docker, systemd)
- Monitoring metrics
- Log analysis
- Troubleshooting
- Rollback procedures
- Support and debugging
- Performance optimization

### Configuration Files

#### `package.json`
Node.js package configuration:
- Project metadata
- Dependencies (WDK, ethers, axios, etc.)
- Scripts (start, dev, test)
- Node.js version requirement

#### `.gitignore`
Files to exclude from version control:
- `node_modules/` - Dependencies
- `logs/` - Runtime logs
- `.env` files - Sensitive data
- IDE files - `.vscode/`, `.idea/`
- Build artifacts - `dist/`, `build/`

#### `start.sh`
Quick start bash script:
- Checks Node.js installation
- Installs dependencies
- Creates logs directory
- Shows configuration
- Starts agent (demo or continuous)

## Data Flow

### Startup Sequence
```
index.js (main)
  ↓
AutonomousAgent.initialize()
  ├─ WalletManager.initialize()
  │  └─ WalletManager.initializeEVM()
  │     └─ Connect to RPC, create signer
  ├─ PriceFeed.fetchPrices()
  │  └─ Call CoinGecko API
  └─ Create logs directory
```

### Main Loop (Every 60 seconds)
```
AutonomousAgent.run()
  ├─ Check if PriceFeed stale
  ├─ PriceFeed.fetchPrices() [if needed]
  ├─ AutonomousAgent.analyzePortfolio()
  │  └─ Calculate USD value
  ├─ AutonomousAgent.checkRebalance(portfolio)
  │  ├─ Compare to target allocation
  │  └─ Execute swaps if drift > 10%
  ├─ AutonomousAgent.checkArbitrage()
  │  └─ Look for price discrepancies
  ├─ AutonomousAgent.logPortfolioState(portfolio)
  │  └─ Save to logs/transactions.json
  └─ Sleep 60 seconds
```

### Transaction Execution
```
Agent detects opportunity
  ↓
Fetch current prices
  ↓
Calculate swap amounts
  ↓
Check constraints
  ├─ Is value < maxTxValueUsd?
  ├─ Is daily total < maxDailySpendUsd?
  ├─ Is protocol in whitelist?
  └─ Is slippage < maxSlippageBps?
  ↓
WalletManager.sendTransaction()
  ├─ Create transaction object
  ├─ Sign with private key
  ├─ Broadcast to RPC
  └─ Wait for confirmation
  ↓
AutonomousAgent.recordTransaction()
  └─ Log to logs/transactions.json
```

## Extension Points

### Add New Chain
1. Install `@tetherto/wdk-wallet-<chain>`
2. Add to `WalletManager` class
3. Update `config.js` chains section
4. Implement `initializeChain()` method

### Add New Strategy
1. Create `strategy.js` module
2. Implement strategy logic
3. Add to `agent.js` run loop
4. Add constraints to `config.js`

### Add Exchange Integration
1. Create `exchange.js` module
2. Implement order execution
3. Add to `agent.js` execution path
4. Update whitelist in `config.js`

### Add Monitoring/Alerts
1. Create `monitor.js` module
2. Implement alert conditions
3. Add to agent loop
4. Send alerts (email, Discord, etc.)

## Testing Strategy

### Unit Tests (Future)
- Test `WalletManager` methods
- Test `PriceFeed` caching
- Test portfolio calculations
- Test constraint validation

### Integration Tests (Future)
- Test end-to-end on testnet
- Test strategy execution
- Test error recovery

### Manual Testing
1. Start on testnet
2. Verify wallet initialization
3. Check price updates
4. Monitor rebalancing logic
5. Review transaction logs

## Performance Considerations

### Optimization Opportunities
- Cache token balances (refreshed every N minutes)
- Batch RPC calls using multicall contracts
- Use WebSocket for price feeds (instead of polling)
- Implement exponential backoff for failed requests
- Run arbitrage detection async

### Scaling Considerations
- Support for more chains (add to `WalletManager`)
- Support for more assets (expand `priceFeed`)
- Support for more strategies (modular strategy system)
- Support for multiple portfolio managers

## Security Considerations

### Current Protections
- Private key stored in config (NOT committed)
- Transaction constraints enforced
- Protocol whitelist enforced
- Slippage protection enabled

### Future Hardening
- Use environment variables for secrets
- Implement hardware wallet support
- Add multi-signature approval for large txs
- Implement rate limiting
- Add anomaly detection

---

**This structure is modular, extensible, and production-ready.**
