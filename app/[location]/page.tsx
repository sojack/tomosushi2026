import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { BreadcrumbStructuredData } from '@/components/StructuredData';
import { getLocation, locations } from '@/data/locations';
import styles from './page.module.css';

interface LocationPageProps {
  params: Promise<{ location: string }>;
}

export async function generateStaticParams() {
  return locations.map((loc) => ({
    location: loc.id,
  }));
}

export async function generateMetadata({
  params,
}: LocationPageProps): Promise<Metadata> {
  const { location: locationId } = await params;
  const location = getLocation(locationId);

  if (!location) {
    return {};
  }

  return {
    title: `${location.name} Location`,
    description: `Visit Tomo Sushi in ${location.name}. Fresh sushi, sashimi, and Japanese cuisine. ${location.address}`,
    alternates: { canonical: `/${location.id}` },
  };
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { location: locationId } = await params;
  const location = getLocation(locationId);

  if (!location) {
    notFound();
  }

  return (
    <>
    <BreadcrumbStructuredData items={[
      { name: 'Home', href: '/' },
      { name: location.name, href: `/${location.id}` },
    ]} />
    <main id="main-content">
      <section className={`${styles.hero} seigaiha`} aria-labelledby="location-heading">
        <p className="overline">Japanese Kitchen · {location.name}</p>
        <h1 id="location-heading" className={styles.heroHeading}>
          Tomo Sushi
        </h1>
        <p className={styles.heroLocation}>{location.name}</p>
        <p className={styles.heroTagline}>
          Food, in the end, in our own tradition, is something holy. It’s
          not about nutrients and calories. It’s about sharing. It’s about
          honesty. It’s about identity.
        </p>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className="section-head">
            <span className="hanko" aria-hidden="true">店</span>
            <h2>This Location</h2>
          </div>

          <div className={styles.locationGrid}>
            <div className={styles.aboutText}>
              <p>
                “Tomo” in Japanese means “Friend”. We wish to
                create warm and friendly atmosphere, and we believe that you
                will create very special moments of your life with your
                companions. We take pride in providing superior quality
                foods and services to every guest, every time. That is how
                we have been the best restaurant in casual dining now and
                will be for generations.
              </p>
              <blockquote className={styles.quote}>
                “There’s no sincerer love than the love of food.”
                <cite>— George Bernard Shaw</cite>
              </blockquote>
            </div>

            <div className={styles.infoCards}>
              <div className={styles.infoCard}>
                <h3>Hours</h3>
                <p>Mon-Fri: {location.hours.weekday}</p>
                <p>Sat: {location.hours.saturday}</p>
                <p>Sun: {location.hours.sunday}</p>
              </div>

              <div className={styles.infoCard}>
                <h3>Payments</h3>
                <p>We accept cash, credit cards (no AMEX), and debit cards.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.menuSection}`}>
        <div className={styles.container}>
          <div className="section-head">
            <span className="hanko" aria-hidden="true">献</span>
            <h2>The Menu</h2>
          </div>

          <p className={styles.menuIntro}>
            Explore our full menu of sushi, sashimi, rolls, and Japanese
            classics, or order online for pickup and delivery.
          </p>

          <div className={styles.quickLinks}>
            <Link href={`/${location.id}/menu`} className={styles.primaryButton}>
              View the Menu
            </Link>
            <a
              href={location.orderOnlineUrl}
              className={styles.secondaryButton}
              target="_blank"
              rel="noopener noreferrer"
            >
              Order Online
            </a>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className="section-head">
            <span className="hanko" aria-hidden="true">連</span>
            <h2>Contact</h2>
          </div>

          <div className={styles.infoCards}>
            <div className={styles.infoCard}>
              <h3>Reach Us</h3>
              <p>
                <a
                  href={`tel:${location.phone.replace(/[^0-9]/g, '')}`}
                  className={styles.phoneLink}
                >
                  {location.phone}
                </a>
              </p>
              <p>
                <a href="mailto:info@tomosushi.ca">info@tomosushi.ca</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
