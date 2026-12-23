import { useEffect, useRef, useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { documentText, type NewsDocument } from '@/lib/news/documents/model';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
export default function PdfViewer({ document: item, locale, onClose, privatePreview = false }: { document: NewsDocument; locale: 'es' | 'en'; onClose: () => void; privatePreview?: boolean }) {
  const t = documentText[locale]; const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null); const [page, setPage] = useState(1); const [zoom, setZoom] = useState(1); const [loading, setLoading] = useState(true); const [error, setError] = useState(false); const [blobUrl, setBlobUrl] = useState('');
  const canvas = useRef<HTMLCanvasElement>(null); const panel = useRef<HTMLDivElement>(null); const surface = useRef<HTMLDivElement>(null);
  const href = `/api/news-documents/${item.id}`;
  useEffect(() => {
    let cancelled = false; let objectUrl = ''; let loaded: PDFDocumentProxy | undefined; const controller = new AbortController();
    (async () => {
      const headers = new Headers(); if (privatePreview) { const { data } = await supabase.auth.getSession(); if (data.session) headers.set('Authorization', `Bearer ${data.session.access_token}`); }
      const response = await fetch(href, { headers, signal: controller.signal }); if (!response.ok) throw new Error('PDF unavailable');
      const blob = await response.blob(); objectUrl = URL.createObjectURL(blob); if (cancelled) return; setBlobUrl(objectUrl);
      const library = await import('pdfjs-dist'); library.GlobalWorkerOptions.workerSrc = workerUrl;
      loaded = await library.getDocument({ data: new Uint8Array(await blob.arrayBuffer()), enableXfa: false }).promise;
      if (cancelled) { await loaded.loadingTask.destroy(); return; } setPdf(loaded);
    })().catch(() => { if (!cancelled) { setError(true); setLoading(false); } });
    return () => { cancelled = true; controller.abort(); if (objectUrl) URL.revokeObjectURL(objectUrl); void loaded?.loadingTask.destroy(); };
  }, [href, privatePreview]);
  useEffect(() => {
    if (!pdf || !canvas.current) return; let cancelled = false; let task: { cancel: () => void; promise: Promise<void> } | undefined;
    setLoading(true); setError(false);
    (async () => {
      const pdfPage = await pdf.getPage(page); if (cancelled || !canvas.current) return;
      const base = pdfPage.getViewport({ scale: 1 }); const width = Math.max(200, (surface.current?.clientWidth ?? 800) - 24); const view = pdfPage.getViewport({ scale: width / base.width * zoom });
      const target = canvas.current; target.width = Math.ceil(view.width); target.height = Math.ceil(view.height); task = pdfPage.render({ canvas: target, viewport: view }); await task.promise; if (!cancelled) setLoading(false);
    })().catch(() => { if (!cancelled) { setError(true); setLoading(false); } });
    return () => { cancelled = true; task?.cancel(); };
  }, [pdf, page, zoom]);
  return <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}><DialogContent ref={panel} className="z-[80] flex h-[94dvh] w-[96vw] max-w-5xl flex-col gap-3 overflow-hidden p-4 sm:p-6" aria-describedby="pdf-viewer-description">
    <DialogTitle className="pr-8 font-display text-lg text-gold">{item.title}</DialogTitle><DialogDescription id="pdf-viewer-description" className="sr-only">{t.view}: {item.title}</DialogDescription>
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" size="sm" disabled={!pdf || page <= 1 || loading} onClick={() => setPage(page - 1)} aria-label={t.previous}>‹</Button>
      <span className="self-center text-xs" aria-live="polite">{t.page} {page} / {pdf?.numPages ?? '—'}</span>
      <Button variant="outline" size="sm" disabled={!pdf || page >= pdf.numPages || loading} onClick={() => setPage(page + 1)} aria-label={t.next}>›</Button>
      <Button variant="outline" size="sm" disabled={!pdf || zoom <= .5 || loading} onClick={() => setZoom(Math.max(.5, zoom - .25))} aria-label={t.zoomOut}>−</Button>
      <Button variant="outline" size="sm" disabled={!pdf || zoom >= 3 || loading} onClick={() => setZoom(Math.min(3, zoom + .25))} aria-label={t.zoomIn}>+</Button>
      <Button variant="outline" size="sm" onClick={() => { const element = panel.current; if (element?.requestFullscreen) void element.requestFullscreen().catch(() => {}); }} aria-label={t.fullscreen}>⛶</Button>
      <Button variant="outline" size="sm" asChild><a href={blobUrl || `${href}?download=1`} download={`${item.title}.pdf`}>{t.download}</a></Button>
      <Button variant="outline" size="sm" onClick={onClose}>{t.close}</Button>
    </div>
    <div ref={surface} className="min-h-0 flex-1 overflow-auto border border-border bg-surface p-3">
      {loading && <p role="status">{t.loading}</p>}{error && <p role="alert">{t.error}</p>}
      <canvas ref={canvas} role="img" aria-label={`${item.title} — ${t.page} ${page}`} className={error ? 'hidden' : 'mx-auto bg-white'} />
    </div>
    <a className="text-xs text-gold underline" href={blobUrl || href} target="_blank" rel="noopener noreferrer">{t.open}</a>
  </DialogContent></Dialog>;
}
