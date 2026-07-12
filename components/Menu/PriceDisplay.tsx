import type { PriceOption, ProteinPriceOption } from '@/data/types';
import { formatPrice as fmt } from '@/utils/format';
import styles from './PriceDisplay.module.css';

interface SinglePriceProps {
  price: number;
  size?: 'small' | 'medium' | 'large';
}

export function SinglePrice({ price, size = 'medium' }: SinglePriceProps) {
  return <span className={`${styles.price} ${styles[size]}`}>${fmt(price)}</span>;
}

interface MultiPriceProps {
  prices: PriceOption[];
  layout?: 'vertical' | 'horizontal' | 'grid';
}

export function MultiPrice({ prices, layout = 'vertical' }: MultiPriceProps) {
  if (layout === 'grid') {
    return (
      <div className={styles.gridPrice}>
        <div className={styles.gridHeader}>
          <span>Size</span>
          <span>Description</span>
          <span>Qty</span>
          <span>Price</span>
        </div>
        {prices.map((option, index) => (
          <div key={index} className={styles.gridRow}>
            <span className={styles.gridSize}>{option.size || ''}</span>
            <span className={styles.gridDescription}>{option.description || ''}</span>
            <span className={styles.gridPieces}>{option.pieces || ''}</span>
            <span className={styles.gridPriceCell}>${fmt(option.price)}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={styles.subRows}>
      {prices.map((option, index) => {
        const label = option.size || option.description || '';
        const showDesc = Boolean(option.description && option.size);
        return (
          <div key={index} className={styles.subItem}>
            <div className={styles.subRow}>
              <span className={styles.subLabel}>
                {label}
                {option.pieces && (
                  <span className={styles.subPieces}> · {option.pieces}</span>
                )}
              </span>
              <span className={styles.subLeader} aria-hidden="true" />
              <span className={`${styles.price} ${styles.small}`}>
                ${fmt(option.price)}
              </span>
            </div>
            {showDesc && <p className={styles.subDesc}>{option.description}</p>}
          </div>
        );
      })}
    </div>
  );
}

interface ProteinPriceProps {
  prices: ProteinPriceOption[];
}

export function ProteinPrice({ prices }: ProteinPriceProps) {
  return (
    <div className={styles.subRows}>
      {prices.map((option, index) => (
        <div key={index} className={styles.subRow}>
          <span className={`${styles.subLabel} ${styles.protein}`}>
            {option.protein}
          </span>
          <span className={styles.subLeader} aria-hidden="true" />
          <span className={`${styles.price} ${styles.small}`}>
            ${fmt(option.price)}
          </span>
        </div>
      ))}
    </div>
  );
}

interface AlaCartePriceProps {
  sushiPrice: number;
  sashimiPrice: number;
}

export function AlaCartePrice({ sushiPrice, sashimiPrice }: AlaCartePriceProps) {
  return (
    <div className={styles.subRows}>
      <div className={styles.subRow}>
        <span className={styles.subLabel}>Sushi (2 pcs)</span>
        <span className={styles.subLeader} aria-hidden="true" />
        <span className={`${styles.price} ${styles.small}`}>${fmt(sushiPrice)}</span>
      </div>
      <div className={styles.subRow}>
        <span className={styles.subLabel}>Sashimi (3 pcs)</span>
        <span className={styles.subLeader} aria-hidden="true" />
        <span className={`${styles.price} ${styles.small}`}>${fmt(sashimiPrice)}</span>
      </div>
    </div>
  );
}
