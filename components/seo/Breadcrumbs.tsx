import { siteOrigin, storefrontPages } from '@/lib/seo';
import JsonLd from './JsonLd';

export type Crumb = { name: string; path: string };

/** Home, then each storefront page on the way to \`path\`. */
export function crumbsForPath(path: string): Crumb[] {
  const names: Record<string, string> = storefrontPages;
  const segments = path.split('/').filter(Boolean);
  return [
    { name: 'Home', path: '/' },
    ...segments
      .map((_, index) => `/${segments.slice(0, index + 1).join('/')}`)
      .filter((crumbPath) => names[crumbPath])
      .map((crumbPath) => ({ name: names[crumbPath], path: crumbPath })),
  ];
}

export default function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: new URL(crumb.path, siteOrigin).href,
        })),
      }}
    />
  );
}
