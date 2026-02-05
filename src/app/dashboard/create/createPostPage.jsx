'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../../context/AuthContext';
import { postService } from '../../../firebase/postService';
import PostForm from '../../../components/posts/PostForm';
import Alert from '../../../components/ui/Alert';
import styles from './createPostPage.module.css';

export default function CreatePostPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (postData) => {
    try {
      setLoading(true);
      setError('');
      
      const result = await postService.createPost(postData, user.uid);

      setSuccess('Post created successfully!');
      setTimeout(() => {
        if (postData.published) {
          router.push('/dashboard');
        } else {
          router.push('/dashboard/drafts');
        }
      }, 1500);
    } catch (err) {
      setError(err.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Create New Post</h1>
      
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} />}

      <PostForm onSubmit={handleSubmit} isLoading={loading} />
    </div>
  );
}
