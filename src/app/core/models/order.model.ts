export interface OrderDetail {
  productId: number;
  productName?: string;
  quantityKg: number;
  unitPrice?: number;
  lineTotal?: number;
}

export interface Order {
  orderId?: number;
  clientId?: number;
  clientName?: string;
  orderCode?: string;
  orderDate?: string;
  incoterm?: string;
  status?: string;
  orderDetails?: OrderDetail[];
}

export interface OrderRequest {
  clientId: number;
  orderCode: string;
  orderDate: string;
  incoterm?: string;
  status?: string;
  orderDetails?: OrderDetail[];
}
