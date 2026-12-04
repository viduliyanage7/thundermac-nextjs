export function slugifyProductName(name?: string | null): string {
  if (!name) return '';
  return name
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/['’"”]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const PRODUCT_SLUG_SUFFIX = '-price-in-sri-lanka';

/** Public URL slug for a product, e.g. "iphone-18-pro-price-in-sri-lanka". */
export function getProductSlug(name?: string | null): string {
  const base = slugifyProductName(name);
  return base ? `${base}${PRODUCT_SLUG_SUFFIX}` : '';
}

/** Removes the SEO suffix so old and new URLs resolve to the same product. */
export function stripProductSlugSuffix(slug: string): string {
  return slug.endsWith(PRODUCT_SLUG_SUFFIX)
    ? slug.slice(0, -PRODUCT_SLUG_SUFFIX.length)
    : slug;
}

export function getProductPath(
  name?: string | null,
  id?: number | string
): string {
  const slug = getProductSlug(name);
  if (slug) return `/products/${slug}`;
  return id !== undefined ? `/products/${id}` : '/products';
}
