
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProgrammingWorkspace from './programming/ProgrammingWorkspace'

const sampleTasks = [
  {
    id: 1,
    title: 'Programming Challenge',
    skill: 'Programming',
    type: 'programming',
    difficulty: 'Easy',
    duration: '20 minutes',
    instructions:
      'Write a program that accepts two numbers and displays their sum. Test your solution with different inputs.',
  },
  {
    id: 2,
    title: 'Web Development Challenge',
    skill: 'Web Development',
    type: 'web-development',
    difficulty: 'Medium',
    duration: '25 minutes',
    instructions:
      'Create a simple responsive profile card using HTML, CSS and JavaScript. Include a heading, description and interactive button.',
  },
  {
    id: 3,
    title: 'Cybersecurity Challenge',
    skill: 'Cybersecurity',
    type: 'cybersecurity',
    difficulty: 'Medium',
    duration: '20 minutes',
    instructions:
      'Inspect the provided sample security logs, identify suspicious activity and explain your findings.',
  },
  {
    id: 4,
    title: 'Data Analysis Challenge',
    skill: 'Data Analysis',
    type: 'data-analysis',
    difficulty: 'Hard',
    duration: '30 minutes',
    instructions:
      'Examine a sample dataset, identify patterns and explain the important findings.',
  },
]

function CandidateAssessmentWorkspace() {
  const navigate = useNavigate()
  const [tasks] = useState(sampleTasks)
  const [activeTaskIndex, setActiveTaskIndex] = useState(0)
  const [completedTasks, setCompletedTasks] = useState([])
  const [showInstructions, setShowInstructions] = useState(true)

  const activeTask = tasks[activeTaskIndex]

  const markTaskComplete = () => {
    setCompletedTasks((previous) =>
      previous.includes(activeTask.id)
        ? previous
        : [...previous, activeTask.id]
    )
  }

  const goToTask = (index) => {
    if (index >= 0 && index < tasks.length) {
      setActiveTaskIndex(index)
      setShowInstructions(true)
    }
  }

  const renderWorkspace = () => {
    switch (activeTask.type) {
      case 'programming':
        return <ProgrammingWorkspace />

      case 'web-development':
        return (
          <div className="assessment-placeholder">
            <h2>Web Development Workspace</h2>
            <p>
              The shared HTML, CSS and JavaScript editor with live preview
              will be connected here.
            </p>
          </div>
        )

      case 'cybersecurity':
        return (
          <div className="assessment-placeholder">
            <h2>Cybersecurity Workspace</h2>
            <p>
              The simulated security terminal and log analysis environment
              will be connected here.
            </p>
          </div>
        )

      case 'data-analysis':
        return (
          <div className="assessment-placeholder">
            <h2>Data Analysis Workspace</h2>
            <p>
              The dataset analysis environment will be connected here.
            </p>
          </div>
        )

      default:
        return <p>Workspace not available for this task.</p>
    }
  }

  return (
    <main className="candidate-workspace">
      <header className="candidate-header">
        <div>
          <h1>SkillProof Assessment</h1>
          <p>Complete your practical tasks in the assigned workspaces.</p>
        </div>

        <button
          className="candidate-exit-button"
          onClick={() => navigate('/')}
        >
          Exit Workspace
        </button>
      </header>

      <section className="candidate-overview">
        <div>
          <span>Assessment Progress</span>
          <h2>
            {completedTasks.length} / {tasks.length} Tasks Completed
          </h2>
        </div>

        <div className="candidate-progress-track">
          <div
            className="candidate-progress-fill"
            style={{
              width: `${(completedTasks.length / tasks.length) * 100}%`,
            }}
          />
        </div>
      </section>

      <nav className="candidate-task-navigation">
        {tasks.map((task, index) => (
          <button
            key={task.id}
            className={`candidate-task-button ${
              activeTaskIndex === index ? 'active' : ''
            } ${completedTasks.includes(task.id) ? 'completed' : ''}`}
            onClick={() => goToTask(index)}
          >
            <span>Task {index + 1}</span>
            <small>{completedTasks.includes(task.id) ? 'Completed' : task.skill}</small>
          </button>
        ))}
      </nav>

      <section className="candidate-task-details">
        <div>
          <span className="candidate-label">
            {activeTask.skill} · {activeTask.difficulty}
          </span>
          <h2>{activeTask.title}</h2>
          <p>{activeTask.instructions}</p>
          <small>Suggested duration: {activeTask.duration}</small>
        </div>

        <button
          className="candidate-instructions-button"
          onClick={() => setShowInstructions(!showInstructions)}
        >
          {showInstructions ? 'Hide Instructions' : 'Show Instructions'}
        </button>
      </section>

      {showInstructions && (
        <div className="candidate-instructions">
          <strong>Task Instructions</strong>
          <p>{activeTask.instructions}</p>
        </div>
      )}

      <section className="candidate-editor-section">
        <div className="candidate-editor-heading">
          <h2>Practical Workspace</h2>
          <span>{activeTask.skill}</span>
        </div>

        {renderWorkspace()}
      </section>

      <footer className="candidate-footer">
        <button
          className="candidate-secondary-button"
          onClick={() => goToTask(activeTaskIndex - 1)}
          disabled={activeTaskIndex === 0}
        >
          Previous Task
        </button>

        <button
          className="candidate-complete-button"
          onClick={markTaskComplete}
        >
          Mark Task Complete
        </button>

        {activeTaskIndex < tasks.length - 1 ? (
          <button
            className="candidate-next-button"
            onClick={() => goToTask(activeTaskIndex + 1)}
          >
            Next Task
          </button>
        ) : (
          <button
            className="candidate-next-button"
            onClick={() =>
              alert('Frontend demonstration: backend submission is not connected yet.')
            }
          >
            Finish Assessment
          </button>
        )}
      </footer>
    </main>
  )
}

export default CandidateAssessmentWorkspace
