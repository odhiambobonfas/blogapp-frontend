'use client';

import React, { useState, useEffect } from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Alert from '../ui/Alert';
import styles from './PostForm.module.css';

export default function PostForm({ initialData = {}, onSubmit, isLoading = false }) {
  const [formData, setFormData] = useState({
    title: initialData.title || '',
    content: initialData.content || '',
    published: initialData.published || false
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        title: initialData.title || '',
        content: initialData.content || '',
        published: initialData.published || false
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    console.log('Form change:', name, value); // Debug log
    setFormData(prev => {
      const updated = {
        ...prev,
        [name]: value
      };
      console.log('Updated form data:', updated); // Debug log
      return updated;
    });
  };

  const handleSubmit = async (e, published = formData.published) => {
    e.preventDefault();
    setError('');

    if (!formData.title.trim()) {
      setError('Title is required');
      return;
    }

    if (!formData.content.trim()) {
      setError('Content is required');
      return;
    }

    try {
      await onSubmit({ 
        title: formData.title,
        content: formData.content,
        published 
      });
    } catch (err) {
      setError(err.message || 'Failed to save post');
    }
  };

  return (
    <form className={styles.form}>
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      
      <Input
        label="Title"
        type="text"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="Enter post title"
        required
      />
      
      <Input
        label="Content"
        type="textarea"
        name="content"
        value={formData.content}
        onChange={handleChange}
        placeholder="Write your post content..."
        required
        rows={12}
      />
      
      <div className={styles.actions}>
        <Button
          type="button"
          onClick={(e) => handleSubmit(e, false)}
          variant="secondary"
          disabled={isLoading}
        >
          Save as Draft
        </Button>
        <Button
          type="button"
          onClick={(e) => handleSubmit(e, true)}
          variant="primary"
          disabled={isLoading}
        >
          {isLoading ? 'Publishing...' : 'Publish'}
        </Button>
      </div>
    </form>
  );
}
