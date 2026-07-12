import type { MenuItem as MenuItemType } from '@/data/types';
import { DietaryIcons } from './DietaryIcon';
import { SinglePrice, MultiPrice, ProteinPrice } from './PriceDisplay';
import PhotoDialog from './PhotoDialog';
import styles from './MenuItem.module.css';

interface MenuItemProps {
  item: MenuItemType;
  variant?: 'card' | 'compact';
  priceLayout?: 'vertical' | 'horizontal' | 'grid';
}

export default function MenuItem({
  item,
  variant = 'card',
  priceLayout = 'vertical',
}: MenuItemProps) {
  const hasImage = item.image && variant === 'card';

  return (
    <article className={styles.menuItem}>
      {hasImage && (
        <PhotoDialog
          src={`/images/menu/${item.image}`}
          alt={item.name}
          name={item.name}
        />
      )}
      <div className={styles.content}>
        <div className={styles.nameRow}>
          <h3 className={styles.title}>
            {item.name}
            {item.pieces && <span className={styles.pieces}> · {item.pieces}</span>}
          </h3>
          {item.price ? (
            <>
              <span className={styles.leader} aria-hidden="true" />
              <SinglePrice price={item.price} size="medium" />
            </>
          ) : null}
        </div>
        {item.description && <p className={styles.description}>{item.description}</p>}
        {item.servedWith && (
          <p className={styles.servedWith}>Served with {item.servedWith}</p>
        )}
        {item.prices && <MultiPrice prices={item.prices} layout={priceLayout} />}
        {item.proteinPrices && <ProteinPrice prices={item.proteinPrices} />}
        <DietaryIcons flags={item.dietary} />
      </div>
    </article>
  );
}
