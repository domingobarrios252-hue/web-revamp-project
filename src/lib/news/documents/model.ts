export const PDF_MAX_BYTES = 50 * 1024 * 1024;
export type NewsDocument = { id: string; news_id: string; file_id: string; title: string; description: string; size_bytes: number; sort_order: number };
export function validatePdfUpload(name: string, mime: string, size: number) {
  if (!/\.pdf$/i.test(name) || mime !== 'application/pdf') throw new Error('Solo se admiten archivos PDF.');
  if (size <= 0 || size > PDF_MAX_BYTES) throw new Error('Cada PDF debe ocupar entre 1 byte y 50 MB.');
}
export function validatePdfStructure(head: string, tail: string, hasObject: boolean) {
  if (!/^%PDF-(1\.[0-7]|2\.0)[\r\n]/.test(head) || !hasObject || !/startxref\s+\d+\s+%%EOF\s*$/.test(tail)) throw new Error('El archivo no tiene una estructura PDF válida.');
}
export function formatPdfSize(bytes: number) { return bytes < 1048576 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1048576).toFixed(1)} MB`; }
export const documentText = {
  es: { section: 'Documentación adjunta', view: 'Ver PDF', download: 'Descargar PDF', close: 'Cerrar visor', previous: 'Página anterior', next: 'Página siguiente', zoomIn: 'Ampliar', zoomOut: 'Reducir', fullscreen: 'Pantalla completa', open: 'Abrir PDF en otra pestaña', loading: 'Cargando PDF…', error: 'No se puede mostrar este PDF. Puedes abrirlo o descargarlo.', page: 'Página' },
  en: { section: 'Attached documents', view: 'View PDF', download: 'Download PDF', close: 'Close viewer', previous: 'Previous page', next: 'Next page', zoomIn: 'Zoom in', zoomOut: 'Zoom out', fullscreen: 'Full screen', open: 'Open PDF in another tab', loading: 'Loading PDF…', error: 'This PDF cannot be displayed. You can open or download it.', page: 'Page' },
};
