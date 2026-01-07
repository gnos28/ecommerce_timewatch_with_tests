// @ts-nocheck
function stryNS_9fa48() {
  var g = typeof globalThis === 'object' && globalThis && globalThis.Math === Math && globalThis || new Function("return this")();
  var ns = g.__stryker__ || (g.__stryker__ = {});
  if (ns.activeMutant === undefined && g.process && g.process.env && g.process.env.__STRYKER_ACTIVE_MUTANT__) {
    ns.activeMutant = g.process.env.__STRYKER_ACTIVE_MUTANT__;
  }
  function retrieveNS() {
    return ns;
  }
  stryNS_9fa48 = retrieveNS;
  return retrieveNS();
}
stryNS_9fa48();
function stryCov_9fa48() {
  var ns = stryNS_9fa48();
  var cov = ns.mutantCoverage || (ns.mutantCoverage = {
    static: {},
    perTest: {}
  });
  function cover() {
    var c = cov.static;
    if (ns.currentTestId) {
      c = cov.perTest[ns.currentTestId] = cov.perTest[ns.currentTestId] || {};
    }
    var a = arguments;
    for (var i = 0; i < a.length; i++) {
      c[a[i]] = (c[a[i]] || 0) + 1;
    }
  }
  stryCov_9fa48 = cover;
  cover.apply(null, arguments);
}
function stryMutAct_9fa48(id) {
  var ns = stryNS_9fa48();
  function isActive(id) {
    if (ns.activeMutant === id) {
      if (ns.hitCount !== void 0 && ++ns.hitCount > ns.hitLimit) {
        throw new Error('Stryker: Hit count limit reached (' + ns.hitCount + ')');
      }
      return true;
    }
    return false;
  }
  stryMutAct_9fa48 = isActive;
  return isActive(id);
}
import { Product } from "../types";
export const getOfferProducts = (allProducts: Product[]): Product[] => {
  if (stryMutAct_9fa48("0")) {
    {}
  } else {
    stryCov_9fa48("0");
    return stryMutAct_9fa48("3") ? [...allProducts].sort((a, b) => b.discountRate - a.discountRate).slice(0, 8) : stryMutAct_9fa48("2") ? [...allProducts].filter(p => p.discountRate > 0).slice(0, 8) : stryMutAct_9fa48("1") ? [...allProducts].filter(p => p.discountRate > 0).sort((a, b) => b.discountRate - a.discountRate) : (stryCov_9fa48("1", "2", "3"), (stryMutAct_9fa48("4") ? [] : (stryCov_9fa48("4"), [...allProducts])).filter(stryMutAct_9fa48("5") ? () => undefined : (stryCov_9fa48("5"), p => stryMutAct_9fa48("9") ? p.discountRate <= 0 : stryMutAct_9fa48("8") ? p.discountRate >= 0 : stryMutAct_9fa48("7") ? false : stryMutAct_9fa48("6") ? true : (stryCov_9fa48("6", "7", "8", "9"), p.discountRate > 0))).sort(stryMutAct_9fa48("10") ? () => undefined : (stryCov_9fa48("10"), (a, b) => stryMutAct_9fa48("11") ? b.discountRate + a.discountRate : (stryCov_9fa48("11"), b.discountRate - a.discountRate))).slice(0, 8));
  }
};
export const getLatestProducts = (allProducts: Product[]): Product[] => {
  if (stryMutAct_9fa48("12")) {
    {}
  } else {
    stryCov_9fa48("12");
    return stryMutAct_9fa48("14") ? [...allProducts].slice(0, 8) : stryMutAct_9fa48("13") ? [...allProducts].sort((a, b) => new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()) : (stryCov_9fa48("13", "14"), (stryMutAct_9fa48("15") ? [] : (stryCov_9fa48("15"), [...allProducts])).sort(stryMutAct_9fa48("16") ? () => undefined : (stryCov_9fa48("16"), (a, b) => stryMutAct_9fa48("17") ? new Date(b.addedDate).getTime() + new Date(a.addedDate).getTime() : (stryCov_9fa48("17"), new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()))).slice(0, 8));
  }
};
export const getSpecialProducts = (allProducts: Product[]): Product[] => {
  if (stryMutAct_9fa48("18")) {
    {}
  } else {
    stryCov_9fa48("18");
    return stryMutAct_9fa48("19") ? allProducts : (stryCov_9fa48("19"), allProducts.filter(stryMutAct_9fa48("20") ? () => undefined : (stryCov_9fa48("20"), p => p.isSpecial)));
  }
};
export const getBestSellerProducts = (allProducts: Product[]): Product[] => {
  if (stryMutAct_9fa48("21")) {
    {}
  } else {
    stryCov_9fa48("21");
    return stryMutAct_9fa48("23") ? [...allProducts].slice(0, 8) : stryMutAct_9fa48("22") ? [...allProducts].sort((a, b) => b.salesCount - a.salesCount) : (stryCov_9fa48("22", "23"), (stryMutAct_9fa48("24") ? [] : (stryCov_9fa48("24"), [...allProducts])).sort(stryMutAct_9fa48("25") ? () => undefined : (stryCov_9fa48("25"), (a, b) => stryMutAct_9fa48("26") ? b.salesCount + a.salesCount : (stryCov_9fa48("26"), b.salesCount - a.salesCount))).slice(0, 8));
  }
};