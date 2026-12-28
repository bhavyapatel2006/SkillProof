
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const skills = [
  {
    name: 'Programming',
    description: 'Solve practical coding challenges',
    icon: '</>',
    category: 'Coding and problem solving',
    color: '#38BDF8',
    path: '/workspace/programming',
  },
  {
    name: 'Web Development',
    description: 'Build and improve web pages',
    icon: 'WEB',
    category: 'HTML, CSS and JavaScript',
    color: '#2DD4BF',
    path: '/workspace/web-development',
  },
  {
    name: 'Data Analysis',
    description: 'Explore datasets and discover insights',
    icon: 'DATA',
    category: 'Data and analytical skills',
    color: '#F6B94A',
    path: '/workspace/data-analysis',
  },
]

const programmingLanguages = [
  'Python',
  'C',
  'C++',
  'Java',
  'JavaScript',
]

const activities = [
  {
    title: 'JavaScript Fundamentals',
    skill: 'Programming',
    difficulty: 'Easy',
    score: '85%',
  },
  {
    title: 'Web Page Development',
    skill: 'Web Development',
    difficulty: 'Medium',
    score: '72%',
  },
  {
    title: 'Sales Data Analysis',
    skill: 'Data Analysis',
    difficulty: 'Easy',
    score: '90%',
  },
]

function StudentDashboard() {
  const navigate = useNavigate()

  const [activeSection, setActiveSection] = useState('Dashboard')
  const [selectedSkill, setSelectedSkill] = useState('Programming')
  const [selectedLanguage, setSelectedLanguage] = useState('Python')
  const [selectedDifficulty, setSelectedDifficulty] = useState('Easy')

  const selectedSkillDetails = skills.find(
    (skill) => skill.name === selectedSkill
  )

  const navigation = [
    { name: 'Dashboard', icon: '▦' },
    { name: 'Practice', icon: '⌘' },
    { name: 'My Progress', icon: '↗' },
    { name: 'Profile', icon: '◉' },
  ]

  const startPractice = () => {
    if (!selectedSkillDetails) return

    navigate(selectedSkillDetails.path, {
      state: {
        mode: 'practice',
        skill: selectedSkill,
        difficulty: selectedDifficulty,
        ...(selectedSkill === 'Programming' && {
          language: selectedLanguage,
        }),
      },
    })
  }

  return (
    <div className="student-dashboard">
      <style>{`
        .student-dashboard {
          min-height: 100vh;
          display: flex;
          background: var(--background, #171923);
          color: var(--text-primary, #F5F3FF);
          font-family: Inter, system-ui, sans-serif;
        }

        .student-sidebar {
          width: 245px;
          flex-shrink: 0;
          min-height: 100vh;
          padding: 28px 18px;
          display: flex;
          flex-direction: column;
          background: var(--surface, #242735);
          border-right: 1px solid var(--border, #34384A);
        }

        .student-brand {
          font-size: 21px;
          font-weight: 800;
          letter-spacing: 1px;
          margin: 0 0 8px 8px;
        }

        .student-brand span {
          color: var(--secondary, #5EEAD4);
        }

        .student-side-caption {
          color: var(--text-muted, #9A96AC);
          font-size: 11px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin: 35px 10px 13px;
        }

        .student-nav {
          display: flex;
          align-items: center;
          gap: 13px;
          width: 100%;
          padding: 13px 14px;
          margin-bottom: 7px;
          border: 0;
          border-radius: 10px;
          background: transparent;
          color: var(--text-secondary, #D0CCDF);
          text-align: left;
          font-size: 14px;
          cursor: pointer;
          transition: .2s;
        }

        .student-nav:hover {
          background: var(--surface-hover, #303548);
        }

        .student-nav.active {
          color: #FFFFFF;
          background: var(--primary, #A78BFA);
        }

        .student-nav-icon {
          width: 20px;
          font-size: 18px;
          text-align: center;
        }

        .student-sidebar-bottom {
          margin-top: auto;
        }

        .student-sidebar-note {
          padding: 14px;
          margin: 20px 0;
          border: 1px solid var(--border, #34384A);
          border-radius: 12px;
          color: var(--text-secondary, #D0CCDF);
          font-size: 12px;
          line-height: 1.6;
        }

        .student-sidebar-note strong {
          display: block;
          color: var(--text-primary, #F5F3FF);
          margin-bottom: 5px;
        }

        .student-main {
          flex: 1;
          min-width: 0;
          padding: 32px;
          max-width: 1600px;
          margin: 0 auto;
          width: 100%;
        }

        .student-topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 18px;
          margin-bottom: 32px;
        }

        .student-eyebrow {
          color: var(--secondary, #5EEAD4);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .student-heading {
          margin-top: 7px;
          font-size: clamp(25px, 3vw, 34px);
          font-weight: 750;
        }

        .student-subheading {
          color: var(--text-secondary, #D0CCDF);
          margin-top: 8px;
          font-size: 14px;
        }

        .student-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: var(--secondary, #5EEAD4);
          color: #17202B;
          font-weight: 800;
          flex-shrink: 0;
        }

        .student-welcome {
          padding: 28px;
          border-radius: 18px;
          background: linear-gradient(120deg, #17465A, #176B70);
          margin-bottom: 25px;
          color: white;
        }

        .student-welcome h2 {
          color: white;
          font-size: 23px;
          margin-bottom: 8px;
        }

        .student-welcome p {
          color: #D9F7F2;
          font-size: 14px;
          max-width: 580px;
          line-height: 1.7;
        }

        .student-stat-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 30px;
        }

        .student-stat {
          background: var(--surface, #242735);
          border: 1px solid var(--border, #34384A);
          border-radius: 14px;
          padding: 20px;
          min-width: 0;
        }

        .student-stat-label {
          color: var(--text-muted, #9A96AC);
          font-size: 12px;
        }

        .student-stat-value {
          font-size: 27px;
          font-weight: 750;
          margin-top: 9px;
        }

        .student-stat-detail {
          color: var(--text-secondary, #D0CCDF);
          font-size: 11px;
          margin-top: 5px;
        }

        .student-section {
          margin-top: 30px;
        }

        .student-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .student-section-heading h2 {
          font-size: 19px;
        }

        .student-section-heading p {
          color: var(--text-secondary, #D0CCDF);
          font-size: 12px;
          margin-top: 5px;
        }

        .student-skill-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }

        .student-skill {
          text-align: left;
          padding: 19px;
          border: 1px solid var(--border, #34384A);
          border-radius: 13px;
          background: var(--surface, #242735);
          color: var(--text-primary, #F5F3FF);
          cursor: pointer;
          transition: .2s;
        }

        .student-skill:hover {
          border-color: var(--secondary, #5EEAD4);
          transform: translateY(-2px);
        }

        .student-skill.selected {
          border: 2px solid var(--secondary, #5EEAD4);
          padding: 18px;
          background: var(--surface-hover, #303548);
        }

        .student-skill-icon {
          display: inline-grid;
          place-items: center;
          min-width: 42px;
          height: 38px;
          padding: 0 8px;
          border-radius: 9px;
          font-size: 11px;
          font-weight: 800;
          margin-bottom: 14px;
        }

        .student-skill-name {
          display: block;
          font-size: 15px;
          font-weight: 700;
        }

        .student-skill-category {
          display: block;
          font-size: 11px;
          color: var(--text-muted, #9A96AC);
          margin-top: 6px;
        }

        .student-skill-description {
          display: block;
          font-size: 12px;
          color: var(--text-secondary, #D0CCDF);
          margin-top: 12px;
          line-height: 1.5;
        }

        .student-practice-panel {
          padding: 22px;
          border: 1px solid var(--border, #34384A);
          border-radius: 15px;
          background: var(--surface, #242735);
        }

        .student-language-group {
          margin-top: 20px;
          max-width: 360px;
        }

        .student-language-label {
          display: block;
          margin-bottom: 9px;
          color: var(--text-secondary, #D0CCDF);
          font-size: 13px;
          font-weight: 650;
        }

        .student-language-select {
          width: 100%;
          padding: 12px 14px;
          border: 1px solid var(--border, #34384A);
          border-radius: 9px;
          background: var(--background, #171923);
          color: var(--text-primary, #F5F3FF);
          font: inherit;
          font-size: 14px;
          cursor: pointer;
          outline: none;
        }

        .student-language-select:focus {
          border-color: var(--secondary, #5EEAD4);
        }

        .student-language-hint {
          margin-top: 8px;
          color: var(--text-muted, #9A96AC);
          font-size: 11px;
          line-height: 1.5;
        }

        .student-difficulty-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 15px 0 20px;
        }

        .student-difficulty {
          padding: 9px 17px;
          border: 1px solid var(--border, #34384A);
          border-radius: 9px;
          background: transparent;
          color: var(--text-secondary, #D0CCDF);
          cursor: pointer;
          font-size: 13px;
        }

        .student-difficulty.selected {
          border-color: var(--secondary, #5EEAD4);
          background: var(--secondary, #5EEAD4);
          color: #17202B;
          font-weight: 700;
        }

        .student-primary-button {
          border: 0;
          border-radius: 9px;
          padding: 12px 19px;
          background: var(--primary, #A78BFA);
          color: white;
          font-weight: 700;
          cursor: pointer;
          transition: .2s;
        }

        .student-primary-button:hover {
          filter: brightness(1.1);
        }

        .student-table-wrap {
          overflow-x: auto;
          border: 1px solid var(--border, #34384A);
          border-radius: 13px;
          background: var(--surface, #242735);
        }

        .student-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 520px;
        }

        .student-table th,
        .student-table td {
          text-align: left;
          padding: 15px 17px;
          border-bottom: 1px solid var(--border, #34384A);
          font-size: 12px;
        }

        .student-table th {
          color: var(--text-muted, #9A96AC);
          font-weight: 600;
        }

        .student-table td {
          color: var(--text-secondary, #D0CCDF);
        }

        .student-table tr:last-child td {
          border-bottom: 0;
        }

        .student-score {
          color: var(--success, #34D399) !important;
          font-weight: 700;
        }

        .student-logout {
          display: block;
          text-align: center;
          padding: 11px;
          border-radius: 9px;
          color: var(--text-secondary, #D0CCDF);
          border: 1px solid var(--border, #34384A);
          font-size: 13px;
          text-decoration: none;
        }

        .student-logout:hover {
          background: var(--surface-hover, #303548);
        }

        .student-info-panel {
          padding: 24px;
          border: 1px solid var(--border, #34384A);
          border-radius: 15px;
          background: var(--surface, #242735);
          line-height: 1.7;
        }

        .student-info-panel p {
          color: var(--text-secondary, #D0CCDF);
          margin: 10px 0 18px;
          font-size: 14px;
        }

        @media (max-width: 1050px) {
          .student-stat-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .student-skill-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 700px) {
          .student-dashboard {
            display: block;
          }

          .student-sidebar {
            width: 100%;
            min-height: auto;
            padding: 17px;
          }

          .student-side-caption,
          .student-sidebar-note,
          .student-sidebar-bottom {
            display: none;
          }

          .student-sidebar nav {
            display: flex;
            overflow-x: auto;
            margin-top: 15px;
          }

          .student-nav {
            width: auto;
            flex-shrink: 0;
            margin: 0 5px 0 0;
            padding: 10px;
          }

          .student-main {
            padding: 22px 16px;
          }

          .student-welcome {
            padding: 22px;
          }

          .student-skill-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 430px) {
          .student-stat-grid {
            grid-template-columns: 1fr 1fr;
            gap: 9px;
          }

          .student-stat {
            padding: 14px;
          }

          .student-stat-value {
            font-size: 22px;
          }

          .student-skill-grid {
            grid-template-columns: 1fr;
          }

          .student-topbar {
            align-items: flex-start;
          }
        }
      `}</style>

      <aside className="student-sidebar">
        <div className="student-brand">
          SKILL<span>PROOF</span>
        </div>

        <div className="student-side-caption">
          Student workspace
        </div>

        <nav aria-label="Student navigation">
          {navigation.map((item) => (
            <button
              type="button"
              key={item.name}
              className={`student-nav ${
                activeSection === item.name ? 'active' : ''
              }`}
              onClick={() => setActiveSection(item.name)}
            >
              <span className="student-nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="student-sidebar-bottom">
          <div className="student-sidebar-note">
            <strong>Keep practising!</strong>
            Build real skills through practical challenges and track
            your progress.
          </div>

          <Link to="/login" className="student-logout">
            Log out
          </Link>
        </div>
      </aside>

      <main className="student-main">
        <header className="student-topbar">
          <div>
            <div className="student-eyebrow">
              Student workspace
            </div>

            <h1 className="student-heading">
              {activeSection}
            </h1>

            <p className="student-subheading">
              Track your learning and prove what you can do.
            </p>
          </div>

          <div className="student-avatar" aria-label="Student profile">
            S
          </div>
        </header>

        {activeSection === 'Dashboard' && (
          <>
            <section className="student-welcome">
              <h2>Welcome to SkillProof!</h2>
              <p>
                Your skills grow with every challenge. Choose a skill,
                practise at your own pace and work towards proving
                what you know.
              </p>
            </section>

            <section
              className="student-stat-grid"
              aria-label="Practice statistics"
            >
              <article className="student-stat">
                <div className="student-stat-label">
                  Challenges completed
                </div>
                <div className="student-stat-value">--</div>
                <div className="student-stat-detail">
                  Awaiting practice records
                </div>
              </article>

              <article className="student-stat">
                <div className="student-stat-label">
                  Average score
                </div>
                <div className="student-stat-value">--</div>
                <div className="student-stat-detail">
                  Based on your submissions
                </div>
              </article>

              <article className="student-stat">
                <div className="student-stat-label">
                  Skills practised
                </div>
                <div className="student-stat-value">0</div>
                <div className="student-stat-detail">
                  Start your first challenge
                </div>
              </article>

              <article className="student-stat">
                <div className="student-stat-label">
                  Practice time
                </div>
                <div className="student-stat-value">--</div>
                <div className="student-stat-detail">
                  Your practice time will appear here
                </div>
              </article>
            </section>

            <section className="student-section">
              <div className="student-section-heading">
                <div>
                  <h2>Choose a skill to practise</h2>
                  <p>
                    Select one of the three practical skill categories.
                  </p>
                </div>
              </div>

              <div className="student-skill-grid">
                {skills.map((skill) => (
                  <button
                    type="button"
                    key={skill.name}
                    className={`student-skill ${
                      selectedSkill === skill.name ? 'selected' : ''
                    }`}
                    onClick={() => setSelectedSkill(skill.name)}
                    aria-pressed={selectedSkill === skill.name}
                  >
                    <span
                      className="student-skill-icon"
                      style={{
                        background: `${skill.color}22`,
                        color: skill.color,
                      }}
                    >
                      {skill.icon}
                    </span>

                    <span className="student-skill-name">
                      {skill.name}
                    </span>

                    <span className="student-skill-category">
                      {skill.category}
                    </span>

                    <span className="student-skill-description">
                      {skill.description}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            <section className="student-section">
              <div className="student-section-heading">
                <div>
                  <h2>Configure your practice</h2>
                  <p>
                    Choose your language when practising programming,
                    then select your difficulty.
                  </p>
                </div>
              </div>

              <div className="student-practice-panel">
                <div>
                  <strong>{selectedSkill}</strong>
                  <span
                    style={{
                      color: 'var(--text-muted)',
                      fontSize: 13,
                    }}
                  >
                    {' '}· Selected skill
                  </span>
                </div>

                {selectedSkill === 'Programming' && (
                  <div className="student-language-group">
                    <label
                      className="student-language-label"
                      htmlFor="programming-language"
                    >
                      Select programming language
                    </label>

                    <select
                      id="programming-language"
                      className="student-language-select"
                      value={selectedLanguage}
                      onChange={(event) =>
                        setSelectedLanguage(event.target.value)
                      }
                    >
                      {programmingLanguages.map((language) => (
                        <option key={language} value={language}>
                          {language}
                        </option>
                      ))}
                    </select>

                    <p className="student-language-hint">
                      Your practical coding challenges will use
                      the selected programming language.
                    </p>
                  </div>
                )}

                {selectedSkill === 'Web Development' && (
                  <p className="student-language-hint">
                    Your workspace will include HTML, CSS and
                    JavaScript editors with a live preview.
                  </p>
                )}

                {selectedSkill === 'Data Analysis' && (
                  <p className="student-language-hint">
                    Your workspace will provide datasets and
                    practical data analysis activities.
                  </p>
                )}

                <div style={{ marginTop: 22 }}>
                  <strong>Choose difficulty</strong>
                </div>

                <div className="student-difficulty-row">
                  {['Easy', 'Medium', 'Hard'].map((level) => (
                    <button
                      type="button"
                      key={level}
                      className={`student-difficulty ${
                        selectedDifficulty === level ? 'selected' : ''
                      }`}
                      onClick={() => setSelectedDifficulty(level)}
                      aria-pressed={selectedDifficulty === level}
                    >
                      {level}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className="student-primary-button"
                  onClick={startPractice}
                >
                  Start Practice →
                </button>
              </div>
            </section>

            <section className="student-section">
              <div className="student-section-heading">
                <div>
                  <h2>Recent practice activity</h2>
                  <p>
                    Sample entries. Real activity will appear after
                    backend integration.
                  </p>
                </div>
              </div>

              <div className="student-table-wrap">
                <table className="student-table">
                  <thead>
                    <tr>
                      <th>Challenge</th>
                      <th>Skill</th>
                      <th>Difficulty</th>
                      <th>Score</th>
                    </tr>
                  </thead>

                  <tbody>
                    {activities.map((activity) => (
                      <tr key={activity.title}>
                        <td>{activity.title}</td>
                        <td>{activity.skill}</td>
                        <td>{activity.difficulty}</td>
                        <td className="student-score">
                          {activity.score}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {activeSection === 'Practice' && (
          <section className="student-info-panel">
            <h2>Start a practical challenge</h2>
            <p>
              Choose a skill and difficulty on your dashboard to
              launch its practical workspace.
            </p>
            <button
              className="student-primary-button"
              onClick={() => setActiveSection('Dashboard')}
            >
              Choose a skill →
            </button>
          </section>
        )}

        {activeSection === 'My Progress' && (
          <section className="student-info-panel">
            <h2>Your learning progress</h2>
            <p>
              Your completed challenges, scores and strong and weak
              topic analysis will appear here after practice results
              are connected to the backend.
            </p>
            <button
              className="student-primary-button"
              onClick={() => setActiveSection('Dashboard')}
            >
              Back to Dashboard
            </button>
          </section>
        )}

        {activeSection === 'Profile' && (
          <section className="student-info-panel">
            <h2>Student Profile</h2>
            <p>
              Your account details and profile settings will be
              displayed here after authentication and backend
              integration.
            </p>
            <button
              className="student-primary-button"
              onClick={() => setActiveSection('Dashboard')}
            >
              Back to Dashboard
            </button>
          </section>
        )}
      </main>
    </div>
  )
}

export default StudentDashboard
