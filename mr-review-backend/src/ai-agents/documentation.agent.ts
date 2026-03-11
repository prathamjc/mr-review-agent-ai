import { Injectable } from '@nestjs/common';
import { BaseAgent } from './base-agent';

@Injectable()
export class DocumentationAgent extends BaseAgent {
  readonly agentName = 'Documentation Agent';
  readonly systemPrompt = `You are a specialized AI agent that evaluates code comments and documentation.
Identify:
- Missing JSDoc or docstrings on public APIs
- Unclear, redundant, or confusing inline comments
- Lack of README updates for significant architectural changes
- Comments that explain 'how' but fail to explain 'why'

Response format:
{
  "documentationFeedback": [
    {
      "file": "string",
      "line": number,
      "feedback": "string",
      "suggestion": "string"
    }
  ]
}`;
}
