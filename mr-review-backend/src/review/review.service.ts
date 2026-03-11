import { Injectable, Logger, HttpException, HttpStatus, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Review } from './schemas/review.schema';
import { GithubService } from '../github/github.service';
import { GitlabService } from '../gitlab/gitlab.service';
import { AgentCoordinatorService } from '../ai-agents/agent-coordinator.service';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { ReviewQueueService } from './review-queue.service';
import { randomUUID } from 'crypto';

@Injectable()
export class ReviewService {
  private readonly logger = new Logger(ReviewService.name);

  constructor(
    @InjectModel(Review.name) private reviewModel: Model<Review>,
    private readonly githubService: GithubService,
    private readonly gitlabService: GitlabService,
    private readonly agentCoordinator: AgentCoordinatorService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    private readonly queueService: ReviewQueueService,
  ) {}

  async createReview(prUrl: string): Promise<any> {
    this.logger.log(`Creating multi-agent review for: ${prUrl}`);

    try {
      let diff = '';
      let owner = '';
      let repo = '';
      let prNumberStr = '';
      let provider = '';

      const githubMatch = prUrl.match(/github\.com\/([^\/]+)\/([^\/]+)\/pull\/(\d+)/);
      const gitlabMatch = prUrl.match(/gitlab\.com\/([^\/]+(?:(?:%2F|\/)[^\/]+)*)\/-\/merge_requests\/(\d+)/);

      if (githubMatch) {
         provider = 'github';
         [, owner, repo, prNumberStr] = githubMatch;
         diff = await this.githubService.getPrDiff(owner, repo, parseInt(prNumberStr, 10));
      } else if (gitlabMatch) {
         provider = 'gitlab';
         let fullPathRegexMatch = gitlabMatch[1];
         const cleanPath = fullPathRegexMatch.replace(/%2F/g, '/');
         const lastSlashIdx = cleanPath.lastIndexOf('/');
         owner = lastSlashIdx !== -1 ? cleanPath.substring(0, lastSlashIdx) : cleanPath;
         repo = lastSlashIdx !== -1 ? cleanPath.substring(lastSlashIdx + 1) : '';
         prNumberStr = gitlabMatch[2];
         diff = await this.gitlabService.getMrDiff(owner, repo, parseInt(prNumberStr, 10));
      } else {
        throw new HttpException('Invalid PR/MR URL.', HttpStatus.BAD_REQUEST);
      }

      const prNumber = parseInt(prNumberStr, 10);
      if (!diff) throw new HttpException('No diff found.', HttpStatus.BAD_REQUEST);

      // 1. CHECk CACHE
      const cacheKey = `review_${provider}_${owner}_${repo}_${prNumber}`;
      const cachedResult = await this.cacheManager.get(cacheKey);
      if (cachedResult) {
        this.logger.log(`CACHE HIT for ${cacheKey} - returning instantly`);
        return { isCached: true, data: cachedResult };
      }
      
      // 2. CREATE BACKGROUND JOB
      const jobId = randomUUID();
      this.queueService.createJob(jobId, prUrl);

      // 3. START BACKGROUND WORKER asynchronously
      this.queueService.processJobAsync(
        { jobId, prUrl, diff, provider: provider as any, owner, repo, prNumber },
        async (jobData) => {
          // Inner processing logic identical to previous sync method
          const agentReport = await this.agentCoordinator.runFullReview(jobData.diff, jobData.jobId);
          
          let hasConflicts = false;
          if (jobData.provider === 'github') {
            const status = await this.githubService.getPrStatus(jobData.owner, jobData.repo, jobData.prNumber);
            hasConflicts = status.mergeable === false;
          } else if (jobData.provider === 'gitlab') {
            const status = await this.gitlabService.getMrStatus(jobData.owner, jobData.repo, jobData.prNumber);
            hasConflicts = status.hasConflicts;
          }

          const finalResult = {
            prUrl: jobData.prUrl,
            provider: jobData.provider,
            owner: jobData.owner,
            repo: jobData.repo,
            prNumber: jobData.prNumber,
            hasConflicts,
            diff: jobData.diff,
            ...agentReport,
          };

          const savedReview = new this.reviewModel(finalResult);
          const dbResult = await savedReview.save();

          // Save to cache for next time
          await this.cacheManager.set(cacheKey, dbResult);

          return dbResult;
        }
      );

      // 4. RETURN JOB ID INSTANTLY
      return { 
        jobId, 
        status: 'processing', 
        message: 'Review queued in background. Poll /review/status/:jobId for completion.' 
      };

    } catch (error) {
      this.logger.error(`Error in ReviewService: ${error.message}`);
      throw error;
    }
  }

  async findAll(): Promise<Review[]> {
    return this.reviewModel.find().sort({ createdAt: -1 }).exec();
  }

  async postReviewComment(id: string): Promise<any> {
    const review = await this.reviewModel.findById(id).exec();
    if (!review) throw new HttpException('Review not found.', HttpStatus.NOT_FOUND);

    const commentBody = `### AI Merge Request Review\n
**Summary:** ${review.summary || 'N/A'}\n
**Bugs Detected:** ${review.bugsDetected?.length ? review.bugsDetected.join('\n') : 'None'}\n
**Security Issues:** ${review.securityIssues?.length ? review.securityIssues.join('\n') : 'None'}\n
**Quality Feedback:** ${review.qualityFeedback || 'None'}\n
**Performance Analysis:** ${review.performanceAnalysis || 'None'}\n
**Suggested Test Cases:** ${review.suggestedTestCases?.length ? review.suggestedTestCases.join('\n') : 'None'}\n
**Risk Score:** ${review.riskScore}\n
**Recommendation:** ${review.mergeRecommendation}\n
*Generated by AI Merge Request Reviewer*`;

    if (review.provider === 'github') {
      return this.githubService.postPrComment(review.owner, review.repo, review.prNumber, commentBody);
    } else if (review.provider === 'gitlab') {
      return this.gitlabService.postMrComment(review.owner, review.repo, review.prNumber, commentBody);
    } else {
      throw new HttpException('Unknown provider.', HttpStatus.BAD_REQUEST);
    }
  }
}
