import type { ReviewsResponse } from '../hooks/useGoogleReviews';

export const validRating = (value: unknown): value is number =>
  typeof value === 'number' && value >= 1 && value <= 5;

export const formatRating = (rating: number) =>
  rating.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function reviewSummary(data: ReviewsResponse | null) {
  const count = data?.reviewCount;
  return {
    rating: validRating(data?.rating) ? data.rating : undefined,
    reviewCount:
      typeof count === 'number' && Number.isInteger(count) && count > 0 ? count : undefined,
  };
}
