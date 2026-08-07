import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaRobot,
  FaSignOutAlt,
  FaUserGraduate,
  FaBookOpen,
  FaClipboardList,
  FaCheckCircle,
  FaEnvelope,
  FaIdCard,
  FaCalendarAlt,
} from "react-icons/fa";

import { AuthContext } from "../../context/AuthContext";
import { getDashboard } from "../../services/dashboardService";

import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const { user, logout } = useContext(AuthContext);

  const [dashboard, setDashboard] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const data = await getDashboard();

        setDashboard(data);
      } catch (err) {
        console.error(err);

        setError("Unable to load dashboard.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-loading">
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <div className="dashboard">

      {/* ================= HERO ================= */}

      <section className="hero-card">

        <div className="hero-left">

          <h1>
            Welcome Back,
            <span> {user?.name || dashboard.user.email}</span>
          </h1>

          <p>
            Manage your studies, track your academic progress and
            get instant AI assistance whenever you need it.
          </p>

          <button
            className="hero-btn"
            onClick={() => navigate("/chat")}
          >
            <FaRobot />
            Open AI Assistant
          </button>

        </div>

       <div className="hero-right">

    <div className="robot-card">

        <div className="robot-circle">

            <FaRobot className="robot-icon"/>

        </div>

    </div>

</div>

      </section>

      {/* ================= TOP BAR ================= */}

      <div className="dashboard-top">

        <div>

          <h2>Student Dashboard</h2>

          <p>Your academic overview</p>

        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <FaSignOutAlt />

          Logout

        </button>

      </div>

      {/* ================= STATS ================= */}

      <div className="stats-grid">

        <div className="stat-card">

          <FaBookOpen className="stat-icon" />

          <h2>{dashboard.stats.courses}</h2>

          <span>Course</span>

        </div>

        <div className="stat-card">

          <FaCheckCircle className="stat-icon" />

          <h2>{dashboard.stats.attendance}%</h2>

          <span>Attendance</span>

        </div>

        <div className="stat-card">

          <FaClipboardList className="stat-icon" />

          <h2>{dashboard.stats.assignments}</h2>

          <span>Assignments</span>

        </div>

      </div>

      {/* ================= MAIN GRID ================= */}

      <div className="main-grid">

        {/* Student Card */}

        <div className="glass-card">

          <h3>

            <FaUserGraduate />

            Student Information

          </h3>

          <div className="info-row">

            <FaUserGraduate />

            <div>

              <small>Name</small>

              <h4>{dashboard.user.name}</h4>

            </div>

          </div>

          <div className="info-row">

            <FaEnvelope />

            <div>

              <small>Email</small>

              <h4>{dashboard.user.email}</h4>

            </div>

          </div>

          <div className="info-row">

            <FaBookOpen />

            <div>

              <small>Course</small>

              <h4>

                {dashboard.user.course || "Not Assigned"}

              </h4>

            </div>

          </div>

          <div className="info-row">

  <FaCalendarAlt />

  <div>

    <small>Academic Year</small>

    <h4>

      {dashboard.user.year || "Not Assigned"}

    </h4>

  </div>

</div>

          <div className="info-row">

            <FaIdCard />

            <div>

              <small>Roll Number</small>

              <h4>

                {dashboard.user.roll_number || "--"}

              </h4>

            </div>

          </div>

        </div>

        {/* Assignments */}

        <div className="glass-card">

          <h3>

            <FaClipboardList />

            Pending Assignments

          </h3>

          {dashboard.assignments.length > 0 ? (

            dashboard.assignments.map((item, index) => (

              <div
                key={index}
                className="assignment-item"
              >

                <span className="dot"></span>

                {item}

              </div>

            ))

          ) : (

            <p>No assignments pending.</p>

          )}

        </div>

      </div>

      {/* ================= FOOTER AI ================= */}

      <div className="bottom-ai">

        <div>

          <h2>

            AI University Assistant

          </h2>

          <p>

            Generate notes, summarize PDFs, prepare for exams,
            solve doubts and much more.

          </p>

        </div>

        <button
          className="chat-btn"
          onClick={() => navigate("/chat")}
        >

          Launch AI Assistant

        </button>

      </div>

    </div>
  );
}

export default Dashboard;