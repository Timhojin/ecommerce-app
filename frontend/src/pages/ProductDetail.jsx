import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProduct } from "../api/productApi.js";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    setStatus("loading");
    fetchProduct(id)
      .then((data) => {
        setProduct(data);
        setStatus("ready");
      })
      .catch((err) => {
        console.error(err);
        setStatus("error");
      });
  }, [id]);

  if (status === "loading") return <p className="status-line">Loading product&hellip;</p>;

  if (status === "error" || !product) {
    return (
      <div className="empty-state">
        <p className="empty-state-code">Not found</p>
        <p>
          Couldn&rsquo;t load <span className="mono">{id}</span>. <Link to="/">Back to the catalog</Link>.
        </p>
      </div>
    );
  }

  const lowStock = product.stock <= 10;

  return (
    <section className="page">
      <Link to="/" className="back-link">
        &larr; Back to catalog
      </Link>

      <div className="detail-layout">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
          <span className="product-card-sku">{product.id}</span>
        </div>

        <div className="detail-body">
          <span className="product-card-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="detail-description">{product.description}</p>

          <dl className="spec-sheet">
            <div>
              <dt>Price</dt>
              <dd className="price-tag">${product.price.toFixed(2)}</dd>
            </div>
            <div>
              <dt>Stock</dt>
              <dd className={lowStock ? "stock-low" : ""}>{product.stock} units</dd>
            </div>
            <div>
              <dt>SKU</dt>
              <dd className="mono">{product.id}</dd>
            </div>
          </dl>

          <Link to={`/products/${product.id}/edit`} className="btn btn-primary">
            Edit item
          </Link>
        </div>
      </div>
    </section>
  );
}
