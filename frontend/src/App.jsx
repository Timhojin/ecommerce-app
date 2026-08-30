import { Routes, Route, Link } from "react-router-dom";
import ProductList from "./pages/ProductList.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import ProductUpdate from "./pages/ProductUpdate.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <Link to="/" className="topbar-brand">
          <span className="topbar-mark">01</span> Catalog
        </Link>
        <span className="topbar-tag">product admin</span>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/products/:id/edit" element={<ProductUpdate />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

function NotFound() {
  return (
    <div className="empty-state">
      <p className="empty-state-code">404</p>
      <p>That page doesn&rsquo;t exist. <Link to="/">Back to the catalog</Link>.</p>
    </div>
  );
}
