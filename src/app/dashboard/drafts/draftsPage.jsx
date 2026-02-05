'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../context/AuthContext';
import { postService } from '../../../firebase/postService';
import AuthGuard from '../../../components/auth/AuthGuard';
import PostList from '../../../components/posts/PostList';
import Loader from '../../../components/ui/Loader';
import Alert from '../../../components/ui/Alert';
import styles from './draftsPage.module.css';

export default function DraftsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [drafts, setDrafts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      fetchDrafts();
    }
  }, [user]);

  const fetchDrafts = async () => {
    try {
      setLoading(true);
      const data = await postService.getUserDrafts(user.uid);
      setDrafts(data);
    } catch (err) {
      setError('Failed to load drafts');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (postId) => {
    router.push(`/dashboard/edit/${postId}`);
  };

  const handleDelete = async (postId) => {
    if (!confirm('Are you sure you want to delete this draft?')) {
      return;
    }

    try {
      await postService.deletePost(postId);
      setDrafts(drafts.filter(d => d.id !== postId));
    } catch (err) {
      setError('Failed to delete draft');
      console.error(err);
    }
  };

  return (
    <AuthGuard>
      <div className={styles.container}>
        <h1 className={styles.title}>My Drafts</h1>

        {error && <Alert type="error" message={error} onClose={() => setError('')} />}

        {loading ? (
          <Loader text="Loading your drafts..." />
        ) : (
          <PostList
            posts={drafts}
            showActions={true}
            onEdit={handleEdit}
            onDelete={handleDelete}
            emptyMessage="No drafts found. Start creating a post and save it as draft!"
          />
        )}
      </div>
    </AuthGuard>
  );
}
