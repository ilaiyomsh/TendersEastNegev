import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

const TendersContext = createContext();

function fromDb(row) {
  return {
    id: row.id,
    title: row.title,
    shortDescription: row.short_description,
    fullDescription: row.full_description,
    status: row.status,
    publishDate: row.publish_date,
    deadline: row.deadline,
    estimatedBudget: row.estimated_budget,
    category: row.category,
    contactPerson: row.contact_person,
    contactEmail: row.contact_email,
    contactPhone: row.contact_phone,
    links: row.links || [],
  };
}

function toDb(tender) {
  return {
    title: tender.title,
    short_description: tender.shortDescription,
    full_description: tender.fullDescription,
    status: tender.status,
    publish_date: tender.publishDate || null,
    deadline: tender.deadline || null,
    estimated_budget: tender.estimatedBudget,
    category: tender.category,
    contact_person: tender.contactPerson,
    contact_email: tender.contactEmail,
    contact_phone: tender.contactPhone,
    links: tender.links || [],
  };
}

export function TendersProvider({ children }) {
  const [tenders, setTenders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTenders();
  }, []);

  async function fetchTenders() {
    setLoading(true);
    const { data, error } = await supabase
      .from("tenders")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setTenders(data.map(fromDb));
    }
    setLoading(false);
  }

  async function addTender(tender) {
    const { data, error } = await supabase
      .from("tenders")
      .insert(toDb(tender))
      .select()
      .single();

    if (!error && data) {
      setTenders((prev) => [fromDb(data), ...prev]);
    }
    return { error };
  }

  async function updateTender(id, updates) {
    const { data, error } = await supabase
      .from("tenders")
      .update(toDb(updates))
      .eq("id", id)
      .select()
      .single();

    if (!error && data) {
      setTenders((prev) =>
        prev.map((t) => (t.id === id ? fromDb(data) : t))
      );
    }
    return { error };
  }

  async function deleteTender(id) {
    const { error } = await supabase.from("tenders").delete().eq("id", id);

    if (!error) {
      setTenders((prev) => prev.filter((t) => t.id !== id));
    }
    return { error };
  }

  return (
    <TendersContext.Provider
      value={{ tenders, loading, fetchTenders, updateTender, addTender, deleteTender }}
    >
      {children}
    </TendersContext.Provider>
  );
}

export function useTenders() {
  return useContext(TendersContext);
}
