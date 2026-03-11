import { Injectable } from '@nestjs/common';
import { BaseAgent } from './base-agent';

@Injectable()
export class SummaryAgent extends BaseAgent {
  readonly agentName = 'Summary Agent';
  readonly systemPrompt = `You are a specialized AI agent that summarizes code changes in a pull request.
Explain the pull request in natural language. Focus on the "what" and "why" of the changes.
Keep it concise but informative.

Response format:
{
  "summary": "string"
}`;
}
