'use client';

import React from 'react';
import Link from 'next/link';
import { formatDate } from '../../utils/formatDate';
import styles from './PostCard.module.css';

export default function PostCard({ post, showActions = false, onEdit, onDelete }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <Link href={`/posts/${post.id}`} className={styles.title}>
          {post.title}
        </Link>
        {!post.published && (
          <span className={styles.draftBadge}>Draft</span>
        )}
      </div>
      
      <p className={styles.excerpt}>
        {post.content?.substring(0, 150)}...
      </p>
      
      <div className={styles.cardFooter}>
        <div className={styles.meta}>
          <span className={styles.date}>
            {post.createdAt ? formatDate(post.createdAt) : 'Just now'}
          </span>
        </div>
        
        {showActions && (
          <div className={styles.actions}>
            <button onClick={() => onEdit(post.id)} className={styles.editBtn}>
              Edit
            </button>
            <button onClick={() => onDelete(post.id)} className={styles.deleteBtn}>
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
