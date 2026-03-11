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

  async getPrDiff(owner: string, repo: string, prNumber: number, token?: string): Promise<string> {
    const url = `https://api.github.com/repos/${owner}/${repo}/pulls/${prNumber}`;
    try {
      const response = await axios.get(url, { headers: this.getHeaders(token, true) });
      return response.data;
    } catch (error) {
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
