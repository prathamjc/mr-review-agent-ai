async function verify() {
  const baseUrl = 'http://localhost:3001';
  console.log(`Checking backend health at ${baseUrl}/health...`);
  try {
    const res = await fetch(`${baseUrl}/health`);
    const data = await res.json();
    console.log('✅ Health Check Success:', data);
  } catch (e) {
    console.error('❌ Health Check Failed:', e.message);
  }

  console.log('\nTesting Webhook Simulation...');
  const payload = {
    action: 'opened',
    pull_request: { number: 129 },
    repository: {
      name: 'loan-service',
      owner: { login: 'official-nexoraatech' }
    }
  };

  try {
    const res = await fetch(`${baseUrl}/webhook`, {
      method: 'POST',
      headers: {
        'X-GitHub-Event': 'pull_request',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    console.log('✅ Webhook Response:', data);
  } catch (e) {
    console.log('⚠️ Webhook Result (as expected):', e.message);
  }
}

verify();
