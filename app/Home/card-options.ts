export type HomeCardProduct = {
  id: number;
  name: string;
  price: number | null;
  main_image: string;
  colours: string | null;
  color_images: string | null;
  storage_variants: string | null;
  Memory_variants: string | null;
  Connectivity_variants: string | null;
  case_size_variants: string | null;
};

function parseStorage(value: string) {
  const match = value.replace(/\s+/g, '').match(/^(\d+(?:\.\d+)?)(tb|gb)?$/i);
  return match ? Number(match[1]) * (match[2]?.toLowerCase() === 'tb' ? 1024 : 1) : Infinity;
}

function parseMemory(value: string) {
  const size = parseInt(value.split(/\s+/)[0], 10);
  return Number.isNaN(size) ? Infinity : size;
}

function parseCaseSize(value: string) {
  const match = value.match(/(\d+)\s*mm/i);
  return match ? Number(match[1]) : Infinity;
}

function splitVariants(value: string | null) {
  return value?.split(',').map(item => item.trim()).filter(Boolean) ?? [];
}

export function getHomeCardOptions(product: HomeCardProduct) {
  return {
    sortedStorageVariants: splitVariants(product.storage_variants).sort((a, b) => parseStorage(a) - parseStorage(b)),
    sortedMemoryVariants: splitVariants(product.Memory_variants).sort((a, b) => parseMemory(a) - parseMemory(b)),
    sortedConnectivityVariants: splitVariants(product.Connectivity_variants),
    sortedCaseSizeVariants: splitVariants(product.case_size_variants).sort((a, b) => parseCaseSize(a) - parseCaseSize(b)),
  };
}
