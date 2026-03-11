import { Controller, Get, Post, Body, Param, Logger, UseGuards } from '@nestjs/common';
import { ReviewService } from './review.service';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Review } from './schemas/review.schema';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ThrottlerGuard } from '@nestjs/throttler';
import { ReviewRequestDto } from './dto/review-request.dto';
import { ReviewQueueService } from './review-queue.service';

@Controller('review')
export class ReviewController {
  private readonly logger = new Logger(ReviewController.name);

  constructor(
    private readonly reviewService: ReviewService,
    @InjectModel(Review.name) private reviewModel: Model<Review>,
    private readonly queueService: ReviewQueueService,
  ) {}

  @Post('manual')
  @UseGuards(JwtAuthGuard, ThrottlerGuard)
  async analyzePr(@Body() body: ReviewRequestDto) {
    const { prUrl } = body;
    this.logger.log(`Analysis requested for: ${prUrl}`);
    return this.reviewService.createReview(prUrl);
  }

  @Get('status/:jobId')
  @UseGuards(JwtAuthGuard)
  async getJobStatus(@Param('jobId') jobId: string) {
    const job = this.queueService.getJob(jobId);
    if (!job) {
      return { status: 'not_found' };
    }
    // Return lightweight status payload to prevent giant polling responses
    return {
      status: job.status,
      prUrl: job.prUrl,
      error: job.error,
      resultId: job.result?._id // Provide the final Mongodb ID upon completion
    };
  }

  @Get('history')
  async getHistory() {
    return this.reviewModel.find().sort({ createdAt: -1 }).limit(20).exec();
  }

  @Get(':id')
  async getReport(@Param('id') id: string) {
    return this.reviewModel.findById(id).exec();
  }

  @Post(':id/chat')
  async chatAboutPr(@Param('id') id: string, @Body() body: { message: string }) {
    // Basic chat scaffolding - will be enhanced in Phase 3
    const report = await this.reviewModel.findById(id).exec();
    if (!report) throw new Error('Report not found');

    return { reply: "I'm still learning how to chat! But I saw your PR and the risk score is " + report.riskScore };
  }

  @Post(':id/comment')
  async postComment(@Param('id') id: string) {
    this.logger.log(`Posting review comment for report ${id}`);
    return this.reviewService.postReviewComment(id);
  }
}
