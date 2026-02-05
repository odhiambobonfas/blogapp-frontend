'use client';

import React from 'react';
import styles from './Alert.module.css';

export default function Alert({ type = 'info', message, onClose }) {
  if (!message) return null;
  
  return (
    <div className={`${styles.alert} ${styles[type]}`}>
      <span className={styles.message}>{message}</span>
      {onClose && (
        <button onClick={onClose} className={styles.closeBtn}>
          ×
        </button>
      )}
    </div>
  );
}
