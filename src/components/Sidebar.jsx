export const sidebarItems = [
  ["dashboard-home", "Dashboard"],
  ["blog", "Blog"],
  ["posts", "Posts"],
  ["messages", "Messages"],
  ["users", "Users"]
];

export default function Sidebar({ open, activePanel, onToggle, onNavigate, onLogout }) {
  return (
    <>
      <button
        className="dashboard-sidebar-toggle"
        type="button"
        aria-label="Toggle dashboard sidebar"
        aria-expanded={open}
        aria-controls="dashboardSidebar"
        onClick={onToggle}
      >
        <span></span><span></span><span></span>
      </button>
      <aside id="dashboardSidebar" className={`dashboard-sidebar${open ? " sidebar-open" : ""}`} aria-label="Dashboard sidebar">
        <div className="sidebar-brand">portfolio.</div>
        <nav className="sidebar-nav" aria-label="Dashboard navigation">
          {sidebarItems.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`sidebar-link${activePanel === id ? " active" : ""}`}
              aria-current={activePanel === id ? "page" : undefined}
              onClick={(event) => onNavigate(event, id)}
            >
              {label}
            </a>
          ))}
          <button className="sidebar-link logout-link" type="button" onClick={onLogout}>Logout</button>
        </nav>
      </aside>
    </>
  );
}
