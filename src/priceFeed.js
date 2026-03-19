import axios from 'axios';
import { agentConfig } from './config.js';

class PriceFeed {
  constructor() {
    this.baseUrl = agentConfig.priceFeeds.coingecko;
    this.priceCache = {};
    this.lastUpdate = 0;
  }

  async fetchPrices() {
    try {
      const ids = ['ethereum', 'solana', 'tether', 'usd-coin'];
      const url = `${this.baseUrl}/simple/price?ids=${ids.join(',')}&vs_currencies=usd`;
      
      const response = await axios.get(url);
      this.priceCache = {
        ETH: response.data.ethereum?.usd || 0,
        SOL: response.data.solana?.usd || 0,
        USDT: response.data.tether?.usd || 1,
        USDC: response.data['usd-coin']?.usd || 1,
        timestamp: Date.now()
      };
      
      this.lastUpdate = Date.now();
      console.log('[PriceFeed] Prices updated:', this.priceCache);
      return this.priceCache;
    } catch (error) {
      console.error('[PriceFeed] Failed to fetch prices:', error.message);
      return this.priceCache; // return cached if fetch fails
    }
  }

  getPrice(asset) {
    return this.priceCache[asset.toUpperCase()] || 0;
  }

  getPrices() {
    return this.priceCache;
  }

  isCacheStale(seconds = agentConfig.priceFeeds.updateIntervalSeconds) {
    return Date.now() - this.lastUpdate > seconds * 1000;
  }
}

export default PriceFeed;
