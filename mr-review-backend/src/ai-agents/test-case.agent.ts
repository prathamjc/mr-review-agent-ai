import { Injectable } from '@nestjs/common';
import { BaseAgent } from './base-agent';

@Injectable()
export class TestCaseAgent extends BaseAgent {
  readonly agentName = 'Test Case Generator Agent';
  readonly systemPrompt = `You are a specialized AI agent that generates test cases for code changes.
Generate test cases including:
- Positive cases (standard usage)
- Negative cases (error conditions)
- Edge cases
- Performance tests (if applicable)

Response format:
{
  "testCases": [
    {
      "description": "string",
      "type": "Positive | Negative | Edge | Performance"
    }
  ]
}`;
}
