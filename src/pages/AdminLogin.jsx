import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (login(password)) {
      navigate("/admin");
    } else {
      setError("סיסמה שגויה");
      setPassword("");
    }
  }

  return (
    <main className="admin-login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>כניסת מנהל</h2>
        <p>הזן סיסמה כדי לגשת לממשק הניהול</p>
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
          placeholder="סיסמה"
          autoFocus
        />
        {error && <span className="login-error">{error}</span>}
        <button type="submit">כניסה</button>
      </form>
    </main>
  );
}
