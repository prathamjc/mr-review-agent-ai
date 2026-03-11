import { Injectable } from '@nestjs/common';

export interface AgentResponse {
  agentName: string;
  content: any;
}

@Injectable()
export abstract class BaseAgent {
  abstract readonly agentName: string;
  abstract readonly systemPrompt: string;

  constructor() {}

  protected formatPrompt(diff: string): string {
    return `${this.systemPrompt}\n\nCode Diff:\n\n${diff}`;
  }
}
