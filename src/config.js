// Agent Configuration
// This is where you define wallet seeds, chains, constraints, and strategies
import dotenv from 'dotenv';
dotenv.config();

export const agentConfig = {
  // Wallet private key (EVM)
  // Format: 32-byte hex string - LOAD FROM .env, NEVER hardcode!
  evmPrivateKey: process.env.EVM_PRIVATE_KEY || '0x0000000000000000000000000000000000000000000000000000000000000000',

  // Supported chains
  chains: {
    evm: {
      enabled: true,
      networks: ['sepolia', 'polygon-mumbai'], // testnet
      rpcUrls: {
        'sepolia': process.env.EVM_RPC || 'https://rpc.sepolia.org',
        'polygon-mumbai': 'https://rpc-mumbai.maticvigil.com'
      }
    },
    solana: {
      enabled: true,
      network: 'devnet', // testnet
      rpcUrl: process.env.SOLANA_RPC || 'https://api.devnet.solana.com'
    }
  },

  // Agent constraints (safety limits)
  constraints: {
    maxTxValueUsd: 100, // max transaction value in USD
    maxDailySpendUsd: 500, // max spend per day
    minBalanceUsd: 10, // keep minimum balance
    allowedProtocols: ['uniswap', 'jupiter', '1inch', 'curve'], // only swap on these
    maxSlippageBps: 500, // 5% slippage tolerance
  },

  // Strategy configuration
  strategy: {
    rebalanceEnabled: true,
    rebalanceThreshold: 0.10, // rebalance if portfolio drift > 10%
    targetAllocation: {
      'USDT': 0.40,
      'USDC': 0.30,
      'ETH': 0.20,
      'SOL': 0.10
    },
    arbitrageEnabled: true,
    arbitrageMinProfitBps: 200, // only execute if >2% profit
  },

  // Price feed
  priceFeeds: {
    coingecko: 'https://api.coingecko.com/api/v3',
    updateIntervalSeconds: 60
  },

  // Logging
  logging: {
    level: 'info', // 'debug', 'info', 'warn', 'error'
    logFile: './logs/agent.log',
    txLogFile: './logs/transactions.json'
  }
};

export default agentConfig;
