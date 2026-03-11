import { Module, Global } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './schemas/user.schema';
import { Repository, RepositorySchema } from './schemas/repository.schema';
import { PullRequest, PullRequestSchema } from './schemas/pull-request.schema';

@Global()
@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Repository.name, schema: RepositorySchema },
      { name: PullRequest.name, schema: PullRequestSchema },
    ]),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule {}
