import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Ruta test
app.get("/", (req, res) => {
  res.json({
    message: "API arranca",
    status: 200
  });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Error interno del sv"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});

import { pool } from "./src/config/db.js";

app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1");
    res.json({
      message: "DB conectada",
      rows
    });
  } catch (error) {
  res.status(500).json({ 
    error: error.message,
    full: error
  });
}
});


app.get("/especialidades", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM especialidades WHERE activo = 1"
    );

    res.json(rows);

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.post("/especialidades", async (req, res) => {

  try {

    const { nombre } = req.body;

    const [result] = await pool.query(
      "INSERT INTO especialidades (nombre) VALUES (?)",
      [nombre]
    );

    res.status(201).json({
      message: "Especialidad creada",
      id: result.insertId,
      nombre
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});