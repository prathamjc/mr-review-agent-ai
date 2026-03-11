const axios = require('axios');

async function simulateWebhook() {
  const payload = {
    action: 'opened',
    pull_request: {
      number: 1, // Let's try PR #1
    },
    repository: {
      name: 'mr-review-agent-ai',
      owner: {
        login: 'prathamjc'
      }
    }
  };

  try {
    console.log('🚀 Sending simulated GitHub Webhook to localhost:3001...');
    const response = await axios.post('http://localhost:3001/webhook', payload, {
      headers: {
        'X-GitHub-Event': 'pull_request',
        'Content-Type': 'application/json'
      }
    });
    console.log('✅ Webhook accepted:', response.data);
  } catch (error) {
    console.error('❌ Webhook failed:', error.response?.data || error.message);
  }
}

simulateWebhook();
