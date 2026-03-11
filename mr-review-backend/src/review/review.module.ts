import { Module } from '@nestjs/common';
import { GitlabModule } from '../gitlab/gitlab.module';
import { MongooseModule } from '@nestjs/mongoose';
import { Review, ReviewSchema } from './schemas/review.schema';
import { ReviewService } from './review.service';
import { ReviewController } from './review.controller';
import { GithubModule } from '../github/github.module';
import { AiModule } from '../ai/ai.module';
import { AgentCoordinatorService } from '../ai-agents/agent-coordinator.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Review.name, schema: ReviewSchema },
    ]),
    GithubModule, 
    AiModule, 
    GitlabModule
  ],
  controllers: [ReviewController],
  providers: [ReviewService, AgentCoordinatorService],
  exports: [ReviewService]
})
export class ReviewModule {}
