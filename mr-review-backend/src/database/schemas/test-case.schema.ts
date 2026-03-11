import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class TestCase extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'PullRequest', required: true })
  pullRequestId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  description: string;
}

export const TestCaseSchema = SchemaFactory.createForClass(TestCase);
