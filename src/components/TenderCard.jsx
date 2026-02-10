import { Link } from "react-router-dom";

const statusColors = {
  "פתוח להגשה": "#27ae60",
  "בבדיקה": "#f39c12",
  "נסגר": "#95a5a6",
};

export default function TenderCard({ tender }) {
  const statusColor = statusColors[tender.status] || "#3498db";

  return (
    <Link to={`/tender/${tender.id}`} className="tender-card">
      <div className="tender-card-header">
        <span className="tender-category">{tender.category}</span>
        <span
          className="tender-status"
          style={{ backgroundColor: statusColor }}
        >
          {tender.status}
        </span>
      </div>
      <h3 className="tender-card-title">{tender.title}</h3>
      <p className="tender-card-description">{tender.shortDescription}</p>
      <div className="tender-card-footer">
        <span>תקציב משוער: {tender.estimatedBudget}</span>
        <span>מועד אחרון: {tender.deadline}</span>
      </div>
    </Link>
  );
}
