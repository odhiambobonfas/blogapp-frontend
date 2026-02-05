'use client';

import Link from 'next/link';
import styles from './notFoundPage.module.css';

export default function NotFoundPage() {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>404</h1>
        <h2 className={styles.subtitle}>Page Not Found</h2>
        <p className={styles.message}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link href="/" className={styles.homeLink}>
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
