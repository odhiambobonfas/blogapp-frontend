'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '../../../context/AuthContext';
import { postService } from '../../../firebase/postService';
import Loader from '../../../components/ui/Loader';
import Alert from '../../../components/ui/Alert';
import Button from '../../../components/ui/Button';
import { formatDate } from '../../../utils/formatDate';
import styles from './postDetailsPage.module.css';

export default function PostDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const postId = params.id;
  
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (postId) {
      fetchPost();
    }
  }, [postId]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      // Try to get by slug first (assuming the id param might be a slug)
      try {
        const result = await postService.getPostBySlug(postId);
        setPost(result);
      } catch (slugError) {
        // If slug fails, try by ID
        const result = await postService.getPostById(postId);
        setPost(result);
      }
    } catch (err) {
      setError(err.message || 'Failed to load post');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    router.push(`/dashboard/edit/${postId}`);
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this post?')) {
      return;
    }

    try {
      await postService.deletePost(postId);
      router.push('/dashboard');
    } catch (err) {
      setError('Failed to delete post');
    }
  };

  if (loading) {
    return <Loader text="Loading post..." />;
  }

  if (error || !post) {
    return (
      <div className={styles.container}>
        <Alert type="error" message={error || 'Post not found'} />
        <Button onClick={() => router.push('/')}>Go Back Home</Button>
      </div>
    );
  }

  const isAuthor = user && post.authId === user.uid;

  return (
    <div className={styles.container}>
      <article className={styles.article}>
        <header className={styles.header}>
          <h1 className={styles.title}>{post.title}</h1>
          
          <div className={styles.meta}>
            <span className={styles.date}>{formatDate(post.createdAt)}</span>
            {!post.published && (
              <span className={styles.draftBadge}>Draft</span>
            )}
          </div>

          {isAuthor && (
            <div className={styles.actions}>
              <Button onClick={handleEdit} variant="secondary">
                Edit Post
              </Button>
              <Button onClick={handleDelete} variant="secondary">
                Delete Post
              </Button>
            </div>
          )}
        </header>

        <div className={styles.content}>
          {post.content.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>

      <div className={styles.navigation}>
        <Button onClick={() => router.push('/')} variant="secondary">
          &larr; Back to Home
        </Button>
      </div>
    </div>
  );
}
