import { useEffect, useState } from 'react'

import {
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink,
  Navigate,
  useLocation,
} from 'react-router'

import {
  motion,
  useReducedMotion,
} from 'motion/react'

import {
  Moon,
  Sun,
  Menu,
  X,
} from 'lucide-react'

import Home from './pages/Home'
import Experience from './pages/Experience'
import Projects from './pages/Projects'
import About from './pages/About'
import Explore from './pages/Explore'

const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Experience', href: '/experience' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
  { label: 'Explore', href: '/explore' },
]

function WebsiteLayout() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    localStorage.getItem('theme') === 'dark'
      ? 'dark'
      : 'light'
  )

  const [menuOpen, setMenuOpen] = useState(false)

  const location = useLocation()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant',
    })

    const page = navigation.find(
      (item) => item.href === location.pathname
    )

    document.title =
      location.pathname === '/'
        ? 'Sachi Kelkar | Product & Technology'
        : `${page?.label || 'Portfolio'} | Sachi Kelkar`

  }, [location.pathname])

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        Skip to content
      </a>

        <header
          className={`header ${
            location.pathname === '/' ? 'header-home' : ''
          }`}
        >
        <nav className="navbar" aria-label="Main navigation">

          <div className="desktop-nav">
            {navigation.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === '/'}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="nav-actions">
            <button
              className="icon-button theme-button"
              aria-label={`Switch to ${theme === 'light' ? 'night' : 'day'} mode`}
              onClick={() => {
                setTheme(
                  theme === 'light' ? 'dark' : 'light'
                )
              }}
            >
              {theme === 'light' ? (
                <Moon size={19} />
              ) : (
                <Sun size={21} />
              )}
            </button>

            <button
              className="icon-button menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {menuOpen && (
            <div className="mobile-nav">
              {navigation.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  end={item.href === '/'}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          )}

        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <motion.div
          key={location.pathname}
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 10 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.4,
            ease: 'easeOut',
          }}
        >

          {/* Only the matching page is rendered */}

          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/experience"
              element={<Experience />}
            />

            <Route
              path="/projects"
              element={<Projects />}
            />

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/explore"
              element={<Explore />}
            />

            <Route
              path="/work"
              element={<Navigate to="/projects" replace />}
            />

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />
          </Routes>

        </motion.div>
      </main>

      <footer className="footer container">
        <span>
          © {new Date().getFullYear()} Sachi Kelkar
        </span>
        <Link to="/">Home</Link>
      </footer>
    </>
  )
}

export default function App() {
  return (
    <HashRouter>
      <WebsiteLayout />
    </HashRouter>
  )
}