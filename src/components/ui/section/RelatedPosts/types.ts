import type { PostSummaryProps } from '@/types/post';

export interface RelatedPostsProps {
  postCategory: string;
  relatedPosts: PostSummaryProps[];
}
