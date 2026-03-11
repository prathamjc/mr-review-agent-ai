import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

export interface ReviewResponse {
  _id: string;
  prUrl: string;
  provider: string;
  owner: string;
  repo: string;
  prNumber: number;
  hasConflicts: boolean;
  
  // V2 Analysis Fields
  summary: string;
  bugsDetected: string[];
  securityIssues: string[];
  qualityFeedback: string;
  performanceAnalysis: string;
  suggestedTestCases: string[];
  riskScore: number;
  mergeRecommendation: string;
  confidenceScore: number;
  
  diff: string;
  createdAt: string;
}

export const reviewService = {
  async getHistory(): Promise<ReviewResponse[]> {
    const response = await axios.get(`${API_BASE_URL}/review/history`);
    return response.data;
  },

  async triggerManualReview(prUrl: string): Promise<ReviewResponse> {
    const response = await axios.post(`${API_BASE_URL}/review/manual`, { prUrl });
    return response.data;
  },
};
