import { useState } from "react";
import TenderCard from "../components/TenderCard";
import { useTenders } from "../context/TendersContext";

const allStatuses = ["הכל", "פתוח להגשה", "בבדיקה", "נסגר"];

export default function HomePage() {
  const { tenders, loading } = useTenders();
  const [filterStatus, setFilterStatus] = useState("הכל");

  const filtered =
    filterStatus === "הכל"
      ? tenders
      : tenders.filter((t) => t.status === filterStatus);

  return (
    <main className="home-page">
      <section className="filters">
        {allStatuses.map((status) => (
          <button
            key={status}
            className={`filter-btn ${filterStatus === status ? "active" : ""}`}
            onClick={() => setFilterStatus(status)}
          >
            {status}
          </button>
        ))}
      </section>

      {loading ? (
        <p className="no-results">טוען מכרזים...</p>
      ) : (
        <section className="tenders-grid">
          {filtered.map((tender) => (
            <TenderCard key={tender.id} tender={tender} />
          ))}
          {filtered.length === 0 && (
            <p className="no-results">לא נמצאו מכרזים בסטטוס זה</p>
          )}
        </section>
      )}
    </main>
  );
}
