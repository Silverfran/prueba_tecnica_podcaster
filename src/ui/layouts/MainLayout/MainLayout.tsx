import { Outlet } from 'react-router';

import { Header } from '@/ui/components/Header/Header';

import styles from './MainLayout.module.css';

export function MainLayout() {
  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
