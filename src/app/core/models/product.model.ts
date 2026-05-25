export interface Product {
  productId?: number;
  categoryId: number;
  name: string;
  variety?: string;
  caliber?: string;
  unitMeasure: string;
  boxWeightKg?: number;
  initialStockKg?: number;
  totalStockKg?: number;
  reservedStockKg?: number;
  availableStockKg?: number;
  isOwnProduction: boolean;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
