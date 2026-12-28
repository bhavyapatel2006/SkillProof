
import { useState } from 'react'

const SKILLS = [
  'Programming',
  'Web Development',
  'Data Analysis'
]

const TASK_TYPES = [
  'Coding Task',
  'Debugging Task',
  'Web Development Task',
  'SQL Task',
  'Practical Analysis Task'
]

const DIFFICULTIES = ['Easy', 'Medium', 'Hard']

const createTask = () => ({
  id: Date.now() + Math.random(),
  title: '',
  skill: 'Programming',
  type: 'Coding Task',
  difficulty: 'Easy',
  instructions: '',
  starterMaterial: '',
  expectedAnswer: '',
  expectedOutput: '',
  evaluationCriteria: '',
  marks: 10
})

const initialForm = {
  title: '',
  description: '',
  skills: ['Programming'],
  duration: 30,
  maxWarnings: 3,
  autoSubmitOnViolation: false
}

function FacultyDashboard() {
  const [activeTab, setActiveTab] = useState('Overview')
  const [assessments, setAssessments] = useState([])
  const [showBuilder, setShowBuilder] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [tasks, setTasks] = useState([createTask()])
  const [message, setMessage] = useState('')

  const totalMarks = tasks.reduce(
    (total, task) => total + (Number(task.marks) || 0),
    0
  )

  const updateForm = (field, value) => {
    setForm(previous => ({ ...previous, [field]: value }))
  }

  const updateTask = (taskId, field, value) => {
    setTasks(previous =>
      previous.map(task =>
        task.id === taskId ? { ...task, [field]: value } : task
      )
    )
  }

  const toggleSkill = skill => {
    setForm(previous => ({
      ...previous,
      skills: previous.skills.includes(skill)
        ? previous.skills.filter(item => item !== skill)
        : [...previous.skills, skill]
    }))
  }

  const addTask = () => {
    setTasks(previous => [...previous, createTask()])
  }

  const removeTask = taskId => {
    if (tasks.length === 1) {
      setMessage('An assessment must contain at least one practical task.')
      return
    }

    setTasks(previous => previous.filter(task => task.id !== taskId))
    setMessage('')
  }

  const resetBuilder = () => {
    setForm(initialForm)
    setTasks([createTask()])
    setShowBuilder(false)
    setMessage('')
  }

  const validateAssessment = () => {
    if (!form.title.trim()) return 'Enter an assessment title.'

    if (form.skills.length === 0) {
      return 'Select at least one skill.'
    }

    if (!Number.isFinite(Number(form.duration)) ||
        Number(form.duration) < 1) {
      return 'Enter a valid assessment duration.'
    }

    if (!Number.isInteger(Number(form.maxWarnings)) ||
        Number(form.maxWarnings) < 1) {
      return 'Enter a valid maximum warning count.'
    }

    if (tasks.length === 0) {
      return 'Add at least one practical task.'
    }

    for (let index = 0; index < tasks.length; index++) {
      const task = tasks[index]

      if (!task.title.trim()) {
        return `Enter a title for practical task ${index + 1}.`
      }

      if (!task.instructions.trim()) {
        return `Enter instructions for practical task ${index + 1}.`
      }

      if (!task.expectedAnswer.trim()) {
        return `Enter the expected answer or reference solution for task ${index + 1}.`
      }

      if (!Number.isFinite(Number(task.marks)) ||
          Number(task.marks) < 1) {
        return `Enter valid marks for practical task ${index + 1}.`
      }

      if (!form.skills.includes(task.skill)) {
        return `Select ${task.skill} in the assessment skills before assigning it to a task.`
      }
    }

    return ''
  }

  const saveAssessment = status => {
    const error = validateAssessment()

    if (error) {
      setMessage(error)
      return
    }

    const assessmentId =
      Date.now().toString(36) + Math.random().toString(36).slice(2, 7)

    const newAssessment = {
      id: assessmentId,
      title: form.title.trim(),
      description: form.description.trim(),
      skills: [...form.skills],
      duration: Number(form.duration),
      maxWarnings: Number(form.maxWarnings),
      autoSubmitOnViolation: form.autoSubmitOnViolation,
      tasks: tasks.map(task => ({
        ...task,
        marks: Number(task.marks)
      })),
      totalMarks,
      status,
      createdAt: new Date().toLocaleDateString(),
      link: status === 'Published'
        ? `${window.location.origin}/assessment/${assessmentId}`
        : ''
    }

    setAssessments(previous => [newAssessment, ...previous])

    setMessage(
      status === 'Published'
        ? 'Assessment published. Its shareable link is available in the assessment list.'
        : 'Assessment saved as a draft.'
    )

    setForm(initialForm)
    setTasks([createTask()])
    setShowBuilder(false)
    setActiveTab('Assessments')
  }

  const copyLink = async link => {
    try {
      await navigator.clipboard.writeText(link)
      setMessage('Assessment link copied.')
    } catch {
      setMessage(
        'Could not copy automatically. Select and copy the link manually.'
      )
    }
  }

  const deleteAssessment = assessmentId => {
    setAssessments(previous =>
      previous.filter(item => item.id !== assessmentId)
    )
    setMessage('Assessment deleted.')
  }

  const navigation = [
    'Overview',
    'Assessments',
    'Submissions',
    'Results',
    'Profile'
  ]

  return (
    <div className="faculty-page">
      <style>{`
        .faculty-page {
          min-height: 100vh;
          display: flex;
          background: var(--bg, #171923);
          color: var(--text-primary, #f5f3ff);
          font-family: Inter, Arial, sans-serif;
        }

        .faculty-sidebar {
          width: 245px;
          flex-shrink: 0;
          min-height: 100vh;
          padding: 28px 18px;
          background: var(--surface, #242735);
          border-right: 1px solid var(--border, #34384a);
        }

        .faculty-brand {
          font-size: 23px;
          font-weight: 800;
          letter-spacing: 1px;
          margin: 0 0 5px;
        }

        .faculty-brand span {
          color: var(--primary, #a78bfa);
        }

        .faculty-subtitle {
          color: var(--text-muted, #9a96ac);
          font-size: 12px;
          margin-bottom: 38px;
        }

        .faculty-nav {
          display: grid;
          gap: 9px;
        }

        .faculty-nav button {
          width: 100%;
          text-align: left;
          border: 0;
          border-radius: 9px;
          padding: 13px 14px;
          background: transparent;
          color: var(--text-secondary, #d0ccdf);
          cursor: pointer;
          font-size: 14px;
        }

        .faculty-nav button.active,
        .faculty-nav button:hover {
          background: var(--surface-soft, #1e2230);
          color: var(--primary, #a78bfa);
        }

        .faculty-main {
          flex: 1;
          min-width: 0;
          padding: 34px;
        }

        .faculty-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 28px;
        }

        .faculty-header h1 {
          margin: 0 0 7px;
          font-size: 27px;
        }

        .faculty-muted {
          color: var(--text-muted, #9a96ac);
          font-size: 14px;
        }

        .faculty-btn {
          border: 0;
          border-radius: 9px;
          padding: 12px 17px;
          background: var(--primary, #a78bfa);
          color: #171923;
          font-weight: 700;
          cursor: pointer;
        }

        .faculty-btn.secondary {
          background: var(--surface-hover, #303548);
          color: var(--text-primary, #f5f3ff);
          border: 1px solid var(--border, #34384a);
        }

        .faculty-btn.danger {
          background: transparent;
          border: 1px solid #f87171;
          color: #f87171;
        }

        .faculty-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
          gap: 17px;
          margin-bottom: 28px;
        }

        .faculty-card {
          background: var(--surface, #242735);
          border: 1px solid var(--border, #34384a);
          border-radius: 13px;
          padding: 21px;
        }

        .faculty-card h3 {
          margin: 0 0 13px;
          font-size: 14px;
          color: var(--text-secondary, #d0ccdf);
        }

        .faculty-number {
          font-size: 29px;
          font-weight: 800;
          color: var(--secondary, #5eead4);
        }

        .faculty-section {
          background: var(--surface, #242735);
          border: 1px solid var(--border, #34384a);
          border-radius: 13px;
          padding: 23px;
          margin-bottom: 20px;
        }

        .faculty-section h2 {
          font-size: 19px;
          margin: 0 0 18px;
        }

        .faculty-section h3 {
          font-size: 16px;
          margin: 0 0 16px;
        }

        .faculty-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        .faculty-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 17px;
          min-width: 0;
        }

        .faculty-field.full {
          grid-column: 1 / -1;
        }

        .faculty-field label {
          font-size: 13px;
          font-weight: 650;
          color: var(--text-secondary, #d0ccdf);
        }

        .faculty-field input,
        .faculty-field select,
        .faculty-field textarea {
          width: 100%;
          box-sizing: border-box;
          border: 1px solid var(--border, #34384a);
          border-radius: 8px;
          padding: 11px 12px;
          background: var(--bg, #171923);
          color: var(--text-primary, #f5f3ff);
          font: inherit;
          font-size: 14px;
        }

        .faculty-field textarea {
          min-height: 100px;
          resize: vertical;
          line-height: 1.5;
        }

        .faculty-field input:focus,
        .faculty-field select:focus,
        .faculty-field textarea:focus {
          outline: 2px solid var(--primary, #a78bfa);
          outline-offset: 1px;
        }

        .faculty-skill-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 11px;
        }

        .faculty-skill-option {
          display: flex;
          gap: 9px;
          align-items: center;
          font-size: 13px;
          color: var(--text-secondary, #d0ccdf);
        }

        .faculty-skill-option input {
          width: auto;
        }

        .faculty-task {
          border: 1px solid var(--border, #34384a);
          background: var(--surface-soft, #1e2230);
          border-radius: 11px;
          padding: 20px;
          margin-bottom: 18px;
        }

        .faculty-task-top {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          align-items: center;
          margin-bottom: 18px;
        }

        .faculty-task-top h3 {
          margin: 0;
        }

        .faculty-note {
          border-left: 3px solid var(--secondary, #5eead4);
          padding: 11px 14px;
          background: var(--surface-soft, #1e2230);
          color: var(--text-secondary, #d0ccdf);
          font-size: 13px;
          line-height: 1.6;
          margin-bottom: 18px;
        }

        .faculty-message {
          padding: 13px 15px;
          border-radius: 9px;
          margin-bottom: 20px;
          background: var(--surface-soft, #1e2230);
          border: 1px solid var(--border, #34384a);
          color: var(--secondary, #5eead4);
          font-size: 14px;
        }

        .faculty-table-wrap {
          overflow-x: auto;
        }

        .faculty-table {
          width: 100%;
          border-collapse: collapse;
          min-width: 600px;
        }

        .faculty-table th,
        .faculty-table td {
          padding: 14px 12px;
          text-align: left;
          border-bottom: 1px solid var(--border, #34384a);
          font-size: 13px;
          vertical-align: top;
        }

        .faculty-table th {
          color: var(--text-muted, #9a96ac);
          font-weight: 600;
        }

        .faculty-pill {
          display: inline-block;
          padding: 5px 9px;
          border-radius: 20px;
          font-size: 11px;
          background: var(--surface-hover, #303548);
          color: var(--secondary, #5eead4);
        }

        .faculty-link {
          display: block;
          max-width: 260px;
          overflow-wrap: anywhere;
          color: var(--secondary, #5eead4);
          margin: 8px 0;
        }

        .faculty-actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 18px;
        }

        .faculty-empty {
          padding: 35px 15px;
          text-align: center;
          color: var(--text-muted, #9a96ac);
        }

        @media (max-width: 760px) {
          .faculty-page {
            display: block;
          }

          .faculty-sidebar {
            width: auto;
            min-height: auto;
            padding: 17px;
            border-right: 0;
            border-bottom: 1px solid var(--border, #34384a);
          }

          .faculty-subtitle {
            margin-bottom: 15px;
          }

          .faculty-nav {
            display: flex;
            overflow-x: auto;
          }

          .faculty-nav button {
            white-space: nowrap;
            width: auto;
          }

          .faculty-main {
            padding: 20px 15px;
          }

          .faculty-form-grid {
            grid-template-columns: 1fr;
          }

          .faculty-field.full {
            grid-column: auto;
          }
        }
      `}</style>

      <aside className="faculty-sidebar">
        <div className="faculty-brand">
          SKILL<span>PROOF</span>
        </div>

        <div className="faculty-subtitle">
          Faculty Workspace
        </div>

        <nav className="faculty-nav">
          {navigation.map(item => (
            <button
              key={item}
              className={activeTab === item ? 'active' : ''}
              onClick={() => {
                setActiveTab(item)
                setShowBuilder(false)
                setMessage('')
              }}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      <main className="faculty-main">
        {message && (
          <div className="faculty-message" role="status">
            {message}
          </div>
        )}

        {showBuilder ? (
          <>
            <div className="faculty-header">
              <div>
                <h1>Create Practical Assessment</h1>
                <div className="faculty-muted">
                  Design hands-on tasks to evaluate actual skills.
                </div>
              </div>

              <button
                className="faculty-btn secondary"
                onClick={resetBuilder}
              >
                Back
              </button>
            </div>

            <div className="faculty-note">
              SkillProof assessments are practical. Do not create theory-based
              MCQ questions here. Provide task instructions, expected solutions
              and evaluation criteria for each practical task.
            </div>

            <section className="faculty-section">
              <h2>Assessment Details</h2>

              <div className="faculty-field">
                <label>Assessment Title *</label>
                <input
                  value={form.title}
                  onChange={event =>
                    updateForm('title', event.target.value)
                  }
                  placeholder="Example: Programming Practical Assessment"
                />
              </div>

              <div className="faculty-field">
                <label>Description</label>
                <textarea
                  value={form.description}
                  onChange={event =>
                    updateForm('description', event.target.value)
                  }
                  placeholder="Describe the purpose and requirements of this assessment."
                />
              </div>

              <div className="faculty-field">
                <label>Select Skills *</label>

                <div className="faculty-skill-list">
                  {SKILLS.map(skill => (
                    <label className="faculty-skill-option" key={skill}>
                      <input
                        type="checkbox"
                        checked={form.skills.includes(skill)}
                        onChange={() => toggleSkill(skill)}
                      />
                      {skill}
                    </label>
                  ))}
                </div>
              </div>

              <div className="faculty-form-grid">
                <div className="faculty-field">
                  <label>Total Time Limit (minutes) *</label>
                  <input
                    type="number"
                    min="1"
                    value={form.duration}
                    onChange={event =>
                      updateForm('duration', event.target.value)
                    }
                  />
                </div>

                <div className="faculty-field">
                  <label>Total Assessment Marks</label>
                  <input value={totalMarks} readOnly />
                </div>
              </div>
            </section>

            <section className="faculty-section">
              <div className="faculty-task-top">
                <div>
                  <h2>Practical Tasks</h2>
                  <div className="faculty-muted">
                    Add the tasks the candidate must actually perform.
                  </div>
                </div>

                <button className="faculty-btn" onClick={addTask}>
                  + Add Task
                </button>
              </div>

              {tasks.map((task, index) => (
                <div className="faculty-task" key={task.id}>
                  <div className="faculty-task-top">
                    <h3>Practical Task {index + 1}</h3>

                    <button
                      className="faculty-btn danger"
                      onClick={() => removeTask(task.id)}
                    >
                      Remove
                    </button>
                  </div>

                  <div className="faculty-form-grid">
                    <div className="faculty-field">
                      <label>Task Type *</label>
                      <select
                        value={task.type}
                        onChange={event =>
                          updateTask(task.id, 'type', event.target.value)
                        }
                      >
                        {TASK_TYPES.map(type => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="faculty-field">
                      <label>Skill *</label>
                      <select
                        value={task.skill}
                        onChange={event =>
                          updateTask(task.id, 'skill', event.target.value)
                        }
                      >
                        {SKILLS.map(skill => (
                          <option key={skill} value={skill}>
                            {skill}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="faculty-field">
                      <label>Difficulty *</label>
                      <select
                        value={task.difficulty}
                        onChange={event =>
                          updateTask(task.id, 'difficulty', event.target.value)
                        }
                      >
                        {DIFFICULTIES.map(level => (
                          <option key={level} value={level}>
                            {level}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="faculty-field">
                      <label>Task Marks *</label>
                      <input
                        type="number"
                        min="1"
                        value={task.marks}
                        onChange={event =>
                          updateTask(task.id, 'marks', event.target.value)
                        }
                      />
                    </div>

                    <div className="faculty-field full">
                      <label>Task Title *</label>
                      <input
                        value={task.title}
                        onChange={event =>
                          updateTask(task.id, 'title', event.target.value)
                        }
                        placeholder="Example: Write a program to sort an array"
                      />
                    </div>

                    <div className="faculty-field full">
                      <label>Practical Task Instructions *</label>
                      <textarea
                        value={task.instructions}
                        onChange={event =>
                          updateTask(task.id, 'instructions', event.target.value)
                        }
                        placeholder="Explain exactly what the candidate must build, execute, debug, analyse or demonstrate."
                      />
                    </div>

                    <div className="faculty-field full">
                      <label>
                        Starter Code / Provided Files / Lab Scenario
                      </label>
                      <textarea
                        value={task.starterMaterial}
                        onChange={event =>
                          updateTask(task.id, 'starterMaterial', event.target.value)
                        }
                        placeholder="Provide starter code, sample logs, command-line scenario, HTML template or other material. Leave blank if not required."
                      />
                    </div>

                    <div className="faculty-field full">
                      <label>
                        Expected Answer / Reference Solution *
                      </label>
                      <textarea
                        value={task.expectedAnswer}
                        onChange={event =>
                          updateTask(task.id, 'expectedAnswer', event.target.value)
                        }
                        placeholder="Enter the reference solution, correct commands, SQL query, code or expected practical findings. This is private evaluation data, not candidate-facing content."
                      />
                    </div>

                    <div className="faculty-field full">
                      <label>Expected Output / Result</label>
                      <textarea
                        value={task.expectedOutput}
                        onChange={event =>
                          updateTask(task.id, 'expectedOutput', event.target.value)
                        }
                        placeholder="Enter the expected program output, command result, webpage requirements, SQL result or other verifiable outcome."
                      />
                    </div>

                    <div className="faculty-field full">
                      <label>Evaluation Criteria / Marking Rules</label>
                      <textarea
                        value={task.evaluationCriteria}
                        onChange={event =>
                          updateTask(task.id, 'evaluationCriteria', event.target.value)
                        }
                        placeholder="Explain how marks should be awarded. Example: correct logic 4 marks, output 3 marks, edge cases 2 marks, code quality 1 mark."
                      />
                    </div>
                  </div>
                </div>
              ))}

              <div className="faculty-muted">
                Total tasks: {tasks.length} | Total marks: {totalMarks}
              </div>
            </section>

            <section className="faculty-section">
              <h2>Assessment Security</h2>

              <div className="faculty-note">
                These are configuration choices for the future candidate
                assessment workspace. They will only take effect after
                backend and candidate-side enforcement are implemented.
              </div>

              <div className="faculty-field">
                <label className="faculty-skill-option">
                  <input
                    type="checkbox"
                    checked={form.autoSubmitOnViolation}
                    onChange={event =>
                      updateForm(
                        'autoSubmitOnViolation',
                        event.target.checked
                      )
                    }
                  />
                  Automatically submit after the allowed warnings are exceeded
                </label>
              </div>

              <div className="faculty-field">
                <label>Maximum Warnings</label>
                <input
                  type="number"
                  min="1"
                  value={form.maxWarnings}
                  onChange={event =>
                    updateForm('maxWarnings', event.target.value)
                  }
                />
              </div>
            </section>

            <div className="faculty-actions">
              <button
                className="faculty-btn secondary"
                onClick={() => saveAssessment('Draft')}
              >
                Save Draft
              </button>

              <button
                className="faculty-btn"
                onClick={() => saveAssessment('Published')}
              >
                Publish Assessment
              </button>

              <button
                className="faculty-btn secondary"
                onClick={resetBuilder}
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="faculty-header">
              <div>
                <h1>
                  {activeTab === 'Overview'
                    ? 'Faculty Dashboard'
                    : activeTab}
                </h1>

                <div className="faculty-muted">
                  Create and manage practical skill assessments.
                </div>
              </div>

              {(activeTab === 'Overview' ||
                activeTab === 'Assessments') && (
                <button
                  className="faculty-btn"
                  onClick={() => {
                    setMessage('')
                    setShowBuilder(true)
                  }}
                >
                  + Create Assessment
                </button>
              )}
            </div>

            {activeTab === 'Overview' && (
              <>
                <div className="faculty-grid">
                  <div className="faculty-card">
                    <h3>Total Assessments</h3>
                    <div className="faculty-number">
                      {assessments.length}
                    </div>
                  </div>

                  <div className="faculty-card">
                    <h3>Published Assessments</h3>
                    <div className="faculty-number">
                      {assessments.filter(
                        item => item.status === 'Published'
                      ).length}
                    </div>
                  </div>

                  <div className="faculty-card">
                    <h3>Draft Assessments</h3>
                    <div className="faculty-number">
                      {assessments.filter(
                        item => item.status === 'Draft'
                      ).length}
                    </div>
                  </div>

                  <div className="faculty-card">
                    <h3>Practical Tasks Created</h3>
                    <div className="faculty-number">
                      {assessments.reduce(
                        (sum, item) => sum + item.tasks.length,
                        0
                      )}
                    </div>
                  </div>
                </div>

                <section className="faculty-section">
                  <h2>Welcome to SkillProof</h2>

                  <p className="faculty-muted">
                    Create practical assessments that evaluate what candidates
                    can actually do. Candidates will complete hands-on tasks,
                    and their submissions will be evaluated against your
                    reference solutions and marking criteria.
                  </p>

                  <button
                    className="faculty-btn"
                    onClick={() => {
                      setMessage('')
                      setShowBuilder(true)
                    }}
                  >
                    Create Your First Assessment
                  </button>
                </section>
              </>
            )}

            {activeTab === 'Assessments' && (
              <section className="faculty-section">
                <h2>Your Assessments</h2>

                {assessments.length === 0 ? (
                  <div className="faculty-empty">
                    No assessments created yet. Select Create Assessment
                    to build your first practical assessment.
                  </div>
                ) : (
                  <div className="faculty-table-wrap">
                    <table className="faculty-table">
                      <thead>
                        <tr>
                          <th>Assessment</th>
                          <th>Skills</th>
                          <th>Tasks</th>
                          <th>Duration</th>
                          <th>Marks</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>

                      <tbody>
                        {assessments.map(item => (
                          <tr key={item.id}>
                            <td>
                              <strong>{item.title}</strong>
                              <div className="faculty-muted">
                                {item.createdAt}
                              </div>
                            </td>

                            <td>{item.skills.join(', ')}</td>
                            <td>{item.tasks.length}</td>
                            <td>{item.duration} min</td>
                            <td>{item.totalMarks}</td>

                            <td>
                              <span className="faculty-pill">
                                {item.status}
                              </span>
                            </td>

                            <td>
                              {item.link && (
                                <>
                                  <a
                                    className="faculty-link"
                                    href={item.link}
                                    target="_blank"
                                    rel="noreferrer"
                                  >
                                    Open assessment link
                                  </a>

                                  <button
                                    className="faculty-btn secondary"
                                    onClick={() => copyLink(item.link)}
                                  >
                                    Copy Link
                                  </button>
                                </>
                              )}

                              <button
                                className="faculty-btn danger"
                                onClick={() => deleteAssessment(item.id)}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}

            {activeTab === 'Submissions' && (
              <section className="faculty-section">
                <h2>Candidate Submissions</h2>

                <div className="faculty-empty">
                  Candidate submissions will appear here after the candidate
                  assessment workspace and backend are connected.
                </div>
              </section>
            )}

            {activeTab === 'Results' && (
              <section className="faculty-section">
                <h2>Assessment Results</h2>

                <div className="faculty-empty">
                  Scores and candidate performance reports will appear here
                  after submission evaluation is implemented.
                </div>
              </section>
            )}

            {activeTab === 'Profile' && (
              <section className="faculty-section">
                <h2>Faculty Profile</h2>

                <div className="faculty-empty">
                  Faculty profile details will be connected to authentication
                  and the backend.
                </div>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default FacultyDashboard
