import { useState } from 'react'
import type { CSSProperties, MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { Link, useNavigate } from 'react-router'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'

const destinations = [
  {
    id: 'experience',
    title: 'Experience',
    description: 'My professional journey.',
    path: '/experience',
    image: 'experience.jpg',
  },
  {
    id: 'projects',
    title: 'Projects',
    description: 'Ideas brought to life.',
    path: '/projects',
    image: 'projects.jpg',
  },
  {
    id: 'about',
    title: 'About',
    description: 'The person behind the work.',
    path: '/about',
    image: 'about.jpg',
  },
  {
    id: 'explore',
    title: 'Explore',
    description: 'Creativity beyond technology.',
    path: '/explore',
    image: 'explore.jpg',
  },
]

export default function Home() {
  const [active, setActive] = useState('experience')
  const [destination, setDestination] = useState<string | null>(null)

  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()

  const openPortal = (
    event: MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    // Preserve normal browser shortcuts and new-tab behavior.
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0 ||
      reduceMotion
    ) {
      return
    }

    event.preventDefault()

    if (!destination) {
      setDestination(path)
    }
  }

  return (
    <section className="cinematic-home container">

      {/* Personal introduction */}

      <div className="cinematic-intro">

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 16 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
        >

          <p className="cinematic-eyebrow">
            Product · Technology · Creativity
          </p>

          <h1>
            Sachi Kelkar<span>.</span>
          </h1>

          <p className="cinematic-description">
            Building at the intersection of technology
            and imagination.
          </p>

        </motion.div>

        <div className="cinematic-intro-meta">
        <p className="cinematic-location">
          San José, California
        </p>

        <a
          className="resume-link"
          href={`${import.meta.env.BASE_URL}resume.pdf`}
          target="_blank"
          rel="noopener noreferrer"
        >
          View résumé
          <ArrowUpRight size={15} />
        </a>
      </div>

      </div>

      {/* Interactive cinematic navigation */}

      <nav
        className="portal-gallery"
        aria-label="Explore my portfolio"
      >

        {destinations.map((item, index) => (
          <motion.div
            key={item.id}
            className={`portal-wrapper ${
              active === item.id ? 'portal-active' : ''
            }`}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 18 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.65,
              delay: reduceMotion ? 0 : index * 0.08,
            }}
          >

            <Link
              to={item.path}
              className={`cinematic-portal portal-${item.id}`}
              onMouseEnter={() => setActive(item.id)}
              onFocus={() => setActive(item.id)}
              onClick={(event) => openPortal(event, item.path)}
            >

              {/* Cinematic photograph */}

              <img
                src={`${import.meta.env.BASE_URL}images/${item.image}`}
                alt=""
                className="portal-image"
                onError={(event) => {
                  event.currentTarget.hidden = true
                }}
              />

              {/* Lighting and gradient effects */}

              <div className="portal-overlay" />
              <div className="portal-light" />

              <div className="portal-top">
                <div className="portal-arrow">
                  <ArrowUpRight size={20} strokeWidth={1.5} />
                </div>
              </div>

              <div className="portal-content">
                <h2>{item.title}</h2>
                <p>{item.description}</p>
              </div>

            </Link>

          </motion.div>
        ))}

      </nav>

      <div className="cinematic-bottom">
        <p>Explore my world.</p>

        <Link to="/about">
          More about me
          <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* Hyperspace-inspired page transition */}

      {destination &&
        createPortal(
          <motion.div
            className="cinematic-transition"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.95, 1] }}
            transition={{
              duration: 0.48,
              ease: 'easeInOut',
            }}
            onAnimationComplete={() => {
              navigate(destination)
            }}
          >

            <div className="warp-center" />

            {Array.from({ length: 24 }, (_, index) => (
              <span
                key={index}
                className="warp-streak"
                style={{
                  '--angle': `${index * 15}deg`,
                  '--delay': `${(index % 4) * 0.025}s`,
                  '--length': `${80 + (index % 5) * 35}px`,
                } as CSSProperties}
              />
            ))}

          </motion.div>,
          document.body
        )}

    </section>
  )
}
