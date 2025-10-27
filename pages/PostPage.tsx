import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Post } from '../types';
import { getPostBySlug } from '../services/postService';

const PostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);

  useEffect(() => {
    if (slug) {
      const foundPost = getPostBySlug(slug);
      setPost(foundPost || null);
    }
  }, [slug]);

  if (!post) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Artikel tidak ditemukan</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Maaf, kami tidak dapat menemukan artikel yang Anda cari.</p>
        <Link to="/" className="text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-500 font-semibold">
          &larr; Kembali ke Beranda
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Kembali ke Semua Artikel
        </Link>
      </div>
      <article className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
        <img className="w-full h-64 md:h-96 object-cover" src={post.gambar} alt={post.judul} />
        <div className="p-6 sm:p-8 lg:p-12">
          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight tracking-tight">{post.judul}</h1>
            <div className="mt-4 flex items-center text-sm text-gray-500 dark:text-gray-400">
              <span>Oleh {post.penulis}</span>
              <span className="mx-2">&bull;</span>
              <span>{post.tanggal}</span>
            </div>
          </header>
          <div className="prose prose-lg dark:prose-invert max-w-none">
            {post.konten.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};

export default PostPage;
