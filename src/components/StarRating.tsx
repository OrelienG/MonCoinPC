import { StarIcon } from '@heroicons/react/20/solid';
import { formatRating } from '../lib/reviews';

export const StarRating = ({
  rating,
  hideLabel = false,
}: {
  rating: number;
  hideLabel?: boolean;
}) => (
  <span
    role={hideLabel ? undefined : 'img'}
    aria-hidden={hideLabel || undefined}
    aria-label={hideLabel ? undefined : formatRating(rating) + ' sur 5'}
    className="inline-flex gap-0.5"
  >
    {Array.from({ length: 5 }, (_, index) => (
      <StarIcon
        key={index}
        aria-hidden="true"
        className={index < Math.round(rating) ? 'h-4 w-4 text-amber-500' : 'h-4 w-4 text-dark/15'}
      />
    ))}
  </span>
);
