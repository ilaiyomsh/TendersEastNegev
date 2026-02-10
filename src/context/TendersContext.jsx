import { createContext, useContext, useState } from "react";
import initialTenders from "../data/tenders";

const STORAGE_KEY = "negev_tenders";

function loadTenders() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return initialTenders;
}

function saveTenders(tenders) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tenders));
}

const TendersContext = createContext();

export function TendersProvider({ children }) {
  const [tenders, setTenders] = useState(loadTenders);

  function updateTender(id, updates) {
    setTenders((prev) => {
      const next = prev.map((t) => (t.id === id ? { ...t, ...updates } : t));
      saveTenders(next);
      return next;
    });
  }

  function addTender(tender) {
    setTenders((prev) => {
      const maxId = prev.reduce((max, t) => Math.max(max, t.id), 0);
      const next = [...prev, { ...tender, id: maxId + 1 }];
      saveTenders(next);
      return next;
    });
  }

  function deleteTender(id) {
    setTenders((prev) => {
      const next = prev.filter((t) => t.id !== id);
      saveTenders(next);
      return next;
    });
  }

  return (
    <TendersContext.Provider
      value={{ tenders, updateTender, addTender, deleteTender }}
    >
      {children}
    </TendersContext.Provider>
  );
}

export function useTenders() {
  return useContext(TendersContext);
}
