import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { validatePdfUpload } from './documents/model';
const idSchema = z.object({ newsId: z.string().uuid() });
export const prepareNewsPdf = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
.inputValidator((input) => idSchema.extend({ name: z.string().min(1).max(250), size: z.number().int(), mime: z.string() }).parse(input))
.handler(async ({ data, context }) => {
  validatePdfUpload(data.name, data.mime, data.size);
  const { data: allowed, error: permissionError } = await context.supabase.rpc('can_edit_news_documents', { _news: data.newsId });
  if (permissionError || !allowed) throw new Error('No tienes permiso para adjuntar PDF a esta noticia.');
  const { PDF_BUCKET, cleanupPdfFiles } = await import('./documents/storage.server');
  await cleanupPdfFiles(context.userId);
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const id = crypto.randomUUID(); const path = `${context.userId}/${id}.pdf`;
  const { error } = await supabaseAdmin.from('news_document_files').insert({ id, owner_id: context.userId, storage_path: path, file_name: data.name, size_bytes: data.size }); if (error) throw new Error(error.message);
  const { data: signed, error: signError } = await supabaseAdmin.storage.from(PDF_BUCKET).createSignedUploadUrl(path, { upsert: false });
  if (signError || !signed) { await supabaseAdmin.from('news_document_files').delete().eq('id', id); throw new Error('No se pudo preparar la subida.'); }
  return { id, url: signed.signedUrl };
});
export const completeNewsPdf = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
.inputValidator((input) => idSchema.extend({ fileId: z.string().uuid(), title: z.string().trim().min(1).max(200), replaceId: z.string().uuid().nullable().default(null) }).parse(input))
.handler(async ({ data, context }) => {
  const { data: allowed, error: permissionError } = await context.supabase.rpc('can_edit_news_documents', { _news: data.newsId });
  if (permissionError || !allowed) throw new Error('No autorizado.');
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { PDF_BUCKET, scanPdf, cleanupPdfFiles } = await import('./documents/storage.server');
  const { data: file } = await supabaseAdmin.from('news_document_files').select('*').eq('id', data.fileId).eq('owner_id', context.userId).eq('state', 'pending').single();
  if (!file) throw new Error('Archivo no encontrado.');
  try {
    const { data: signed } = await supabaseAdmin.storage.from(PDF_BUCKET).createSignedUrl(file.storage_path, 60); if (!signed) throw new Error('La subida no está completa.');
    const response = await fetch(signed.signedUrl); if (!response.ok || !response.body) throw new Error('La subida no está completa.');
    const scanned = await scanPdf(response.body); if (scanned.size !== file.size_bytes) throw new Error('El tamaño del PDF no coincide.');
    const { data: id, error } = await supabaseAdmin.rpc('finish_news_document', { _news: data.newsId, _actor: context.userId, _file: file.id, _size: scanned.size, _hash: scanned.hash, _title: data.title, ...(data.replaceId ? { _replace: data.replaceId } : {}) });
    if (error) throw new Error(error.message); await cleanupPdfFiles(context.userId); return { id };
  } catch (error) { await supabaseAdmin.from('news_document_files').update({ state: 'garbage' }).eq('id', file.id).eq('state', 'pending'); await cleanupPdfFiles(context.userId); throw error; }
});
export const changeNewsPdf = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
.inputValidator((input) => idSchema.extend({ action: z.enum(['save','remove']), documentId: z.string().uuid(), title: z.string().trim().min(1).max(200), description: z.string().max(1000), order: z.number().int().min(0).max(100000) }).parse(input))
.handler(async ({ data, context }) => {
  const { data: allowed, error: permissionError } = await context.supabase.rpc('can_edit_news_documents', { _news: data.newsId }); if (permissionError || !allowed) throw new Error('No autorizado.');
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  if (data.action === 'remove') { const { error } = await supabaseAdmin.rpc('remove_news_document', { _news: data.newsId, _actor: context.userId, _document: data.documentId }); if (error) throw new Error(error.message); }
  else {
    // Recheck permission inside the same database operation, not only before it.
    const { error } = await context.supabase.rpc('edit_news_document_metadata', { _news: data.newsId, _document: data.documentId, _title: data.title, _description: data.description, _order: data.order }); if (error) throw new Error(error.message);
  }
  const { cleanupPdfFiles } = await import('./documents/storage.server'); await cleanupPdfFiles(context.userId); return { ok: true };
});
export const cancelNewsPdf = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth])
.inputValidator((input) => z.object({ fileId: z.string().uuid() }).parse(input))
.handler(async ({ data, context }) => { const { supabaseAdmin } = await import('@/integrations/supabase/client.server'); await supabaseAdmin.from('news_document_files').update({ state: 'garbage' }).eq('id', data.fileId).eq('owner_id', context.userId).eq('state','pending'); const { cleanupPdfFiles } = await import('./documents/storage.server'); await cleanupPdfFiles(context.userId); return { ok: true }; });
