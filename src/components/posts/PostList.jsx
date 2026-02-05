'use client';

import React from 'react';
import PostCard from './PostCard';
import styles from './PostList.module.css';

export default function PostList({ posts, showActions = false, onEdit, onDelete, emptyMessage = 'No posts found' }) {
  if (!posts || posts.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={styles.postList}>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          showActions={showActions}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
