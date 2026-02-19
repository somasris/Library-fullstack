import { useState } from "react";
import API from "../api";
import "./Login.css";

export default function Login({ setAuth }) {

  const [form, setForm] = useState({
    username: "",
    password: ""
  });

  // 👁️ Show/Hide Password
  const [showPassword, setShowPassword] = useState(false);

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
    <div className="login-container">
      <div className="login-card">

        <h2>Login</h2>

        <input
          value={form.username}
          placeholder="username"
          onChange={e =>
            setForm({ ...form, username: e.target.value })
          }
        />

        {/* PASSWORD WITH ICON */}
        <div className="password-box">
          <input
            value={form.password}
            placeholder="password"
            type={showPassword ? "text" : "password"}
            onChange={e =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <span 
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>

        <button onClick={login}>Login</button>

        {/* ✅ SIGNUP BUTTON */}
        <p className="signup-text">
          New user? 
          <span 
            className="signup-link"
            onClick={() => window.location.href = "/signup"}
          >
            Create Account
          </span>
        </p>

      </div>
    </div>
  );
}
