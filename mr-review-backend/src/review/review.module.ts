import { Module } from '@nestjs/common';
import { GitlabModule } from '../gitlab/gitlab.module';
import { AuthModule } from '../auth/auth.module';
import { ThrottlerModule } from '@nestjs/throttler';
import { MongooseModule } from '@nestjs/mongoose';
import { Review, ReviewSchema } from './schemas/review.schema';
import { ReviewService } from './review.service';
import { ReviewController } from './review.controller';
import { GithubModule } from '../github/github.module';
import { AiModule } from '../ai/ai.module';
import { AgentCoordinatorService } from '../ai-agents/agent-coordinator.service';
import { ReviewQueueService } from './review-queue.service';
import { ReviewGateway } from './review.gateway';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Review.name, schema: ReviewSchema },
    ]),
    GithubModule, 
    AiModule, 
    GitlabModule,
    AuthModule,
    ThrottlerModule,
  ],
  controllers: [ReviewController],
  providers: [ReviewService, AgentCoordinatorService, ReviewQueueService, ReviewGateway],
  exports: [ReviewService, AgentCoordinatorService]
})
export class ReviewModule {}
