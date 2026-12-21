import { Link, Outlet, useParams } from 'react-router';

import { usePodcastDetail } from '@/application/hooks/usePodcastDetail';
import { PodcastNotFoundError } from '@/domain/errors';
import { PodcastSidebar } from '@/ui/components/PodcastSidebar/PodcastSidebar';

import styles from './PodcastLayout.module.css';

/**
 * Ruta layout de /podcast/:podcastId y sus episodios: carga el podcast una vez, muestra la
 * barra lateral y pasa el detalle a la ruta hija por el contexto del Outlet. Ir del listado
 * de episodios a un episodio no vuelve a cargar nada.
 */
export function PodcastLayout() {
  const { podcastId = '' } = useParams();
  const detail = usePodcastDetail(podcastId);

  if (detail.status === 'loading') {
    return <div aria-busy="true" />;
  }

  if (detail.status === 'error') {
    const notFound = detail.error instanceof PodcastNotFoundError;
    return (
      <div role="alert" className={styles.message}>
        <p>{notFound ? 'This podcast does not exist.' : 'The podcast could not be loaded.'}</p>
        <Link to="/">Back to the podcast list</Link>
      </div>
    );
  }

  return (
    <div className={styles.layout}>
      <PodcastSidebar podcast={detail.data.podcast} />
      <div className={styles.content}>
        <Outlet context={detail.data} />
      </div>
    </div>
  );
}
