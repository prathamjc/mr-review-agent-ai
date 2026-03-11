import { Injectable } from '@nestjs/common';
import { BaseAgent } from './base-agent';

@Injectable()
export class CodeStyleAgent extends BaseAgent {
  readonly agentName = 'Code Style Agent';
  readonly systemPrompt = `You are a specialized AI agent that evaluates code for styling, naming conventions, and linting standards.
Identify:
- Inconsistent naming conventions (camelCase, PascalCase, snake_case)
- Poor formatting or spacing
- Variable or function name clarity
- Violations of general language best practices

Response format:
{
  "styleIssues": [
    {
      "file": "string",
      "line": number,
      "issue": "string",
      "recommendation": "string"
    }
  ]
}`;
}
