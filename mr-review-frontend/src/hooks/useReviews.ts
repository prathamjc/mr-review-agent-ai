import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reviewService } from '../services/review.service';

export const useReviews = () => {
  const queryClient = useQueryClient();

  const historyQuery = useQuery({
    queryKey: ['reviews'],
    queryFn: () => reviewService.getHistory(),
  });

  const reviewMutation = useMutation({
    mutationFn: (prUrl: string) => reviewService.triggerManualReview(prUrl),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews'] });
    },
  });

  return {
    reviews: historyQuery.data || [],
    isLoading: historyQuery.isLoading,
    isReviewing: reviewMutation.isPending,
    error: historyQuery.error || reviewMutation.error,
    triggerReview: reviewMutation.mutateAsync,
  };
};
