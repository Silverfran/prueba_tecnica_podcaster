import { Link } from 'react-router';

import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.title}>
        Podcaster
      </Link>
      {/* Espacio reservado para el indicador de navegacion, en la esquina superior derecha. */}
    </header>
  );
}
