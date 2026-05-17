const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ─── MySQL Connection Pool ────────────────────────────────────────────────────
// Edit these values to match your MySQL setup
const pool = mysql.createPool({
  host: "localhost",
  user: "root",        // your MySQL username
  password: "",        // your MySQL password
  database: "expense_tracker",
  waitForConnections: true,
  connectionLimit: 10,
});

// ─── Routes ───────────────────────────────────────────────────────────────────

// GET all expenses (newest first)
app.get("/api/expenses", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM expenses ORDER BY date DESC, created_at DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch expenses" });
  }
});

// POST a new expense
app.post("/api/expenses", async (req, res) => {
  const { amount, category, date } = req.body;

  if (!amount || !category || !date) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const [result] = await pool.query(
      "INSERT INTO expenses (amount, category, date) VALUES (?, ?, ?)",
      [amount, category, date]
    );
    const [rows] = await pool.query("SELECT * FROM expenses WHERE id = ?", [
      result.insertId,
    ]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add expense" });
  }
});

// DELETE an expense by ID
app.delete("/api/expenses/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM expenses WHERE id = ?", [req.params.id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete expense" });
  }
});

// GET summary (totals by category)
app.get("/api/expenses/summary", async (req, res) => {
  try {
    const [totals] = await pool.query(
      "SELECT category, SUM(amount) AS total FROM expenses GROUP BY category ORDER BY total DESC"
    );
    const [[{ grand_total }]] = await pool.query(
      "SELECT SUM(amount) AS grand_total FROM expenses"
    );
    res.json({ totals, grand_total: grand_total || 0 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to generate summary" });
  }
});

// ─── Start Server ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Expense Tracker running at http://localhost:${PORT}`);
});
