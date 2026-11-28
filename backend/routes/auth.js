const express = require("express");
const bcrypt = require("bcryptjs");
const { pool } = require("../db");

const router = express.Router();

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

router.post("/register", async (req, res) => {
  const nombre = String(req.body?.nombre || "").trim();
  const email = normalizeEmail(req.body?.email);
  const password = String(req.body?.password || "");

  if (!nombre || !email || !password) {
    return res.status(400).json({ success: false, error: "Faltan datos" });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ success: false, error: "Correo inválido" });
  }

  if (password.length < 6) {
    return res.status(400).json({
      success: false,
      error: "La contraseña debe tener al menos 6 caracteres",
    });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);
    await pool.query(
      "INSERT INTO usuarios (nombre, email, password_hash) VALUES ($1, $2, $3)",
      [nombre, email, passwordHash]
    );
    return res.status(201).json({ success: true });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        error: "Este correo ya está registrado",
      });
    }

    console.error("Error en registro:", error);
    return res.status(500).json({
      success: false,
      error: "No se pudo crear la cuenta",
    });
  }
});

router.post("/login", async (req, res) => {
  const email = normalizeEmail(req.body?.email);
  const password = String(req.body?.password || "");

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      error: "Por favor completa todos los campos",
    });
  }

  try {
    const result = await pool.query(
      "SELECT id, nombre, email, password_hash FROM usuarios WHERE email = $1",
      [email]
    );
    const user = result.rows[0];

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({
        success: false,
        error: "Credenciales incorrectas",
      });
    }

    return res.json({
      success: true,
      user: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Error en login:", error);
    return res.status(500).json({
      success: false,
      error: "No se pudo iniciar sesión",
    });
  }
});

module.exports = router;
