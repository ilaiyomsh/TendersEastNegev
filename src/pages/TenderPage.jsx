import { useParams, Link } from "react-router-dom";
import { useTenders } from "../context/TendersContext";

const statusColors = {
  "פתוח להגשה": "#27ae60",
  "בבדיקה": "#f39c12",
  "נסגר": "#95a5a6",
};

export default function TenderPage() {
  const { id } = useParams();
  const { tenders } = useTenders();
  const tender = tenders.find((t) => t.id === Number(id));

  if (!tender) {
    return (
      <main className="tender-page">
        <div className="not-found">
          <h2>המכרז לא נמצא</h2>
          <Link to="/" className="back-link">
            חזרה לעמוד הראשי
          </Link>
        </div>
      </main>
    );
  }

  const statusColor = statusColors[tender.status] || "#3498db";

  return (
    <main className="tender-page">
      <Link to="/" className="back-link">
        &larr; חזרה לכל המכרזים
      </Link>

      <article className="tender-detail">
        <div className="tender-detail-header">
          <div>
            <span className="tender-category">{tender.category}</span>
            <span
              className="tender-status"
              style={{ backgroundColor: statusColor }}
            >
              {tender.status}
            </span>
          </div>
          <h2>{tender.title}</h2>
        </div>

        <section className="tender-section">
          <h3>תיאור המכרז</h3>
          <p>{tender.fullDescription}</p>
        </section>

        <section className="tender-section tender-info-grid">
          <div className="info-item">
            <strong>תאריך פרסום</strong>
            <span>{tender.publishDate}</span>
          </div>
          <div className="info-item">
            <strong>מועד אחרון להגשה</strong>
            <span>{tender.deadline}</span>
          </div>
          <div className="info-item">
            <strong>תקציב משוער</strong>
            <span>{tender.estimatedBudget}</span>
          </div>
          <div className="info-item">
            <strong>קטגוריה</strong>
            <span>{tender.category}</span>
          </div>
        </section>

        <section className="tender-section">
          <h3>איש קשר</h3>
          <div className="contact-info">
            <p>
              <strong>שם:</strong> {tender.contactPerson}
            </p>
            <p>
              <strong>דוא"ל:</strong>{" "}
              <a href={`mailto:${tender.contactEmail}`}>
                {tender.contactEmail}
              </a>
            </p>
            <p>
              <strong>טלפון:</strong>{" "}
              <a href={`tel:${tender.contactPhone}`}>{tender.contactPhone}</a>
            </p>
          </div>
        </section>

        <section className="tender-section">
          <h3>קישורים ומסמכים</h3>
          <ul className="links-list">
            {tender.links.map((link, index) => (
              <li key={index}>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
