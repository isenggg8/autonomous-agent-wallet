import AutonomousAgent from './agent.js';

async function main() {
  const agent = new AutonomousAgent();
  
  try {
    // Initialize agent
    await agent.initialize();
    
    // Print initial status
    console.log('[Main] Agent status:', agent.getStatus());
    
    // Demo mode: 30 seconds then exit
    // (enough to show it's working, doesn't timeout)
    console.log('[Main] Running agent for 30 seconds...');
    agent.run(); // Start async
    
    setTimeout(() => {
      console.log('[Main] Demo complete. Shutting down gracefully...');
      agent.stop();
      console.log('[Main] Final status:', agent.getStatus());
      process.exit(0);
    }, 30000); // 30 seconds
  } catch (error) {
    console.error('[Main] Fatal error:', error.message);
    process.exit(1);
  }
}

main();
