import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Repository extends Document {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  owner: string;

  @Prop()
  githubRepoId: number;

  @Prop()
  description: string;
}

export const RepositorySchema = SchemaFactory.createForClass(Repository);
