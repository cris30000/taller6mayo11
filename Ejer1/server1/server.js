const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 🔐 USUARIOS DE PRUEBA
const users = [
  { id: 1, email: "admin@test.com", password: "123", rol: "admin" },
  { id: 2, email: "user@test.com", password: "123", rol: "user" }
];

// 📦 PRODUCTOS
const productos = [
  { id: 1, nombre: "Laptop" },
  { id: 2, nombre: "Mouse" }
];

// 🔑 LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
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

// 📦 PRODUCTOS PROTEGIDOS
app.get("/productos", (req, res) => {
  const auth = req.headers.authorization;

  if (!auth) {
    return res.status(401).json({ error: "Sin token" });
  }

  res.json(productos);
});

// 🚀 SERVER
app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});