// Đánh giá thực tế được tải từ database qua API /api/reviews (không dùng dữ liệu mẫu giả).
export type Review = { id?: string; slug: string; name: string; stars: number; date: string; text: string; verified: boolean; variant?: string };

export const REVIEWS: Review[] = [];

export const reviewsOf = (slug: string) => REVIEWS.filter((r) => r.slug === slug);

export const TESTIMONIALS: Review[] = [];
