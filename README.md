# Medicine Availability Finder

A full-stack web app to search medicines, compare live stock/price across nearby
pharmacies, and order for home delivery.

- **Frontend:** React 18 + Vite + react-router-dom (blue/green healthcare UI, mock-free — talks to the real API)
- **Backend:** Node.js + Express + MySQL (JWT auth, REST API)
- **Database:** MySQL (schema + sample data included)

Google Maps and payment gateway (Razorpay/Stripe) integrations are **stubbed** —
buttons are wired up but call placeholder handlers. See "Adding real API keys" below.

---

## 1. Prerequisites

- [Node.js](https://nodejs.org) v18 or later
- [MySQL](https://dev.mysql.com/downloads/) 8.x (or MariaDB) running locally
- VS Code (or any editor)

## 2. Open the project in VS Code

Unzip the project, then in VS Code: **File → Open Folder…** → select the
`medicine-availability-finder` folder. Open two terminals with
**Terminal → New Terminal** (or `` Ctrl+` ``) — one for the backend, one for the frontend.

## 3. Set up the database

```bash
mysql -u root -p < database/schema.sql
```

This creates the `medicine_finder` database, all tables, and sample data
(8 medicines, 4 pharmacies, inventory, demo users).

Demo login credentials (password for all: `password123`):

| Role     | Email                  |
|----------|-------------------------|
| Admin    | admin@medfinder.com     |
| Pharmacy | apollo@medfinder.com    |
| Customer | priya@example.com       |

## 4. Run the backend

```bash
cd backend
cp .env.example .env      # then edit .env with your MySQL password + a JWT secret
npm install
npm run dev                # starts on http://localhost:5000
```

Check it's alive: open http://localhost:5000/api/health — should return `{"status":"ok"}`.

## 5. Run the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev                # starts on http://localhost:5173
```

Open http://localhost:5173 in your browser. The Vite dev server proxies
`/api/*` requests to the backend automatically (see `frontend/vite.config.js`),
so you don't need to configure a base URL for local development.

## 6. Project structure

```
medicine-availability-finder/
├── database/
│   └── schema.sql              # tables + sample data
├── backend/
│   ├── server.js               # Express entrypoint
│   ├── config/db.js            # MySQL connection pool
│   ├── middleware/auth.js      # JWT auth + role guard
│   ├── controllers/            # business logic per resource
│   ├── routes/                 # REST endpoints, mounted in server.js
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── api/                 # axios calls to the backend, one file per resource
    │   ├── context/              # AuthContext, CartContext (React state)
    │   ├── components/           # Header, Footer, shared UI (ui.jsx)
    │   ├── pages/                 # one file per route/screen
    │   └── App.jsx                # react-router route table
    └── vite.config.js
```

## 7. API overview

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | – | Create a customer account |
| POST | `/api/auth/login` | – | Login, returns JWT |
| GET  | `/api/medicines?q=` | – | List/search medicines |
| GET  | `/api/medicines/:id` | – | Medicine detail |
| GET  | `/api/medicines/:id/pharmacies` | – | Nearby pharmacies + stock/price for a medicine |
| GET  | `/api/pharmacies` | – | List pharmacies |
| GET  | `/api/pharmacies/:id/inventory` | – | Full stock list at a pharmacy |
| PUT  | `/api/pharmacies/:id/inventory/:medId` | pharmacy/admin | Update stock/price |
| POST | `/api/orders` | customer | Place an order |
| GET  | `/api/orders` | customer | My order history |
| PATCH| `/api/orders/:id/status` | pharmacy/admin | Advance order status |
| GET/POST/DELETE | `/api/wishlist` | customer | Manage wishlist |
| GET  | `/api/admin/analytics` | admin | Dashboard stats |

## 8. Adding real API keys (optional)

- **Google Maps:** add `GOOGLE_MAPS_API_KEY` in `backend/.env` and
  `VITE_GOOGLE_MAPS_API_KEY` in `frontend/.env`, then wire the "Get Directions"
  button in `frontend/src/pages/PharmacyDetail.jsx` to the Maps JS SDK or a
  static directions URL.
- **Razorpay/Stripe:** add your keys to `backend/.env`, then replace the
  `placeOrder` flow in `frontend/src/pages/Checkout.jsx` with the provider's
  client SDK before calling `POST /api/orders`.

## 9. Common issues

- **`ECONNREFUSED` from the backend** → MySQL isn't running, or the
  credentials in `backend/.env` don't match your local MySQL setup.
- **CORS errors in the browser console** → make sure `CLIENT_ORIGIN` in
  `backend/.env` matches the frontend URL (default `http://localhost:5173`).
- **401 errors after login** → check `JWT_SECRET` is set in `backend/.env`
  and that you're not mixing tokens from a previous session — clear
  `localStorage` in the browser dev tools if needed.
