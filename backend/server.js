require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { init } = require("./db");
const authRoutes = require("./routes/auth");

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/api/auth", authRoutes);

init()
  .then(() => {
    app.listen(port, () => {
      console.log(`API en http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error("No se pudo conectar a PostgreSQL. Revisa DATABASE_URL en backend/.env");
    console.error(error.message);
    process.exit(1);
  });
