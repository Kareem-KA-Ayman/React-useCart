# React useCart

A shopping-cart custom hook for React, with a small demo app.

## Idea
Put all cart logic (add, remove, change quantity, clear, count, total) inside one custom hook, `useCart()`, so any component can use the cart without knowing how it works.

## Planned techniques
- Custom hook
- `useReducer` with a pure reducer
- `localStorage` persistence (`useEffect`)
- Derived values (`count`, `total`) with `useMemo`
- Stable actions with `useCallback`

## Structure
```
src/
  main.jsx        entry point
  App.jsx         demo UI (products + cart)
  useCart.js      the hook
  cartReducer.js  the reducer
```

## Run
```bash
npm install
npm run dev
```

## Status
Skeleton only. Logic is marked with `TODO`.
