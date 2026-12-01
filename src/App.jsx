import { useCart } from "./useCart.js";

// TODO: replace with real products
const PRODUCTS = [];

export default function App() {
  const { items, count, total } = useCart();

  return (
    <main>
      <h1>useCart demo ({count})</h1>
      {/* TODO: products list */}
      {/* TODO: cart list + total */}
    </main>
  );
}
