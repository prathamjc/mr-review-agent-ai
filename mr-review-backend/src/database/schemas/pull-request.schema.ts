import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class PullRequest extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Repository', required: true })
  repositoryId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  pullNumber: number;

  @Prop({ required: true })
  title: string;

  @Prop()
  branch: string;

  @Prop()
  commitCount: number;

  @Prop()
  linesAdded: number;

  @Prop()
  linesRemoved: number;
}

export const PullRequestSchema = SchemaFactory.createForClass(PullRequest);
