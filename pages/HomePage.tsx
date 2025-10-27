
import React, { useState, useEffect } from 'react';
import { Post } from '../types';
import { getAllPosts } from '../services/postService';
import PostCard from '../components/PostCard';

const HomePage: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    setPosts(getAllPosts());
  }, []);

  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">Selamat Datang di Blog Kami</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 dark:text-gray-400">Kumpulan artikel terbaru seputar teknologi, desain, dan pengembangan web.</p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
        {posts.map(post => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
