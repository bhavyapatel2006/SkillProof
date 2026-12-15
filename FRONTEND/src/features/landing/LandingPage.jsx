
import { useEffect, useState } from 'react'
import '../../App.css'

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
    focusable: false,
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
  }

  return <svg {...common}>{paths[name]}</svg>
}

function LandingPage() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('skillproof-theme')
    return savedTheme === 'light' ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('skillproof-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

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

  const steps = [
    {
      number: '01',
      title: 'Choose your path',
      description:
        'Practise your skills or take an assessment created by an evaluator.',
    },
    {
      number: '02',
      title: 'Complete real tasks',
      description:
        'Work through structured challenges and demonstrate your abilities.',
    },
    {
      number: '03',
      title: 'Review your results',
      description:
        'Understand your performance and identify your next steps.',
    },
  ]

  return (
    <div className="app">
      <header className="navbar">
        <a href="#home" className="brand" aria-label="SkillProof home">
          <span className="brand-mark">S</span>
          <span>
            Skill<span className="brand-highlight">Proof</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#features">
            <NavIcon name="features" />
            <span>Features</span>
          </a>

          <a href="#how-it-works">
            <NavIcon name="workflow" />
            <span>How it works</span>
          </a>

          <a href="#audiences">
            <NavIcon name="users" />
            <span>Who it's for</span>
          </a>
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

          <a href="#get-started" className="nav-cta">
            <span>Get started</span>
            <NavIcon name="arrow" />
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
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
              <a href="#audiences" className="primary-button">
                Explore SkillProof <span>→</span>
              </a>
              <a href="#how-it-works" className="secondary-button">
                Discover how it works
              </a>
            </div>

            <div className="hero-note">
              <span className="status-dot"></span>
              Built around practical skills, not just credentials
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="Illustration of a skill assessment"
          >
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

        <section className="audience-section" id="audiences">
          <div className="section-heading">
            <span className="eyebrow">ONE PLATFORM, TWO PATHS</span>
            <h2>Built for learning and evaluation</h2>
            <p>
              Whether you want to improve your abilities or evaluate someone
              else's, SkillProof gives you a structured starting point.
            </p>
          </div>

          <div className="audience-grid">
            <article className="audience-card learner-card">
              <span className="audience-icon">🎓</span>
              <span className="card-label">FOR LEARNERS</span>
              <h3>Turn your knowledge into practical skills.</h3>
              <p>
                Practise through predefined challenges, work within time limits
                and understand your performance through detailed reports.
              </p>
              <a href="#get-started" className="text-link">
                Explore learner mode <span>→</span>
              </a>
            </article>

            <article className="audience-card evaluator-card">
              <span className="audience-icon">🏢</span>
              <span className="card-label">FOR FACULTY & ORGANISATIONS</span>
              <h3>Create assessments. Evaluate real abilities.</h3>
              <p>
                Build custom assessments, add your own questions and share
                assessment links with candidates or students.
              </p>
              <a href="#get-started" className="text-link">
                Explore assessment mode <span>→</span>
              </a>
            </article>
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="eyebrow">WHAT MAKES SKILLPROOF DIFFERENT</span>
            <h2>More than just another assessment platform.</h2>
            <p>
              A practical approach to demonstrating, evaluating and developing
              skills.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <span className="feature-icon">{feature.icon}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="section-heading">
            <span className="eyebrow">SIMPLE PROCESS, MEANINGFUL RESULTS</span>
            <h2>How SkillProof works</h2>
            <p>
              A straightforward journey from demonstrating a skill to
              understanding the result.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-section" id="get-started">
          <span className="eyebrow">YOUR SKILLS DESERVE TO BE SEEN</span>
          <h2>Don't just claim your skills. Prove them.</h2>
          <p>
            Start building a clearer picture of what you can do with SkillProof.
          </p>
          <a href="#home" className="primary-button">
            Discover SkillProof <span>→</span>
          </a>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand" aria-label="SkillProof home">
          <span className="brand-mark">S</span>
          <span>
            Skill<span className="brand-highlight">Proof</span>
          </span>
        </a>

        <p>Prove your skills. Show your potential.</p>
        <span className="copyright">
          © {new Date().getFullYear()} SkillProof. All rights reserved.
        </span>
      </footer>
    </div>
  )
}

export default LandingPage
