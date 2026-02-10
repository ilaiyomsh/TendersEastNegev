import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import TenderPage from "./pages/TenderPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tender/:id" element={<TenderPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
