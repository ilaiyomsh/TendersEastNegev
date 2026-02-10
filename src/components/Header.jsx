import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { isAuthenticated } = useAuth();

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="header-link">
          <h1>אשכול נגב מזרחי</h1>
          <p>פורטל מכרזים</p>
        </Link>
        <nav className="header-nav">
          {isAuthenticated ? (
            <Link to="/admin" className="header-nav-link">
              ניהול
            </Link>
          ) : (
            <Link to="/admin/login" className="header-nav-link">
              כניסת מנהל
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
