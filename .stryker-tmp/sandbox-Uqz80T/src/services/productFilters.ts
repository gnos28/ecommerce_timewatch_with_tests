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
  if (stryMutAct_9fa48("62")) {
    {}
  } else {
    stryCov_9fa48("62");
    return stryMutAct_9fa48("65") ? [...allProducts].sort((a, b) => b.discountRate - a.discountRate).slice(0, 8) : stryMutAct_9fa48("64") ? [...allProducts].filter(p => p.discountRate > 0).slice(0, 8) : stryMutAct_9fa48("63") ? [...allProducts].filter(p => p.discountRate > 0).sort((a, b) => b.discountRate - a.discountRate) : (stryCov_9fa48("63", "64", "65"), (stryMutAct_9fa48("66") ? [] : (stryCov_9fa48("66"), [...allProducts])).filter(stryMutAct_9fa48("67") ? () => undefined : (stryCov_9fa48("67"), p => stryMutAct_9fa48("71") ? p.discountRate <= 0 : stryMutAct_9fa48("70") ? p.discountRate >= 0 : stryMutAct_9fa48("69") ? false : stryMutAct_9fa48("68") ? true : (stryCov_9fa48("68", "69", "70", "71"), p.discountRate > 0))).sort(stryMutAct_9fa48("72") ? () => undefined : (stryCov_9fa48("72"), (a, b) => stryMutAct_9fa48("73") ? b.discountRate + a.discountRate : (stryCov_9fa48("73"), b.discountRate - a.discountRate))).slice(0, 8));
  }
};
export const getLatestProducts = (allProducts: Product[]): Product[] => {
  if (stryMutAct_9fa48("74")) {
    {}
  } else {
    stryCov_9fa48("74");
    return stryMutAct_9fa48("76") ? [...allProducts].slice(0, 8) : stryMutAct_9fa48("75") ? [...allProducts].sort((a, b) => new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()) : (stryCov_9fa48("75", "76"), (stryMutAct_9fa48("77") ? [] : (stryCov_9fa48("77"), [...allProducts])).sort(stryMutAct_9fa48("78") ? () => undefined : (stryCov_9fa48("78"), (a, b) => stryMutAct_9fa48("79") ? new Date(b.addedDate).getTime() + new Date(a.addedDate).getTime() : (stryCov_9fa48("79"), new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()))).slice(0, 8));
  }
};
export const getSpecialProducts = (allProducts: Product[]): Product[] => {
  if (stryMutAct_9fa48("80")) {
    {}
  } else {
    stryCov_9fa48("80");
    return stryMutAct_9fa48("81") ? allProducts : (stryCov_9fa48("81"), allProducts.filter(stryMutAct_9fa48("82") ? () => undefined : (stryCov_9fa48("82"), p => p.isSpecial)));
  }
};
export const getBestSellerProducts = (allProducts: Product[]): Product[] => {
  if (stryMutAct_9fa48("83")) {
    {}
  } else {
    stryCov_9fa48("83");
    return stryMutAct_9fa48("85") ? [...allProducts].slice(0, 8) : stryMutAct_9fa48("84") ? [...allProducts].sort((a, b) => b.salesCount - a.salesCount) : (stryCov_9fa48("84", "85"), (stryMutAct_9fa48("86") ? [] : (stryCov_9fa48("86"), [...allProducts])).sort(stryMutAct_9fa48("87") ? () => undefined : (stryCov_9fa48("87"), (a, b) => stryMutAct_9fa48("88") ? b.salesCount + a.salesCount : (stryCov_9fa48("88"), b.salesCount - a.salesCount))).slice(0, 8));
  }
};