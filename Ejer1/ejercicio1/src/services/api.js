import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000"
});

export const login = (data) => API.post("/login", data);

export const obtenerProductos = (token) =>
  API.get("/productos", {
    headers: {
      Authorization: token
    }
  });