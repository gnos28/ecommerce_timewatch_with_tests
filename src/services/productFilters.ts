import { Product } from "../types";

export const getOfferProducts = (allProducts: Product[]): Product[] => {
  return [...allProducts]
    .filter(p => p.discountRate > 0)
    .sort((a, b) => b.discountRate - a.discountRate)
    .slice(0, 8);
};

export const getLatestProducts = (allProducts: Product[]): Product[] => {
  return [...allProducts]
    .sort((a, b) => new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime())
    .slice(0, 8);
};

export const getSpecialProducts = (allProducts: Product[]): Product[] => {
  return allProducts.filter(p => p.isSpecial);
};

export const getBestSellerProducts = (allProducts: Product[]): Product[] => {
  return [...allProducts]
    .sort((a, b) => b.salesCount - a.salesCount)
    .slice(0, 8);
};
