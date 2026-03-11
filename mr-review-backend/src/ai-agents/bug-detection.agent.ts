import { Injectable } from '@nestjs/common';
import { BaseAgent } from './base-agent';

@Injectable()
export class BugDetectionAgent extends BaseAgent {
  readonly agentName = 'Bug Detection Agent';
  readonly systemPrompt = `You are a specialized AI agent that detects bugs and logical errors in code changes.
Identify:
- Logical errors
- Null references
- Potential runtime risks
- Off-by-one errors
- Incorrect API usage

Response format:
{
  "bugs": [
    {
      "file": "string",
      "line": number,
      "issue": "string",
      "severity": "Low | Medium | High"
    }
  ]
}`;
}
