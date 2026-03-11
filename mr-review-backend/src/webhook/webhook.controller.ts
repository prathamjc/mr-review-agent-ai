import { Controller, Post, Body, Headers, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { GithubService } from '../github/github.service';
import { AiService } from '../ai/ai.service';

@ApiTags('webhook')
@Controller('webhook')
export class WebhookController {
  private readonly logger = new Logger(WebhookController.name);

  constructor(
    private readonly githubService: GithubService,
    private readonly aiService: AiService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Handle GitHub pull request webhooks' })
  @ApiResponse({ status: 200, description: 'Webhook processed successfully' })
  @ApiResponse({ status: 500, description: 'Internal server error processing webhook' })
  async handleGithubWebhook(
    @Body() payload: any,
    @Headers('X-GitHub-Event') eventType: string,
  ) {
    this.logger.log(`Received GitHub event: ${eventType}`);

    if (eventType === 'ping') {
      return { msg: 'pong' };
    }

    if (eventType === 'pull_request') {
      const action = payload?.action;
      
      if (['opened', 'synchronize'].includes(action)) {
        const prNumber = payload.pull_request?.number;
        const owner = payload.repository?.owner?.login;
        const repo = payload.repository?.name;

        if (!prNumber || !owner || !repo) {
          throw new HttpException('Invalid PR payload payload', HttpStatus.BAD_REQUEST);
        }

        this.logger.log(`Processing PR #${prNumber} for ${owner}/${repo}`);

        try {
          // 1. Fetch Diff
          const diff = await this.githubService.getPrDiff(owner, repo, prNumber);
          
          // 2. Get AI Review
          const reviewData = await this.aiService.reviewCode(diff);
          
          // 3. Post Comment (Combine summary and markdown)
          const comment = `### AI Review Summary
**Code Quality: ${reviewData.qualityScore}/10** | **QA UI/UX: ${reviewData.uxScore}/10** | **Security: ${reviewData.securityStatus}**

> ${reviewData.summary}

---

${reviewData.reviewMarkdown}`;
          await this.githubService.postPrComment(owner, repo, prNumber, comment);
          
          return { status: 'success', message: `Review posted for PR #${prNumber}` };
        } catch (error) {
          this.logger.error(`Error processing PR: ${error.message}`);
          throw new HttpException(error.message, HttpStatus.INTERNAL_SERVER_ERROR);
        }
      }
    }

    return { status: 'ignored', message: 'Unhandled event or action' };
  }
}
