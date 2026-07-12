import type { AlaCarteItem } from '@/data/types';
import { DietaryIcons } from './DietaryIcon';
import { AlaCartePrice } from './PriceDisplay';
import styles from './MenuItemList.module.css';

interface MenuItemListProps {
  items: AlaCarteItem[];
}

export default function MenuItemList({ items }: MenuItemListProps) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.id} className={styles.item}>
          <h3 className={styles.name}>{item.name}</h3>
          {item.description && (
            <p className={styles.description}>{item.description}</p>
          )}
          <AlaCartePrice
            sushiPrice={item.sushiPrice}
            sashimiPrice={item.sashimiPrice}
          />
          <DietaryIcons flags={item.dietary} />
        </li>
      ))}
    </ul>
  );
}
