const express = require("express");
const router = express.Router();

const usuarios = require("../data/usuarios");

// 🔑 LOGIN
router.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = usuarios.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: "Credenciales inválidas" });
  }

  // simulación de token
  const token = "token-" + user.rol;

  res.json({
    token,
    user: {
      id: user.id,
      email: user.email,
      rol: user.rol
    }
  });
});

module.exports = router;