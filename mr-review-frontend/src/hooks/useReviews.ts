import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reviewService } from '../services/review.service';

export const useReviews = () => {
  const queryClient = useQueryClient();
  const [activeJobId, setActiveJobId] = useState<string | null>(null);

  const historyQuery = useQuery({
    queryKey: ['reviews'],
    queryFn: () => reviewService.getHistory(),
  });

  const reviewMutation = useMutation({
    mutationFn: async (prUrl: string) => {
      // 1. Trigger the background job
      const initialResponse = await reviewService.triggerManualReview(prUrl);
      
      // If the backend returns cached data instantly instead of a job ID
      if ((initialResponse as any).isCached) {
        return (initialResponse as any).data;
      }

      const jobId = initialResponse.jobId;
      if (!jobId) throw new Error("Failed to secure agent task ID.");
      setActiveJobId(jobId);

      // 2. Poll for completion
      return new Promise((resolve, reject) => {
        const interval = setInterval(async () => {
          try {
            const statusUpdate = await reviewService.pollReviewStatus(jobId);
            if (statusUpdate.status === 'completed') {
              clearInterval(interval);
              resolve(statusUpdate.resultId); 
            } else if (statusUpdate.status === 'failed') {
              clearInterval(interval);
              reject(new Error(statusUpdate.error || 'AI analysis failed'));
            }
          } catch (e) {
            clearInterval(interval);
            reject(e);
          }
        }, 3000); // Poll every 3 seconds
      });
    },
    onSuccess: () => {
      setActiveJobId(null);
      queryClient.invalidateQueries({ queryKey: ['reviews'] });
    },
    onError: () => {
      setActiveJobId(null);
    }
  });

  return {
    reviews: historyQuery.data || [],
    isLoading: historyQuery.isLoading,
    isReviewing: reviewMutation.isPending,
    activeJobId,
    error: historyQuery.error || reviewMutation.error,
    triggerReview: reviewMutation.mutateAsync,
  };
};
