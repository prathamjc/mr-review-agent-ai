import { ApiProperty } from '@nestjs/swagger';

export class CreateReviewDto {
  @ApiProperty({ description: 'The URL of the GitHub PR or GitLab MR', example: 'https://github.com/owner/repo/pull/1' })
  prUrl: string;
}
