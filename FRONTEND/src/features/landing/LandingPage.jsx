
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../../App.css'

// Reusable navigation icons
function NavIcon({ name }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  const paths = {
    features: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </>
    ),
    workflow: (
      <>
        <rect x="3" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="16" width="7" height="5" rx="1.5" />
        <path d="M6.5 8v4h11v4" />
        <path d="m14.5 13 3 3 3-3" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
      </>
    ),
    moon: (
      <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    close: (
      <>
        <path d="m18 6-12 12M6 6l12 12" />
      </>
    ),
    expand: (
      <path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3" />
    ),
    menu: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
      </>
    ),
  }

  return <svg {...common}>{paths[name]}</svg>
}

// Landing page feature information
const features = [
  {
    icon: '🎯',
    title: 'Practical Challenges',
    description:
      'Demonstrate what you can actually do through practical tasks instead of relying only on certificates.',
  },
  {
    icon: '📊',
    title: 'Performance Reports',
    description:
      'Understand your results, identify improvement areas and track your learning progress.',
  },
  {
    icon: '⏱️',
    title: 'Timed Assessments',
    description:
      'Experience structured assessments with time limits and automatic submission.',
  },
  {
    icon: '🧑‍💻',
    title: 'Custom Assessments',
    description:
      'Create assessments tailored to the skills and requirements you want to evaluate.',
  },
  {
    icon: '🔍',
    title: 'Meaningful Evaluation',
    description:
      'Evaluate practical performance through structured questions and coding challenges.',
  },
  {
    icon: '📈',
    title: 'Progress Tracking',
    description:
      'Monitor your development over time and discover where to focus your efforts.',
  },
]

// How SkillProof works
const steps = [
  {
    number: '01',
    title: 'Create your account',
    description:
      'Register on SkillProof and access the tools available for your account.',
  },
  {
    number: '02',
    title: 'Choose your mode',
    description:
      'Select Student Practice or Faculty / Interviewer mode, depending on your access.',
  },
  {
    number: '03',
    title: 'Complete practical work',
    description:
      'Attempt challenges or create and share assessments with participants.',
  },
  {
    number: '04',
    title: 'Review performance',
    description:
      'Use results and reports to understand performance and identify improvements.',
  },
]

function LandingPage() {
  // Read the previously selected theme
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('skillproof-theme')
    return savedTheme === 'light' ? 'light' : 'dark'
  })

  const [activePopup, setActivePopup] = useState(null)
  const [isExpanded, setIsExpanded] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Select the correct logo based on the current theme
  const logoImage =
    theme === 'dark'
      ? '/images/skillproof-logo-dark.jpeg'
      : '/images/skillproof-logo-light.jpeg'

  // Apply and save the selected theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('skillproof-theme', theme)
  }, [theme])

  // Handle popup keyboard and background scrolling
  useEffect(() => {
    if (!activePopup) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setActivePopup(null)
        setIsExpanded(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [activePopup])

  // Switch between light and dark mode
  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  // Open a navigation popup
  const openPopup = (popup) => {
    setActivePopup(popup)
    setIsExpanded(false)
    setMobileMenuOpen(false)
  }

  // Close the popup
  const closePopup = () => {
    setActivePopup(null)
    setIsExpanded(false)
  }

  // Popup headings
  const popupTitles = {
    features: 'Everything you need to prove your skills',
    workflow: 'Your journey with SkillProof',
    audiences: 'One platform. Two different paths.',
  }

  return (
    <div className="app">

      {/* ================= NAVIGATION ================= */}

      <header className="navbar">

        <Link to="/" className="brand" aria-label="SkillProof home">
          <img
            src={logoImage}
            alt="SkillProof - Prove your worth"
            className="brand-logo"
          />
        </Link>

        <nav
          className={`nav-links ${mobileMenuOpen ? 'nav-links-open' : ''}`}
        >
          <button
            type="button"
            onClick={() => openPopup('features')}
          >
            <NavIcon name="features" />
            <span>Features</span>
          </button>

          <button
            type="button"
            onClick={() => openPopup('workflow')}
          >
            <NavIcon name="workflow" />
            <span>How it works</span>
          </button>

          <button
            type="button"
            onClick={() => openPopup('audiences')}
          >
            <NavIcon name="users" />
            <span>Who it's for</span>
          </button>
        </nav>

        <div className="nav-actions">

          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <NavIcon name={theme === 'dark' ? 'sun' : 'moon'} />
            <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
          </button>

          <Link to="/login" className="nav-login">
            Login
          </Link>

          <Link to="/register" className="nav-cta">
            <span>Get started</span>
            <NavIcon name="arrow" />
          </Link>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <NavIcon name="menu" />
          </button>

        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}

      <main>

        {/* HERO SECTION */}

        <section className="hero-section">

          <div className="hero-content">

            <span className="eyebrow">
              A smarter way to demonstrate your abilities
            </span>

            <h1>
              Prove what you can actually do,
              <span> not just what certificates you own.</span>
            </h1>

            <p className="hero-description">
              SkillProof helps learners demonstrate practical skills through
              real challenges while giving educators and organisations a
              structured way to evaluate talent.
            </p>

            <div className="hero-actions">

              <Link to="/register" className="primary-button">
                Get started <span>→</span>
              </Link>

              <button
                type="button"
                className="secondary-button"
                onClick={() => openPopup('workflow')}
              >
                Discover how it works
              </button>

            </div>

            <div className="hero-note">
              <span className="status-dot"></span>
              Built around practical skills, not just credentials
            </div>

          </div>

          {/* ASSESSMENT PREVIEW */}

          <div className="hero-visual">

            <div className="visual-glow"></div>

            <div className="assessment-card">

              <div className="assessment-header">

                <div>
                  <span className="card-label">SKILL ASSESSMENT</span>
                  <h3>Programming Skills</h3>
                </div>

                <span className="card-icon">⌘</span>

              </div>

              <div className="assessment-divider"></div>

              <div className="challenge-info">
                <span>Current challenge</span>
                <span className="difficulty">Medium</span>
              </div>

              <h4>Array Operations</h4>

              <p>
                Write a solution to find the largest element in an array.
              </p>

              <div className="progress-heading">
                <span>Assessment progress</span>
                <strong>2 of 3</strong>
              </div>

              <div className="progress-track">
                <div className="progress-fill"></div>
              </div>

              <div className="assessment-footer">
                <span>◷ Timed challenge</span>
                <span className="live-label">● In progress</span>
              </div>

            </div>

            <div className="floating-card floating-top">
              <span className="floating-icon">✓</span>

              <div>
                <strong>Skills demonstrated</strong>
                <span>Actions speak louder</span>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <span className="floating-icon">↗</span>

              <div>
                <strong>Track your growth</strong>
                <span>Learn. Practise. Improve.</span>
              </div>
            </div>

          </div>
        </section>

        {/* CALL TO ACTION */}

        <section className="cta-section">

          <span className="eyebrow">
            YOUR SKILLS DESERVE TO BE SEEN
          </span>

          <h2>Don't just claim your skills. Prove them.</h2>

          <p>
            Create your account and start building a clearer picture of what
            you can do with SkillProof.
          </p>

          <Link to="/register" className="primary-button">
            Create your account <span>→</span>
          </Link>

        </section>

      </main>

      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <Link to="/" className="brand" aria-label="SkillProof home">
          <img
            src={logoImage}
            alt="SkillProof"
            className="brand-logo"
          />
        </Link>

        <p>Prove your skills. Show your potential.</p>

        <span className="copyright">
          © {new Date().getFullYear()} SkillProof. All rights reserved.
        </span>

      </footer>

      {/* ================= NAVIGATION POPUPS ================= */}

      {activePopup && (

        <div
          className="sp-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closePopup()
            }
          }}
        >

          <section
            className={`sp-modal ${isExpanded ? 'sp-modal-expanded' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="sp-modal-title"
          >

            <div className="sp-modal-header">

              <div>
                <span className="eyebrow">DISCOVER SKILLPROOF</span>

                <h2 id="sp-modal-title">
                  {popupTitles[activePopup]}
                </h2>
              </div>

              <div className="sp-modal-controls">

                <button
                  type="button"
                  onClick={() =>
                    setIsExpanded((expanded) => !expanded)
                  }
                  aria-label={
                    isExpanded ? 'Restore popup size' : 'Expand popup'
                  }
                  title={isExpanded ? 'Restore size' : 'Expand'}
                >
                  <NavIcon name="expand" />
                </button>

                <button
                  type="button"
                  onClick={closePopup}
                  aria-label="Close popup"
                  title="Close"
                >
                  <NavIcon name="close" />
                </button>

              </div>

            </div>

            <div className="sp-modal-content">

              {/* FEATURES POPUP */}

              {activePopup === 'features' && (

                <div className="sp-modal-grid">

                  {features.map((feature) => (

                    <article
                      className="sp-info-card"
                      key={feature.title}
                    >
                      <span className="sp-info-icon">
                        {feature.icon}
                      </span>

                      <h3>{feature.title}</h3>

                      <p>{feature.description}</p>
                    </article>

                  ))}

                </div>

              )}

              {/* WORKFLOW POPUP */}

              {activePopup === 'workflow' && (

                <div className="sp-steps-list">

                  {steps.map((step) => (

                    <article
                      className="sp-step-card"
                      key={step.number}
                    >

                      <span className="sp-step-number">
                        {step.number}
                      </span>

                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.description}</p>
                      </div>

                    </article>

                  ))}

                </div>

              )}

              {/* AUDIENCES POPUP */}

              {activePopup === 'audiences' && (

                <div className="sp-modal-grid sp-audience-grid">

                  <article className="sp-info-card">

                    <span className="sp-info-icon">🎓</span>

                    <span className="card-label">STUDENT MODE</span>

                    <h3>Practise. Improve. Prove.</h3>

                    <p>
                      Choose skills, solve challenges at different difficulty
                      levels, submit your work and review your performance.
                    </p>

                    <ul>
                      <li>Skill-based practice</li>
                      <li>Easy, Medium and Hard challenges</li>
                      <li>Timed tasks and performance reports</li>
                    </ul>

                  </article>

                  <article className="sp-info-card">

                    <span className="sp-info-icon">🏢</span>

                    <span className="card-label">
                      FACULTY / INTERVIEWER MODE
                    </span>

                    <h3>Create. Assess. Evaluate.</h3>

                    <p>
                      Create custom assessments, share them with participants
                      and review their submissions.
                    </p>

                    <ul>
                      <li>Custom questions and marks</li>
                      <li>Shareable assessment links</li>
                      <li>Assessment monitoring and submissions</li>
                    </ul>

                  </article>

                </div>

              )}

            </div>

            <div className="sp-modal-footer">

              <p>Ready to demonstrate your abilities?</p>

              <Link
                to="/register"
                className="primary-button"
                onClick={closePopup}
              >
                Create an account <span>→</span>
              </Link>

            </div>

          </section>

        </div>

      )}

    </div>
  )
}

export default LandingPage
