import "./Home.css";

import { Link } from "react-router-dom";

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
} from "react-icons/fa";

function Home() {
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
            Experience an AI-powered university portal designed
            to simplify academic life. Manage attendance,
            assignments, study materials and interact with an
            intelligent assistant — all from one secure platform.
          </p>

          <div className="hero-buttons">

            <Link to="/login">

              <button className="primary-btn">

                Get Started

                <FaArrowRight />

              </button>

            </Link>

            <Link to="/login">

              <button className="secondary-btn">

                Login

              </button>

            </Link>

          </div>

        </div>

        <div className="hero-right">

          <div className="robot-circle">

            <FaRobot className="robot" />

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

          <h2>120+</h2>

          <p>Faculty Members</p>

        </div>

        <div className="stat-card">

          <h2>20+</h2>

          <p>Departments</p>

        </div>

        <div className="stat-card">

          <h2>24/7</h2>

          <p>AI Assistance</p>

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

            A complete academic ecosystem designed for modern universities.

          </p>

        </div>

        <div className="features-grid">

          <div className="feature-card">

            <FaBrain className="feature-icon" />

            <h3>AI Assistant</h3>

            <p>

              Ask academic questions, summarize notes,
              prepare for exams and receive intelligent
              assistance instantly.

            </p>

          </div>

          <div className="feature-card">

            <FaBookOpen className="feature-icon" />

            <h3>Course Management</h3>

            <p>

              View enrolled courses, study materials,
              announcements and academic resources.

            </p>

          </div>

          <div className="feature-card">

            <FaClipboardList className="feature-icon" />

            <h3>Assignments</h3>

            <p>

              Stay updated with assignment deadlines
              and submission status.

            </p>

          </div>

          <div className="feature-card">

            <FaCalendarAlt className="feature-icon" />

            <h3>Attendance</h3>

            <p>

              Monitor attendance records and
              academic performance anytime.

            </p>

          </div>

          <div className="feature-card">

            <FaFilePdf className="feature-icon" />

            <h3>PDF Chat</h3>

            <p>

              Upload lecture notes and ask
              questions directly from documents.

            </p>

          </div>

          <div className="feature-card">

            <FaLock className="feature-icon" />

            <h3>Secure Portal</h3>

            <p>

              Student accounts are securely
              managed and authorized by administrators.

            </p>

          </div>

        </div>

      </section>

      {/* ================= WHY CHOOSE ================= */}

      <section className="why">

        <div className="section-title">

          <span>Why Choose Us</span>

          <h2>

            Built For Modern Universities

          </h2>

        </div>

        <div className="why-grid">

          <div className="why-card">

            <FaUniversity />

            <h3>Modern Campus Solution</h3>

            <p>

              Simplifies academic activities through
              one centralized platform.

            </p>

          </div>

          <div className="why-card">

            <FaUsers />

            <h3>Student Friendly</h3>

            <p>

              Easy to use interface designed for
              everyday academic tasks.

            </p>

          </div>

          <div className="why-card">

            <FaGraduationCap />

            <h3>Academic Excellence</h3>

            <p>

              Improve productivity and learning
              with AI-powered tools.

            </p>

          </div>

        </div>

      </section>

      {/* ================= AI SHOWCASE ================= */}

      <section className="ai-banner">

        <div>

          <span>

            AI Study Companion

          </span>

          <h2>

            Your Personal Academic Assistant

          </h2>

          <p>

            Generate notes, summarize PDFs, solve doubts,
            prepare for examinations and receive personalized
            learning guidance.

          </p>

          <small>

            🔒 AI features become available after logging in.

          </small>

        </div>

        <Link to="/login">

          <button className="banner-btn">

            Login to Continue

          </button>

        </Link>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <h2>

          AI University Assistant

        </h2>

        <p>

          Empowering students through intelligent technology.

        </p>

        <p className="copyright">

          © 2026 AI University Assistant. All Rights Reserved.

        </p>

      </footer>

    </div>
  );
}

export default Home;