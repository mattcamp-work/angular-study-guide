export interface ServiceLayerDemoProduct {
  id: string;
  name: string;
  /** Display string for the lesson (avoid formatting pipes in templates). */
  priceDisplay: string;
}

const MOCK_PRODUCTS: readonly ServiceLayerDemoProduct[] = [
  { id: 'p-1', name: 'Desk lamp', priceDisplay: '$42.00' },
  { id: 'p-2', name: 'Notebook set', priceDisplay: '$18.50' },
  { id: 'p-3', name: 'Travel mug', priceDisplay: '$24.00' },
];

export function getMockProductCatalog(): ServiceLayerDemoProduct[] {
  return [...MOCK_PRODUCTS];
}
