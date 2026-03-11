import { Module } from '@nestjs/common';
import { WebhookController } from './webhook.controller';
import { GithubModule } from '../github/github.module';
import { AiModule } from '../ai/ai.module';
import { ReviewModule } from '../review/review.module';

@Module({
  imports: [GithubModule, AiModule, ReviewModule],
  controllers: [WebhookController]
})
export class WebhookModule {}
