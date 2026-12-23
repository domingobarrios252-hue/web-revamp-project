import { createHash } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { PDF_MAX_BYTES, validatePdfStructure } from './model';
export const PDF_BUCKET = 'news-documents';
export function readClient(token?: string) {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY']!;
  return createClient<Database>(process.env['SUPABASE_URL']!, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => {
    const headers = new Headers(init?.headers); headers.set('apikey', key);
    if (token) headers.set('Authorization', `Bearer ${token}`); else headers.delete('Authorization');
    return fetch(input, { ...init, headers });
  } } });
}
export async function scanPdf(body: ReadableStream<Uint8Array>) {
  const reader = body.getReader(); const hash = createHash('sha256'); const decoder = new TextDecoder('latin1');
  let size = 0, head = '', tail = '', hasObject = false;
  try {
    for (;;) {
      const { value, done } = await reader.read(); if (done) break;
      size += value.length; if (size > PDF_MAX_BYTES) throw new Error('El PDF supera 50 MB.');
      hash.update(value); const text = decoder.decode(value); if (head.length < 1024) head = (head + text).slice(0, 1024);
      const scan = tail + text; hasObject ||= /\d+\s+\d+\s+obj\b/.test(scan); tail = scan.slice(-2048);
    }
    if (size === 0) throw new Error('PDF vacío.'); validatePdfStructure(head, tail, hasObject);
    return { size, hash: hash.digest('hex') };
  } finally { await reader.cancel().catch(() => {}); reader.releaseLock(); }
}
export async function cleanupPdfFiles(owner: string) {
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const cutoff = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
  const { data } = await supabaseAdmin.from('news_document_files').select('id,storage_path,state,created_at').eq('owner_id', owner).or(`state.eq.garbage,and(state.eq.pending,created_at.lt.${cutoff})`).limit(20);
  for (const file of data ?? []) {
    const { count, error: refError } = await supabaseAdmin.from('news_documents').select('id', { count: 'exact', head: true }).eq('file_id', file.id);
    if (refError || count !== 0) continue;
    const { error } = await supabaseAdmin.storage.from(PDF_BUCKET).remove([file.storage_path]);
    // Keep the tombstone until the signed upload capability has expired.
    if (!error && file.created_at < cutoff) await supabaseAdmin.from('news_document_files').delete().eq('id', file.id);
  }
}
export async function deliverPdf(request: Request, id: string) {
  const token = request.headers.get('Authorization')?.replace(/^Bearer /, ''); const client = readClient(token);
  if (token) { const { error } = await client.auth.getUser(token); if (error) return new Response('Unauthorized', { status: 401 }); }
  const { data: document } = await client.from('news_documents').select('file_id,title').eq('id', id).maybeSingle();
  if (!document) return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { data: file } = await supabaseAdmin.from('news_document_files').select('storage_path,file_name,state').eq('id', document.file_id).single();
  if (!file || file.state !== 'ready') return new Response('Not found', { status: 404 });
  const { data } = await supabaseAdmin.storage.from(PDF_BUCKET).createSignedUrl(file.storage_path, 60);
  if (!data) return new Response('Unavailable', { status: 503 });
  const response = await fetch(data.signedUrl); if (!response.ok || !response.body) return new Response('Unavailable', { status: 503 });
  const download = new URL(request.url).searchParams.get('download') === '1';
  const name = file.file_name.replace(/[\r\n"\\/]/g, '_');
  return new Response(response.body, { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `${download ? 'attachment' : 'inline'}; filename="document.pdf"; filename*=UTF-8''${encodeURIComponent(name)}`, 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex', 'Content-Security-Policy': "sandbox; default-src 'none'" } });
}
