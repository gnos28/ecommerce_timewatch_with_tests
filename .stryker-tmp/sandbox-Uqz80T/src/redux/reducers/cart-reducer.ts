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
import * as actionTypes from "./cart-types";
import allProducts from "../../services/watches";
import { CartState, CartItem, Product, Action } from "../../types";
const INITIAL_STATE: CartState = stryMutAct_9fa48("0") ? {} : (stryCov_9fa48("0"), {
  allProducts: allProducts,
  //products without qty
  cart: stryMutAct_9fa48("1") ? ["Stryker was here"] : (stryCov_9fa48("1"), []),
  //product with added qty
  currentItem: null
});
const cartReducer = (state: CartState = INITIAL_STATE, action: Action): CartState => {
  if (stryMutAct_9fa48("2")) {
    {}
  } else {
    stryCov_9fa48("2");
    switch (action.type) {
      case actionTypes.LOAD_PRODUCTS:
        if (stryMutAct_9fa48("3")) {} else {
          stryCov_9fa48("3");
          return stryMutAct_9fa48("4") ? {} : (stryCov_9fa48("4"), {
            ...state,
            allProducts: stryMutAct_9fa48("5") ? [] : (stryCov_9fa48("5"), [...state.allProducts, action.payload.products])
          });
        }
      case actionTypes.ADD_TO_CART:
        if (stryMutAct_9fa48("6")) {} else {
          stryCov_9fa48("6");
          //get the item from products array
          //const products = action.payload.products;
          const item = state.allProducts.find(stryMutAct_9fa48("7") ? () => undefined : (stryCov_9fa48("7"), prod => stryMutAct_9fa48("10") ? prod.id !== action.payload.id : stryMutAct_9fa48("9") ? false : stryMutAct_9fa48("8") ? true : (stryCov_9fa48("8", "9", "10"), prod.id === action.payload.id)));
          if (stryMutAct_9fa48("13") ? false : stryMutAct_9fa48("12") ? true : stryMutAct_9fa48("11") ? item : (stryCov_9fa48("11", "12", "13"), !item)) return state;
          const currentQtyInCart = stryMutAct_9fa48("16") ? state.cart.find(cartItem => cartItem.id === item.id)?.qty && 0 : stryMutAct_9fa48("15") ? false : stryMutAct_9fa48("14") ? true : (stryCov_9fa48("14", "15", "16"), (stryMutAct_9fa48("17") ? state.cart.find(cartItem => cartItem.id === item.id).qty : (stryCov_9fa48("17"), state.cart.find(stryMutAct_9fa48("18") ? () => undefined : (stryCov_9fa48("18"), cartItem => stryMutAct_9fa48("21") ? cartItem.id !== item.id : stryMutAct_9fa48("20") ? false : stryMutAct_9fa48("19") ? true : (stryCov_9fa48("19", "20", "21"), cartItem.id === item.id)))?.qty)) || 0);
          if (stryMutAct_9fa48("25") ? currentQtyInCart < item.maxQuantity : stryMutAct_9fa48("24") ? currentQtyInCart > item.maxQuantity : stryMutAct_9fa48("23") ? false : stryMutAct_9fa48("22") ? true : (stryCov_9fa48("22", "23", "24", "25"), currentQtyInCart >= item.maxQuantity)) {
            if (stryMutAct_9fa48("26")) {
              {}
            } else {
              stryCov_9fa48("26");
              return state;
            }
          }

          //check if the item is in cart already
          const inCart = state.cart.find(stryMutAct_9fa48("27") ? () => undefined : (stryCov_9fa48("27"), cartItem => stryMutAct_9fa48("30") ? cartItem.id !== action.payload.id : stryMutAct_9fa48("29") ? false : stryMutAct_9fa48("28") ? true : (stryCov_9fa48("28", "29", "30"), cartItem.id === action.payload.id)));
          return stryMutAct_9fa48("31") ? {} : (stryCov_9fa48("31"), {
            ...state,
            cart: inCart ? state.cart.map(stryMutAct_9fa48("32") ? () => undefined : (stryCov_9fa48("32"), cartItem => (stryMutAct_9fa48("35") ? cartItem.id !== action.payload.id : stryMutAct_9fa48("34") ? false : stryMutAct_9fa48("33") ? true : (stryCov_9fa48("33", "34", "35"), cartItem.id === action.payload.id)) ? stryMutAct_9fa48("36") ? {} : (stryCov_9fa48("36"), {
              ...cartItem,
              qty: stryMutAct_9fa48("37") ? cartItem.qty - 1 : (stryCov_9fa48("37"), cartItem.qty + 1)
            }) : cartItem)) : stryMutAct_9fa48("38") ? [] : (stryCov_9fa48("38"), [...state.cart, stryMutAct_9fa48("39") ? {} : (stryCov_9fa48("39"), {
              ...item,
              qty: 1
            })])
          });
        }
      case actionTypes.DELETE_FROM_CART:
        if (stryMutAct_9fa48("40")) {} else {
          stryCov_9fa48("40");
          return stryMutAct_9fa48("41") ? {} : (stryCov_9fa48("41"), {
            ...state,
            cart: stryMutAct_9fa48("42") ? state.cart : (stryCov_9fa48("42"), state.cart.filter(stryMutAct_9fa48("43") ? () => undefined : (stryCov_9fa48("43"), item => stryMutAct_9fa48("46") ? item.id === action.payload.id : stryMutAct_9fa48("45") ? false : stryMutAct_9fa48("44") ? true : (stryCov_9fa48("44", "45", "46"), item.id !== action.payload.id))))
          });
        }
      case actionTypes.ADJUST_QUANTITY:
        if (stryMutAct_9fa48("47")) {} else {
          stryCov_9fa48("47");
          return stryMutAct_9fa48("48") ? {} : (stryCov_9fa48("48"), {
            ...state,
            cart: state.cart.map(stryMutAct_9fa48("49") ? () => undefined : (stryCov_9fa48("49"), item => (stryMutAct_9fa48("52") ? item.id !== action.payload.id : stryMutAct_9fa48("51") ? false : stryMutAct_9fa48("50") ? true : (stryCov_9fa48("50", "51", "52"), item.id === action.payload.id)) ? stryMutAct_9fa48("53") ? {} : (stryCov_9fa48("53"), {
              ...item,
              qty: action.payload.qty
            }) : item)),
            currentItem: (stryMutAct_9fa48("56") ? state.currentItem || state.currentItem.id === action.payload.id : stryMutAct_9fa48("55") ? false : stryMutAct_9fa48("54") ? true : (stryCov_9fa48("54", "55", "56"), state.currentItem && (stryMutAct_9fa48("58") ? state.currentItem.id !== action.payload.id : stryMutAct_9fa48("57") ? true : (stryCov_9fa48("57", "58"), state.currentItem.id === action.payload.id)))) ? {
              ...state.currentItem,
              qty: action.payload.qty
            } as any // casting to any because Product doesn't have qty, but strictly currentItem in state is Product | null. If it needs qty, type should be CartItem | null
            : state.currentItem
          });
        }
      case actionTypes.LOAD_CURRENT_ITEM:
        if (stryMutAct_9fa48("59")) {} else {
          stryCov_9fa48("59");
          return stryMutAct_9fa48("60") ? {} : (stryCov_9fa48("60"), {
            ...state,
            currentItem: action.payload
          });
        }
      default:
        if (stryMutAct_9fa48("61")) {} else {
          stryCov_9fa48("61");
          return state;
        }
    }
  }
};
export default cartReducer;