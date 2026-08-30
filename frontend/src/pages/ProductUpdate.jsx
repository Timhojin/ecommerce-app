import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { fetchProduct, updateProduct } from "../api/productApi.js";

const EMPTY_FORM = {
  name: "",
  category: "",
  description: "",
  price: "",
  stock: "",
  image: "",
};

export default function ProductUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [saveState, setSaveState] = useState("idle"); // idle | saving | error

  useEffect(() => {
    setStatus("loading");
    fetchProduct(id)
      .then((data) => {
        setForm({
          name: data.name,
          category: data.category,
          description: data.description,
          price: String(data.price),
          stock: String(data.stock),
          image: data.image,
        });
        setStatus("ready");
      })
      .catch((err) => {
        console.error(err);
        setStatus("error");
      });
  }, [id]);

  function handleChange(field) {
    return (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaveState("saving");
    try {
      await updateProduct(id, {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      });
      navigate(`/products/${id}`);
    } catch (err) {
      console.error(err);
      setSaveState("error");
    }
  }

  if (status === "loading") return <p className="status-line">Loading item&hellip;</p>;

  if (status === "error") {
    return (
      <div className="empty-state">
        <p className="empty-state-code">Not found</p>
        <p>
          Couldn&rsquo;t load <span className="mono">{id}</span> for editing. <Link to="/">Back to the catalog</Link>.
        </p>
      </div>
    );
  }

  return (
    <section className="page">
      <Link to={`/products/${id}`} className="back-link">
        &larr; Back to item
      </Link>

      <div className="page-header">
        <div>
          <p className="page-eyebrow">Editing {id}</p>
          <h1>Update item</h1>
        </div>
      </div>

      <form className="edit-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input type="text" value={form.name} onChange={handleChange("name")} required />
        </label>

        <label>
          Category
          <input type="text" value={form.category} onChange={handleChange("category")} required />
        </label>

        <label>
          Description
          <textarea rows={4} value={form.description} onChange={handleChange("description")} required />
        </label>

        <div className="form-row">
          <label>
            Price (USD)
            <input
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={handleChange("price")}
              required
            />
          </label>

          <label>
            Stock
            <input
              type="number"
              min="0"
              step="1"
              value={form.stock}
              onChange={handleChange("stock")}
              required
            />
          </label>
        </div>

        <label>
          Image URL
          <input type="text" value={form.image} onChange={handleChange("image")} required />
        </label>

        {saveState === "error" && (
          <p className="status-line status-error">Save failed. Check the API server and try again.</p>
        )}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saveState === "saving"}>
            {saveState === "saving" ? "Saving\u2026" : "Save changes"}
          </button>
          <Link to={`/products/${id}`} className="btn btn-ghost">
            Cancel
          </Link>
        </div>
      </form>
    </section>
  );
}
