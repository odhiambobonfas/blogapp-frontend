'use client';

import React from 'react';
import styles from './Loader.module.css';

export default function Loader({ size = 'medium', text = '' }) {
  return (
    <div className={styles.loaderContainer}>
      <div className={`${styles.loader} ${styles[size]}`}></div>
      {text && <p className={styles.loaderText}>{text}</p>}
    </div>
  );
}
