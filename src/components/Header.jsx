import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="header-link">
          <h1>אשכול נגב מזרחי</h1>
          <p>פורטל מכרזים</p>
        </Link>
      </div>
    </header>
  );
}
