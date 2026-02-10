import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    if (isSignup) {
      const { error: signupError } = await signup(email, password);
      if (signupError) {
        setError(signupError.message);
      } else {
        setSuccess("ההרשמה הצליחה! בדוק את האימייל לאישור, או התחבר.");
        setIsSignup(false);
      }
      setSubmitting(false);
    } else {
      const { error: authError } = await login(email, password);
      if (authError) {
        setError("אימייל או סיסמה שגויים");
        setSubmitting(false);
      } else {
        navigate("/admin");
      }
    }
  }

  return (
    <main className="admin-login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>{isSignup ? "הרשמת מנהל" : "כניסת מנהל"}</h2>
        <p>
          {isSignup
            ? "צור חשבון חדש לניהול מכרזים"
            : "הזן אימייל וסיסמה כדי לגשת לממשק הניהול"}
        </p>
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
          placeholder="סיסמה (לפחות 6 תווים)"
          minLength={6}
          required
        />
        {error && <span className="login-error">{error}</span>}
        {success && <span className="login-success">{success}</span>}
        <button type="submit" disabled={submitting}>
          {submitting
            ? isSignup
              ? "נרשם..."
              : "מתחבר..."
            : isSignup
              ? "הרשמה"
              : "כניסה"}
        </button>
        <button
          type="button"
          className="toggle-auth-btn"
          onClick={() => {
            setIsSignup(!isSignup);
            setError("");
            setSuccess("");
          }}
        >
          {isSignup ? "יש לך חשבון? התחבר" : "אין לך חשבון? הירשם"}
        </button>
      </form>
    </main>
  );
}
