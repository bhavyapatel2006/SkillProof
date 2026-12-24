
import { useState } from 'react'
import { Link } from 'react-router-dom'

const skills = [
  { name: 'JavaScript', category: 'Programming', icon: 'JS', color: '#EAB308' },
  { name: 'Python', category: 'Programming', icon: 'PY', color: '#3B82F6' },
  { name: 'Java', category: 'Programming', icon: 'JV', color: '#F97316' },
  { name: 'C Programming', category: 'Programming', icon: 'C', color: '#06B6D4' },
  { name: 'HTML & CSS', category: 'Web Development', icon: 'WEB', color: '#8B5CF6' },
  { name: 'SQL', category: 'Database', icon: 'DB', color: '#10B981' },
]

const activities = [
  { title: 'JavaScript Fundamentals', skill: 'JavaScript', difficulty: 'Easy', score: '85%', date: 'Demo activity' },
  { title: 'Python Basics', skill: 'Python', difficulty: 'Medium', score: '72%', date: 'Demo activity' },
  { title: 'SQL Queries', skill: 'SQL', difficulty: 'Easy', score: '90%', date: 'Demo activity' },
]

function StudentDashboard() {
  const [activeSection, setActiveSection] = useState('Dashboard')
  const [selectedSkill, setSelectedSkill] = useState('JavaScript')
  const [selectedDifficulty, setSelectedDifficulty] = useState('Easy')
  const [notice, setNotice] = useState('')

  const navigation = [
    { name: 'Dashboard', icon: '▦' },
    { name: 'Practice', icon: '⌘' },
    { name: 'My Progress', icon: '↗' },
    { name: 'Profile', icon: '◉' },
  ]

  const selectSection = (section) => {
    setActiveSection(section)
    setNotice(
      section === 'Dashboard'
        ? ''
        : `${section} will be connected to its full functionality in the next development steps.`
    )
  }

  const startPractice = () => {
    setActiveSection('Practice')
    setNotice(
      `Selected ${selectedSkill} at ${selectedDifficulty} level. The timed challenge workspace is our next development step.`
    )
  }

  return (
    <div className="student-dashboard">
      <style>{`
        .student-dashboard {
          min-height: 100vh;
          display: flex;
          background: var(--background, #10131F);
          color: var(--text-primary, #F4F5FF);
          font-family: Inter, system-ui, sans-serif;
        }
        .student-sidebar {
          width: 245px;
          flex-shrink: 0;
          min-height: 100vh;
          padding: 28px 18px;
          display: flex;
          flex-direction: column;
          background: var(--surface, #1D2335);
          border-right: 1px solid var(--border, #30384E);
        }
        .student-brand {
          font-size: 21px;
          font-weight: 800;
          letter-spacing: 1px;
          margin: 0 0 8px 8px;
        }
        .student-brand span { color: #8B5CF6; }
        .student-side-caption {
          color: var(--text-muted, #858DA5);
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
          color: var(--text-secondary, #B9BED0);
          text-align: left;
          font-size: 14px;
          cursor: pointer;
          transition: .2s;
        }
        .student-nav:hover { background: var(--surface-hover, #272E43); }
        .student-nav.active {
          color: #fff;
          background: #7557E8;
        }
        .student-nav-icon { width: 20px; font-size: 18px; text-align: center; }
        .student-sidebar-bottom { margin-top: auto; }
        .student-sidebar-note {
          padding: 14px;
          margin: 20px 0;
          border: 1px solid var(--border, #30384E);
          border-radius: 12px;
          color: var(--text-secondary, #B9BED0);
          font-size: 12px;
          line-height: 1.6;
        }
        .student-sidebar-note strong { display: block; color: var(--text-primary); margin-bottom: 5px; }
        .student-main {
          flex: 1;
          min-width: 0;
          padding: 32px;
          max-width: 1600px;
          margin: 0 auto;
        }
        .student-topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 18px;
          margin-bottom: 32px;
        }
        .student-eyebrow {
          color: #9B82F4;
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
          color: var(--text-secondary, #B9BED0);
          margin-top: 8px;
          font-size: 14px;
        }
        .student-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #7557E8;
          color: white;
          font-weight: 700;
          flex-shrink: 0;
        }
        .student-welcome {
          padding: 28px;
          border-radius: 18px;
          background: linear-gradient(120deg, #30205F, #6245B8);
          margin-bottom: 25px;
          color: white;
        }
        .student-welcome h2 { color: white; font-size: 23px; margin-bottom: 8px; }
        .student-welcome p { color: #E4DDFD; font-size: 14px; max-width: 580px; }
        .student-stat-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
          margin-bottom: 30px;
        }
        .student-stat {
          background: var(--surface, #1D2335);
          border: 1px solid var(--border, #30384E);
          border-radius: 14px;
          padding: 20px;
          min-width: 0;
        }
        .student-stat-label { color: var(--text-muted, #858DA5); font-size: 12px; }
        .student-stat-value { font-size: 27px; font-weight: 750; margin-top: 9px; }
        .student-stat-detail { color: var(--text-secondary, #B9BED0); font-size: 11px; margin-top: 5px; }
        .student-section { margin-top: 30px; }
        .student-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .student-section-heading h2 { font-size: 19px; }
        .student-section-heading p { font-size: 12px; margin-top: 4px; }
        .student-skill-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }
        .student-skill {
          text-align: left;
          padding: 17px;
          border: 1px solid var(--border, #30384E);
          border-radius: 13px;
          background: var(--surface, #1D2335);
          color: var(--text-primary, #F4F5FF);
          cursor: pointer;
          transition: .2s;
        }
        .student-skill:hover { border-color: #8B5CF6; transform: translateY(-2px); }
        .student-skill.selected { border: 2px solid #8B5CF6; padding: 16px; background: var(--surface-hover, #272E43); }
        .student-skill-icon {
          display: inline-grid;
          place-items: center;
          min-width: 39px;
          height: 36px;
          padding: 0 7px;
          border-radius: 9px;
          font-size: 11px;
          font-weight: 800;
          margin-bottom: 13px;
        }
        .student-skill-name { display: block; font-size: 14px; font-weight: 700; }
        .student-skill-category { display: block; font-size: 11px; color: var(--text-muted, #858DA5); margin-top: 5px; }
        .student-practice-panel {
          padding: 22px;
          border: 1px solid var(--border, #30384E);
          border-radius: 15px;
          background: var(--surface, #1D2335);
        }
        .student-difficulty-row { display: flex; flex-wrap: wrap; gap: 10px; margin: 15px 0 20px; }
        .student-difficulty {
          padding: 9px 17px;
          border: 1px solid var(--border, #30384E);
          border-radius: 9px;
          background: transparent;
          color: var(--text-secondary, #B9BED0);
          cursor: pointer;
          font-size: 13px;
        }
        .student-difficulty.selected {
          border-color: #8B5CF6;
          background: #7557E8;
          color: white;
        }
        .student-primary-button {
          border: 0;
          border-radius: 9px;
          padding: 12px 19px;
          background: #7557E8;
          color: white;
          font-weight: 700;
          cursor: pointer;
        }
        .student-primary-button:hover { background: #6243D0; }
        .student-notice {
          margin-top: 15px;
          padding: 12px 14px;
          border-radius: 9px;
          background: var(--surface-hover, #272E43);
          color: var(--text-secondary, #B9BED0);
          font-size: 13px;
        }
        .student-table-wrap {
          overflow-x: auto;
          border: 1px solid var(--border, #30384E);
          border-radius: 13px;
          background: var(--surface, #1D2335);
        }
        .student-table { width: 100%; border-collapse: collapse; min-width: 520px; }
        .student-table th, .student-table td {
          text-align: left;
          padding: 15px 17px;
          border-bottom: 1px solid var(--border, #30384E);
          font-size: 12px;
        }
        .student-table th { color: var(--text-muted, #858DA5); font-weight: 600; }
        .student-table td { color: var(--text-secondary, #B9BED0); }
        .student-table tr:last-child td { border-bottom: 0; }
        .student-score { color: #22C55E !important; font-weight: 700; }
        .student-logout {
          display: block;
          text-align: center;
          padding: 11px;
          border-radius: 9px;
          color: var(--text-secondary, #B9BED0);
          border: 1px solid var(--border, #30384E);
          font-size: 13px;
        }
        .student-logout:hover { background: var(--surface-hover, #272E43); }
        @media (max-width: 1050px) {
          .student-stat-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .student-skill-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 700px) {
          .student-dashboard { display: block; }
          .student-sidebar { width: 100%; min-height: auto; padding: 17px; }
          .student-side-caption, .student-sidebar-note, .student-sidebar-bottom { display: none; }
          .student-sidebar nav { display: flex; overflow-x: auto; margin-top: 15px; }
          .student-nav { width: auto; flex-shrink: 0; margin: 0 5px 0 0; padding: 10px; }
          .student-main { padding: 22px 16px; }
          .student-welcome { padding: 22px; }
          .student-skill-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 430px) {
          .student-stat-grid { grid-template-columns: 1fr 1fr; gap: 9px; }
          .student-stat { padding: 14px; }
          .student-stat-value { font-size: 22px; }
          .student-skill-grid { grid-template-columns: 1fr; }
          .student-topbar { align-items: flex-start; }
        }
      `}</style>

      <aside className="student-sidebar">
        <div className="student-brand">SKILL<span>PROOF</span></div>
        <div className="student-side-caption">Student workspace</div>

        <nav aria-label="Student navigation">
          {navigation.map((item) => (
            <button
              type="button"
              key={item.name}
              className={`student-nav ${activeSection === item.name ? 'active' : ''}`}
              onClick={() => selectSection(item.name)}
            >
              <span className="student-nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="student-sidebar-bottom">
          <div className="student-sidebar-note">
            <strong>Keep practising!</strong>
            Build real skills through practical challenges and track your progress.
          </div>
          <Link to="/login" className="student-logout">Log out</Link>
        </div>
      </aside>

      <main className="student-main">
        <header className="student-topbar">
          <div>
            <div className="student-eyebrow">Student workspace</div>
            <h1 className="student-heading">
              {activeSection === 'Dashboard' ? 'Dashboard' : activeSection}
            </h1>
            <p className="student-subheading">
              Track your learning and prove what you can do.
            </p>
          </div>
          <div className="student-avatar" aria-label="Student profile">S</div>
        </header>

        {activeSection === 'Dashboard' && (
          <>
            <section className="student-welcome">
              <h2>Welcome to SkillProof!</h2>
              <p>
                Your skills grow with every challenge. Choose a skill, practise
                at your own pace and work towards proving what you know.
              </p>
            </section>

            <section className="student-stat-grid" aria-label="Practice statistics">
              <article className="student-stat">
                <div className="student-stat-label">Challenges completed</div>
                <div className="student-stat-value">--</div>
                <div className="student-stat-detail">Your activity will appear here</div>
              </article>
              <article className="student-stat">
                <div className="student-stat-label">Average score</div>
                <div className="student-stat-value">--</div>
                <div className="student-stat-detail">Based on your submissions</div>
              </article>
              <article className="student-stat">
                <div className="student-stat-label">Skills practised</div>
                <div className="student-stat-value">0</div>
                <div className="student-stat-detail">Start practising to build your record</div>
              </article>
              <article className="student-stat">
                <div className="student-stat-label">Practice time</div>
                <div className="student-stat-value">--</div>
                <div className="student-stat-detail">Your practice time will appear here</div>
              </article>
            </section>

            <section className="student-section">
              <div className="student-section-heading">
                <div>
                  <h2>Choose a skill to practise</h2>
                  <p>Select the skill you want to improve.</p>
                </div>
              </div>

              <div className="student-skill-grid">
                {skills.map((skill) => (
                  <button
                    type="button"
                    key={skill.name}
                    className={`student-skill ${selectedSkill === skill.name ? 'selected' : ''}`}
                    onClick={() => setSelectedSkill(skill.name)}
                    aria-pressed={selectedSkill === skill.name}
                  >
                    <span
                      className="student-skill-icon"
                      style={{ background: `${skill.color}22`, color: skill.color }}
                    >
                      {skill.icon}
                    </span>
                    <span className="student-skill-name">{skill.name}</span>
                    <span className="student-skill-category">{skill.category}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="student-section">
              <div className="student-section-heading">
                <div>
                  <h2>Choose your difficulty</h2>
                  <p>Start with a level that matches your confidence.</p>
                </div>
              </div>

              <div className="student-practice-panel">
                <div>
                  <strong>{selectedSkill}</strong>
                  <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>
                    {' '}· Selected skill
                  </span>
                </div>

                <div className="student-difficulty-row">
                  {['Easy', 'Medium', 'Hard'].map((level) => (
                    <button
                      type="button"
                      key={level}
                      className={`student-difficulty ${selectedDifficulty === level ? 'selected' : ''}`}
                      onClick={() => setSelectedDifficulty(level)}
                      aria-pressed={selectedDifficulty === level}
                    >
                      {level}
                    </button>
                  ))}
                </div>

                <button type="button" className="student-primary-button" onClick={startPractice}>
                  Continue to practice →
                </button>

                {notice && <div className="student-notice" role="status">{notice}</div>}
              </div>
            </section>

            <section className="student-section">
              <div className="student-section-heading">
                <div>
                  <h2>Recent practice activity</h2>
                  <p>Example entries showing how completed challenges will appear.</p>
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
                        <td className="student-score">{activity.score}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {activeSection !== 'Dashboard' && (
          <section className="student-practice-panel">
            <h2>{activeSection}</h2>
            <p style={{ margin: '10px 0 18px', color: 'var(--text-secondary)' }}>
              {activeSection === 'Practice'
                ? 'Your selected skill and difficulty are ready. The timed challenge workspace will be built next.'
                : activeSection === 'My Progress'
                  ? 'Your real scores, completed challenges and topic-wise performance will appear here after practice and database integration.'
                  : 'Your student account details and profile settings will be connected during authentication and backend integration.'}
            </p>
            {notice && <div className="student-notice" role="status">{notice}</div>}
            <button
              type="button"
              className="student-primary-button"
              onClick={() => selectSection('Dashboard')}
              style={{ marginTop: 18 }}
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
