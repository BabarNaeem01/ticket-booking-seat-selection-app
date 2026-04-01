const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();
const PORT = 4108;

app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "assignment3_app8"
});

app.get("/seats", async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT id, label, status FROM seats ORDER BY id ASC");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Database error", error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`App 8 server running on http://localhost:${PORT}`);
});
