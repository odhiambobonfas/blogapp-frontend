'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'next/navigation';
import { userService } from '../../firebase/userService';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (user) {
      checkAdminStatus();
    } else {
      setIsAdmin(false);
    }
  }, [user]);

  const checkAdminStatus = async () => {
    try {
      console.log('Checking admin status for user:', user.uid);
      const adminStatus = await userService.isAdmin(user.uid);
      console.log('Admin status result:', adminStatus);
      setIsAdmin(adminStatus);
    } catch (error) {
      console.error('Error checking admin status:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>📝</span>
          BlogApp
        </Link>
        
        <div className={styles.navLinks}>
          <Link href="/" className={styles.navLink}>
            Home
          </Link>
          
          {user ? (
            <>
              <Link href="/dashboard" className={styles.navLink}>
                My Posts
              </Link>
              <Link href="/dashboard/drafts" className={styles.navLink}>
                Drafts
              </Link>
              {isAdmin && (
                <Link href="/admin" className={styles.navLink}>
                  Admin
                </Link>
              )}
              <Link href="/dashboard/create" className={styles.navButton}>
                Create Post
              </Link>
              <button onClick={handleLogout} className={styles.logoutBtn}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className={styles.navLink}>
                Login
              </Link>
              <Link href="/auth/register" className={styles.navButton}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
