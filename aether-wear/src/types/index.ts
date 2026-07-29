import { Product, Category, Brand, ProductImage, ProductVariant, Review, User } from '@prisma/client';

export type ProductWithRelations = Product & {
  category: Category;
  brand: Brand;
  images: ProductImage[];
  variants: ProductVariant[];
  reviews: (Review & {
    user: Pick<User, 'name' | 'image'>;
  })[];
  averageRating?: string;
  reviewCount?: number;
};

export type ProductCardProps = Product & {
  category: Category;
  brand: Brand;
  images: ProductImage[];
  _count: {
    reviews: number;
  };
};

export interface FilterOptions {
  categories: string[];
  brands: string[];
  colors: string[];
  sizes: string[];
  minPrice: number;
  maxPrice: number;
  gender: string[];
}

export interface CartItemWithProduct {
  id: string;
  variantId: string;
  productId: string;
  name: string;
  price: number;
  discount: number;
  color: string;
  size: string;
  image: string;
  quantity: number;
  stock: number;
}

export interface CheckoutData {
  shippingAddress: {
    fullName: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  billingAddress?: {
    fullName: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: 'CARD' | 'UPI' | 'COD';
}
