'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import type { Location } from '@/data/types';
import { locations } from '@/data/locations';
import MobileMenuToggle from './MobileMenuToggle';
import styles from './Header.module.css';

interface HeaderProps {
  location?: Location;
}

export default function Header({ location }: HeaderProps) {
  const pathname = usePathname();
  const basePath = location ? `/${location.id}` : '';
  const otherLocation = location
    ? locations.find((l) => l.id !== location.id)
    : undefined;
  const otherHref =
    otherLocation && pathname.startsWith(basePath)
      ? `/${otherLocation.id}${pathname.slice(basePath.length)}`
      : otherLocation
        ? `/${otherLocation.id}`
        : undefined;

  const navItems = location
    ? [
        { href: basePath, label: 'Home' },
        { href: `${basePath}/menu`, label: 'Menu' },
        { href: `${basePath}/gallery`, label: 'Gallery' },
        { href: `${basePath}/contact`, label: 'Contact' },
      ]
    : [
        { href: '/', label: 'Home' },
        { href: '/about', label: 'About' },
      ];

  return (
    <header className={`${styles.header} ${styles.solid}`}>
      <div className={styles.container}>
        <Link href={basePath || '/'} className={styles.logo}>
          <Image
            src="/images/logo-tomo-reverse.svg"
            alt="Tomo Sushi"
            width={180}
            height={35}
            priority
          />
        </Link>

        <MobileMenuToggle>
          <ul className={styles.navList}>
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            {otherLocation && otherHref && (
              <>
                <li aria-hidden="true" className={styles.navDivider} />
                <li>
                  <Link
                    href={otherHref}
                    className={styles.navLink}
                    aria-label={`Switch to the ${otherLocation.name} location`}
                  >
                    {otherLocation.name}&nbsp;<span aria-hidden="true">→</span>
                  </Link>
                </li>
              </>
            )}
          </ul>
          {location && (
            <a
              href={location.orderOnlineUrl}
              className={styles.orderButton}
              target="_blank"
              rel="noopener noreferrer"
            >
              Order Online
            </a>
          )}
        </MobileMenuToggle>
      </div>
    </header>
  );
}
