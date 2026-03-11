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
    <div className="glass-panel p-6 hover:-translate-y-1 transition-all cursor-pointer relative group overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-cyan/5 blur-3xl rounded-full group-hover:bg-cyber-cyan/10 transition-colors" />
      
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="flex items-center gap-2">
            <span className="bg-slate-800 text-slate-300 border border-slate-700 px-3 py-1 text-[10px] font-mono tracking-widest uppercase rounded">
                {review.owner}/{review.repo} #{review.prNumber}
            </span>
        </div>
        <div className={cn(
          "px-3 py-1 border rounded text-[10px] font-mono tracking-widest uppercase",
          isApproved ? 'bg-cyber-green/10 border-cyber-green/50 text-cyber-green' : 'bg-cyber-red/10 border-cyber-red/50 text-cyber-red'
        )}>
          {review.mergeRecommendation}
        </div>
      </div>

      <h3 className="text-lg font-medium mb-6 line-clamp-2 leading-snug text-slate-200 group-hover:text-cyber-cyan transition-colors relative z-10">
        {review.summary}
      </h3>

      <div className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-800/50 relative z-10">
        <div className="flex flex-col gap-1">
            <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500">Risk Factor</span>
            <span className={cn(
                "text-lg font-mono font-bold",
                review.riskScore > 7 ? 'text-cyber-red' : review.riskScore > 4 ? 'text-yellow-500' : 'text-cyber-green'
            )}>
                {review.riskScore}/10
            </span>
        </div>
        <div className="flex flex-col gap-1">
            <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500">Confidence</span>
            <span className="text-lg font-mono font-bold text-cyber-cyan">{review.confidenceScore * 10}%</span>
        </div>
        <div className="flex flex-col items-end gap-1">
            <span className="text-[9px] font-mono uppercase tracking-widest text-slate-500">System Date</span>
            <span className="text-sm font-mono text-slate-400">{new Date(review.createdAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};
