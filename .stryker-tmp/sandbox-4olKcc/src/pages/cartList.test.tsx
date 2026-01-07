// @ts-nocheck
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import { createStore } from "redux";
import { BrowserRouter } from "react-router-dom";
import CartListPage from "./cartList";
import rootReducer from "../redux/store"; // This might not be just the reducer, let's check store.ts
import { CartState, Product } from "../types";

// Mocking the root state
const mockInitialState = {
  rCart: {
    allProducts: [],
    cart: [
      {
        id: 1,
        src: "",
        name: "Discounted Watch",
        price: 100, // Original price
        qty: 2,
        discountRate: 20, // 20% off -> $80 each -> $160 subtotal
        category: "watch",
        gender: "men",
        deliveryDays: 3,
        rating: 5,
        maxQuantity: 10,
        description: "",
        addedDate: "2025-01-01",
        isSpecial: false,
        salesCount: 10,
        isAddedToWishlist: false,
      }
    ],
    currentItem: null,
  },
  rw: { wish: [], allProducts: [] },
  notification: { isOpen: false, message: "", title: "" }
};

// Since rootReducer from store.ts might be a composed reducer, I'll check store.ts first.
// But I'll assume it's combined reducers.

function renderWithRedux(
  ui: React.ReactElement,
  { initialState, store = createStore((state: any = initialState) => state, initialState) }: any = {}
) {
  return {
    ...render(
      <Provider store={store}>
        <BrowserRouter>{ui}</BrowserRouter>
      </Provider>
    ),
    store,
  };
}

describe("CartListPage Integration Tests", () => {
  it("should display the correct discounted prices and subtotals", () => {
    renderWithRedux(<CartListPage />, { initialState: mockInitialState });

    // Discounted price: 100 * 0.8 = 80
    // Subtotal for 2 items: 80 * 2 = 160
    
    // Check for discounted price display in the table
    // It should show both original (struck) and discounted
    expect(screen.getByText("80.00$")).toBeInTheDocument();
    
    // Subtotal in table for that row AND in Order Summary
    const subtotalElements = screen.getAllByText("160.00$");
    expect(subtotalElements.length).toBe(2);
    expect(subtotalElements[0]).toBeInTheDocument();
    // The Order Summary section might have multiple instances of text, let's be specific or check total
    const subtotals = screen.getAllByText("160.00$");
    expect(subtotals.length).toBeGreaterThan(0);

    // VAT (20% of 160 = 32)
    expect(screen.getByText("32.00$")).toBeInTheDocument();

    // Delivery ($10)
    expect(screen.getByText("10.00$")).toBeInTheDocument();

    // Total (160 + 32 + 10 = 202)
    expect(screen.getByText("202.00$")).toBeInTheDocument();
  });

  it("should display the delivery date", () => {
    renderWithRedux(<CartListPage />, { initialState: mockInitialState });
    // deliveryDays: 3. Today + 3 days.
    // We don't need exact match of the date string to avoid fragility, 
    // but check if "Arrives in" or "Estimated Delivery Date" is present.
    expect(screen.getByText(/Estimated Delivery Date/i)).toBeInTheDocument();
  });
});
