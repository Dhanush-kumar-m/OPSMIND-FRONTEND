import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // 🔤 Continuous typing effect
  const text = "OpsMind AI";
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const navigate = useNavigate();

  // 🔐 Already logged-in safety
  useEffect(() => {
    if (localStorage.getItem("token")) {
      navigate("/home");
    }
  }, [navigate]);

  // ✨ Continuous typing logic
  useEffect(() => {
    const speed = isDeleting ? 80 : 140;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // typing
        setTypedText(text.slice(0, typedText.length + 1));

        if (typedText.length + 1 === text.length) {
          setTimeout(() => setIsDeleting(true), 1000); // pause after typing
        }
      } else {
        // deleting
        setTypedText(text.slice(0, typedText.length - 1));

        if (typedText.length === 0) {
          setIsDeleting(false);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, text]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      navigate("/home");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* 🌈 Continuous Typing Title */}
        <h2 className="typing-title">{typedText}|</h2>

        <p>Context-Aware Corporate Knowledge Assistant</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}

export default Login;
