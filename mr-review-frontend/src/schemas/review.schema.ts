import { z } from 'zod';

export const prUrlSchema = z.string().url().refine((val) => {
  return val.includes('github.com/') || val.includes('gitlab.com/');
}, {
  message: "URL must be a valid GitHub PR or GitLab MR link."
});

export type PrUrlInput = z.infer<typeof prUrlSchema>;
