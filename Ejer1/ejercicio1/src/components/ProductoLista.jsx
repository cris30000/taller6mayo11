import { useEffect, useState } from "react";
import { obtenerProductos } from "../services/api";

function ProductoLista({ token, user }) {

  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const cargarProductos = async () => {
      try {
        setLoading(true);

        const res = await obtenerProductos(token);
        setProductos(res.data);

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (token) cargarProductos();

  }, [token]);

  if (loading) return <p>Cargando...</p>;

  return (
    <div>
      <h2>Productos</h2>

      {productos.map((p) => (
        <div key={p.id} style={{ marginBottom: "10px" }}>
          
          <p>{p.nombre}</p>

          {/* 🔐 BOTONES CONDICIONADOS POR ROL */}
          {user.rol === "admin" && (
            <div>
              <button onClick={() => console.log("Editar", p.id)}>
                Editar
              </button>

              <button onClick={() => console.log("Eliminar", p.id)}>
                Eliminar
              </button>
            </div>
          )}

        </div>
      ))}
    </div>
  );
}

export default ProductoLista;