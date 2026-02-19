import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Books from "./pages/Books";

export default function App() {

  const [auth, setAuth] = useState(!!localStorage.getItem("token"));

  return (
    <Routes>
      <Route path="/" element={auth ? <Books /> : <Login setAuth={setAuth} />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
