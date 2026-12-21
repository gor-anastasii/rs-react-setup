import { Link } from '@tanstack/react-router';

const NotFoundPage = () => {
  return (
    <main className="page-container not-found-page">
      <section className="not-found-card glass">
        <div className="not-found-illustration" aria-hidden="true">
          🛸
        </div>

        <span className="eyebrow">LOST IN THE MULTIVERSE</span>
        <h1>404</h1>
        <h2>This dimension doesn&apos;t exist.</h2>
        <p>The page you are looking for may have moved or disappeared.</p>

        <Link to="/" className="button button-primary">
          Return home <span>→</span>
        </Link>
      </section>
    </main>
  );
};

export default NotFoundPage;
