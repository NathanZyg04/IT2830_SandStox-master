import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Auth.css";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed");
        return;
      }

      // Save token for session
      localStorage.setItem("token", data.token);
      localStorage.setItem("email", data.email);

      navigate("/"); // redirect to dashboard
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  }

return (
  <div className="auth-wrapper">
    <div className="auth-card">
      <h2>Log In</h2>

      <form onSubmit={handleLogin} className="auth-form">
        <div className="input-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="example@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="primary-btn" type="submit">
          Log In
        </button>

        <button
          className="secondary-btn"
          type="button"
          onClick={() => navigate("/signup")}
        >
          Create Account
        </button>
      </form>
    </div>
  </div>
);

}

export default LoginPage;
