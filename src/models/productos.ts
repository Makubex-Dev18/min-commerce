import type { Product } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: 'Zapatillas Urbanas',
    price: 179.99,
    imageUrl: 'https://placehold.co/300x300',
    category: 'Calzado',
    onSale: true,
    salesPrice:150.00,
  },
    {
    id: 2,
    name: 'Casaca unisex',
    price: 129.99,
    imageUrl: 'https://placehold.co/300x300',
    category: 'Ropa',
    onSale: false
  },
  {
    id: 3 ,
    name: 'Pokera masculina 23',
    price: 69.99,
    imageUrl: 'https://placehold.co/300x300',
    category: 'Ropa',
    onSale: true,
    salesPrice:45.00,
  },
  // ...otros productos
];