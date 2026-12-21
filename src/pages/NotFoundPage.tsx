import { Link } from '@tanstack/react-router';

const NotFoundPage = () => {
  return (
    <main>
      <h1>404 — Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Go to home page</Link>
    </main>
  );
};

export default NotFoundPage;
