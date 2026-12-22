import { Link, Outlet, createRootRoute } from '@tanstack/react-router';
import NotFoundPage from '../pages/NotFoundPage';
import '../styles.css';

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFoundPage,
});

function RootComponent() {
  return (
    <div className="app-shell">
      <header className="site-header glass">
        <Link to="/" className="brand">
          <span className="brand-icon">✦</span>
          <span>Rick & Morty</span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          <Link to="/" className="nav-link">
            Home
          </Link>
          <Link to="/characters" search={{ page: 1, search: '' }} className="nav-link">
            Characters
          </Link>
          <Link to="/about" className="nav-link">
            About
          </Link>
        </nav>
      </header>

      <Outlet />

      <footer className="site-footer">
        <p>Made with curiosity and a little bit of portal fluid</p>
      </footer>
    </div>
  );
}
