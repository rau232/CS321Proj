# Expense Tracker — MySQL Edition

A full-stack expense tracker with a Node.js/Express backend and MySQL database.

## Prerequisites
- Node.js (v16+)
- MySQL (v8+ recommended)

## Setup

### 1. Create the database
Open your MySQL client and run:
```bash
mysql -u root -p < schema.sql
```

### 2. Configure your database credentials
Edit `server.js` and update the connection pool section:
```js
const pool = mysql.createPool({
  host: "localhost",
  user: "root",       // ← your MySQL username
  password: "",       // ← your MySQL password
  database: "expense_tracker",
});
```

### 3. Install dependencies
```bash
npm install
```

### 4. Start the server
```bash
npm start
```

### 5. Open the app
Visit: [http://localhost:3000](http://localhost:3000)

## Project Structure
```
expense-tracker/
├── schema.sql          # MySQL table definitions
├── server.js           # Express API server
├── package.json
└── public/
    └── index.html      # Frontend (served by Express)
```

## API Endpoints
| Method | Endpoint                  | Description              |
|--------|---------------------------|--------------------------|
| GET    | /api/expenses             | List all expenses        |
| POST   | /api/expenses             | Add a new expense        |
| DELETE | /api/expenses/:id         | Delete an expense by ID  |
| GET    | /api/expenses/summary     | Totals grouped by category |
