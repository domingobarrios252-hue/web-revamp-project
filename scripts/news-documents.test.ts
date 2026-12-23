import { expect, test } from 'bun:test';
import { PDF_MAX_BYTES, validatePdfUpload, validatePdfStructure } from '../src/lib/news/documents/model';
import { scanPdf } from '../src/lib/news/documents/storage.server';

test('admite PDF hasta 50 MB y rechaza tamaños mayores o vacíos', () => {
  expect(() => validatePdfUpload('reglamento.pdf', 'application/pdf', PDF_MAX_BYTES)).not.toThrow();
  expect(() => validatePdfUpload('reglamento.pdf', 'application/pdf', PDF_MAX_BYTES + 1)).toThrow();
  expect(() => validatePdfUpload('reglamento.pdf', 'application/pdf', 0)).toThrow();
});

test('rechaza archivos que no sean PDF', () => {
  expect(() => validatePdfUpload('reglamento.html', 'application/pdf', 100)).toThrow();
  expect(() => validatePdfUpload('reglamento.pdf', 'text/html', 100)).toThrow();
});

test('comprueba la estructura real, no solo la extensión', () => {
  expect(() => validatePdfStructure('%PDF-1.7\n', 'startxref\n123\n%%EOF\n', true)).not.toThrow();
  expect(() => validatePdfStructure('<html>', 'startxref\n123\n%%EOF\n', true)).toThrow();
  expect(() => validatePdfStructure('%PDF-1.7\n', 'incompleto', true)).toThrow();
  expect(() => validatePdfStructure('%PDF-1.7\n', 'startxref\n123\n%%EOF\n', false)).toThrow();
});

test('valida el PDF por fragmentos y calcula tamaño y huella estables', async () => {
  const text = '%PDF-1.7\n1 0 obj\n<<>>\nendobj\nstartxref\n123\n%%EOF\n';
  const bytes = new TextEncoder().encode(text);
  const body = new ReadableStream<Uint8Array>({ start(controller) {
    controller.enqueue(bytes.slice(0, 3)); controller.enqueue(bytes.slice(3, 20));
    controller.enqueue(bytes.slice(20)); controller.close();
  } });
  const scanned = await scanPdf(body);
  expect(scanned.size).toBe(bytes.length);
  expect(scanned.hash).toBe(new Bun.CryptoHasher('sha256').update(bytes).digest('hex'));
});