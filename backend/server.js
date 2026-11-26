const express = require("express");
const { Pool } = require("pg");

const app = express();
const PORT = 3000;

app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || "my-postgres",
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

// Test database connection
pool
  .query("SELECT NOW()")
  .then(() => console.log("PostgreSQL connected successfully"))
  .catch((err) => console.error("Database connection error:", err.message));

// Register patient
app.post("/api/patients", async (req, res) => {
  try {
    const { first_name, last_name, age, gender, email, city, country } =
      req.body;

    const query = `
            INSERT INTO patient_details
            (first_name, last_name, age, gender, email, city, country, registration_date)
            VALUES ($1, $2, $3, $4, $5, $6, $7, CURRENT_DATE)
            RETURNING *;
        `;

    const values = [first_name, last_name, age, gender, email, city, country];

    const result = await pool.query(query, values);

    res.status(201).json({
      message: "Patient registered successfully!",
      patient: result.rows[0],
    });
  } catch (error) {
    console.error("Registration error:", error.message);
    res.status(500).json({
      message: "Patient registration failed",
      error: error.message,
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend running on port ${PORT}`);
});
