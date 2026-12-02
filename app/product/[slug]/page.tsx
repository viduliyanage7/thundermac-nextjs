export const dynamic = 'force-dynamic';

import { notFound, permanentRedirect } from 'next/navigation';
import { resolveProductBySlug } from '@/lib/productLookup';

export default async function LegacyProductRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = await resolveProductBySlug(slug);

  if (!resolved) {
    notFound();
  }

  permanentRedirect(`/products/${resolved.canonicalSlug}`);
}
