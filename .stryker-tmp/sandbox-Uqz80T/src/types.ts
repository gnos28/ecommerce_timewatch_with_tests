// @ts-nocheck
export interface Product {
  id: number;
  src: string;
  name: string;
  price: number;
  rating: number;
  maxQuantity: number;
  description: string;
  isAddedToWishlist: boolean;
  oldPrice?: number;
  category: string;
  gender: string;
  deliveryDays: number;
  discountRate: number;
  addedDate: string;
  isSpecial: boolean;
  salesCount: number;
}

export interface CartItem extends Product {
  qty: number;
}

export interface WishItem extends Product {
  toCountWish: number;
  isWished?: {
    dis: any; // Result of side-effects stored in state (anti-pattern)
    diss: any;
  }; // Based on the reducer logic
}

export interface Action {
  type: string;
  payload?: any;
}

export interface CartState {
  allProducts: Product[];
  cart: CartItem[];
  currentItem: Product | null;
}

export interface WishState {
  allProducts: Product[];
  wish: WishItem[];
}

export interface NotificationState {
  isOpen: boolean;
  message: string;
  title: string;
}

export interface RootState {
  rCart: CartState;
  rw: WishState;
  notification: NotificationState;
}
