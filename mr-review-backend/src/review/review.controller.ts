import { Controller, Get, Post, Body, Param, Logger } from '@nestjs/common';
import { ReviewService } from './review.service';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Review } from './schemas/review.schema';

@Controller('review')
export class ReviewController {
  private readonly logger = new Logger(ReviewController.name);

  constructor(
    private readonly reviewService: ReviewService,
    @InjectModel(Review.name) private reviewModel: Model<Review>,
  ) {}

  @Post('manual')
  async analyzePr(@Body() body: { prUrl: string }) {
    const { prUrl } = body;
    this.logger.log(`Analysis requested for: ${prUrl}`);
    return this.reviewService.createReview(prUrl);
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
}
