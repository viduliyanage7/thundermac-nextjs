import { storefrontMetadata } from '@/lib/seo';

export const metadata = storefrontMetadata('/services');

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
