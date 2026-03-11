import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class GitlabService {
  private readonly logger = new Logger(GitlabService.name);
  private readonly token: string;

  constructor(private configService: ConfigService) {
    this.token = this.configService.get<string>('GITLAB_TOKEN') || '';
  }

  getHeaders() {
    const headers: any = {};
    if (this.token) {
      headers['PRIVATE-TOKEN'] = this.token;
    }
    return headers;
  }

  async getMrStatus(owner: string, repo: string, mrIid: number): Promise<{ hasConflicts: boolean }> {
    const encodedProjectId = encodeURIComponent(`${owner}/${repo}`);
    const url = `https://gitlab.com/api/v4/projects/${encodedProjectId}/merge_requests/${mrIid}`;
    
    try {
      const response = await axios.get(url, { headers: this.getHeaders() });
      // GitLab's 'has_conflicts' field
      return {
        hasConflicts: response.data.has_conflicts === true,
      };
    } catch (error) {
      this.logger.error(`Failed to fetch GitLab MR status: ${error.message}`);
      throw error;
    }
  }

  async getMrDiff(projectId: string, _repo: string, mrIid: number): Promise<string> { // Updated signature
    const encodedId = encodeURIComponent(projectId); // Updated variable name and content
    const url = `https://gitlab.com/api/v4/projects/${encodedId}/merge_requests/${mrIid}/changes`; // Updated URL and endpoint
    
    try {
      const response = await axios.get(url, { headers: this.getHeaders() }); // Using existing getHeaders()
      
      const changes = response.data.changes;
      if (!changes || !Array.isArray(changes)) {
         return '';
      }
      let diffString = changes.map((c: any) => c.diff).join('\n');
      
      // Protect AI Context Window and Node V8 Memory
      const MAX_DIFF_LENGTH = 50000;
      if (diffString.length > MAX_DIFF_LENGTH) {
         this.logger.warn(`Diff size (${diffString.length}) exceeded limit. Truncating MR #${mrIid}`);
         diffString = diffString.substring(0, MAX_DIFF_LENGTH) + '\n\n...[DIFF TRUNCATED TO PREVENT MEMORY OVERFLOW]';
      }

      return diffString;
    } catch (error) {
      this.logger.error(`Failed to fetch GitLab MR diff: ${error.message}`);
      throw error;
    }
  }

  async postMrComment(owner: string, repo: string, mrIid: number, body: string): Promise<any> {
    const encodedProjectId = encodeURIComponent(`${owner}/${repo}`);
    const url = `https://gitlab.com/api/v4/projects/${encodedProjectId}/merge_requests/${mrIid}/notes`;
    
    try {
      const response = await axios.post(
        url,
        { body },
        { headers: this.getHeaders() },
      );
      this.logger.log(`Posted comment to MR !${mrIid} on GitLab ${owner}/${repo}`);
      return response.data;
    } catch (error) {
      this.logger.error(`Failed to post comment to GitLab: ${error.message}`);
      throw error;
    }
  }
}
