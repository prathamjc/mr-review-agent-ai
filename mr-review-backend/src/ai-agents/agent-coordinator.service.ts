import { Injectable, Logger } from '@nestjs/common';
import { AiService } from '../ai/ai.service';
import { AGENT_PROMPTS } from './prompts/agent.prompts';
import { ReviewGateway } from '../review/review.gateway';

@Injectable()
export class AgentCoordinatorService {
  private readonly logger = new Logger(AgentCoordinatorService.name);

  constructor(
    private readonly aiService: AiService,
    private readonly reviewGateway: ReviewGateway
  ) {}

  async runFullReview(diff: string, jobId: string) {
    this.logger.log(`Starting multi-agent review analysis for Job: ${jobId}`);

    // Route Agents Smartly based on diff contents
    const extensions = this.getFileExtensionsFromDiff(diff);
    const hasUiFiles = Array.from(extensions).some(e => ['tsx', 'jsx', 'html', 'css', 'scss', 'vue', 'svelte'].includes(e));
    const hasDependencies = diff.includes('package.json') || diff.includes('yarn.lock') || diff.includes('package-lock.json') || diff.includes('requirements.txt');
    const isOnlyDocs = Array.from(extensions).length > 0 && Array.from(extensions).every(e => ['md', 'txt', 'csv'].includes(e));

    // Helper function to track agent progress via WebSocket or instantly skip
    const executeAgent = async (agentName: string, prompt: string, condition: boolean = true) => {
      if (!condition) {
        this.logger.log(`Skipping ${agentName} agent for job ${jobId} (Routing condition not met)`);
        this.reviewGateway.broadcastAgentProgress(jobId, agentName, 'completed'); // Instantly complete in UI
        return this.getSkippedPayload(agentName);
      }
      this.reviewGateway.broadcastAgentProgress(jobId, agentName, 'started');
      const result = await this.aiService.reviewCode(diff, prompt);
      this.reviewGateway.broadcastAgentProgress(jobId, agentName, 'completed');
      return result;
    };

    // --- PHASE 1: Core Foundation ---
    this.logger.log(`[Job ${jobId}] Starting Phase 1: Core Foundation`);
    const [summary] = await Promise.all([
      executeAgent('Summary', AGENT_PROMPTS.SUMMARY, true),
    ]);

    // --- PHASE 2: Structural Review ---
    this.logger.log(`[Job ${jobId}] Starting Phase 2: Structural Review`);
    const [bugs, style, quality] = await Promise.all([
      executeAgent('BugDetection', AGENT_PROMPTS.BUG_DETECTION, !isOnlyDocs),
      executeAgent('CodeStyle', AGENT_PROMPTS.CODE_STYLE, !isOnlyDocs),
      executeAgent('Quality', AGENT_PROMPTS.QUALITY, !isOnlyDocs),
    ]);

    // --- PHASE 3: Deep Logic Inspection ---
    this.logger.log(`[Job ${jobId}] Starting Phase 3: Deep Logic Inspection`);
    const [security, performance] = await Promise.all([
      executeAgent('Security', AGENT_PROMPTS.SECURITY, !isOnlyDocs),
      executeAgent('Performance', AGENT_PROMPTS.PERFORMANCE, !isOnlyDocs),
    ]);

    // --- PHASE 4: Context & Standards ---
    this.logger.log(`[Job ${jobId}] Starting Phase 4: Context & Standards`);
    const [tests, docs, accessibility, dependency] = await Promise.all([
      executeAgent('TestCases', AGENT_PROMPTS.TEST_CASES, !isOnlyDocs),
      executeAgent('Documentation', AGENT_PROMPTS.DOCUMENTATION, true),
      executeAgent('Accessibility', AGENT_PROMPTS.ACCESSIBILITY, hasUiFiles),
      executeAgent('Dependency', AGENT_PROMPTS.DEPENDENCY, hasDependencies),
    ]);

    // --- PHASE 5: Synthesis ---
    this.logger.log(`[Job ${jobId}] Starting Phase 5: Synthesis (Master Agent)`);
    const reports = JSON.stringify({ summary, bugs, security, style, performance, tests, docs, accessibility, dependency });
    const masterReport = await this.aiService.reviewCode(reports, AGENT_PROMPTS.MASTER_AGGREGATOR);

    // Calculate complex risk score (Simplified for boilerplate)
    const riskScore = this.calculateRiskScore(security, bugs, quality);

    return {
      summary: summary.summary || summary.reviewMarkdown,
      bugsDetected: bugs.bugsDetected || [],
      securityIssues: security.securityIssues || [],
      qualityFeedback: quality.reviewMarkdown || quality.styleIssues || '',
      performanceAnalysis: performance.reviewMarkdown,
      suggestedTestCases: tests.suggestedCases || [],
      codeStyleFeedback: style.styleIssues || style.reviewMarkdown || '',
      documentationFeedback: docs.documentationFeedback || docs.reviewMarkdown || '',
      accessibilityIssues: accessibility.accessibilityIssues || [],
      dependencyAnalysis: dependency.dependencyFeedback || dependency.reviewMarkdown || '',
      masterSummary: masterReport.reviewMarkdown || masterReport.summary || '',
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

  // --- Private Helpers ---

  private getFileExtensionsFromDiff(diff: string): Set<string> {
    const extensions = new Set<string>();
    const regex = /(?:\+\+\+ b\/|--- a\/).*?\.([a-zA-Z0-9]+)$/gm;
    let match;
    while ((match = regex.exec(diff)) !== null) {
      if (match[1]) {
        extensions.add(match[1].toLowerCase());
      }
    }
    return extensions;
  }

  private getSkippedPayload(agentName: string) {
    return {
      reviewMarkdown: `*${agentName} Agent automatically bypassed. No relevant context altered in this payload.*`,
      bugsDetected: [],
      securityIssues: [],
      styleIssues: [],
      suggestedCases: [],
      accessibilityIssues: [],
      dependencyFeedback: '',
      documentationFeedback: '',
      riskLevel: 'Low',
      score: 10
    };
  }
}
