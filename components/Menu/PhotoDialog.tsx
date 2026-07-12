'use client';

import { useRef } from 'react';
import Image from 'next/image';
import styles from './PhotoDialog.module.css';

interface PhotoDialogProps {
  src: string;
  alt: string;
  name: string;
}

export default function PhotoDialog({ src, alt, name }: PhotoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className={styles.thumbButton}
        aria-label={`View larger photo of ${name}`}
        onClick={() => dialogRef.current?.showModal()}
      >
        <Image src={src} alt="" width={128} height={128} className={styles.thumb} />
      </button>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label={`Enlarged photo of ${name}`}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <figure className={styles.figure}>
          <Image src={src} alt={alt} width={1024} height={768} className={styles.large} />
          <figcaption className={styles.caption}>
            <span>{name}</span>
            <button
              type="button"
              className={styles.close}
              onClick={() => dialogRef.current?.close()}
            >
              Close
            </button>
          </figcaption>
        </figure>
      </dialog>
    </>
  );
}
