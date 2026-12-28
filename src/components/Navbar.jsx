import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/agriquiz_branding_logo.png";

const Navbar = () => {
  const [expanded, setExpanded] = useState(false);

  const links = [
    { path: "/", label: "Home" },
    { path: "/privacy-policy", label: "Privacy Policy" },
    { path: "/terms", label: "Terms of Service" },
    { path: "/delete-account", label: "Delete Account" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom sticky-top">
      <div className="container py-2">
        <Link
          to="/"
          className="navbar-brand d-flex align-items-center gap-2"
          onClick={() => setExpanded(false)}
        >
          <img
            src={logo}
            alt="AgriQuiz logo"
            width="42"
            height="42"
            className="rounded-3"
          />

          <span className="fw-bold text-success fs-4">AgriQuiz</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={expanded}
          aria-controls="mainNavigation"
          onClick={() => setExpanded(!expanded)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div
          id="mainNavigation"
          className={`collapse navbar-collapse ${expanded ? "show" : ""}`}
        >
          <ul className="navbar-nav ms-auto gap-lg-3">
            {links.map(({ path, label }) => (
              <li className="nav-item" key={path}>
                <NavLink
                  to={path}
                  end={path === "/"}
                  onClick={() => setExpanded(false)}
                  className={({ isActive }) =>
                    `nav-link ${
                      isActive ? "text-success fw-semibold" : "text-secondary"
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
