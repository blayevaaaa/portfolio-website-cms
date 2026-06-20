import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer no-print">
      <div className="container">
        <div className="site-footer__inner">
          <p className="site-footer__copy">&copy; {year} Aysel Balayeva. All rights reserved.</p>
          <nav className="site-footer__nav" aria-label="Footer navigation">
            <Link to="/contact">Contact</Link>
            <Link to="/cv">CV</Link>
            <Link to="/admin">Admin</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
