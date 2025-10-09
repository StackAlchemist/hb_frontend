import { Routes, Route } from "react-router-dom";
import "./index.css";
import Home from "./pages/Home";
import AccessPage from "./pages/AccessPage";
import DashboardPage from "./pages/DashboardPage";

const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/access" element={<AccessPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </div>
  );
};
export default App;
