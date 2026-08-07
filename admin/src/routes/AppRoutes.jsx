import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login/Login";

import Dashboard from "../pages/Dashboard/Dashboard";
import Students from "../pages/Students/Students";
import Courses from "../pages/Courses/Courses";
import Assignments from "../pages/Assignments/Assignments";
import Attendance from "../pages/Attendance/Attendance";

import Settings from "../pages/Settings/Settings";

import AdminLayout from "../layouts/AdminLayout";

// NEW
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ==========================
            Login
        ========================== */}

        <Route path="/" element={<Login />} />

        {/* ==========================
            Protected Admin Routes
        ========================== */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />

          <Route path="students" element={<Students />} />

          <Route path="courses" element={<Courses />} />

          <Route path="assignments" element={<Assignments />} />

          <Route path="attendance" element={<Attendance />} />

          

          <Route path="settings" element={<Settings />} />
        </Route>

        {/* ==========================
            Invalid Route
        ========================== */}

        <Route path="*" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;