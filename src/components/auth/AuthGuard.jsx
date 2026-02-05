'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import Loader from '../ui/Loader';

export default function AuthGuard({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !loading && !user) {
      router.push('/auth/login');
    }
  }, [user, loading, router, mounted]);

  // Prevent hydration mismatch
  if (!mounted || loading) {
    return <Loader text="Loading..." />;
  }

  if (!user) {
    return null;
  }

  return <>{children}</>;
}
