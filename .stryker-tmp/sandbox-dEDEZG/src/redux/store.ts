// @ts-nocheck
import { createStore, combineReducers } from "redux";
import ReduxWish from "./reducers/wish";
import { composeWithDevTools } from "redux-devtools-extension";
import cartReducer from "./reducers/cart-reducer";
import notificationReducer from "./reducers/notificationReducer";

const rootReducer = combineReducers({
  rw: ReduxWish,
  rCart: cartReducer,
  notification: notificationReducer,
});

const store = createStore(rootReducer, composeWithDevTools());

export default store;
