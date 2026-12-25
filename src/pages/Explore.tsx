export default function Explore() {
  return (
    <div className="inner-page container">
      <div className="page-heading">
        <h1>Beyond work<span>.</span></h1>

        <p>
          A little corner of the internet dedicated
          to the things that inspire me.
        </p>
      </div>

      <section className="content-section">
        <h2>On my screen.</h2>

        <p className="section-description">
          Movies, television, animation, storytelling,
          and fictional worlds.
        </p>

        <div className="interests-list">
          <span>Disney</span>
          <span>Marvel</span>
          <span>Star Wars</span>
          <span>Cinema</span>
          <span>Animation</span>
        </div>
      </section>

      <section className="content-section">
        <h2>The playground.</h2>

        <p className="section-description">
          Creative coding, computer graphics,
          interactive experiences, and experiments.
        </p>
      </section>
    </div>
  )
}