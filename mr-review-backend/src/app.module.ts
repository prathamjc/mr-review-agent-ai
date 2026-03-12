import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GithubModule } from './github/github.module';
import { AiModule } from './ai/ai.module';
import { WebhookController } from './webhook/webhook.controller';
import { ReviewModule } from './review/review.module';
import { GitlabModule } from './gitlab/gitlab.module';
import { MongooseModule } from '@nestjs/mongoose';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { ThrottlerModule } from '@nestjs/throttler';
import { CacheModule } from '@nestjs/cache-manager';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { HealthController } from './health/health.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, 
    }),
    MongooseModule.forRoot('mongodb://localhost:27017/mr-review'),
    DatabaseModule,
    GithubModule,
    AiModule,
    ReviewModule,
    GitlabModule,
    AuthModule,
    ThrottlerModule.forRoot([{
        ttl: 60000,
        limit: 10,
    }]),
    CacheModule.register({ isGlobal: true, ttl: 3600000 }), // 1 hour cache
    EventEmitterModule.forRoot(),
  ],
  controllers: [AppController, WebhookController, HealthController],
  providers: [AppService],
})
export class AppModule {}
