import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [mode, setMode] = useState("login"); // login | signup | reset | newPassword
  const { login, signup, resetPassword, updatePassword, passwordRecovery } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (passwordRecovery) {
      setMode("newPassword");
    }
  }, [passwordRecovery]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSuccess("");

    if (mode === "newPassword") {
      const { error: updateError } = await updatePassword(password);
      if (updateError) {
        setError(updateError.message);
        setSubmitting(false);
      } else {
        setSuccess("הסיסמה עודכנה בהצלחה!");
        setTimeout(() => navigate("/admin"), 1500);
      }
    } else if (mode === "reset") {
      const { error: resetError } = await resetPassword(email);
      if (resetError) {
        setError(resetError.message);
      } else {
        setSuccess("קישור לאיפוס סיסמה נשלח לאימייל שלך.");
      }
      setSubmitting(false);
    } else if (mode === "signup") {
      const { error: signupError } = await signup(email, password);
      if (signupError) {
        setError(signupError.message);
      } else {
        setSuccess("ההרשמה הצליחה! בדוק את האימייל לאישור, או התחבר.");
        setMode("login");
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

  function switchMode(newMode) {
    setMode(newMode);
    setError("");
    setSuccess("");
  }

  const titles = {
    login: "כניסת מנהל",
    signup: "הרשמת מנהל",
    reset: "איפוס סיסמה",
    newPassword: "סיסמה חדשה",
  };

  const descriptions = {
    login: "הזן אימייל וסיסמה כדי לגשת לממשק הניהול",
    signup: "צור חשבון חדש לניהול מכרזים",
    reset: "הזן את האימייל שלך ונשלח לך קישור לאיפוס",
    newPassword: "הזן את הסיסמה החדשה שלך",
  };

  const submitLabels = {
    login: submitting ? "מתחבר..." : "כניסה",
    signup: submitting ? "נרשם..." : "הרשמה",
    reset: submitting ? "שולח..." : "שלח קישור איפוס",
    newPassword: submitting ? "מעדכן..." : "עדכן סיסמה",
  };

  return (
    <main className="admin-login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>{titles[mode]}</h2>
        <p>{descriptions[mode]}</p>
        {mode !== "newPassword" && mode !== "reset" && (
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
        )}
        {mode === "reset" && (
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
        )}
        {(mode === "login" || mode === "signup") && (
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
        )}
        {mode === "newPassword" && (
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
            placeholder="סיסמה חדשה (לפחות 6 תווים)"
            minLength={6}
            autoFocus
            required
          />
        )}
        {error && <span className="login-error">{error}</span>}
        {success && <span className="login-success">{success}</span>}
        <button type="submit" disabled={submitting}>
          {submitLabels[mode]}
        </button>
        {mode !== "newPassword" && (
          <div className="auth-links">
            {mode === "login" && (
              <>
                <button type="button" className="toggle-auth-btn" onClick={() => switchMode("signup")}>
                  אין לך חשבון? הירשם
                </button>
                <button type="button" className="toggle-auth-btn" onClick={() => switchMode("reset")}>
                  שכחת סיסמה?
                </button>
              </>
            )}
            {mode === "signup" && (
              <button type="button" className="toggle-auth-btn" onClick={() => switchMode("login")}>
                יש לך חשבון? התחבר
              </button>
            )}
            {mode === "reset" && (
              <button type="button" className="toggle-auth-btn" onClick={() => switchMode("login")}>
                חזרה לכניסה
              </button>
            )}
          </div>
        )}
      </form>
    </main>
  );
}
