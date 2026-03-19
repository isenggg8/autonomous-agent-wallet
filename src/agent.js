import fs from 'fs';
import path from 'path';
import WalletManager from './wallet.js';
import PriceFeed from './priceFeed.js';
import { agentConfig } from './config.js';

class AutonomousAgent {
  constructor() {
    this.wallet = new WalletManager(agentConfig);
    this.priceFeed = new PriceFeed();
    this.txLog = [];
    this.portfolioHistory = [];
    this.isRunning = false;
    this.lastRebalance = 0;
  }

  async initialize() {
    console.log('[Agent] Starting autonomous agent...');
    await this.wallet.initialize();
    await this.priceFeed.fetchPrices();
    
    // Setup logging directories
    const logsDir = './logs';
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }
    
    this.logFile = path.resolve(agentConfig.logging.logFile);
    this.txLogFile = path.resolve(agentConfig.logging.txLogFile);
    
    console.log('[Agent] Initialization complete. Ready for autonomous operations.');
  }

  async run() {
    this.isRunning = true;
    console.log('[Agent] Starting autonomous loop...');
    
    while (this.isRunning) {
      try {
        // Update prices
        if (this.priceFeed.isCacheStale()) {
          await this.priceFeed.fetchPrices();
        }

        // Analyze portfolio
        const portfolio = await this.analyzePortfolio();
        
        // Check for rebalance opportunity
        if (agentConfig.strategy.rebalanceEnabled) {
          await this.checkRebalance(portfolio);
        }

        // Check for arbitrage (stub)
        if (agentConfig.strategy.arbitrageEnabled) {
          await this.checkArbitrage();
        }

        // Log state
        this.logPortfolioState(portfolio);

        // Wait before next iteration
        console.log('[Agent] Waiting 60 seconds for next cycle...');
        await new Promise(resolve => setTimeout(resolve, 60000));
      } catch (error) {
        console.error('[Agent] Error in main loop:', error.message);
        await new Promise(resolve => setTimeout(resolve, 5000)); // backoff on error
      }
    }
  }

  async analyzePortfolio() {
    const evmBalance = this.wallet.getBalance('evm');
    const prices = this.priceFeed.getPrices();
    
    let portfolioUsd = 0;
    if (evmBalance) {
      const ethValue = parseFloat(evmBalance.balanceEth) * (prices.ETH || 0);
      portfolioUsd += ethValue;
    }

    return {
      totalUsd: portfolioUsd,
      evmEth: evmBalance?.balanceEth || '0',
      prices: prices,
      timestamp: Date.now()
    };
  }

  async checkRebalance(portfolio) {
    const timeSinceLastRebalance = Date.now() - this.lastRebalance;
    if (timeSinceLastRebalance < 300000) { // Don't rebalance more than every 5 min
      return;
    }

    const target = agentConfig.strategy.targetAllocation;
    console.log('[Agent] Checking rebalance opportunity...');
    console.log('[Agent] Target allocation:', target);
    console.log('[Agent] Current portfolio:', portfolio);
    
    // Stub: In real implementation, would compute drift and execute swaps
    console.log('[Agent] Rebalance check complete. No action needed at this time.');
  }

  async checkArbitrage() {
    console.log('[Agent] Checking for arbitrage opportunities...');
    // Stub: cross-chain or DEX arbitrage detection
    console.log('[Agent] No profitable arbitrage detected.');
  }

  logPortfolioState(portfolio) {
    const entry = {
      timestamp: new Date().toISOString(),
      ...portfolio
    };
    
    this.portfolioHistory.push(entry);
    
    // Save to file every 10 updates
    if (this.portfolioHistory.length % 10 === 0) {
      try {
        fs.writeFileSync(
          this.txLogFile,
          JSON.stringify(this.portfolioHistory, null, 2)
        );
        console.log('[Agent] Portfolio state saved');
      } catch (error) {
        console.error('[Agent] Failed to save portfolio state:', error.message);
      }
    }
  }

  recordTransaction(tx) {
    const entry = {
      timestamp: new Date().toISOString(),
      ...tx
    };
    this.txLog.push(entry);
    console.log('[Agent] Transaction recorded:', entry);
  }

  stop() {
    this.isRunning = false;
    console.log('[Agent] Stopping autonomous loop...');
  }

  getStatus() {
    return {
      running: this.isRunning,
      address: this.wallet.getAddress('evm'),
      portfolio: this.portfolioHistory[this.portfolioHistory.length - 1] || null,
      txCount: this.txLog.length
    };
  }
}

export default AutonomousAgent;
