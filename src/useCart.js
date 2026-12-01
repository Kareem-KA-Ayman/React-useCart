import { useReducer } from "react";
import { cartReducer, initialState } from "./cartReducer.js";

export function useCart() {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // TODO: load from / save to localStorage
  // TODO: addItem, removeItem, setQty, clear
  // TODO: count and total (useMemo)

  return {
    items: state.items,
    count: 0,
    total: 0,
  };
}
