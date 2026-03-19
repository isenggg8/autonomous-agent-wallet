// Agent Configuration
// This is where you define wallet seeds, chains, constraints, and strategies

export const agentConfig = {
  // Wallet private key (EVM)
  // Format: 32-byte hex string (without 0x prefix for security in logs)
  evmPrivateKey: '0x117889e996f45103424d38a5216112ee8565e647ab8edeb71538fd3235d82e24',

  // Supported chains
  chains: {
    evm: {
      enabled: true,
      networks: ['sepolia', 'polygon-mumbai'], // testnet
      rpcUrls: {
        'sepolia': 'https://rpc.sepolia.org',
        'polygon-mumbai': 'https://rpc-mumbai.maticvigil.com'
      }
    },
    solana: {
      enabled: true,
      network: 'devnet', // testnet
      rpcUrl: 'https://api.devnet.solana.com'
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
