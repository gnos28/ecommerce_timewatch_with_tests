// @ts-nocheck
import ReduxWish from "./wish";
import { WishState, Product } from "../../types";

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

describe("ReduxWish", () => {
  const initialState: WishState = {
    allProducts: [mockProduct],
    wish: [],
  };

  it("should handle ADD_TO_WISH", () => {
    const action = {
      type: "ADD_TO_WISH",
      payload: { product: mockProduct },
    };
    const newState = ReduxWish(initialState, action as any);
    expect(newState.wish).toHaveLength(1);
    expect(newState.wish[0].id).toBe(1);
  });

  it("should not double add to wish", () => {
    const stateWithItem: WishState = {
      ...initialState,
      wish: [{ ...mockProduct, toCountWish: 1, isWished: { dis: "true", diss: "red" } }],
    };
    const action = {
      type: "ADD_TO_WISH",
      payload: { product: mockProduct },
    };
    const newState = ReduxWish(stateWithItem, action as any);
    expect(newState.wish).toHaveLength(1);
  });

  it("should handle DELETE_FROM_WISH", () => {
    const stateWithItem: WishState = {
      ...initialState,
      wish: [{ ...mockProduct, toCountWish: 1, isWished: { dis: "true", diss: "red" } }],
    };
    const action = {
      type: "DELETE_FROM_WISH",
      payload: 1,
    };
    const newState = ReduxWish(stateWithItem, action as any);
    expect(newState.wish).toHaveLength(0);
  });
});
