import { Link, Outlet, useLocation } from 'react-router-dom';

const adminLinks = [
  { to: '/admin', label: 'Dashboard', end: true },
  { to: '/admin/profile', label: 'Profile' },
  { to: '/admin/projects', label: 'Projects' },
  { to: '/admin/blog', label: 'Blog' },
  { to: '/admin/skills', label: 'Skills' },
  { to: '/admin/messages', label: 'Messages' },
];

export default function AdminLayout() {
  const location = useLocation();

  return (
    <div className="admin-layout">
      <nav className="admin-mobile-nav d-md-none" aria-label="Admin navigation">
        {adminLinks.map(({ to, label, end }) => {
          const isActive = end
            ? location.pathname === to
            : location.pathname.startsWith(to);
          return (
            <Link key={to} to={to} className={isActive ? 'active' : ''}>
              {label}
            </Link>
          );
        })}
      </nav>
      <aside className="admin-sidebar">
        <div className="admin-sidebar__header">
          <h2>Admin Panel</h2>
          <Link to="/" className="admin-sidebar__back">
            &larr; Back to site
          </Link>
        </div>
        <nav aria-label="Admin navigation">
          <ul className="admin-sidebar__nav">
            {adminLinks.map(({ to, label, end }) => {
              const isActive = end
                ? location.pathname === to
                : location.pathname.startsWith(to);
              return (
                <li key={to}>
                  <Link to={to} className={isActive ? 'active' : ''}>
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
}
