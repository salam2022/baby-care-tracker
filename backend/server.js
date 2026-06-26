const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Baby Care Tracker API is running");
});
app.get("/appointments", (req, res) => {
  db.query(
    "SELECT * FROM appointments",
    (err, results) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(results);
    }
  );
});
app.post("/appointments", (req, res) => {
  const { doctor, appointment_date, note } = req.body;

  const sql =
    "INSERT INTO appointments (doctor, appointment_date, note) VALUES (?, ?, ?)";

  db.query(
    sql,
    [doctor, appointment_date, note],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Appointment added successfully"
      });
    }
  );
});
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});