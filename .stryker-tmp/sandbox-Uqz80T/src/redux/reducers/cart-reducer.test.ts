// @ts-nocheck
import cartReducer from "./cart-reducer";
import * as actionTypes from "./cart-types";
import { CartState, Product } from "../../types";

const mockProduct: Product = {
  id: 1,
  src: "test.jpg",
  name: "Test Watch",
  price: 100,
  rating: 5,
  maxQuantity: 10,
  description: "Test description",
  isAddedToWishlist: false,
  category: "watch",
  gender: "men",
  deliveryDays: 3,
  discountRate: 0,
  addedDate: "2025-01-01",
  isSpecial: false,
  salesCount: 10,
};

describe("cartReducer", () => {
  const initialState: CartState = {
    allProducts: [mockProduct],
    cart: [],
    currentItem: null,
  };

  it("should return the initial state", () => {
    expect(cartReducer(undefined, {} as any)).toEqual({
      allProducts: expect.any(Array),
      cart: [],
      currentItem: null,
    });
  });

  it("should handle ADD_TO_CART", () => {
    const action = {
      type: actionTypes.ADD_TO_CART,
      payload: { id: 1 },
    };
    const newState = cartReducer(initialState, action as any);
    expect(newState.cart).toHaveLength(1);
    expect(newState.cart[0].id).toBe(1);
    expect(newState.cart[0].qty).toBe(1);
  });

  it("should increment quantity if ADD_TO_CART is called for an item already in cart", () => {
    const stateWithItem: CartState = {
      ...initialState,
      cart: [{ ...mockProduct, qty: 1 }],
    };
    const action = {
      type: actionTypes.ADD_TO_CART,
      payload: { id: 1 },
    };
    const newState = cartReducer(stateWithItem, action as any);
    expect(newState.cart).toHaveLength(1);
    expect(newState.cart[0].qty).toBe(2);
  });

  it("should not increment quantity beyond maxQuantity", () => {
    const stateAtMax: CartState = {
      ...initialState,
      cart: [{ ...mockProduct, qty: 10 }],
    };
    const action = {
      type: actionTypes.ADD_TO_CART,
      payload: { id: 1 },
    };
    const newState = cartReducer(stateAtMax, action as any);
    expect(newState.cart[0].qty).toBe(10);
  });

  it("should handle DELETE_FROM_CART", () => {
    const stateWithItem: CartState = {
      ...initialState,
      cart: [{ ...mockProduct, qty: 1 }],
    };
    const action = {
      type: actionTypes.DELETE_FROM_CART,
      payload: { id: 1 },
    };
    const newState = cartReducer(stateWithItem, action as any);
    expect(newState.cart).toHaveLength(0);
  });

  it("should handle ADJUST_QUANTITY", () => {
    const stateWithItem: CartState = {
      ...initialState,
      cart: [{ ...mockProduct, qty: 1 }],
    };
    const action = {
      type: actionTypes.ADJUST_QUANTITY,
      payload: { id: 1, qty: 5 },
    };
    const newState = cartReducer(stateWithItem, action as any);
    expect(newState.cart[0].qty).toBe(5);
  });

  it("should handle LOAD_CURRENT_ITEM", () => {
    const action = {
      type: actionTypes.LOAD_CURRENT_ITEM,
      payload: mockProduct,
    };
    const newState = cartReducer(initialState, action as any);
    expect(newState.currentItem).toEqual(mockProduct);
  });
});
