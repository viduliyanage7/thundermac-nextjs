export type VariantGroup = {
  attribute_name: string;
  variants: string;
};

const priceAttributes = new Set(['Storage', 'Memory', 'Connectivity', 'Case Size']);

export function getCardOptions(groups: VariantGroup[]) {
  return groups.flatMap(group => {
    const isColor = group.variants.includes('#');
    if (!isColor && !priceAttributes.has(group.attribute_name)) return [];

    const items = group.variants.split(',').flatMap(raw => {
      const [name, color, image] = raw.split(':').map(value => value.trim());
      return name ? [{ name, color, image }] : [];
    });
    return items.length ? [{ attribute: group.attribute_name, isColor, items }] : [];
  });
}
