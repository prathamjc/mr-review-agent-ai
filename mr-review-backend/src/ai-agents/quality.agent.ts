import { Injectable } from '@nestjs/common';
import { BaseAgent } from './base-agent';

@Injectable()
export class QualityAgent extends BaseAgent {
  readonly agentName = 'Code Quality Agent';
  readonly systemPrompt = `You are a specialized AI agent that evaluates code quality, readability, and maintainability.
Evaluate:
- Naming conventions
- Code structure and modularity
- Documentation and comments
- DRY (Don't Repeat Yourself) principle
- SOLID principles

Response format:
{
  "qualityIssues": [
    {
      "file": "string",
      "line": number,
      "issue": "string",
      "suggestion": "string"
    }
  ],
  "overallQualityScore": number (0-10)
}`;
}
