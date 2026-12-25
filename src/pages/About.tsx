export default function About() {
  return (
    <div className="inner-page container">
      <div className="page-heading">
        <h1>About me<span>.</span></h1>

        <p>
          Computer science student, product thinker,
          and creative problem solver.
        </p>
      </div>

      <section className="content-section">
        <h2>My background.</h2>

        <p className="section-description">
          I'm studying computer science at San José State
          University, with interests in product management,
          engineering, design, and creativity.
        </p>
      </section>

      <section className="content-section">
        <h2>Leadership &amp; community.</h2>

        <div className="project-grid">
          <article className="project-card">
            <h3>Theta Tau</h3>
            <p>
              Community service, professional development,
              and engineering leadership.
            </p>
          </article>

          <article className="project-card">
            <h3>Society of Women Engineers</h3>
            <p>
              Engineering community, mentorship,
              and professional development.
            </p>
          </article>

          <article className="project-card">
            <h3>Sarang</h3>
            <p>
              Bringing people together through
              music and creativity.
            </p>
          </article>
        </div>
      </section>
    </div>
  )
}