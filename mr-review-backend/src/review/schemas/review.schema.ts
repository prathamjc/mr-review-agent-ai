import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Review extends Document {
  @Prop({ required: true })
  prUrl: string;

  @Prop({ required: true })
  provider: string; // github, gitlab

  @Prop({ required: true })
  owner: string;

  @Prop({ required: true })
  repo: string;

  @Prop({ required: true })
  prNumber: number;

  @Prop({ default: false })
  hasConflicts: boolean;

  // AI Analysis Results (V2)
  @Prop()
  summary: string;

  @Prop({ type: [String] })
  bugsDetected: string[];

  @Prop({ type: [String] })
  securityIssues: string[];

  @Prop()
  qualityFeedback: string;

  @Prop()
  performanceAnalysis: string;

  @Prop({ type: [String] })
  suggestedTestCases: string[];

  @Prop()
  codeStyleFeedback: string;

  @Prop()
  documentationFeedback: string;

  @Prop({ type: [String] })
  accessibilityIssues: string[];

  @Prop()
  dependencyAnalysis: string;

  @Prop()
  riskScore: number;

  @Prop()
  mergeRecommendation: string;

  @Prop()
  confidenceScore: number;

  @Prop()
  diff: string;

  @Prop({ type: Object })
  rawResponse: any;
}

export const ReviewSchema = SchemaFactory.createForClass(Review);
