import { useMemo } from 'react';

import { containsHtml, sanitizeHtml } from '@/ui/html/sanitizeHtml';

import styles from './RichText.module.css';

interface Props {
  text: string;
}

/**
 * Muestra un texto que puede ser HTML. El HTML se sanea y se muestra interpretado; el texto
 * plano conserva sus saltos de linea.
 */
export function RichText({ text }: Props) {
  const html = useMemo(() => (containsHtml(text) ? sanitizeHtml(text) : null), [text]);

  if (html === null) {
    return <p className={[styles.text, styles.plain].join(' ')}>{text}</p>;
  }

  // Seguro: el HTML acaba de pasar por DOMPurify justo arriba.
  return <div className={styles.text} dangerouslySetInnerHTML={{ __html: html }} />;
}
