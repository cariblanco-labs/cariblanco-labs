/** The drawings in the windows of "How we work", as one cacheable file. */
import type { APIRoute } from 'astro';
import { processMocksDocument } from '@/components/visuals/process-mocks';

export const GET: APIRoute = () => new Response(processMocksDocument, { headers: { 'Content-Type': 'image/svg+xml' } });
