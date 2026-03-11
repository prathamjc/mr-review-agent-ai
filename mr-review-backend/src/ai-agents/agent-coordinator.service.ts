import { Injectable, Logger } from '@nestjs/common';
import { AiService } from '../ai/ai.service';
import { AGENT_PROMPTS } from './prompts/agent.prompts';

@Injectable()
export class AgentCoordinatorService {
  private readonly logger = new Logger(AgentCoordinatorService.name);

  constructor(private readonly aiService: AiService) {}

  async runFullReview(diff: string) {
    this.logger.log('Starting multi-agent review analysis...');

    // Run all agents in parallel
    const [summary, bugs, security, quality, performance, tests] = await Promise.all([
      this.aiService.reviewCode(diff, AGENT_PROMPTS.SUMMARY),
      this.aiService.reviewCode(diff, AGENT_PROMPTS.BUG_DETECTION),
      this.aiService.reviewCode(diff, AGENT_PROMPTS.SECURITY),
      this.aiService.reviewCode(diff, AGENT_PROMPTS.QUALITY),
      this.aiService.reviewCode(diff, AGENT_PROMPTS.PERFORMANCE),
      this.aiService.reviewCode(diff, AGENT_PROMPTS.TEST_CASES),
    ]);

    // Calculate complex risk score (Simplified for boilerplate)
    const riskScore = this.calculateRiskScore(security, bugs, quality);

    return {
      summary: summary.summary || summary.reviewMarkdown,
      bugsDetected: bugs.bugsDetected || [],
      securityIssues: security.securityIssues || [],
      qualityFeedback: quality.reviewMarkdown,
      performanceAnalysis: performance.reviewMarkdown,
      suggestedTestCases: tests.suggestedCases || [],
      riskScore,
      mergeRecommendation: riskScore > 7 ? 'NEEDS_CHANGES' : 'APPROVE',
      confidenceScore: 9, // Example
    };
  }

  private calculateRiskScore(security: any, bugs: any, quality: any): number {
    let score = 0;
    if (security.riskLevel === 'High') score += 5;
    if (bugs.bugsDetected?.length > 3) score += 3;
    if (quality.score < 5) score += 2;
    return Math.min(score, 10);
  }
}
