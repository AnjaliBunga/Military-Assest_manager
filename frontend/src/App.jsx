import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuth } from "./context/AuthContext";
import Assignments from "./pages/Assignments";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Purchases from "./pages/Purchases";
import Transfers from "./pages/Transfers";

function App() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/purchases"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <Purchases />
            </ProtectedRoute>
          }
        />
        <Route
          path="/transfers"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Logistics"]}>
              <Transfers />
            </ProtectedRoute>
          }
        />
        <Route
          path="/assignments"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Logistics"]}>
              <Assignments />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to={isAuthenticated && user ? "/" : "/login"} replace />} />
      </Routes>
    </div>
  );
}

export default App;
