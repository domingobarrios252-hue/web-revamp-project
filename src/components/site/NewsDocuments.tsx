import { lazy, Suspense, useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { documentText, formatPdfSize, type NewsDocument } from '@/lib/news/documents/model';
import { Button } from '@/components/ui/button';
const PdfViewer = lazy(() => import('./PdfViewer'));
export function NewsDocuments({ newsId, locale }: { newsId: string; locale: 'es' | 'en' }) {
  const [documents, setDocuments] = useState<NewsDocument[]>([]); const [selected, setSelected] = useState<NewsDocument | null>(null); const t = documentText[locale];
  useEffect(() => { let active = true; setDocuments([]); supabase.from('news_documents').select('*').eq('news_id', newsId).order('sort_order').order('id').then(({ data, error }) => { if (active && !error) setDocuments(data ?? []); }); return () => { active = false; }; }, [newsId]);
  if (!documents.length) return null;
  return <section aria-label={t.section} className="mt-10 border-t border-border pt-6"><h2 className="mb-4 font-display text-xl uppercase tracking-widest text-gold">{t.section}</h2><div className="space-y-3">{documents.map((document) => <div key={document.id} className="grid min-w-0 gap-3 border border-border bg-surface p-4 sm:grid-cols-[minmax(0,1fr)_auto]">
    <div className="flex min-w-0 gap-3"><FileText className="mt-1 h-6 w-6 shrink-0 text-gold" aria-hidden /><div className="min-w-0"><h3 className="break-words font-condensed font-bold">{document.title}</h3>{document.description && <p className="mt-1 break-words text-sm text-muted-foreground">{document.description}</p>}<p className="mt-1 text-xs text-muted-foreground">PDF · {formatPdfSize(document.size_bytes)}</p></div></div>
    <div className="flex flex-wrap items-center gap-2"><Button variant="outline" onClick={() => setSelected(document)}>{t.view}</Button><Button variant="outline" asChild><a href={`/api/news-documents/${document.id}?download=1`}>{t.download}</a></Button></div>
  </div>)}</div>{selected && <Suspense fallback={<p role="status">{t.loading}</p>}><PdfViewer document={selected} locale={locale} onClose={() => setSelected(null)} /></Suspense>}</section>;
}
