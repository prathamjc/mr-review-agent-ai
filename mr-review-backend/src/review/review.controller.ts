import { Controller, Post, Body, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { GithubService } from '../github/github.service';
import { GitlabService } from '../gitlab/gitlab.service';
import { AiService } from '../ai/ai.service';

class ManualReviewDto {
  prUrl: string;
}

@ApiTags('review')
@Controller('review')
export class ReviewController {
  private readonly logger = new Logger(ReviewController.name);

  constructor(
    private readonly githubService: GithubService,
    private readonly gitlabService: GitlabService,
    private readonly aiService: AiService,
  ) {}

  @Post('manual')
  @ApiOperation({ summary: 'Manually trigger a PR/MR review by URL' })
  @ApiResponse({ status: 200, description: 'Review generated successfully' })
  async manualReview(@Body() payload: ManualReviewDto) {
    this.logger.log(`Manual review requested for: ${payload.prUrl}`);

    try {
      let diff = '';
      let owner = '';
      let repo = '';
      let prNumberStr = '';
      let provider = '';

      // Check if GitHub
      const githubRegex = /github\.com\/([^\/]+)\/([^\/]+)\/pull\/(\d+)/;
      const githubMatch = payload.prUrl.match(githubRegex);

      // Check if GitLab
      const gitlabRegex = /gitlab\.com\/([^\/]+(?:(?:%2F|\/)[^\/]+)*)\/-\/merge_requests\/(\d+)/;
      const gitlabMatch = payload.prUrl.match(gitlabRegex);

      if (githubMatch) {
         provider = 'github';
         [, owner, repo, prNumberStr] = githubMatch;
         const prNumber = parseInt(prNumberStr, 10);
         diff = await this.githubService.getPrDiff(owner, repo, prNumber);
      } else if (gitlabMatch) {
         provider = 'gitlab';
         let fullPathRegexMatch = gitlabMatch[1];
         // Split out owner and repo from the full path, though GitLab uses the full path as project ID.
         // We'll pass the whole thing as 'owner' and keep 'repo' empty or just pass them as combined.
         // Since GitlabService expects owner and repo, let's split by the last slash.
         const cleanPath = fullPathRegexMatch.replace(/%2F/g, '/');
         const lastSlashIdx = cleanPath.lastIndexOf('/');
         if (lastSlashIdx !== -1) {
             owner = cleanPath.substring(0, lastSlashIdx);
             repo = cleanPath.substring(lastSlashIdx + 1);
         } else {
             owner = cleanPath;
             repo = '';
         }
         prNumberStr = gitlabMatch[2];
         const prNumber = parseInt(prNumberStr, 10);
         diff = await this.gitlabService.getMrDiff(owner, repo, prNumber);
      } else {
        throw new HttpException('Invalid PR/MR URL. Format should be https://github.com/owner/repo/pull/123 or https://gitlab.com/owner/repo/-/merge_requests/123', HttpStatus.BAD_REQUEST);
      }

      const prNumber = parseInt(prNumberStr, 10);

      if (!diff) {
        throw new HttpException('No diff found or failed to fetch diff.', HttpStatus.BAD_REQUEST);
      }
      
      // Get AI Review
      const reviewData = await this.aiService.reviewCode(diff);
      
      // Optionally we could auto-post to GitLab/GitHub, but for manual UI we just return it.
      
      return { 
        status: 'success', 
        provider,
        owner, 
        repo, 
        prNumber, 
        ...reviewData
      };

    } catch (error) {
      this.logger.error(`Error processing manual PR/MR: ${error.message}`);
      throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
