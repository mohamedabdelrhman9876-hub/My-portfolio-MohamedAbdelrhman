import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";
import { SiteLayout } from "./components/SiteLayout";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import { Dashboard } from "./pages/Dashboard";
import Education from "./pages/Education";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Portfolio from "./pages/Portfolio";
import Register from "./pages/Register";
import Skills from "./pages/Skills";

function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <section className="page auth-page" role="status">Checking your account…</section>;
  }
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return children;
}

function GuestOnly({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <section className="page auth-page" role="status">Checking your account…</section>;
  return user ? <Navigate to="/dashboard" replace /> : children;
}

const paths = {
  home: ["/", "/index.html"],
  about: ["/about", "/about.html"],
  education: ["/education", "/education.html"],
  skills: ["/skills", "/skills.html"],
  portfolio: ["/portfolio", "/portfolio.html"],
  blog: ["/blog", "/blog.html"],
  contact: ["/contact", "/contact.html"],
  login: ["/login", "/login.html"],
  register: ["/register", "/register.html"],
  dashboard: ["/dashboard", "/dashboard.html"]
};

function pageRoutes(routePaths, element) {
  return routePaths.map((path) => <Route key={path} path={path} element={element} />);
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        {pageRoutes(paths.home, <Home />)}
        {pageRoutes(paths.about, <About />)}
        {pageRoutes(paths.education, <Education />)}
        {pageRoutes(paths.skills, <Skills />)}
        {pageRoutes(paths.portfolio, <Portfolio />)}
        {pageRoutes(paths.blog, <Blog />)}
        {pageRoutes(paths.contact, <Contact />)}
        {pageRoutes(paths.login, <GuestOnly><Login /></GuestOnly>)}
        {pageRoutes(paths.register, <GuestOnly><Register /></GuestOnly>)}
        {pageRoutes(paths.dashboard, <RequireAuth><Dashboard /></RequireAuth>)}
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
