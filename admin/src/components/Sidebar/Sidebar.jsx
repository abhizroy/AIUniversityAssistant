import {
  Users,
  ClipboardList,
  CalendarCheck,
  Settings,
  LogOut,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  // ==========================================
  // Logout
  // ==========================================

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    // Remove Login Details
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Redirect to Login Page
    navigate("/", { replace: true });
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>AI University</h2>
        <p>Admin Panel</p>
      </div>

      <nav className="sidebar-menu">
        <NavLink to="/admin/courses">
          <Users size={20} />
          <span>Students</span>
        </NavLink>

        <NavLink to="/admin/assignments">
          <ClipboardList size={20} />
          <span>Assignments</span>
        </NavLink>

        <NavLink to="/admin/attendance">
          <CalendarCheck size={20} />
          <span>Attendance</span>
        </NavLink>

        <NavLink to="/admin/settings">
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;