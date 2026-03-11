import { Module } from '@nestjs/common';
import { SummaryAgent } from './summary.agent';
import { BugDetectionAgent } from './bug-detection.agent';
import { SecurityAgent } from './security.agent';
import { QualityAgent } from './quality.agent';
import { PerformanceAgent } from './performance.agent';
import { TestCaseAgent } from './test-case.agent';

@Module({
  providers: [
    SummaryAgent,
    BugDetectionAgent,
    SecurityAgent,
    QualityAgent,
    PerformanceAgent,
    TestCaseAgent,
  ],
  exports: [
    SummaryAgent,
    BugDetectionAgent,
    SecurityAgent,
    QualityAgent,
    PerformanceAgent,
    TestCaseAgent,
  ],
})
export class AiAgentsModule {}
