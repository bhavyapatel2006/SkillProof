
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import ProgrammingWorkspace from './programming/ProgrammingWorkspace'
import WebDevelopmentWorkspace from './web-development/WebDevelopmentWorkspace'
import DataAnalysisWorkspace from './data-analysis/DataAnalysisWorkspace'

const ASSESSMENT_DURATION = 75 * 60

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
      'Create a responsive profile card using HTML, CSS and JavaScript. Include a heading, description and an interactive button.',
  },
  {
    id: 3,
    title: 'Data Analysis Challenge',
    skill: 'Data Analysis',
    type: 'data-analysis',
    difficulty: 'Hard',
    duration: '30 minutes',
    instructions:
      'Examine the provided dataset, identify patterns and explain important findings using suitable calculations.',
  },
]

function CandidateAssessmentWorkspace() {
  const navigate = useNavigate()

  const [activeTaskIndex, setActiveTaskIndex] = useState(0)
  const [completedTasks, setCompletedTasks] = useState([])
  const [showInstructions, setShowInstructions] = useState(true)
  const [remainingTime, setRemainingTime] = useState(
    ASSESSMENT_DURATION
  )
  const [isFinished, setIsFinished] = useState(false)
  const [timeExpired, setTimeExpired] = useState(false)

  const tasks = sampleTasks
  const activeTask = tasks[activeTaskIndex]

  useEffect(() => {
    if (isFinished) return

    const timer = setInterval(() => {
      setRemainingTime((previous) => {
        if (previous <= 1) {
          clearInterval(timer)
          setTimeExpired(true)
          return 0
        }

        return previous - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isFinished])

  useEffect(() => {
    if (timeExpired && !isFinished) {
      setIsFinished(true)
      alert('Assessment time has expired. Your frontend demonstration has ended.')
    }
  }, [timeExpired, isFinished])

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60

    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds
    ).padStart(2, '0')}`
  }

  const markTaskComplete = () => {
    setCompletedTasks((previous) =>
      previous.includes(activeTask.id)
        ? previous
        : [...previous, activeTask.id]
    )
  }

  const goToTask = (index) => {
    if (
      index >= 0 &&
      index < tasks.length &&
      !isFinished
    ) {
      setActiveTaskIndex(index)
      setShowInstructions(true)
    }
  }

  const finishAssessment = () => {
    if (isFinished) return

    const confirmed = window.confirm(
      'Are you sure you want to finish this assessment? You cannot continue after finishing.'
    )

    if (confirmed) {
      setIsFinished(true)

      alert(
        `Assessment finished!\nTasks completed: ${completedTasks.length} / ${tasks.length}\n\nBackend submission and result calculation will be connected later.`
      )
    }
  }

  const progress = (completedTasks.length / tasks.length) * 100

  return (
    <main className="candidate-workspace">
      <header className="candidate-header">
        <div>
          <h1>SkillProof Assessment</h1>
          <p>
            Complete your assigned practical tasks in the available
            workspaces.
          </p>
        </div>

        <div>
          <div className="candidate-timer">
            <span>Time Remaining</span>
            <strong>{formatTime(remainingTime)}</strong>
          </div>

          <button
            className="candidate-exit-button"
            onClick={() => navigate('/')}
          >
            Exit Workspace
          </button>
        </div>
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
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      <nav className="candidate-task-navigation">
        {tasks.map((task, index) => (
          <button
            key={task.id}
            className={`candidate-task-button ${
              activeTaskIndex === index ? 'active' : ''
            } ${
              completedTasks.includes(task.id) ? 'completed' : ''
            }`}
            onClick={() => goToTask(index)}
            disabled={isFinished}
          >
            <span>Task {index + 1}</span>
            <small>
              {completedTasks.includes(task.id)
                ? 'Completed'
                : task.skill}
            </small>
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

          <small>
            Suggested duration: {activeTask.duration}
          </small>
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

        <div style={{ display: activeTask.type === 'programming' ? 'block' : 'none' }}>
          <ProgrammingWorkspace />
        </div>

        <div style={{ display: activeTask.type === 'web-development' ? 'block' : 'none' }}>
          <WebDevelopmentWorkspace />
        </div>

        <div style={{ display: activeTask.type === 'data-analysis' ? 'block' : 'none' }}>
          <DataAnalysisWorkspace />
        </div>
      </section>

      <footer className="candidate-footer">
        <button
          className="candidate-secondary-button"
          onClick={() => goToTask(activeTaskIndex - 1)}
          disabled={activeTaskIndex === 0 || isFinished}
        >
          Previous Task
        </button>

        <button
          className="candidate-complete-button"
          onClick={markTaskComplete}
          disabled={isFinished}
        >
          {completedTasks.includes(activeTask.id)
            ? 'Task Completed'
            : 'Mark Task Complete'}
        </button>

        {activeTaskIndex < tasks.length - 1 ? (
          <button
            className="candidate-next-button"
            onClick={() => goToTask(activeTaskIndex + 1)}
            disabled={isFinished}
          >
            Next Task
          </button>
        ) : (
          <button
            className="candidate-next-button"
            onClick={finishAssessment}
            disabled={isFinished}
          >
            {isFinished ? 'Assessment Finished' : 'Finish Assessment'}
          </button>
        )}
      </footer>

      {isFinished && (
        <div className="candidate-instructions">
          <strong>Assessment Finished</strong>
          <p>
            You completed {completedTasks.length} out of {tasks.length} tasks.
            Your actual results will be available after backend integration.
          </p>
        </div>
      )}
    </main>
  )
}

export default CandidateAssessmentWorkspace
