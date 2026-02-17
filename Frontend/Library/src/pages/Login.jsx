import { useState } from "react";
import API from "../api";

export default function Login({ setAuth }) {

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  const login = async () => {

    try {

      const res = await API.post("/auth/login", form);

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      setAuth(true);

    } catch (err) {
      alert("Login failed");
      console.log(err);
    }
  };

  return (
    <div>

      <h2>Login</h2>

      <input
        value={form.username}
        placeholder="username"
        onChange={e =>
          setForm({ ...form, username: e.target.value })
        }
      />

      <input
        value={form.password}
        placeholder="password"
        type="password"
        onChange={e =>
          setForm({ ...form, password: e.target.value })
        }
      />

      <button onClick={login}>Login</button>

      <p>Owner: owner / 123</p>
      <p>User: user / 123</p>

    </div>
  );
}