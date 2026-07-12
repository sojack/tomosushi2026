import Image from 'next/image';
import LocationCard from '@/components/LocationCard';
import { locations } from '@/data/locations';
import styles from './page.module.css';

export default function HomePage() {
  return (
    <main id="main-content">
      <section className={styles.hero} aria-labelledby="hero-heading">
        <div className={`${styles.heroText} seigaiha`}>
          <Image
            src="/images/logo-tomo.svg"
            alt="Tomo Sushi"
            width={220}
            height={43}
            priority
            className={styles.heroLogo}
          />
          <p className="overline">
            Japanese Kitchen · Richmond Hill &amp; Mississauga
          </p>
          <h1 id="hero-heading" className={styles.heroHeading}>
            A floating world of flavour.
          </h1>
          <p className={styles.heroTagline}>
            Food, in the end, in our own tradition, is something holy. It’s
            not about nutrients and calories. It’s about sharing. It’s about
            honesty. It’s about identity.
          </p>
          <div className={styles.locationCards}>
            {locations.map((location) => (
              <LocationCard key={location.id} location={location} />
            ))}
          </div>
        </div>
        <div className={styles.heroDivider} aria-hidden="true">
          <span className={styles.heroKanji}>友の寿司</span>
        </div>
        <div className={styles.heroPhoto}>
          <Image
            src="/images/menu/app/019-SashimiAppetizer.jpg"
            alt="Sashimi platter at Tomo Sushi"
            width={560}
            height={373}
            priority
            className={`${styles.heroImage} frame`}
          />
          <span className={`${styles.heroSeal} hanko`} aria-hidden="true">友</span>
        </div>
      </section>
    </main>
  );
}
