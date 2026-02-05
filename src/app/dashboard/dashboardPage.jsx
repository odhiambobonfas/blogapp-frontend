'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { postService } from '../../firebase/postService';
import AuthGuard from '../../components/auth/AuthGuard';
import PostList from '../../components/posts/PostList';
import Loader from '../../components/ui/Loader';
import Alert from '../../components/ui/Alert';
import Button from '../../components/ui/Button';
import styles from './dashboardPage.module.css';

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      fetchPosts();
    }
  }, [user]);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const data = await postService.getUserPosts(user.uid);
      setPosts(data);
    } catch (err) {
      setError('Failed to load posts');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (postId) => {
    router.push(`/dashboard/edit/${postId}`);
  };

  const handleDelete = async (postId) => {
    if (!confirm('Are you sure you want to delete this post?')) {
      return;
    }

    try {
      await postService.deletePost(postId);
      setPosts(posts.filter(p => p.id !== postId));
    } catch (err) {
      setError('Failed to delete post');
      console.error(err);
    }
  };

  return (
    <AuthGuard>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>My Published Posts</h1>
        </div>

        {error && <Alert type="error" message={error} onClose={() => setError('')} />}

        {loading ? (
          <Loader text="Loading your posts..." />
        ) : (
          <PostList
            posts={posts}
            showActions={true}
            onEdit={handleEdit}
            onDelete={handleDelete}
            emptyMessage="You haven't published any posts yet. Start writing!"
          />
        )}
      </div>
    </AuthGuard>
  );
}
