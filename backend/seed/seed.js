// Optional helper: prints instructions for loading schema.sql.
// The actual sample data lives in database/schema.sql — this file
// exists so `npm run seed` gives a clear pointer for new devs.
console.log(`
To load the database schema and sample data, run:

  mysql -u root -p < ../database/schema.sql

Demo login credentials (password for all: "password123"):
  Admin:    admin@medfinder.com
  Pharmacy: apollo@medfinder.com
  Customer: priya@example.com
`);
