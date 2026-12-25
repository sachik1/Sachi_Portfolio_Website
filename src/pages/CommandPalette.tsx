import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import {
  Search,
  Home,
  Briefcase,
  Layers,
  User,
  Compass,
  Moon,
  ArrowUpRight,
  X,
  FileText,
} from 'lucide-react'

const commands = [
  {
    id: 'home',
    title: 'Home',
    description: 'Return to the homepage',
    keywords: 'start introduction portfolio',
    path: '/',
    icon: Home,
  },
  {
    id: 'experience',
    title: 'Professional experience',
    description: 'Explore my career and internships',
    keywords: 'work career product management business internship',
    path: '/experience',
    icon: Briefcase,
  },
  {
    id: 'projects',
    title: 'Selected projects',
    description: 'Explore the things I have built',
    keywords: 'software engineering code AI robotics graphics',
    path: '/projects',
    icon: Layers,
  },
  {
    id: 'about',
    title: 'About me',
    description: 'My background and leadership',
    keywords: 'education SJSU clubs organizations community',
    path: '/about',
    icon: User,
  },
  {
    id: 'explore',
    title: 'Beyond work',
    description: 'Cinema, storytelling and creativity',
    keywords: 'Disney Marvel Star Wars movies films animation music',
    path: '/explore',
    icon: Compass,
  },

  // Professional experiences

  {
    id: 'ibm',
    title: 'IBM',
    description: 'AI and enterprise product modernization',
    keywords:
      'artificial intelligence product research prototype internship',
    path: '/experience?company=ibm',
    icon: Briefcase,
  },
  {
    id: 'juniper',
    title: 'Juniper Networks',
    description: 'Technical product management',
    keywords:
      'automation strategy Figma internship networking HPE',
    path: '/experience?company=juniper',
    icon: Briefcase,
  },
  {
    id: 'quizlet',
    title: 'Quizlet',
    description: 'Product growth and user experience',
    keywords:
      'SEO analytics consulting education growth strategy',
    path: '/experience?company=quizlet',
    icon: Briefcase,
  },
  {
    id: 'inclusive-world',
    title: 'Inclusive World',
    description: 'Accessible educational technology',
    keywords:
      'React TypeScript Supabase accessibility development',
    path: '/experience?company=inclusive-world',
    icon: Briefcase,
  },

  // Projects

  {
    id: 'delivery-robot',
    title: 'Autonomous Delivery Robot',
    description: 'Robotics and full-stack engineering',
    keywords:
      'ToGo Bot Raspberry Pi navigation software hardware robotics',
    path: '/projects',
    icon: Layers,
  },
  {
    id: 'rapid-relief',
    title: 'RapidRelief AI',
    description: 'AI-powered emergency assistance',
    keywords:
      'artificial intelligence LLM emergency Ollama Python',
    path: '/projects',
    icon: Layers,
  },
  {
    id: 'lantern-festival',
    title: 'Lantern Festival',
    description: 'Computer graphics and cinematic rendering',
    keywords:
      'animation ray tracing Rust Disney graphics lighting',
    path: '/projects',
    icon: Layers,
  },

  // Quick actions

  {
    id: 'resume',
    title: 'View résumé',
    description: 'Open my professional résumé',
    keywords: 'resume CV qualifications download PDF contact',
    path: null,
    icon: FileText,
  },
  {
    id: 'theme',
    title: 'Switch appearance',
    description: 'Toggle day and night mode',
    keywords: 'dark light theme color appearance',
    path: null,
    icon: Moon,
  },
]

interface CommandPaletteProps {
  onToggleTheme: () => void
}

export default function CommandPalette({
  onToggleTheme,
}: CommandPaletteProps) {

  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(0)

  const navigate = useNavigate()

  // Normalize accents for easier searching.

  const normalize = (value: string) =>
    value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')

  const searchTerms = normalize(query)
    .trim()
    .split(/\s+/)

  // Filter matching commands.

  const results = commands.filter((command) => {
    const searchableText = normalize(`
      ${command.title}
      ${command.description}
      ${command.keywords}
    `)

    return searchTerms.every((term) =>
      searchableText.includes(term)
    )
  })

  // Global keyboard shortcut.

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault()

        const dialog = dialogRef.current

        if (!dialog) return

        if (dialog.open) {
          dialog.close()
        } else {
          dialog.showModal()
          inputRef.current?.focus()
        }
      }
    }

    window.addEventListener('keydown', handleShortcut)

    return () => {
      window.removeEventListener('keydown', handleShortcut)
    }
  }, [])

  // Keep keyboard-selected results visible.

  useEffect(() => {
    if (dialogRef.current?.open) {
      dialogRef.current
        .querySelector('[data-active="true"]')
        ?.scrollIntoView({ block: 'nearest' })
    }
  }, [selected, query])

  const openPalette = () => {
    const dialog = dialogRef.current

    if (dialog && !dialog.open) {
      dialog.showModal()
      inputRef.current?.focus()
    }
  }

  const closePalette = () => {
    dialogRef.current?.close()
  }

  // Execute navigation or quick actions.

  const executeCommand = (
    command: typeof commands[number]
  ) => {

    closePalette()

    if (command.id === 'theme') {

      onToggleTheme()

    } else if (command.id === 'resume') {

      window.open(
        `${import.meta.env.BASE_URL}resume.pdf`,
        '_blank',
        'noopener,noreferrer'
      )

    } else if (command.path) {

      navigate(command.path)

    }
  }

  return (
    <>

      {/* Floating search launcher */}

      <button
        type="button"
        className="command-launcher"
        onClick={openPalette}
        aria-label="Search portfolio"
      >
        <Search size={17} strokeWidth={1.8} />

        <span>Quick search</span>

        <kbd>⌘ K</kbd>
      </button>

      {/* Search dialog */}

      <dialog
        ref={dialogRef}
        className="command-dialog"
        aria-label="Search portfolio"
        onClose={() => {
          setQuery('')
          setSelected(0)
        }}
        onClick={(event) => {
          if (
            event.target === event.currentTarget
          ) {
            closePalette()
          }
        }}
      >

        <div className="command-panel">

          {/* Search input */}

          <div className="command-search">

            <Search size={22} strokeWidth={1.5} />

            <input
              ref={inputRef}
              value={query}
              aria-label="Search portfolio content"
              placeholder="Search or jump to anything..."
              onChange={(event) => {
                setQuery(event.target.value)
                setSelected(0)
              }}
              onKeyDown={(event) => {

                if (event.key === 'ArrowDown') {
                  event.preventDefault()

                  setSelected((current) =>
                    Math.min(
                      current + 1,
                      Math.max(results.length - 1, 0)
                    )
                  )
                }

                if (event.key === 'ArrowUp') {
                  event.preventDefault()

                  setSelected((current) =>
                    Math.max(current - 1, 0)
                  )
                }

                if (event.key === 'Enter') {
                  event.preventDefault()

                  if (results[selected]) {
                    executeCommand(results[selected])
                  }
                }

              }}
            />

            <button
              type="button"
              className="command-close"
              onClick={closePalette}
              aria-label="Close search"
            >
              <X size={18} />
            </button>

          </div>

          {/* Search results */}

          <div className="command-results">

            <p className="command-label">
              {query.trim()
                ? 'Search results'
                : 'Quick navigation'}
            </p>

            {results.map((command, index) => {

              const Icon = command.icon

              return (
                <button
                  type="button"
                  key={command.id}
                  className={`command-result ${
                    selected === index
                      ? 'command-selected'
                      : ''
                  }`}
                  data-active={selected === index}
                  onMouseEnter={() =>
                    setSelected(index)
                  }
                  onFocus={() => setSelected(index)}
                  onClick={() =>
                    executeCommand(command)
                  }
                >

                  <div className="command-icon">
                    <Icon
                      size={19}
                      strokeWidth={1.7}
                    />
                  </div>

                  <div className="command-result-text">

                    <span>{command.title}</span>

                    <small>
                      {command.description}
                    </small>

                  </div>

                  <ArrowUpRight
                    className="command-arrow"
                    size={16}
                  />

                </button>
              )
            })}

            {/* Empty search state */}

            {results.length === 0 && (
              <p
                className="command-empty"
                role="status"
              >
                No matching results. Try another keyword.
              </p>
            )}

          </div>

          {/* Keyboard shortcuts */}

          <div className="command-footer">

            <span>
              <kbd>↑</kbd> <kbd>↓</kbd> Navigate
            </span>

            <span>
              <kbd>↵</kbd> Select
            </span>

            <span>
              <kbd>Esc</kbd> Close
            </span>

          </div>

        </div>

      </dialog>

    </>
  )
}
