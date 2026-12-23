import { createFileRoute } from '@tanstack/react-router';
import { deliverPdf } from '@/lib/news/documents/storage.server';
export const Route = createFileRoute('/api/news-documents/$id')({ server: { handlers: { GET: ({ request, params }) => deliverPdf(request, params.id) } } });
