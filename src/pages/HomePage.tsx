import { Link } from '@tanstack/react-router';

const HomePage = () => {
  return (
    <main className="page-container">
      <section className="hero glass">
        <div className="hero-content">
          <span className="eyebrow">WELCOME TO THE MULTIVERSE</span>

          <h1>
            Explore the
            <span className="gradient-text"> weirdest universe</span>
          </h1>

          <p className="hero-description">
            Meet unforgettable characters, discover strange worlds and explore the endless
            adventures of Rick and Morty.
          </p>

          <div className="hero-actions">
            <Link
              to="/characters"
              search={{ page: 1, search: '' }}
              className="button button-primary"
            >
              Explore characters <span>→</span>
            </Link>

            <Link to="/about" className="button button-secondary">
              About project
            </Link>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="planet">🪐</div>
          <div className="floating-emoji emoji-one">👽</div>
          <div className="floating-emoji emoji-two">✨</div>
          <div className="floating-emoji emoji-three">🚀</div>
        </div>
      </section>

      <section className="intro-section">
        <div>
          <span className="eyebrow">YOUR NEXT ADVENTURE</span>
          <h2>One universe. Endless possibilities.</h2>
        </div>

        <p>
          Browse the character catalog, find your favorites and open their profiles to discover
          more.
        </p>
      </section>

      <section className="feature-grid">
        <article className="feature-card glass">
          <span className="feature-icon">👾</span>
          <h3>Unique characters</h3>
          <p>Meet aliens, scientists, heroes and all kinds of strange creatures.</p>
        </article>

        <article className="feature-card glass">
          <span className="feature-icon">🔎</span>
          <h3>Find your favorite</h3>
          <p>Search the catalog and discover characters from across the multiverse.</p>
        </article>

        <article className="feature-card glass">
          <span className="feature-icon">🌌</span>
          <h3>Explore freely</h3>
          <p>Open character profiles and share links to your discoveries.</p>
        </article>
      </section>
    </main>
  );
};

export default HomePage;
