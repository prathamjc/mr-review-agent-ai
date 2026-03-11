import { ReviewCard } from './ReviewCard';

interface ReviewSectionProps {
  reviews: any[];
  title: string;
}

export const ReviewSection = ({ reviews, title }: ReviewSectionProps) => {
  return (
    <div className="space-y-12">
      {title && <h2 className="comic-title text-4xl italic mb-8">{title}</h2>}
      {reviews.length === 0 ? (
        <div className="glass-comic-card p-16 bg-white/20 text-center font-black uppercase text-gray-500 italic tracking-widest">
            The mission files are empty. Awaiting new data... 📡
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
