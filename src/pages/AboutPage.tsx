const AboutPage = () => {
  return (
    <main className="about-page">
      <section className="about-heading">
        <span className="eyebrow">ABOUT THE PROJECT</span>

        <h1>
          About <span className="gradient-text">Us</span>
        </h1>

        <p>
          A project created as part of the RS School React course, featuring characters from the
          Rick and Morty universe.
        </p>
      </section>

      <section className="about-cards">
        <article className="about-card">
          <span className="about-card-label">THE AUTHOR</span>

          <h2>Developer</h2>

          <p>
            Hi! I'm the author of this project. You can explore my repositories and other projects
            on GitHub.
          </p>

          <a
            href="https://github.com/gor-anastasii?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="button button-secondary"
          >
            GitHub profile <span aria-hidden="true">↗</span>
          </a>
        </article>

        <article className="about-card about-card-course">
          <span className="about-card-label">EDUCATION</span>

          <h2>RS School React</h2>

          <p>
            This application was developed as part of the RS School React course. Learn more about
            the course on the official website.
          </p>

          <a
            href="https://rs.school/courses/reactjs"
            target="_blank"
            rel="noopener noreferrer"
            className="button button-primary"
          >
            Visit RS School <span aria-hidden="true">↗</span>
          </a>
        </article>
      </section>
    </main>
  );
};

export default AboutPage;
