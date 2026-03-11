import { Injectable, Logger } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

export interface ProcessReviewJob {
  jobId: string;
  prUrl: string;
  diff: string;
  provider: 'github' | 'gitlab';
  owner: string;
  repo: string;
  prNumber: number;
}

export type JobStatus = 'queued' | 'processing' | 'completed' | 'failed';

export interface JobRecord {
  jobId: string;
  status: JobStatus;
  prUrl: string;
  result?: any;
  error?: string;
  createdAt: Date;
  updatedAt: Date;
}

@Injectable()
export class ReviewQueueService {
  private readonly logger = new Logger(ReviewQueueService.name);
  private jobs = new Map<string, JobRecord>();

  constructor(private eventEmitter: EventEmitter2) {}

  createJob(jobId: string, prUrl: string): JobRecord {
    const job: JobRecord = {
      jobId,
      prUrl,
      status: 'queued',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.jobs.set(jobId, job);
    return job;
  }

  getJob(jobId: string): JobRecord | undefined {
    return this.jobs.get(jobId);
  }

  updateJobStatus(jobId: string, status: JobStatus, result?: any, error?: string) {
    const job = this.jobs.get(jobId);
    if (job) {
      job.status = status;
      job.updatedAt = new Date();
      if (result) job.result = result;
      if (error) job.error = error;
      this.jobs.set(jobId, job);
    }
  }

  // Actively process the queue in the Node background
  async processJobAsync(jobData: ProcessReviewJob, processFn: (data: ProcessReviewJob) => Promise<any>) {
    this.updateJobStatus(jobData.jobId, 'processing');
    this.logger.log(`[Queue] Processing Job ID: ${jobData.jobId} for PR: ${jobData.prUrl}`);
    
    try {
      // Intentionally not awaited by the controller
      const result = await processFn(jobData);
      this.updateJobStatus(jobData.jobId, 'completed', result);
      this.logger.log(`[Queue] Completed Job ID: ${jobData.jobId}`);
    } catch (error: any) {
      this.logger.error(`[Queue] Failed Job ID: ${jobData.jobId}`, error.stack);
      this.updateJobStatus(jobData.jobId, 'failed', undefined, error.message);
    }
  }
}
