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

export function getProductPath(
  name?: string | null,
  id?: number | string
): string {
  const slug = slugifyProductName(name);
  if (slug) return `/products/${slug}`;
  return id !== undefined ? `/products/${id}` : '/products';
}
