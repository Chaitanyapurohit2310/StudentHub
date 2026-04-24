import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useContext } from "react";
import { StudentContext } from "./context/StudentContext";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Subjects from "./pages/Subjects";
import Attendance from "./pages/Attendance";
import Assignments from "./pages/Assignments";

function ProtectedRoute({ children }) {
  const { currentStudent } = useContext(StudentContext);
  return currentStudent ? children : <Navigate to="/" replace />;
}

function App() {
  const { dark } = useContext(StudentContext);
  const location = useLocation();

  const isAuthPage = location.pathname === "/" || location.pathname === "/login";

  return (
    <div
      className="app-wrapper"
      data-theme={dark === true ? "dark" : "light"}
    >
      {!isAuthPage && <Navbar />}

      <main className="main-content">
      <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/subjects" element={<ProtectedRoute><Subjects /></ProtectedRoute>} />
          <Route path="/attendance" element={<ProtectedRoute><Attendance /></ProtectedRoute>} />
          <Route path="/assignments" element={<ProtectedRoute><Assignments /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;