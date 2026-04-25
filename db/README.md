# Database Folder

This folder keeps database-related artifacts so it's easy to identify what belongs to DB.
Runtime DB code stays in `../backend/src` so Node dependency resolution works correctly.

## Files

- `seed-products.json`
  - Snapshot of the initial product catalog inserted into MongoDB.
  - Source of truth used by backend seeding script is `../backend/src/data/seedProducts.js`.

## MongoDB Collections Used

- `users`
  - Schema/model file: `../backend/src/models/User.js`
- `products`
  - Schema/model file: `../backend/src/models/Product.js`

## Connection

- Mongo connection config: `../backend/src/config/db.js`
- Environment variables: `../backend/.env`
  - `MONGODB_URI`
