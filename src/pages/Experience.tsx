import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'motion/react'
import { Plus, ArrowUpRight } from 'lucide-react'

const experiences = [
  {
    id: 'ibm',
    company: 'IBM',
    role: 'Product & Technology',
    date: 'Summer 2026',
    overview: 'Modernizing enterprise products through AI.',
    contribution:
      'Conducted client interviews, mapped existing workflows, identified opportunities for improvement, and developed an end-to-end product prototype.',
    impact:
      'Presented the proposed product experience to the IBM product team.',
    skills: [
      'Product Strategy',
      'Artificial Intelligence',
      'User Research',
      'Prototyping',
    ],
  },
  {
    id: 'quizlet',
    company: 'Quizlet',
    role: 'Technical Consultant',
    date: 'Fall 2025',
    overview: 'Exploring product growth and user engagement.',
    contribution:
      'Conducted competitor research, analyzed search performance, explored UX improvements, and proposed a multiplayer study experience.',
    impact:
      'Developed recommendations for improving content discovery, organic search visibility, and product engagement.',
    skills: [
      'Product Analytics',
      'SEO',
      'Competitive Research',
      'UX Strategy',
    ],
  },
  {
    id: 'juniper',
    company: 'Juniper Networks',
    role: 'Technical Product Management Intern',
    date: 'Summer 2025',
    overview: 'Simplifying complex enterprise workflows.',
    contribution:
      'Developed business requirements and UI mockups for an automation system that streamlines operating system version updates across hardware platforms.',
    impact:
      'Identified estimated potential savings of approximately 2,000 hours annually across cross-functional teams.',
    skills: [
      'Product Management',
      'Automation',
      'Figma',
      'Stakeholder Management',
    ],
  },
  {
    id: 'inclusive-world',
    company: 'Inclusive World',
    role: 'Full Stack Developer Intern',
    date: 'February – July 2025',
    overview: 'Building accessible educational experiences.',
    contribution:
      'Contributed to the development of a digital learning portal for neurodiverse learners, integrating frontend experiences with authentication and database functionality.',
    impact:
      'Supported the development of a more accessible digital learning platform.',
    skills: [
      'React',
      'Next.js',
      'TypeScript',
      'Supabase',
    ],
  },
]

export default function Experience() {
  const [searchParams, setSearchParams] = useSearchParams()

  const expanded = searchParams.get('company')
  const reduceMotion = useReducedMotion()

  // Open or close an experience using URL parameters.

  const toggleExperience = (id: string) => {
    const nextParams = new URLSearchParams(searchParams)

    if (expanded === id) {
      nextParams.delete('company')
    } else {
      nextParams.set('company', id)
    }

    setSearchParams(nextParams, { replace: true })
  }

  // Automatically scroll to an experience when opened
  // through the command palette or a direct URL.

  useEffect(() => {
    if (!expanded) return

    const frame = requestAnimationFrame(() => {
      document
        .getElementById(`experience-${expanded}`)
        ?.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        })
    })

    return () => cancelAnimationFrame(frame)
  }, [expanded, reduceMotion])

  return (
    <div className="inner-page container experience-page">

      {/* Page introduction */}

      <div className="experience-heading">
        <h1>
          Experience<span>.</span>
        </h1>

        <p>
          Exploring the intersection of technology,
          business, and human-centered product development.
        </p>
      </div>

      {/* Experience timeline */}

      <div className="experience-timeline">

        {experiences.map((experience) => {
          const isOpen = expanded === experience.id

          return (
            <article
              key={experience.id}
              id={`experience-${experience.id}`}
              className={`experience-item ${
                isOpen ? 'is-open' : ''
              }`}
            >

              {/* Expandable experience row */}

              <button
                className="experience-trigger"
                onClick={() => toggleExperience(experience.id)}
                aria-expanded={isOpen}
                aria-controls={
                  isOpen
                    ? `details-${experience.id}`
                    : undefined
                }
                type="button"
              >

                <div className="experience-date">
                  {experience.date}
                </div>

                <div className="experience-main">

                  <h2>{experience.company}</h2>

                  <p className="experience-role">
                    {experience.role}
                  </p>

                  <p className="experience-overview">
                    {experience.overview}
                  </p>

                </div>

                {/* Animated expand icon */}

                <motion.div
                  className="expand-icon"
                  animate={{
                    rotate: isOpen ? 45 : 0,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.25,
                  }}
                >
                  <Plus size={22} strokeWidth={1.5} />
                </motion.div>

              </button>

              {/* Animated experience details */}

              <AnimatePresence initial={false}>

                {isOpen && (
                  <motion.div
                    id={`details-${experience.id}`}
                    className="experience-animation"
                    initial={{
                      height: 0,
                      opacity: 0,
                    }}
                    animate={{
                      height: 'auto',
                      opacity: 1,
                    }}
                    exit={{
                      height: 0,
                      opacity: 0,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.35,
                      ease: 'easeInOut',
                    }}
                  >

                    <div className="experience-details">

                      <div className="experience-detail-grid">

                        <div className="detail-block">

                          <h3>My contribution</h3>

                          <p>{experience.contribution}</p>

                        </div>

                        <div className="detail-block">

                          <h3>
                            Impact
                            <ArrowUpRight size={16} />
                          </h3>

                          <p>{experience.impact}</p>

                        </div>

                      </div>

                      {/* Skills */}

                      <div className="experience-skills">

                        {experience.skills.map((skill) => (
                          <span
                            className="skill-tag"
                            key={skill}
                          >
                            {skill}
                          </span>
                        ))}

                      </div>

                    </div>

                  </motion.div>
                )}

              </AnimatePresence>

            </article>
          )
        })}

      </div>

    </div>
  )
}
