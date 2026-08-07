import { Routes, Route } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

// Protected Route
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";

// Public Pages
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import NotFound from "../pages/NotFound/NotFound";

// Dashboard Pages
import Dashboard from "../pages/Dashboard/Dashboard";
import Courses from "../pages/Dashboard/Courses";
import Assignments from "../pages/Dashboard/Assignments";
import Attendance from "../pages/Dashboard/Attendance";
import AIAssistant from "../pages/Dashboard/AIAssistant";
import Notes from "../pages/Dashboard/Notes";
import PDFChat from "../pages/Dashboard/PDFChat";
import Profile from "../pages/Dashboard/Profile";
import Settings from "../pages/Dashboard/Settings";

function AppRoutes() {
  return (
    <Routes>

      {/* ========================= */}
      {/* Public Layout */}
      {/* ========================= */}

      <Route element={<MainLayout />}>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        

      </Route>

      {/* ========================= */}
      {/* Dashboard Layout */}
      {/* ========================= */}

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >

        <Route
          index
          element={<Dashboard />}
        />

        <Route
          path="courses"
          element={<Courses />}
        />

        <Route
          path="assignments"
          element={<Assignments />}
        />

        <Route
          path="attendance"
          element={<Attendance />}
        />

        <Route
          path="assistant"
          element={<AIAssistant />}
        />

        <Route
          path="notes"
          element={<Notes />}
        />

        <Route
          path="pdf"
          element={<PDFChat />}
        />

        <Route
          path="profile"
          element={<Profile />}
        />

        <Route
          path="settings"
          element={<Settings />}
        />

      </Route>

      {/* ========================= */}
      {/* 404 */}
      {/* ========================= */}

      <Route
        path="*"
        element={<NotFound />}
      />

    </Routes>
  );
}

export default AppRoutes;