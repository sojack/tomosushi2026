'use client';

import { useEffect, useState } from 'react';
import type { MenuCategory } from '@/data/types';
import styles from './MenuNav.module.css';

interface MenuNavProps {
  categories: MenuCategory[];
}

export default function MenuNav({ categories }: MenuNavProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = categories
      .map((category) => document.getElementById(category.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [categories]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      element.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <nav className={styles.nav} aria-label="Menu categories">
      <ul className={styles.list}>
        {categories.map((category) => {
          const isActive = activeId === category.id;
          return (
            <li key={category.id}>
              <a
                href={`#${category.id}`}
                className={`${styles.link} ${isActive ? styles.active : ''}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={(e) => handleClick(e, category.id)}
              >
                {category.name}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
