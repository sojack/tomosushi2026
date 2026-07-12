import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className={styles.page}>
        <div className={styles.content}>
          <span className={`hanko ${styles.hankoLarge}`} aria-hidden="true">
            友
          </span>
          <h1 className={styles.title}>Page not found</h1>
          <p className={styles.message}>
            Sorry, the page you’re looking for doesn’t exist or has moved.
          </p>
          <div className={styles.actions}>
            <Link href="/" className={styles.primaryLink}>
              Back home
            </Link>
            <Link href="/richmond-hill/menu" className={styles.secondaryLink}>
              View Menu
            </Link>
          </div>
        </div>
      </main>
      <Footer variant="minimal" />
    </>
  );
}
