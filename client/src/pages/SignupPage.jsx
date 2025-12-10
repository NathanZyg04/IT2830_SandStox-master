import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../Auth.css";


function SignupPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignup(e) {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5001/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Signup failed");
        return;
      }

      alert("Account created!");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  }

    return (
    <div className="auth-wrapper">
        <div className="auth-card">
        <h2>Create Account</h2>

        <form onSubmit={handleSignup} className="auth-form">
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
            Create Account
            </button>

            <button
            className="secondary-btn"
            type="button"
            onClick={() => navigate("/login")}
            >
            Back to Login
            </button>
        </form>
        </div>
    </div>
    );

}

export default SignupPage;
