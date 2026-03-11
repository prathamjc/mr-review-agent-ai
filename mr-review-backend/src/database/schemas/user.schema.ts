import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class User extends Document {
  @Prop({ required: true, unique: true })
  githubId: string;

  @Prop({ required: true })
  username: string;

  @Prop()
  displayName: string;

  @Prop()
  avatarUrl: string;

  @Prop({ required: true })
  accessToken: string;

  @Prop()
  email: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
