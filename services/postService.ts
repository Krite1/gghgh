
import { posts } from '../data/posts';
import { Post } from '../types';

export const getAllPosts = (): Post[] => {
  return posts;
};

export const getPostBySlug = (slug: string): Post | undefined => {
  return posts.find(post => post.slug === slug);
};
