# Catalog — Product Admin (demo e-commerce app)

A minimal e-commerce admin app: browse/search products, view a product's
detail page, and edit it. Two parts, run independently:

```
ecommerce-app/
├── backend/     Express RESTful API (in-memory data, seeded from JSON)
└── frontend/    React 18 + Vite + React Router
```

## Requirements

- Node.js 18+ and npm

## 1. Run the API

```bash
cd backend
npm install
npm start          # http://localhost:4000
```

## 2. Run the frontend (separate terminal)

```bash
cd frontend
npm install
npm run dev         # http://localhost:5173
```

Open http://localhost:5173. The frontend reads the API base URL from
`frontend/.env` (`VITE_API_URL`, defaults to `http://localhost:4000/api`) —
change it there if you run the backend on a different port or host.

## Pages

| Route                  | Purpose                                                        |
|-------------------------|-----------------------------------------------------------------|
| `/`                     | List all products; search by name/category/description         |
| `/products/:id`         | Product detail view                                             |
| `/products/:id/edit`    | Edit a product's fields and save                                 |

## REST API

| Method | Endpoint                          | Description                          |
|--------|------------------------------------|---------------------------------------|
| GET    | `/api/products`                    | List all products                     |
| GET    | `/api/products?search=term`        | Filter by name/category/description   |
| GET    | `/api/products/:id`                | Fetch one product                     |
| PUT    | `/api/products/:id`                | Update a product (partial body OK)    |

Product shape:

```json
{
  "id": "P-1001",
  "name": "Aviator Field Jacket",
  "category": "Outerwear",
  "description": "…",
  "price": 189.0,
  "stock": 24,
  "image": "https://…"
}
```

## Notes / next steps

- The backend keeps data in memory (seeded from `backend/data/products.json`
  on boot) — it's a demo store, not a database. Swap in Postgres/Mongo/etc.
  behind the same three routes when you're ready to persist real data.
- There's no auth on the update endpoint yet; add it before deploying
  anywhere public.
- To add "create" and "delete", extend `backend/server.js` with
  `POST /api/products` and `DELETE /api/products/:id`, and add the
  corresponding UI actions.
