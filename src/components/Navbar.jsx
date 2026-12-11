import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useAuth } from "../auth/AuthContext";
import { useToast } from "./Toast";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Education", "/education"],
  ["Skills", "/skills"],
  ["Projects", "/portfolio"],
  ["Contact", "/contact"]
];

const blogNavigationPaths = new Set([
  "/education", "/education.html",
  "/skills", "/skills.html",
  "/blog", "/blog.html",
  "/dashboard", "/dashboard.html"
]);

export default function Navbar() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const showToast = useToast();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem("portfolioOwnerUid");
      setMenuOpen(false);
      navigate("/login", { replace: true });
      showToast("You have been logged out.");
    } catch (error) {
      console.error("Logout failed:", error);
      showToast("Failed to log out. Please try again.", true);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <Link className="logo" to="/" onClick={closeMenu}>portfolio.</Link>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="mainNav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span></span><span></span><span></span>
      </button>
      <nav id="mainNav" className={menuOpen ? "nav-open" : ""} aria-label="Main navigation">
        {[...links, ...(blogNavigationPaths.has(location.pathname) ? [["Blog", "/blog"]] : [])].map(([label, path]) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            onClick={closeMenu}
          >
            {label}
          </NavLink>
        ))}
        {user ? (
          <>
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
              onClick={closeMenu}
            >
              Dashboard
            </NavLink>
            <button className="nav-link logout-nav" type="button" onClick={handleLogout}>Logout</button>
            <span className="user-nav">{user.displayName || user.email}</span>
          </>
        ) : (
          <>
            <NavLink to="/login" className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} onClick={closeMenu}>Login</NavLink>
            <NavLink to="/register" className={({ isActive }) => `nav-link signup-nav${isActive ? " active" : ""}`} onClick={closeMenu}>Sign up</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
