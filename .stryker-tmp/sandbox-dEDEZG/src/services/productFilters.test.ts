// @ts-nocheck
import { getOfferProducts, getLatestProducts, getSpecialProducts, getBestSellerProducts } from "./productFilters";
import { Product } from "../types";

const mockProducts: Product[] = [
  { id: 1, name: "Old", price: 100, discountRate: 0, addedDate: "2020-01-01", isSpecial: false, salesCount: 1, src: "", rating: 5, maxQuantity: 10, description: "", category: "", gender: "", deliveryDays: 1, isAddedToWishlist: false },
  { id: 2, name: "New Discounted", price: 100, discountRate: 20, addedDate: "2025-01-01", isSpecial: true, salesCount: 100, src: "", rating: 5, maxQuantity: 10, description: "", category: "", gender: "", deliveryDays: 1, isAddedToWishlist: false },
  { id: 3, name: "Newest", price: 100, discountRate: 0, addedDate: "2025-02-01", isSpecial: false, salesCount: 50, src: "", rating: 5, maxQuantity: 10, description: "", category: "", gender: "", deliveryDays: 1, isAddedToWishlist: false },
  { id: 4, name: "High Discount", price: 100, discountRate: 50, addedDate: "2024-01-01", isSpecial: false, salesCount: 10, src: "", rating: 5, maxQuantity: 10, description: "", category: "", gender: "", deliveryDays: 1, isAddedToWishlist: false },
];

describe("productFilters", () => {
  it("getOfferProducts should return products with discountRate > 0 sorted by discountRate", () => {
    const result = getOfferProducts(mockProducts);
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe(4); // 50%
    expect(result[1].id).toBe(2); // 20%
  });

  it("getLatestProducts should return products sorted by addedDate", () => {
    const result = getLatestProducts(mockProducts);
    expect(result[0].id).toBe(3); // 2025-02-01
    expect(result[1].id).toBe(2); // 2025-01-01
  });

  it("getSpecialProducts should return products where isSpecial is true", () => {
    const result = getSpecialProducts(mockProducts);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(2);
  });

  it("getBestSellerProducts should return products sorted by salesCount", () => {
    const result = getBestSellerProducts(mockProducts);
    expect(result[0].id).toBe(2); // 100
    expect(result[1].id).toBe(3); // 50
  });
});
