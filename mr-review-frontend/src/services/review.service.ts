import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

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
  codeStyleFeedback: string;
  documentationFeedback: string;
  accessibilityIssues: string[];
  dependencyAnalysis: string;
  masterSummary?: string;
  riskScore: number;
  mergeRecommendation: string;
  confidenceScore: number;
  
  diff: string;
  createdAt: string;
}

export const reviewService = {
  async getHistory(): Promise<ReviewResponse[]> {
    const token = localStorage.getItem('gh_token');
    const response = await axios.get(`${API_BASE_URL}/review/history`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
  },

  async triggerManualReview(prUrl: string): Promise<{ jobId: string, status: string, message: string }> {
    const token = localStorage.getItem('gh_token');
    try {
      const response = await axios.post(`${API_BASE_URL}/review/manual`, { prUrl }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.message) {
        throw new Error(error.response.data.message);
      }
      throw new Error(error.message || 'Failed to trigger review');
    }
  },

  async pollReviewStatus(jobId: string): Promise<{ status: string; resultId?: string; error?: string }> {
    const token = localStorage.getItem('gh_token');
    try {
      const response = await axios.get(`${API_BASE_URL}/review/status/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return response.data;
    } catch (error: any) {
      throw new Error(error.message || 'Failed to check status');
    }
  },
};
