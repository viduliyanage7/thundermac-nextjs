export type DefaultSelection = {
  price: number;
  /** Attribute values of the variation that carries this price. */
  variants: string[];
  inStock: boolean;
};

/** The option to preselect in a group: the one in the default variation, else the first. */
export function pickDefault(names: string[], selection?: DefaultSelection): string {
  return names.find((name) => selection?.variants.includes(name.trim())) ?? names[0];
}
