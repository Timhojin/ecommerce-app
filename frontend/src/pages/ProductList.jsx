import { useEffect, useState, useCallback } from "react";
import { fetchProducts } from "../api/productApi.js";
import ProductCard from "../components/ProductCard.jsx";
import SearchBar from "../components/SearchBar.jsx";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("loading"); // loading | ready | error

  const load = useCallback(async (term) => {
    setStatus("loading");
    try {
      const data = await fetchProducts(term);
      setProducts(data);
      setStatus("ready");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load(search);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSearch(term) {
    setSearch(term);
    load(term);
  }

  return (
    <section className="page">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">All items</p>
          <h1>Catalog</h1>
        </div>
        <SearchBar initialValue={search} onSearch={handleSearch} />
      </div>

      {status === "loading" && <p className="status-line">Loading products&hellip;</p>}

      {status === "error" && (
        <p className="status-line status-error">
          Couldn&rsquo;t reach the API. Is the backend running on port 4000?
        </p>
      )}

      {status === "ready" && products.length === 0 && (
        <div className="empty-state">
          <p className="empty-state-code">0 results</p>
          <p>No products match &ldquo;{search}&rdquo;.</p>
        </div>
      )}

      {status === "ready" && products.length > 0 && (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
