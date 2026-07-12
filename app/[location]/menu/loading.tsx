import styles from './loading.module.css';

export default function MenuLoading() {
  return (
    <main className={styles.menuPage} aria-busy="true" aria-label="Loading menu">
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.skeletonTitle} />
          <div className={styles.skeletonSubtitle} />
        </div>
      </header>

      <div className={styles.navSkeleton}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className={styles.skeletonNavItem} />
        ))}
      </div>

      <div className={styles.container}>
        {Array.from({ length: 2 }).map((_, s) => (
          <div key={s} className={styles.sectionSkeleton}>
            <div className={styles.skeletonSectionTitle} />
            <div className={styles.rows}>
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className={styles.skeletonRow}>
                  <div className={styles.skeletonName} />
                  <div className={styles.skeletonDesc} />
                  <div className={styles.skeletonPrice} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
