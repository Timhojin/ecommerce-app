import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const lowStock = product.stock <= 10;

  return (
    <Link to={`/products/${product.id}`} className="product-card">
      <div className="product-card-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="product-card-sku">{product.id}</span>
      </div>
      <div className="product-card-body">
        <span className="product-card-category">{product.category}</span>
        <h3>{product.name}</h3>
        <div className="product-card-footer">
          <span className="price-tag">${product.price.toFixed(2)}</span>
          <span className={`stock-pill ${lowStock ? "stock-low" : ""}`}>
            {product.stock} in stock
          </span>
        </div>
      </div>
    </Link>
  );
}
