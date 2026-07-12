import Image from 'next/image';
import Link from 'next/link';
import CurrentYear from './CurrentYear';
import { locations } from '@/data/locations';
import styles from './Footer.module.css';

interface FooterProps {
  variant?: 'default' | 'minimal';
}

function telHref(phone: string) {
  return `tel:+1${phone.replace(/\D/g, '')}`;
}

export default function Footer({ variant = 'default' }: FooterProps) {
  return (
    <footer className={`${styles.footer} ${styles[variant]}`}>
      <div className={styles.container}>
        {variant === 'default' && (
          <div className={styles.content}>
            <div className={styles.brand}>
              <Image
                src="/images/logo-tomo-reverse.svg"
                alt="Tomo Sushi"
                width={180}
                height={35}
              />
              <p className={styles.tagline}>
                Tomo Sushi will continue doing our best to ensure you feel more
                respected, appreciated and valued.
              </p>
            </div>

            <div className={styles.locations}>
              <h3 className={styles.heading}>Locations</h3>
              <ul className={styles.locationList}>
                {locations.map((loc) => (
                  <li key={loc.id}>
                    <Link href={`/${loc.id}`} className={styles.locationName}>
                      {loc.name}
                    </Link>
                    <p className={styles.address}>{loc.address}</p>
                    <a href={telHref(loc.phone)} className={styles.phone}>
                      {loc.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.contact}>
              <h3 className={styles.heading}>Contact</h3>
              <p>
                <a href="mailto:info@tomosushi.ca">info@tomosushi.ca</a>
              </p>
              <nav className={styles.links} aria-label="Footer navigation">
                <ul>
                  <li>
                    <Link href="/about">About Us</Link>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        )}

        <div className={styles.copyright}>
          <p>
            &copy; <CurrentYear /> Tomo Sushi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
