import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Review } from './schemas/review.schema';
import { GithubService } from '../github/github.service';
import { GitlabService } from '../gitlab/gitlab.service';
import { AgentCoordinatorService } from '../ai-agents/agent-coordinator.service';

@Injectable()
export class ReviewService {
  private readonly logger = new Logger(ReviewService.name);

  constructor(
    @InjectModel(Review.name) private reviewModel: Model<Review>,
    private readonly githubService: GithubService,
    private readonly gitlabService: GitlabService,
    private readonly agentCoordinator: AgentCoordinatorService,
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
      
      // RUN MULTI-AGENT REVIEW
      const agentReport = await this.agentCoordinator.runFullReview(diff);
      
      let hasConflicts = false;
      if (provider === 'github') {
        const status = await this.githubService.getPrStatus(owner, repo, prNumber);
        hasConflicts = status.mergeable === false;
      } else if (provider === 'gitlab') {
        const status = await this.gitlabService.getMrStatus(owner, repo, prNumber);
        hasConflicts = status.hasConflicts;
      }

      // Legacy support + new data
      const finalResult = {
        prUrl,
        provider,
        owner,
        repo,
        prNumber,
        hasConflicts,
        diff,
        ...agentReport,
      };

      const savedReview = new this.reviewModel(finalResult);
      return await savedReview.save();

    } catch (error) {
      this.logger.error(`Error in ReviewService: ${error.message}`);
      throw error;
    }
  }

  async findAll(): Promise<Review[]> {
    return this.reviewModel.find().sort({ createdAt: -1 }).exec();
  }
}
