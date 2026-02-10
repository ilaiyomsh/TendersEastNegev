import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { TendersProvider } from "./context/TendersContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import TenderPage from "./pages/TenderPage";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import TenderEditForm from "./pages/TenderEditForm";
import "./App.css";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/admin/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <TendersProvider>
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tender/:id" element={<TenderPage />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/edit/:id"
              element={
                <ProtectedRoute>
                  <TenderEditForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/new"
              element={
                <ProtectedRoute>
                  <TenderEditForm />
                </ProtectedRoute>
              }
            />
          </Routes>
        </TendersProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
