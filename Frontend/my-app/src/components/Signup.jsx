import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import "./Auth.css";

import { apiRequest } from "../lib/api.js";
import { useAuth } from "../context/AuthContext.jsx";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { signIn } = useAuth();

  const handleSignup = async (event) => {
    event.preventDefault();

    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError(
        "Password must have at least 6 characters."
      );
      return;
    }

    try {
      setError("");
      setLoading(true);

      const data = await apiRequest("/auth/signup", {
        method: "POST",

        body: {
          name,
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
        onSubmit={handleSignup}
      >
        <h1>Create account</h1>

        <p className="auth-subtitle">
          Start tracking your job applications.
        </p>

        <label>Name</label>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(event) =>
            setName(event.target.value)
          }
        />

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
          placeholder="Create a password"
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
          {loading
            ? "Creating account..."
            : "Create account"}
        </button>

        <p className="auth-bottom-text">
          Already have an account?{" "}

          <Link to="/login">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;