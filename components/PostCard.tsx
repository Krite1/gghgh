
import React from 'react';
import { Link } from 'react-router-dom';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <Link to={`/posts/${post.slug}`} className="group block">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <div className="flex-shrink-0">
          <img className="h-48 w-full object-cover" src={post.gambar} alt={post.judul} />
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">{post.judul}</h2>
          <p className="mt-3 text-base text-gray-500 dark:text-gray-400 flex-grow">{post.deskripsiSingkat}</p>
          <div className="mt-6 flex items-center">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              <span>{post.penulis}</span>
              <span className="mx-1">&bull;</span>
              <span>{post.tanggal}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PostCard;
