import { Module } from '@nestjs/common';
import { ReviewController } from './review.controller';
import { GithubModule } from '../github/github.module';
import { AiModule } from '../ai/ai.module';
import { GitlabModule } from '../gitlab/gitlab.module';

@Module({
  imports: [GithubModule, AiModule, GitlabModule],
  controllers: [ReviewController]
})
export class ReviewModule {}
