'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { userService } from '../../firebase/userService';
import Loader from '../ui/Loader';
import Alert from '../ui/Alert';

export default function AuthorGuard({ children }) {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [checking, setChecking] = useState(true);
  const [isAuthor, setIsAuthor] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      checkAuthorStatus();
    }
  }, [user, mounted]);

  const checkAuthorStatus = async () => {
    if (authLoading) return;

    if (!user) {
      router.push('/auth/login');
      return;
    }

    try {
      setChecking(true);
      const approved = await userService.isApprovedAuthor(user.uid);
      
      if (!approved) {
        setMessage('Your account is pending admin approval. You will be able to create posts once approved.');
        setIsAuthor(false);
      } else {
        setIsAuthor(true);
      }
    } catch (error) {
      console.error('Error checking author status:', error);
      setMessage('Error checking authorization. Please try again.');
    } finally {
      setChecking(false);
    }
  };

  // Prevent hydration mismatch
  if (!mounted) {
    return <Loader text="Loading..." />;
  }

  if (authLoading || checking) {
    return <Loader text="Checking authorization..." />;
  }

  if (!isAuthor) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <Alert type="warning" message={message || 'You are not authorized to access this page.'} />
        <button 
          onClick={() => router.push('/')} 
          style={{ 
            marginTop: '1rem', 
            padding: '0.75rem 1.5rem', 
            background: '#3b82f6', 
            color: 'white', 
            border: 'none', 
            borderRadius: '0.375rem',
            cursor: 'pointer'
          }}
        >
          Go to Home
        </button>
      </div>
    );
  }

  return <>{children}</>;
}
