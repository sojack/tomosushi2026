'use client';

import Link from 'next/link';
import styles from './error.module.css';

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main id="main-content" className={styles.page}>
      <div className={styles.content}>
        <span className={`hanko ${styles.hankoLarge}`} aria-hidden="true">
          友
        </span>
        <h1 className={styles.title}>Something went wrong</h1>
        <p className={styles.message}>
          We’re sorry, an unexpected error occurred. Please try again.
        </p>
        <div className={styles.actions}>
          <button onClick={reset} className={styles.retryButton}>
            Try Again
          </button>
          <Link href="/" className={styles.homeLink}>
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
}
