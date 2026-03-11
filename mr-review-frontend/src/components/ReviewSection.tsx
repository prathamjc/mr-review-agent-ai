import { ReviewCard } from './ReviewCard';

interface ReviewSectionProps {
  reviews: any[];
  title: string;
}

export const ReviewSection = ({ reviews, title }: ReviewSectionProps) => {
  return (
    <div className="space-y-8">
      {title && <h2 className="tech-title text-2xl md:text-3xl text-slate-200 mb-6">{title}</h2>}
      {reviews.length === 0 ? (
        <div className="glass-panel p-12 text-center font-mono uppercase text-slate-500 text-sm tracking-widest border border-slate-800 border-dashed">
            System logs empty. Awaiting new scan data... <span className="animate-pulse inline-block w-2 h-2 rounded-full bg-cyber-cyan ml-2" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
          {reviews.map((review) => (
            <ReviewCard key={review._id} review={review} />
          ))}
        </div>
      )}
    </div>
  );
};
