import { useState } from "react";
import Login from "./pages/Login";
import Books from "./pages/Books";

export default function App() {

  const [auth, setAuth] = useState(
    !!localStorage.getItem("token")
  );

  return (
    <div>
      {auth ? (
        <Books />
      ) : (
        <Login setAuth={setAuth} />
      )}
    </div>
  );
}