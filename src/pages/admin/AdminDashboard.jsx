import { Link } from 'react-router-dom';
import { usePageTitle } from '../../hooks/usePageTitle';
import { useAppContext } from '../../context/AppContext';

const cards = [
  {
    to: '/admin/profile',
    title: 'Profile',
    desc: 'Edit name, contact details, and CV summary',
    countKey: null,
  },
  {
    to: '/admin/projects',
    title: 'Projects',
    desc: 'Manage portfolio projects',
    countKey: 'projects',
  },
  {
    to: '/admin/blog',
    title: 'Blog',
    desc: 'Manage blog posts',
    countKey: 'blogPosts',
  },
  {
    to: '/admin/skills',
    title: 'Skills',
    desc: 'Manage skills list',
    countKey: 'skills',
  },
  {
    to: '/admin/messages',
    title: 'Messages',
    desc: 'View contact submissions',
    countKey: 'messages',
  },
];

export default function AdminDashboard() {
  usePageTitle('Admin Dashboard');
  const ctx = useAppContext();

  return (
    <div>
      <header className="admin-page-header">
        <h1>Dashboard</h1>
        <p>Manage your portfolio content. Changes appear on the public site instantly.</p>
      </header>

      <div className="row g-4">
        {cards.map(({ to, title, desc, countKey }) => (
          <div key={to} className="col-12 col-sm-6 col-lg-3">
            <Link to={to} className="admin-dash-card">
              <h3>{title}</h3>
              <p>{desc}</p>
              <span className="admin-dash-card__count">
                {countKey ? `${ctx[countKey].length} items` : 'Edit details'}
              </span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
