// eslint-disable-next-line
const express = require("express");
// eslint-disable-next-line
const mysql = require("mysql2");
// eslint-disable-next-line
const cors = require("cors");

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173", // Vite frontend
    methods: ["GET", "POST", "DELETE", "PUT"],
  })
);
app.use(express.json());

// 🟢 Database connection (Clint's AWS)
const db = mysql.createConnection({
  host: "database-1.cdw6ge5dlp5u.us-east-1.rds.amazonaws.com",
  user: "admin",
  password: "Timndbpw10!",
  database: "zunairahdb",
  port: 3306,
  ssl: {
    rejectUnauthorized: false, // ✅ allows self-signed AWS certs
  },
});


db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to Clint AWS MySQL database!");
  }
});

// 🟠 ROUTES
// READ: Get all employees
app.get("/employees", (req, res) => {
  db.query("SELECT * FROM Employees", (err, results) => {
    if (err) {
      console.error("Error fetching employees:", err);
      res.status(500).send(err);
    } else {
      res.json(results);
    }
  });
});

// CREATE: Add new employee
app.post("/employees", (req, res) => {
  const { firstName, lastName, email, birthdate, salary } = req.body;
  const sql =
    "INSERT INTO Employees (firstName, lastName, email, birthdate, salary) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [firstName, lastName, email, birthdate, salary], (err, result) => {
    if (err) {
      console.error("Error adding employee:", err);
      res.status(500).send(err);
    } else {
      res.json({ id: result.insertId, ...req.body });
    }
  });
});

// UPDATE: Edit employee by ID
app.put("/employees/:id", (req, res) => {
  const { id } = req.params;
  const { firstName, lastName, email, birthdate, salary } = req.body;
  const sql =
    "UPDATE Employees SET firstName=?, lastName=?, email=?, birthdate=?, salary=? WHERE id=?";
  db.query(
    sql,
    [firstName, lastName, email, birthdate, salary, id],
    (err, result) => {
      if (err) {
        console.error("Error updating employee:", err);
        res.status(500).send(err);
      } else {
        res.json({ message: "Employee updated successfully" });
      }
    }
  );
});

// DELETE: Remove employee by ID
app.delete("/employees/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM Employees WHERE id = ?", [id], (err, result) => {
    if (err) {
      console.error("Error deleting employee:", err);
      res.status(500).send(err);
    } else {
      res.sendStatus(204); // success with no content
    }
  });
});

// 🟣 Start server
const PORT = 5050;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
