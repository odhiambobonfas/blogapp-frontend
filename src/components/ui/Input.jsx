'use client';

import React from 'react';
import styles from './Input.module.css';

export default function Input({ 
  label, 
  type = 'text', 
  name, 
  value = '', 
  onChange, 
  placeholder = '',
  required = false,
  error = '',
  disabled = false,
  rows = 4
}) {
  const isTextarea = type === 'textarea';
  
  return (
    <div className={styles.inputGroup}>
      {label && (
        <label htmlFor={name} className={styles.label}>
          {label} {required && <span className={styles.required}>*</span>}
        </label>
      )}
      {isTextarea ? (
        <textarea
          id={name}
          name={name}
          value={value || ''}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          rows={rows}
          className={`${styles.input} ${styles.textarea} ${error ? styles.error : ''}`}
        />
      ) : (
        <input
          type={type}
          id={name}
          name={name}
          value={value || ''}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={`${styles.input} ${error ? styles.error : ''}`}
        />
      )}
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}
