import { Link, useNavigate } from "react-router-dom";
import { useTenders } from "../context/TendersContext";
import { useAuth } from "../context/AuthContext";

const statusColors = {
  "פתוח להגשה": "#27ae60",
  "בבדיקה": "#f39c12",
  "נסגר": "#95a5a6",
};

export default function AdminDashboard() {
  const { tenders, deleteTender } = useTenders();
  const { logout } = useAuth();
  const navigate = useNavigate();

  async function handleDelete(id, title) {
    if (window.confirm(`למחוק את המכרז "${title}"?`)) {
      await deleteTender(id);
    }
  }

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <main className="admin-page">
      <div className="admin-header">
        <h2>ניהול מכרזים</h2>
        <div className="admin-actions">
          <Link to="/admin/new" className="btn btn-primary">
            + מכרז חדש
          </Link>
          <button onClick={handleLogout} className="btn btn-secondary">
            התנתק
          </button>
        </div>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>שם המכרז</th>
              <th>קטגוריה</th>
              <th>סטטוס</th>
              <th>מועד אחרון</th>
              <th>פעולות</th>
            </tr>
          </thead>
          <tbody>
            {tenders.map((tender) => (
              <tr key={tender.id}>
                <td className="admin-tender-title">{tender.title}</td>
                <td>
                  <span className="tender-category">{tender.category}</span>
                </td>
                <td>
                  <span
                    className="tender-status"
                    style={{
                      backgroundColor:
                        statusColors[tender.status] || "#3498db",
                    }}
                  >
                    {tender.status}
                  </span>
                </td>
                <td>{tender.deadline}</td>
                <td className="admin-actions-cell">
                  <Link
                    to={`/admin/edit/${tender.id}`}
                    className="btn btn-small btn-primary"
                  >
                    עריכה
                  </Link>
                  <button
                    onClick={() => handleDelete(tender.id, tender.title)}
                    className="btn btn-small btn-danger"
                  >
                    מחיקה
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {tenders.length === 0 && (
          <p className="no-results">אין מכרזים. לחץ "מכרז חדש" להוספה.</p>
        )}
      </div>
    </main>
  );
}
