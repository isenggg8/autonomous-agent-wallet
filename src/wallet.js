import { ethers } from 'ethers';
import axios from 'axios';
import { agentConfig } from './config.js';

class WalletManager {
  constructor(config) {
    this.config = config;
    this.evmProvider = null;
    this.evmSigner = null;
    this.evmAddress = null;
    this.balances = {};
    this.initialized = false;
  }

  async initialize() {
    console.log('[Wallet] Initializing agent wallet...');
    
    // Initialize EVM wallet
    if (this.config.chains.evm.enabled) {
      await this.initializeEVM();
    }

    // Initialize Solana wallet (stub for now)
    if (this.config.chains.solana.enabled) {
      console.log('[Wallet] Solana support queued (using WDK)');
    }

    this.initialized = true;
    console.log('[Wallet] Initialization complete');
    return this;
  }

  async initializeEVM() {
    try {
      // Use Sepolia testnet as primary
      const network = this.config.chains.evm.networks[0];
      const rpcUrl = this.config.chains.evm.rpcUrls[network];
      
      this.evmProvider = new ethers.JsonRpcProvider(rpcUrl);
      this.evmSigner = new ethers.Wallet(this.config.evmPrivateKey, this.evmProvider);
      this.evmAddress = this.evmSigner.address;
      
      console.log(`[Wallet] EVM wallet initialized: ${this.evmAddress}`);
      
      // Check balance with timeout
      try {
        const balance = await Promise.race([
          this.evmProvider.getBalance(this.evmAddress),
          new Promise((_, reject) => setTimeout(() => reject(new Error('Balance fetch timeout')), 5000))
        ]);
        const balanceEth = ethers.formatEther(balance);
        console.log(`[Wallet] EVM balance: ${balanceEth} ETH`);
        
        this.balances.evm = {
          address: this.evmAddress,
          balanceWei: balance.toString(),
          balanceEth: balanceEth,
          network: network
        };
      } catch (balanceError) {
        console.warn('[Wallet] Could not fetch balance immediately, will retry later:', balanceError.message);
        this.balances.evm = {
          address: this.evmAddress,
          balanceWei: '0',
          balanceEth: '0',
          network: network,
          status: 'balance pending'
        };
      }
    } catch (error) {
      console.error('[Wallet] EVM initialization failed:', error.message);
      throw error;
    }
  }

  getAddress(chain = 'evm') {
    if (chain === 'evm') return this.evmAddress;
    // Add Solana support later
    return null;
  }

  getBalance(chain = 'evm') {
    return this.balances[chain] || null;
  }

  async getTokenBalance(tokenAddress, chain = 'evm') {
    // Stub: fetch ERC20 token balance
    try {
      const abi = ['function balanceOf(address) public view returns (uint256)'];
      const contract = new ethers.Contract(tokenAddress, abi, this.evmProvider);
      const balance = await contract.balanceOf(this.evmAddress);
      return balance.toString();
    } catch (error) {
      console.error(`[Wallet] Failed to get token balance for ${tokenAddress}:`, error.message);
      return '0';
    }
  }

  async sendTransaction(tx) {
    try {
      console.log(`[Wallet] Sending transaction...`);
      const response = await this.evmSigner.sendTransaction(tx);
      console.log(`[Wallet] Transaction sent: ${response.hash}`);
      return response;
    } catch (error) {
      console.error('[Wallet] Transaction failed:', error.message);
      throw error;
    }
  }

  isInitialized() {
    return this.initialized;
  }
}

export default WalletManager;
