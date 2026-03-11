import React from 'react';
import { cn } from '../lib/utils';

interface ReviewCardProps {
  review: {
    _id: string;
    summary: string;
    riskScore: number;
    mergeRecommendation: string;
    confidenceScore: number;
    createdAt: string;
    owner: string;
    repo: string;
    prNumber: number;
  };
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  const isApproved = review.mergeRecommendation === 'APPROVE';

  return (
    <div className="glass-comic-card p-6 hover:rotate-1 transition-all cursor-pointer relative group overflow-hidden">
      <div className="absolute top-0 right-0 w-16 h-16 bg-neo-yellow/20 -rotate-45 translate-x-8 -translate-y-8 group-hover:translate-x-6 transition-transform" />
      
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-2">
            <span className="bg-black text-white border-2 border-black font-black px-3 py-1 text-[10px] uppercase shadow-[2px_2px_0px_0px_rgba(0,235,199,1)]">
                {review.owner}/{review.repo} #{review.prNumber}
            </span>
        </div>
        <div className={cn(
          "px-4 py-1 border-4 border-black font-black uppercase text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
          isApproved ? 'bg-neo-green text-white' : 'bg-neo-pink text-white'
        )}>
          {review.mergeRecommendation}
        </div>
      </div>

      <h3 className="text-2xl font-black mb-6 line-clamp-2 italic leading-tight group-hover:text-neo-purple transition-colors">
        "{review.summary}"
      </h3>

      <div className="grid grid-cols-3 gap-6 pt-6 border-t-4 border-black border-dashed">
        <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase text-gray-400 mb-1">Risk Factor</span>
            <span className={cn(
                "text-2xl font-black comic-title shadow-none",
                review.riskScore > 7 ? 'text-neo-pink' : review.riskScore > 4 ? 'text-neo-yellow' : 'text-neo-green'
            )}>
                {review.riskScore}/10
            </span>
        </div>
        <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase text-gray-400 mb-1">Confidence</span>
            <span className="text-2xl font-black comic-title shadow-none text-neo-blue">{review.confidenceScore * 10}%</span>
        </div>
        <div className="flex flex-col items-end justify-end">
            <span className="text-[10px] font-black uppercase text-gray-400 mb-1 tracking-tighter">Mission Date</span>
            <span className="text-sm font-black uppercase">{new Date(review.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};
