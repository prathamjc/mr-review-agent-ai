import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class GithubService {
  private readonly logger = new Logger(GithubService.name);
  private readonly token: string;

  constructor(private configService: ConfigService) {
    this.token = this.configService.get<string>('GITHUB_TOKEN') || '';
  }

  getHeaders(token?: string, isDiff = false) {
    const useToken = token || this.token;
    return {
      Authorization: `token ${useToken}`,
      Accept: isDiff ? 'application/vnd.github.v3.diff' : 'application/vnd.github.v3+json',
    };
  }

  async getPrDiff(owner: string, repo: string, prNumber: number): Promise<string> { // Removed token parameter
    const url = `https://api.github.com/repos/${owner}/${repo}/pulls/${prNumber}`;
    try {
      const response = await axios.get(url, { headers: this.getHeaders(undefined, true) });

      // Protect AI Context Window and Node V8 Memory
      const MAX_DIFF_LENGTH = 50000;
      let diffString = response.data as unknown as string;

      if (diffString.length > MAX_DIFF_LENGTH) {
        this.logger.warn(`Diff size (${diffString.length}) exceeded limit. Truncating PR #${prNumber}`);
        diffString = diffString.substring(0, MAX_DIFF_LENGTH) + '\n\n...[DIFF TRUNCATED TO PREVENT MEMORY OVERFLOW]';
      }

      return diffString;
    } catch (error: any) {
      if (error.response?.status === 403 || error.response?.status === 429) { // Octokit error handling
        this.logger.error(`GitHub API rate limit exceeded when fetching PR diff: ${error.message}`);
        throw new Error('GitHub API rate limit exceeded. Please try again later or provide an authenticated token.');
      }
      if (error.response?.status === 404) {
        throw new Error(`Pull Request not found at ${owner}/${repo}#${prNumber}. Please check the URL.`);
      }
      this.logger.error(`Failed to fetch PR diff: ${error.message}`);
      throw error;
    }
  }

  async getPrFullDetails(owner: string, repo: string, prNumber: number, token?: string): Promise<any> {
    const url = `https://api.github.com/repos/${owner}/${repo}/pulls/${prNumber}`;
    try {
      const response = await axios.get(url, { headers: this.getHeaders(token) });
      return response.data;
    } catch (error) {
      if (error.response?.status === 403 || error.response?.status === 429) {
        this.logger.error(`GitHub API rate limit exceeded when fetching PR details: ${error.message}`);
        throw new Error('GitHub API rate limit exceeded. Please try again later.');
      }
      if (error.response?.status === 404) {
        throw new Error(`Pull Request not found at ${owner}/${repo}#${prNumber}.`);
      }
      this.logger.error(`Failed to fetch PR details: ${error.message}`);
      throw error;
    }
  }

  async postPrComment(owner: string, repo: string, prNumber: number, body: string): Promise<any> {
    const url = `https://api.github.com/repos/${owner}/${repo}/issues/${prNumber}/comments`;
    try {
      const response = await axios.post(
        url,
        { body },
        { headers: this.getHeaders() },
      );
      this.logger.log(`Posted comment to PR #${prNumber} on ${owner}/${repo}`);
      return response.data;
    } catch (error) {
      this.logger.error(`Failed to post comment: ${error.message}`);
      throw error;
    }
  }

  async getPrStatus(owner: string, repo: string, prNumber: number, token?: string): Promise<any> {
    const url = `https://api.github.com/repos/${owner}/${repo}/pulls/${prNumber}`;
    try {
      const response = await axios.get(url, { headers: this.getHeaders(token) });
      return { 
        mergeable: response.data.mergeable, 
        mergeable_state: response.data.mergeable_state,
        additions: response.data.additions,
        deletions: response.data.deletions,
      };
    } catch (error) {
      this.logger.error(`Failed to fetch PR status: ${error.message}`);
      throw error;
    }
  }
}
