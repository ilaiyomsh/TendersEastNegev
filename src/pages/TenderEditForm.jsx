import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useTenders } from "../context/TendersContext";

const statusOptions = ["פתוח להגשה", "בבדיקה", "נסגר"];

const emptyTender = {
  title: "",
  shortDescription: "",
  fullDescription: "",
  status: "פתוח להגשה",
  publishDate: "",
  deadline: "",
  estimatedBudget: "",
  category: "",
  contactPerson: "",
  contactEmail: "",
  contactPhone: "",
  links: [],
};

export default function TenderEditForm() {
  const { id } = useParams();
  const isNew = !id;
  const { tenders, updateTender, addTender } = useTenders();
  const navigate = useNavigate();

  const existing = !isNew ? tenders.find((t) => t.id === Number(id)) : null;
  const [form, setForm] = useState(existing || emptyTender);
  const [newLinkLabel, setNewLinkLabel] = useState("");
  const [newLinkUrl, setNewLinkUrl] = useState("");
  const [saving, setSaving] = useState(false);

  if (!isNew && !existing) {
    return (
      <main className="admin-page">
        <div className="not-found">
          <h2>המכרז לא נמצא</h2>
          <Link to="/admin" className="back-link">
            חזרה לניהול
          </Link>
        </div>
      </main>
    );
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleAddLink() {
    if (!newLinkLabel.trim() || !newLinkUrl.trim()) return;
    setForm((prev) => ({
      ...prev,
      links: [...prev.links, { label: newLinkLabel, url: newLinkUrl }],
    }));
    setNewLinkLabel("");
    setNewLinkUrl("");
  }

  function handleRemoveLink(index) {
    setForm((prev) => ({
      ...prev,
      links: prev.links.filter((_, i) => i !== index),
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);

    if (isNew) {
      await addTender(form);
    } else {
      await updateTender(Number(id), form);
    }

    navigate("/admin");
  }

  return (
    <main className="admin-page">
      <Link to="/admin" className="back-link">
        &larr; חזרה לניהול
      </Link>

      <form className="edit-form" onSubmit={handleSubmit}>
        <h2>{isNew ? "מכרז חדש" : "עריכת מכרז"}</h2>

        <div className="form-group">
          <label>שם המכרז</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>תיאור קצר</label>
          <input
            name="shortDescription"
            value={form.shortDescription}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>תיאור מלא</label>
          <textarea
            name="fullDescription"
            value={form.fullDescription}
            onChange={handleChange}
            rows={5}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>סטטוס</label>
            <select name="status" value={form.status} onChange={handleChange}>
              {statusOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>קטגוריה</label>
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>תאריך פרסום</label>
            <input
              type="date"
              name="publishDate"
              value={form.publishDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>מועד אחרון להגשה</label>
            <input
              type="date"
              name="deadline"
              value={form.deadline}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>תקציב משוער</label>
            <input
              name="estimatedBudget"
              value={form.estimatedBudget}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>איש קשר</label>
            <input
              name="contactPerson"
              value={form.contactPerson}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>דוא"ל</label>
            <input
              type="email"
              name="contactEmail"
              value={form.contactEmail}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>טלפון</label>
            <input
              name="contactPhone"
              value={form.contactPhone}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label>קישורים ומסמכים</label>
          <ul className="edit-links-list">
            {form.links.map((link, index) => (
              <li key={index}>
                <span>
                  {link.label} - {link.url}
                </span>
                <button
                  type="button"
                  className="btn btn-small btn-danger"
                  onClick={() => handleRemoveLink(index)}
                >
                  הסר
                </button>
              </li>
            ))}
          </ul>
          <div className="add-link-row">
            <input
              placeholder="שם הקישור"
              value={newLinkLabel}
              onChange={(e) => setNewLinkLabel(e.target.value)}
            />
            <input
              placeholder="כתובת URL"
              value={newLinkUrl}
              onChange={(e) => setNewLinkUrl(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-small btn-primary"
              onClick={handleAddLink}
            >
              הוסף
            </button>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving
              ? "שומר..."
              : isNew
                ? "צור מכרז"
                : "שמור שינויים"}
          </button>
          <Link to="/admin" className="btn btn-secondary">
            ביטול
          </Link>
        </div>
      </form>
    </main>
  );
}
