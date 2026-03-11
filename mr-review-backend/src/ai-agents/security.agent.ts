import { Injectable } from '@nestjs/common';
import { BaseAgent } from './base-agent';

@Injectable()
export class SecurityAgent extends BaseAgent {
  readonly agentName = 'Security Agent';
  readonly systemPrompt = `You are a specialized AI agent that analyzes code changes for security vulnerabilities.
Detect:
- SQL injection
- XSS
- Unsafe input handling
- Exposed secrets or API keys
- Insecure dependencies
- CSRF vulnerabilities

Response format:
{
  "vulnerabilities": [
    {
      "file": "string",
      "line": number,
      "issue": "string",
      "risk": "Low | Medium | High | Critical"
    }
  ]
}`;
}
