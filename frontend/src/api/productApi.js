import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const client = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

/**
 * GET /products (optionally filtered with ?search=term)
 * @param {string} [search]
 */
export async function fetchProducts(search) {
  const { data } = await client.get("/products", {
    params: search ? { search } : {},
  });
  return data;
}

/**
 * GET /products/:id
 * @param {string} id
 */
export async function fetchProduct(id) {
  const { data } = await client.get(`/products/${id}`);
  return data;
}

/**
 * PUT /products/:id
 * @param {string} id
 * @param {object} updates - any subset of name, category, description, price, stock, image
 */
export async function updateProduct(id, updates) {
  const { data } = await client.put(`/products/${id}`, updates);
  return data;
}

export default client;
