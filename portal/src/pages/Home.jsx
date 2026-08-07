import "./Home.css";

import {
  FaRobot,
  FaBookOpen,
  FaClipboardList,
  FaCalendarAlt,
  FaFilePdf,
  FaLock,
  FaUniversity,
  FaUsers,
  FaGraduationCap,
  FaBrain,
  FaArrowRight,
  FaChalkboardTeacher,
} from "react-icons/fa";

function Home() {

  const openStudentPortal = () => {
    window.location.href = "http://localhost:5173/login";
  };

  const openFacultyPortal = () => {
    window.location.href = "http://localhost:5174";
  };

  return (

    <div className="home">

      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="hero-left">

          <span className="hero-tag">

            AI Powered University Platform

          </span>

          <h1>

            The Future of

            <span> Smart University </span>

            Management

          </h1>

          <p>

            Experience an AI-powered university platform
            designed to simplify academic life. Access
            intelligent study tools, attendance,
            assignments, AI assistance and university
            resources from one secure ecosystem.

          </p>

          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={openStudentPortal}
            >

              <FaGraduationCap />

              Student Portal

            </button>

            <button
              className="secondary-btn"
              onClick={openFacultyPortal}
            >

              <FaChalkboardTeacher />

              Faculty Portal

            </button>

          </div>

        </div>

        <div className="hero-right">

          <div className="robot-circle">

            <FaRobot className="robot"/>

          </div>

        </div>

      </section>

      {/* ================= STATS ================= */}

      <section className="stats">

        <div className="stat-card">

          <h2>5000+</h2>

          <p>Students</p>

        </div>

        <div className="stat-card">

          <h2>250+</h2>

          <p>Faculty Members</p>

        </div>

        <div className="stat-card">

          <h2>30+</h2>

          <p>Departments</p>

        </div>

        <div className="stat-card">

          <h2>24/7</h2>

          <p>AI Assistant</p>

        </div>

      </section>

            {/* ================= FEATURES ================= */}

      <section className="features-section">

        <div className="section-title">

          <span>Platform Features</span>

          <h2>

            Everything You Need In One Place

          </h2>

          <p>

            A complete AI-powered academic ecosystem designed
            for students, faculty and administrators.

          </p>

        </div>

        <div className="features-grid">

          <div className="feature-card">

            <FaBrain className="feature-icon"/>

            <h3>AI Assistant</h3>

            <p>

              Ask academic questions, summarize notes,
              generate explanations and prepare for exams
              using an intelligent AI assistant.

            </p>

          </div>

          <div className="feature-card">

            <FaBookOpen className="feature-icon"/>

            <h3>Course Management</h3>

            <p>

              Access enrolled courses, lecture notes,
              announcements and study materials anytime.

            </p>

          </div>

          <div className="feature-card">

            <FaClipboardList className="feature-icon"/>

            <h3>Assignments</h3>

            <p>

              Track pending assignments, deadlines,
              submissions and academic progress.

            </p>

          </div>

          <div className="feature-card">

            <FaCalendarAlt className="feature-icon"/>

            <h3>Attendance</h3>

            <p>

              Monitor attendance records,
              percentage and semester progress.

            </p>

          </div>

          <div className="feature-card">

            <FaFilePdf className="feature-icon"/>

            <h3>PDF Chat</h3>

            <p>

              Upload lecture notes and interact
              directly with your documents using AI.

            </p>

          </div>

          <div className="feature-card">

            <FaLock className="feature-icon"/>

            <h3>Secure Access</h3>

            <p>

              Secure authentication for students
              and faculty with role-based permissions.

            </p>

          </div>

        </div>

      </section>

      {/* ================= WHY CHOOSE US ================= */}

      <section className="why">

        <div className="section-title">

          <span>Why Choose Us</span>

          <h2>

            Built For Modern Universities

          </h2>

          <p>

            A next-generation university platform powered
            by Artificial Intelligence.

          </p>

        </div>

        <div className="why-grid">

          <div className="why-card">

            <FaUniversity/>

            <h3>

              Smart Campus

            </h3>

            <p>

              Digitize every academic activity
              through one centralized platform.

            </p>

          </div>

          <div className="why-card">

            <FaUsers/>

            <h3>

              Student Friendly

            </h3>

            <p>

              Clean, modern and intuitive interface
              designed for everyday academic use.

            </p>

          </div>

          <div className="why-card">

            <FaGraduationCap/>

            <h3>

              Academic Excellence

            </h3>

            <p>

              AI-powered learning tools improve
              productivity and learning outcomes.

            </p>

          </div>

        </div>

      </section>

      {/* ================= AI BANNER ================= */}

      <section className="ai-banner">

        <div>

          <span>

            AI Powered Learning

          </span>

          <h2>

            Your Personal Academic Assistant

          </h2>

          <p>

            Generate notes, summarize PDFs,
            solve doubts, prepare for examinations,
            learn concepts and receive personalized
            academic guidance.

          </p>

          <small>

            Access AI features after entering your portal.

          </small>

        </div>

        <div className="hero-buttons">

          <button

            className="primary-btn"

            onClick={openStudentPortal}

          >

            Student Portal

          </button>

          <button

            className="secondary-btn"

            onClick={openFacultyPortal}

          >

            Faculty Portal

          </button>

        </div>

      </section>

            {/* ================= PORTAL SELECTION ================= */}

      <section className="portal-section">

        <div className="section-title">

          <span>Choose Your Portal</span>

          <h2>

            Continue As

          </h2>

          <p>

            Select your role to access the appropriate dashboard.

          </p>

        </div>

        <div className="portal-grid">

          {/* Student Portal */}

          <div className="portal-card">

            <div className="portal-icon student">

              <FaGraduationCap />

            </div>

            <h3>

              Student Portal

            </h3>

            <p>

              Access your dashboard, attendance,
              assignments, AI Assistant,
              PDF Chat and study materials.

            </p>

            <ul>

              <li>✔ AI Assistant</li>

              <li>✔ Attendance Tracking</li>

              <li>✔ Assignments</li>

              <li>✔ PDF Chat</li>

              <li>✔ Dashboard</li>

            </ul>

            <button

              className="portal-btn"

              onClick={openStudentPortal}

            >

              Enter Student Portal

              <FaArrowRight />

            </button>

          </div>

          {/* Faculty Portal */}

          <div className="portal-card">

            <div className="portal-icon faculty">

              <FaChalkboardTeacher />

            </div>

            <h3>

              Faculty Portal

            </h3>

            <p>

              Manage students, attendance,
              assignments, courses,
              analytics and university records.

            </p>

            <ul>

              <li>✔ Student Management</li>

              <li>✔ Attendance Control</li>

              <li>✔ Course Management</li>

              <li>✔ Analytics</li>

              <li>✔ Administration</li>

            </ul>

            <button

              className="portal-btn"

              onClick={openFacultyPortal}

            >

              Enter Faculty Portal

              <FaArrowRight />

            </button>

          </div>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <h2>

          AI University Assistant

        </h2>

        <p>

          Empowering education through Artificial Intelligence.

        </p>

        <p>

          One Platform • Two Portals • Unlimited Learning

        </p>

        <p className="copyright">

          © 2026 AI University Assistant. All Rights Reserved.

        </p>

      </footer>

    </div>

  );

}

export default Home;