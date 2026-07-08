import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./Auth.css";

import { apiRequest } from "../lib/api.js";
import { useAuth } from "../context/AuthContext.jsx";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { signIn } = useAuth();

  const handleLogin = async (event) => {
    event.preventDefault();

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setError("");
      setLoading(true);

      const data = await apiRequest("/auth/login", {
        method: "POST",

        body: {
          email,
          password,
        },

        auth: false,
      });

      signIn(data);

      navigate("/dashboard");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Link to="/login" className="auth-logo">
        <div className="auth-logo-box">A</div>

        <span>ApplyDesk</span>
      </Link>

      <form
        className="auth-card"
        onSubmit={handleLogin}
      >
        <h1>Welcome back</h1>

        <p className="auth-subtitle">
          Log in to manage your applications.
        </p>

        <label>Email</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) =>
            setEmail(event.target.value)
          }
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) =>
            setPassword(event.target.value)
          }
        />

        {error && (
          <p className="form-error">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="auth-button"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Log in"}
        </button>

        <p className="auth-bottom-text">
          Don't have an account?{" "}

          <Link to="/signup">
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;