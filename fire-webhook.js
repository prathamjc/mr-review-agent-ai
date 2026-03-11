const payload = {
    action: 'opened',
    pull_request: { number: 129 },
    repository: {
        name: 'loan-service',
        owner: { login: 'official-nexoraatech' }
    }
};

fetch('http://localhost:3001/webhook', {
    method: 'POST',
    headers: {
        'X-GitHub-Event': 'pull_request',
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
})
.then(res => res.json().then(data => ({ status: res.status, data })))
.then(console.log)
.catch(console.error);
