import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const { error: authError } = await login(email, password);

    if (authError) {
      setError("אימייל או סיסמה שגויים");
      setSubmitting(false);
    } else {
      navigate("/admin");
    }
  }

  return (
    <main className="admin-login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>כניסת מנהל</h2>
        <p>הזן אימייל וסיסמה כדי לגשת לממשק הניהול</p>
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          placeholder="אימייל"
          autoFocus
          required
          dir="ltr"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
          placeholder="סיסמה"
          required
        />
        {error && <span className="login-error">{error}</span>}
        <button type="submit" disabled={submitting}>
          {submitting ? "מתחבר..." : "כניסה"}
        </button>
      </form>
    </main>
  );
}
