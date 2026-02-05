'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '../../../../context/AuthContext';
import { postService } from '../../../../firebase/postService';
import PostForm from '../../../../components/posts/PostForm';
import Loader from '../../../../components/ui/Loader';
import Alert from '../../../../components/ui/Alert';
import styles from './editPostPage.module.css';

export default function EditPostPage() {
  const { user } = useAuth();
  const router = useRouter();
  const params = useParams();
  const postId = params.id;
  
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (postId && user) {
      fetchPost();
    }
  }, [postId, user]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const result = await postService.getPostById(postId);
      
      // Check if user is the author
      if (result.authId !== user.uid) {
        setError('You are not authorized to edit this post');
        setTimeout(() => router.push('/dashboard'), 2000);
        return;
      }
      setPost(result);
    } catch (err) {
      setError(err.message || 'Failed to load post');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (postData) => {
    try {
      setSaving(true);
      setError('');
      
      await postService.updatePost(postId, postData);

      setSuccess('Post updated successfully!');
      setTimeout(() => {
        if (postData.published) {
          router.push('/dashboard');
        } else {
          router.push('/dashboard/drafts');
        }
      }, 1500);
    } catch (err) {
      setError(err.message || 'Failed to update post');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader text="Loading post..." />;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Edit Post</h1>
      
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} />}

      {post && <PostForm initialData={post} onSubmit={handleSubmit} isLoading={saving} />}
    </div>
  );
}
