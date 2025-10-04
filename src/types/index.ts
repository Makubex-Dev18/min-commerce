export interface Product {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
  onSale: boolean;
  salesPrice?: number;
}