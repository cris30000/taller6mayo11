const express = require("express");
const router = express.Router();

const productos = require("../data/productos");

// 📦 OBTENER PRODUCTOS
router.get("/", (req, res) => {
  const auth = req.headers.authorization;

  if (!auth) {
    return res.status(401).json({ error: "Sin token" });
  }

  res.json(productos);
});

module.exports = router;