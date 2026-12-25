export default function Projects() {
  const projects = [
    {
      title: 'Autonomous Delivery Robot',
      category: 'Software Engineering',
      description:
        'Connecting software, hardware, navigation, and real-time user experiences.',
    },
    {
      title: 'RapidRelief AI',
      category: 'Artificial Intelligence',
      description:
        'Exploring accessible emergency assistance through local AI models.',
    },
    {
      title: 'Lantern Festival',
      category: 'Computer Graphics',
      description:
        'Exploring cinematic storytelling through a custom ray tracer.',
    },
  ]

  return (
    <div className="inner-page container">
      <div className="page-heading">
        <h1>Projects<span>.</span></h1>

        <p>
          A collection of things I've imagined,
          designed, and built.
        </p>
      </div>

      <section className="content-section">
        <div className="project-grid">
          {projects.map((project) => (
            <article
              className="project-card"
              key={project.title}
            >
              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}