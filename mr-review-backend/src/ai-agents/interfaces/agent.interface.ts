export interface AgentResponse {
  agentName: string;
  result: string; // Markdown formatted report
  confidenceScore: number; // 0-10
}

export interface SummaryAgentResponse extends AgentResponse {
  summary: string;
}

export interface BugAgentResponse extends AgentResponse {
  bugsDetected: string[];
}

export interface SecurityAgentResponse extends AgentResponse {
  securityIssues: string[];
  riskLevel: 'Low' | 'Medium' | 'High';
}

export interface QualityAgentResponse extends AgentResponse {
  score: number;
  feedback: string[];
}

export interface PerformanceAgentResponse extends AgentResponse {
  insights: string[];
}

export interface TestGeneratorResponse extends AgentResponse {
  suggestedCases: string[];
}
