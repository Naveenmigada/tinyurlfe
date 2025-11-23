import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import StatsPage from "./components/StatsPage";
import Healthz from "./components/Healthz";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/code/:code" element={<StatsPage />} />
        <Route path="/healthz" element={<Healthz />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
