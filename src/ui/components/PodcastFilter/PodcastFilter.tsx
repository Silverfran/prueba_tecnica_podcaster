import { useId } from 'react';

import styles from './PodcastFilter.module.css';

interface Props {
  value: string;
  resultCount: number;
  onChange: (value: string) => void;
}

/** Componente controlado: el texto de busqueda vive en la pagina, no aqui. */
export function PodcastFilter({ value, resultCount, onChange }: Props) {
  const inputId = useId();

  return (
    <div className={styles.filter}>
      <output
        htmlFor={inputId}
        className={styles.count}
        aria-label={`${String(resultCount)} podcasts`}
      >
        {resultCount}
      </output>
      <input
        id={inputId}
        type="search"
        value={value}
        placeholder="Filter podcasts..."
        aria-label="Filter podcasts by title or author"
        autoComplete="off"
        className={styles.input}
        onChange={(event) => {
          onChange(event.target.value);
        }}
      />
    </div>
  );
}
