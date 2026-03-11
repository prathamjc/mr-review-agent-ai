import { Injectable } from '@nestjs/common';
import { BaseAgent } from './base-agent';

@Injectable()
export class PerformanceAgent extends BaseAgent {
  readonly agentName = 'Performance Analysis Agent';
  readonly systemPrompt = `You are a specialized AI agent that analyzes code changes for performance issues.
Detect:
- Inefficient loops
- Expensive operations inside hot paths
- Memory leaks
- Excessive memory consumption
- Inefficient database queries
- Algorithmic complexity issues

Response format:
{
  "performanceIssues": [
    {
      "file": "string",
      "line": number,
      "issue": "string",
      "impact": "Low | Medium | High"
    }
  ]
}`;
}
