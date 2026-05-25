export interface Provider {
  providerId?: number;
  companyName: string;
  taxId: string;
  productType?: string;
  contactEmail?: string;
  contactPhone?: string;
  address?: string;
  isActive: boolean;
  totalPurchases?: number;
  totalVolumeKg?: number;
  totalAmount?: number;
  lastPurchaseDate?: Date | string | null;
  mainProducts?: string[];
  createdBy?: string;
  createdAt?: Date;
  updatedBy?: string;
  updatedAt?: Date;
  deletedAt?: Date;
  restoredAt?: Date;
}
