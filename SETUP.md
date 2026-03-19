# Setup Guide - Autonomous Agent Wallet

## Quick Start (3 Steps)

### 1. Clone & Install
```bash
git clone https://github.com/isenggg8/autonomous-agent-wallet.git
cd autonomous-agent-wallet
npm install
```

### 2. Configure Your Wallet
```bash
cp .env.example .env
```

Edit `.env` and add YOUR private keys:
```env
EVM_PRIVATE_KEY=your_private_key_here
SOLANA_PRIVATE_KEY=your_keypair_here
```

### 3. Run Agent
```bash
npm start
```

---

## Getting Your Private Keys

### EVM (Ethereum/Sepolia)

**Option A: Create New Wallet**
```bash
node -e "
import { ethers } from 'ethers';
const wallet = ethers.Wallet.createRandom();
console.log('Address:', wallet.address);
console.log('Private Key:', wallet.privateKey);
console.log('Mnemonic:', wallet.mnemonic.phrase);
"
```

Save the private key to `.env`:
```
EVM_PRIVATE_KEY=0x...
```

**Option B: Use Existing MetaMask**
1. Open MetaMask
2. Settings → Security & Privacy → Show Private Key
3. Copy and paste to `.env`

### Solana (Devnet)

**Option A: Create New Keypair**
```bash
solana-keygen new --outfile ~/.config/solana/id.json
cat ~/.config/solana/id.json
```

Paste the JSON array to `.env` as base58 string.

**Option B: Use Existing Phantom Wallet**
1. Open Phantom
2. Settings → Export Private Key
3. Copy and paste to `.env`

---

## Fund Your Testnet Wallet

### Sepolia ETH
```bash
# Get address from logs or check your wallet
# Go to: https://sepoliafaucet.com
# Paste address, claim 0.5 ETH
```

### Solana Devnet
```bash
solana airdrop 2 YOUR_ADDRESS --url devnet
```

---

## Run Modes

**Quick Demo (30 seconds)**
```bash
npm start
```

**Extended Demo (5 minutes)**
```bash
DEMO_MODE=1 npm start
```

**Development (auto-reload)**
```bash
npm run dev
```

**Run Tests**
```bash
npm run test
```

---

## Telegram Integration (Optional)

1. Chat `@BotFather` on Telegram
2. `/newbot` and follow prompts
3. Copy bot token
4. Add to `.env`:
```env
TELEGRAM_BOT_TOKEN=your_token
TELEGRAM_CHAT_ID=your_chat_id
```

Get chat ID:
```bash
curl "https://api.telegram.org/botYOUR_TOKEN/getUpdates"
```

---

## ⚠️ SECURITY

**NEVER:**
- Commit `.env` to GitHub
- Share your private keys
- Use mainnet funds for testing

**DO:**
- Use testnet only
- Keep `.env` local
- Rotate keys if compromised

---

## Troubleshooting

**"Balance fetch timeout"**
- RPC endpoint down, try different provider
- Check network connectivity

**"Module not found"**
- Run `npm install` again
- Delete `node_modules/` and reinstall

**"Invalid private key"**
- Check format (should be 0x... or base58)
- Regenerate key if unsure

---

## Documentation

- `README.md` - Full project overview
- `QUICKSTART.md` - 2-minute start
- `PROJECT_STRUCTURE.md` - Code architecture
- `DEPLOYMENT.md` - Production setup

Questions? Check the docs or create an issue on GitHub.
