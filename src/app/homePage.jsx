'use client';

import { useEffect, useState } from 'react';
import { postService } from '../firebase/postService';
import PostList from '../components/posts/PostList';
import Loader from '../components/ui/Loader';
import Alert from '../components/ui/Alert';
import styles from './homePage.module.css';

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await postService.getAllPublicPosts();
      setPosts(data);
    } catch (err) {
      console.error('Error loading posts:', err);
      if (err.message.includes('index')) {
        setError('Database is setting up. Please wait a few minutes and refresh the page.');
      } else if (err.message.includes('permission')) {
        setError('Unable to access posts. Please check your connection.');
      } else {
        setError('Failed to load posts. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader text="Loading posts..." />;
  }

  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>Welcome to BlogApp</h1>
        <p className={styles.heroSubtitle}>
          Discover amazing stories from writers around the world
        </p>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}

      <section className={styles.postsSection}>
        <h2 className={styles.sectionTitle}>Latest Posts</h2>
        <PostList 
          posts={posts} 
          emptyMessage="No posts available yet. Be the first to create one!"
        />
      </section>
    </div>
  );
}
