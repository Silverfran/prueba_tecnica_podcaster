import DOMPurify from 'dompurify';

// Los enlaces de las descripciones apuntan a otros sitios: se abren en otra pestana y sin
// darle a esa pestana acceso a esta.
DOMPurify.addHook('afterSanitizeAttributes', (node) => {
  if (node.tagName === 'A' && node.hasAttribute('href')) {
    node.setAttribute('target', '_blank');
    node.setAttribute('rel', 'noopener noreferrer');
  }
});

/**
 * Las descripciones de los episodios llegan de feeds de terceros y pueden traer HTML, que el
 * enunciado pide mostrar interpretado y no escapado. DOMPurify elimina todo lo que pueda
 * ejecutar codigo (scripts, manejadores de eventos, URLs javascript:) y conserva el formato.
 */
export function sanitizeHtml(html: string): string {
  return DOMPurify.sanitize(html, { USE_PROFILES: { html: true } });
}

/** Comprobacion aproximada: indica si el texto contiene alguna etiqueta HTML. */
export function containsHtml(text: string): boolean {
  return /<[a-z][\s\S]*>/i.test(text);
}
