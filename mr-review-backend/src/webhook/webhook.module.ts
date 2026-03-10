import { Module } from '@nestjs/common';
import { WebhookController } from './webhook.controller';
import { GithubModule } from '../github/github.module';
import { AiModule } from '../ai/ai.module';

@Module({
  imports: [GithubModule, AiModule],
  controllers: [WebhookController]
})
export class WebhookModule {}
