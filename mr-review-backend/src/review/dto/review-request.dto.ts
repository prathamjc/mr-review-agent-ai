import { IsUrl, IsNotEmpty, Matches } from 'class-validator';

export class ReviewRequestDto {
  @IsNotEmpty()
  @IsUrl()
  @Matches(/^https:\/\/(www\.)?(github\.com|gitlab\.com)\/[\w.-]+\/[\w.-]+\/pulls?\/\d+$/, {
    message: 'prUrl must be a valid GitHub or GitLab pull request URL (e.g., https://github.com/owner/repo/pull/123)',
  })
  prUrl: string;
}
