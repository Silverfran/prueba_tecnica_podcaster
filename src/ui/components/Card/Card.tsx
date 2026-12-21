import type { ReactNode } from 'react';

import styles from './Card.module.css';

interface Props {
  children: ReactNode;
  className?: string;
}

/** Superficie blanca con sombra que comparten todos los paneles de las vistas de detalle. */
export function Card({ children, className }: Props) {
  // Une la clase base con la opcional, ignorando las que no existan.
  const classes = [styles.card, className].filter(Boolean).join(' ');
  return <div className={classes}>{children}</div>;
}
