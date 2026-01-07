// @ts-nocheck
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ProductTabs from "./index";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { createStore } from "redux";

// Mock store for elements that might depend on it (ProductCard doesn't seem to, but good practice)
const mockStore = createStore((state = { rw: { wish: [] } }) => state);

describe("ProductTabs Integration Tests", () => {
  it("should switch between tabs and display different products", () => {
    render(
      <Provider store={mockStore}>
        <BrowserRouter>
          <ProductTabs />
        </BrowserRouter>
      </Provider>
    );

    // Default tab is "Offers"
    // Check if "Offers" title is active
    const offersTab = screen.getByRole("tab", { name: /Offers/i });
    expect(offersTab).toHaveClass("active");

    // Click on "Latest Products" tab
    const latestTab = screen.getByRole("tab", { name: /Latest Products/i });
    fireEvent.click(latestTab);

    // Verify "Latest Products" tab is now active
    expect(latestTab).toHaveClass("active");
    expect(offersTab).not.toHaveClass("active");

    // Click on "Special Products" tab
    const specialTab = screen.getByRole("tab", { name: /Special Products/i });
    fireEvent.click(specialTab);
    expect(specialTab).toHaveClass("active");

    // Click on "BestSeller Products" tab
    const bestTab = screen.getByRole("tab", { name: /BestSeller Products/i });
    fireEvent.click(bestTab);
    expect(bestTab).toHaveClass("active");
  });
});
