import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ username:"", email:"", password:"" });
  const navigate = useNavigate();

  const signup = async () => {
    await API.post("/auth/register", form);
    alert("Registered! Now login");
    navigate("/");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Signup</h2>

        <input placeholder="Username" onChange={e=>setForm({...form,username:e.target.value})}/>
        <input placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})}/>
        <input type="password" placeholder="Password" onChange={e=>setForm({...form,password:e.target.value})}/>

        <button onClick={signup}>Register</button>
      </div>
    </div>
  );
}
