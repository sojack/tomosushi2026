import type { DietaryFlag } from '@/data/types';
import styles from './DietaryIcon.module.css';

interface DietaryIconProps {
  flag: DietaryFlag;
}

const flagConfig: Record<DietaryFlag, { label: string; className: string }> = {
  vegetarian: {
    label: 'Vegetarian',
    className: styles.tag,
  },
  'gluten-free': {
    label: 'Gluten-free',
    className: styles.tag,
  },
  spicy: {
    label: 'Spicy',
    className: `${styles.tag} ${styles.tagSpicy}`,
  },
};

export default function DietaryIcon({ flag }: DietaryIconProps) {
  const config = flagConfig[flag];

  return <span className={config.className}>{config.label}</span>;
}

interface DietaryIconsProps {
  flags?: DietaryFlag[];
}

export function DietaryIcons({ flags }: DietaryIconsProps) {
  if (!flags || flags.length === 0) return null;

  return (
    <span className={styles.tags}>
      {flags.map((flag) => (
        <DietaryIcon key={flag} flag={flag} />
      ))}
    </span>
  );
}
