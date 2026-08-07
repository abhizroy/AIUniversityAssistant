import { Link, NavLink } from "react-router-dom";
import {
  FaSignInAlt,
  FaGraduationCap,
} from "react-icons/fa";

import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar-wrapper">

      <nav className="navbar">

        {/* Logo */}

        <Link to="/" className="navbar-logo">

          <div className="logo-circle">

            <FaGraduationCap />

          </div>

          <div className="logo-text">

            <span>AI University</span>

            <strong>Assistant</strong>

          </div>

        </Link>

        {/* Navigation */}

        <ul className="navbar-links">

          <li>
            <NavLink to="/">
              Home
            </NavLink>
          </li>

          <li>
            <NavLink to="/about">
              About
            </NavLink>
          </li>

        </ul>

        {/* Login */}

        <Link
          to="/login"
          className="login-btn"
        >

          <FaSignInAlt />

          Login

        </Link>

      </nav>

    </header>
  );
}

export default Navbar;