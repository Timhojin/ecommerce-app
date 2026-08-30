import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, "data", "products.json");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// In-memory store, seeded from data/products.json on boot.
// (Resets on server restart -- swap for a real database when moving past a demo.)
let products = JSON.parse(fs.readFileSync(DATA_PATH, "utf-8"));

function findProductOr404(req, res) {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) {
    res.status(404).json({ message: `No product with id ${req.params.id}` });
    return null;
  }
  return product;
}

/**
 * GET /api/products
 * GET /api/products?search=term
 * Lists every product, or filters by name/category/description when
 * a `search` query param is supplied. Powers the list + search page.
 */
app.get("/api/products", (req, res) => {
  const { search } = req.query;

  if (!search || !search.trim()) {
    return res.json(products);
  }

  const term = search.trim().toLowerCase();
  const results = products.filter(
    (p) =>
      p.name.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term) ||
      p.description.toLowerCase().includes(term)
  );
  res.json(results);
});

/**
 * GET /api/products/:id
 * Fetches a single product. Powers the detail page.
 */
app.get("/api/products/:id", (req, res) => {
  const product = findProductOr404(req, res);
  if (product) res.json(product);
});

/**
 * PUT /api/products/:id
 * Replaces the editable fields of a product. Powers the update page.
 * Body may include any subset of: name, category, description, price, stock, image.
 */
app.put("/api/products/:id", (req, res) => {
  const index = products.findIndex((p) => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: `No product with id ${req.params.id}` });
  }

  const { name, category, description, price, stock, image } = req.body;
  const updated = {
    ...products[index],
    ...(name !== undefined && { name }),
    ...(category !== undefined && { category }),
    ...(description !== undefined && { description }),
    ...(price !== undefined && { price: Number(price) }),
    ...(stock !== undefined && { stock: Number(stock) }),
    ...(image !== undefined && { image }),
  };

  products[index] = updated;
  res.json(updated);
});

app.listen(PORT, () => {
  console.log(`Product API listening on http://localhost:${PORT}`);
});
