import { useState, useEffect } from 'react';
import ProductList from "./components/ProductList";

type Product = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState('');

  let sessionId = sessionStorage.getItem("session_uuid");
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem("session_uuid", sessionId);
  }

  useEffect(() => {
    fetch("/api/products/mock")
      .then((res) => {
        if (!res.ok) {
          setError("Failed to fetch static products");
          return;
        }
        return res.json()
      })
      .then((data: Product[]) => setProducts(data))
      .catch((err) => setError(err));
  }, []);

  return (
    <main>
      <h1>Top Sellers</h1>
      {error && <p>{error}</p>}
      <ProductList products={products} />
    </main>
  );
}

export default App;