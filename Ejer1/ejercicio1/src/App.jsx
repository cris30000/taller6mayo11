import { useState } from "react";
import Login from "./components/Login";
import ProductoLista from "./components/ProductoLista";

function App() {

  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);

  if (!token) {
    return (
      <Login setToken={setToken} setUser={setUser} />
    );
  }

  return (
    <ProductoLista token={token} user={user} />
  );
}

export default App;