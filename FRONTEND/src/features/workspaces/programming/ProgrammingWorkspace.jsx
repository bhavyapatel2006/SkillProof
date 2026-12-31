
import { useState } from 'react'
import { useLocation } from 'react-router-dom'

const API_URL = 'http://localhost:5000/api/v1/compiler/run'

const LANGUAGES = ['Python', 'C++']

const STARTER_CODE = {
  Python: `# Write your Python solution here

def solve():
    # Your solution
    pass

solve()
`,
  'C++': `#include <iostream>
using namespace std;

int main() {
    // Your solution

    return 0;
}
`,
}

const CHALLENGES = {
  Easy: [
    {
      id: 'easy-1',
      title: 'Sum of Two Numbers',
      topic: 'Basic Input and Arithmetic',
      description: 'Write a program that accepts two integers and calculates their sum. Display the resulting sum.',
      input: 'Two space-separated integers a and b.',
      output: 'Print the sum of the two integers.',
      exampleInput: '12 8',
      exampleOutput: '20',
      constraints: 'Both numbers are integers between -100000 and 100000.',
    },
    {
      id: 'easy-2',
      title: 'Even or Odd',
      topic: 'Conditional Statements',
      description: 'Write a program that accepts an integer and determines whether the number is even or odd.',
      input: 'A single integer n.',
      output: 'Print Even if the number is even, otherwise print Odd.',
      exampleInput: '17',
      exampleOutput: 'Odd',
      constraints: 'The input is an integer between -100000 and 100000.',
    },
  ],
  Medium: [
    {
      id: 'medium-1',
      title: 'Second Largest Element',
      topic: 'Arrays and Sorting',
      description: 'Given an array of integers, find the second largest DISTINCT element. If a second distinct element does not exist, print -1.',
      input: 'The first line contains n. The second line contains n space-separated integers.',
      output: 'Print the second largest distinct element, or -1 if it does not exist.',
      exampleInput: '6\n10 5 8 10 3 7',
      exampleOutput: '8',
      constraints: '2 <= n <= 1000. Array values are integers.',
    },
    {
      id: 'medium-2',
      title: 'Character Frequency',
      topic: 'Strings and Frequency Counting',
      description: 'Given a string, count how many times each character appears. Display each character and its frequency in the order of its first appearance.',
      input: 'A single string containing letters and digits.',
      output: 'Print each distinct character followed by its frequency, separated by a space.',
      exampleInput: 'banana',
      exampleOutput: 'b 1\na 3\nn 2',
      constraints: 'String length is between 1 and 1000.',
    },
  ],
  Hard: [
    {
      id: 'hard-1',
      title: 'Longest Substring Without Repeating Characters',
      topic: 'Strings and Sliding Window',
      description: 'Given a string, find the length of the longest contiguous substring that contains no repeated characters.',
      input: 'A single string.',
      output: 'Print the maximum length of a substring without repeated characters.',
      exampleInput: 'abcabcbb',
      exampleOutput: '3',
      constraints: 'String length is between 1 and 100000.',
    },
    {
      id: 'hard-2',
      title: 'Rotate a Matrix',
      topic: 'Two-Dimensional Arrays',
      description: 'Given an n x n matrix, rotate it 90 degrees clockwise and display the resulting matrix.',
      input: 'The first line contains n, followed by n lines containing n space-separated integers each.',
      output: 'Print the rotated matrix, with each row on a separate line.',
      exampleInput: '3\n1 2 3\n4 5 6\n7 8 9',
      exampleOutput: '7 4 1\n8 5 2\n9 6 3',
      constraints: '1 <= n <= 100.',
    },
  ],
}

export default function ProgrammingWorkspace() {
  const location = useLocation()

  const initialDifficulty = CHALLENGES[location.state?.difficulty]
    ? location.state.difficulty
    : 'Easy'

  const [language, setLanguage] = useState('Python')
  const [difficulty] = useState(initialDifficulty)
  const [taskIndex, setTaskIndex] = useState(0)
  const [code, setCode] = useState(STARTER_CODE.Python)
  const [customInput, setCustomInput] = useState('')
  const [output, setOutput] = useState('')
  const [status, setStatus] = useState('Not executed')
  const [message, setMessage] = useState(
    'Your workspace is ready. Write a program and run it.'
  )
  const [isRunning, setIsRunning] = useState(false)

  const currentChallenges = CHALLENGES[difficulty]
  const currentTask = currentChallenges[taskIndex]

  const handleLanguageChange = (event) => {
    const selectedLanguage = event.target.value

    setLanguage(selectedLanguage)
    setCode(STARTER_CODE[selectedLanguage])
    setOutput('')
    setStatus('Not executed')
    setMessage(`Starter code loaded for ${selectedLanguage}.`)
  }

  const handleTaskChange = (index) => {
    setTaskIndex(index)
    setCode(STARTER_CODE[language])
    setOutput('')
    setStatus('Not executed')
    setMessage('New challenge loaded. Start writing your solution.')
  }

  const handleRun = async () => {
    if (!code.trim()) {
      setStatus('Missing code')
      setMessage('Please write your program before running it.')
      return
    }

    const token = sessionStorage.getItem('skillproof-token')

    if (!token) {
      setStatus('Authentication required')
      setMessage('Your login session was not found. Please log in again.')
      return
    }

    setIsRunning(true)
    setOutput('')
    setStatus('Running...')
    setMessage('Sending your program to the online compiler.')

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          language: language.toLowerCase() === 'c++' ? 'cpp' : 'python',
          code,
          input: customInput,
        }),
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'The compiler could not execute your program.'
        )
      }

      const programOutput = data.output || ''
      const programError = data.error || ''

      setOutput(
        [programOutput, programError].filter(Boolean).join('\n') ||
        'Program executed without producing output.'
      )

      const executionFailed =
        Boolean(programError) ||
        (data.exitCode !== null &&
          data.exitCode !== undefined &&
          data.exitCode !== 0)

      setStatus(
        executionFailed
          ? 'Execution completed with errors'
          : 'Execution completed'
      )

      setMessage(
        `Compiler status: ${data.status || 'Completed'}`
      )
    } catch (error) {
      setStatus('Execution failed')
      setOutput(error.message || 'Unable to execute the program.')
      setMessage(
        'Check your backend server, authentication session and compiler API configuration.'
      )
    } finally {
      setIsRunning(false)
    }
  }

  const handleReset = () => {
    setCode(STARTER_CODE[language])
    setOutput('')
    setStatus('Not executed')
    setMessage('Starter code has been restored.')
  }

  const loadExampleInput = () => {
    setCustomInput(currentTask.exampleInput)
    setMessage('Example input loaded.')
  }

  return (
    <div className="programming-workspace">
      <style>{`
        .programming-workspace {
          min-height: 100vh;
          padding: 28px;
          box-sizing: border-box;
          background: var(--background, #171923);
          color: var(--text-primary, #F5F3FF);
          font-family: Inter, Arial, sans-serif;
        }

        .pw-container {
          max-width: 1450px;
          margin: 0 auto;
        }

        .pw-header, .pw-panel-header, .pw-toolbar, .pw-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .pw-header { margin-bottom: 24px; }

        .pw-header h1 { margin: 0 0 7px; font-size: 27px; }

        .pw-muted {
          color: var(--text-muted, #9A96AC);
          font-size: 13px;
          line-height: 1.6;
        }

        .pw-badges, .pw-toolbar, .pw-actions {
          display: flex;
          gap: 9px;
          flex-wrap: wrap;
        }

        .pw-badges { margin-bottom: 20px; }

        .pw-badge {
          padding: 7px 12px;
          border-radius: 7px;
          background: var(--surface, #242735);
          border: 1px solid var(--border, #34384A);
          font-size: 12px;
          color: var(--text-secondary, #D0CCDF);
        }

        .pw-layout {
          display: grid;
          grid-template-columns: minmax(0, 1.5fr) minmax(280px, .8fr);
          gap: 20px;
          align-items: start;
        }

        .pw-panel {
          min-width: 0;
          overflow: hidden;
          background: var(--surface, #242735);
          border: 1px solid var(--border, #34384A);
          border-radius: 13px;
        }

        .pw-panel-header {
          padding: 17px 19px;
          border-bottom: 1px solid var(--border, #34384A);
        }

        .pw-panel-header h2 { margin: 0; font-size: 16px; }

        .pw-select, .pw-button {
          border-radius: 8px;
          padding: 10px 14px;
          font-size: 13px;
        }

        .pw-select {
          border: 1px solid var(--border, #34384A);
          background: var(--background, #171923);
          color: var(--text-primary, #F5F3FF);
        }

        .pw-button {
          border: 0;
          background: var(--primary, #5EEAD4);
          color: #10252C;
          font-weight: 700;
          cursor: pointer;
        }

        .pw-button.secondary {
          background: var(--surface-hover, #303548);
          border: 1px solid var(--border, #34384A);
          color: var(--text-primary, #F5F3FF);
        }

        .pw-button:disabled {
          opacity: .6;
          cursor: not-allowed;
        }

        .pw-editor {
          display: block;
          width: 100%;
          min-height: 470px;
          resize: vertical;
          box-sizing: border-box;
          padding: 20px;
          border: 0;
          outline: none;
          background: var(--background, #171923);
          color: var(--text-primary, #F5F3FF);
          font-family: Consolas, 'Courier New', monospace;
          font-size: 14px;
          line-height: 1.7;
          tab-size: 4;
        }

        .pw-task-switcher {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          padding: 15px 19px;
          border-bottom: 1px solid var(--border, #34384A);
        }

        .pw-task-button {
          padding: 12px;
          text-align: left;
          border-radius: 9px;
          border: 1px solid var(--border, #34384A);
          background: var(--background, #171923);
          color: var(--text-secondary, #D0CCDF);
          cursor: pointer;
          font-size: 12px;
        }

        .pw-task-button.active {
          border-color: var(--secondary, #5EEAD4);
          background: var(--surface-hover, #303548);
          color: var(--text-primary, #F5F3FF);
        }

        .pw-task-button span {
          display: block;
          margin-top: 5px;
          font-weight: 700;
        }

        .pw-side-content { padding: 19px; }

        .pw-side-content h3 { margin: 0 0 12px; font-size: 15px; }

        .pw-task-description {
          color: var(--text-secondary, #D0CCDF);
          font-size: 13px;
          line-height: 1.8;
        }

        .pw-task-detail { margin-top: 17px; }

        .pw-task-detail strong {
          display: block;
          font-size: 12px;
          margin-bottom: 7px;
          color: var(--secondary, #5EEAD4);
        }

        .pw-task-detail p {
          color: var(--text-secondary, #D0CCDF);
          font-size: 12px;
          line-height: 1.7;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .pw-input {
          width: 100%;
          min-height: 110px;
          resize: vertical;
          box-sizing: border-box;
          padding: 12px;
          border: 1px solid var(--border, #34384A);
          border-radius: 8px;
          background: var(--background, #171923);
          color: var(--text-primary, #F5F3FF);
          font-family: Consolas, 'Courier New', monospace;
          font-size: 13px;
        }

        .pw-output {
          min-height: 120px;
          padding: 14px;
          border: 1px solid var(--border, #34384A);
          border-radius: 8px;
          background: var(--background, #171923);
          color: var(--text-secondary, #D0CCDF);
          font-family: Consolas, 'Courier New', monospace;
          font-size: 13px;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .pw-status {
          margin: 0 0 12px;
          color: var(--secondary, #5EEAD4);
          font-size: 12px;
          font-weight: 700;
        }

        .pw-message {
          margin-top: 18px;
          padding: 13px 15px;
          border: 1px solid var(--border, #34384A);
          border-radius: 9px;
          background: var(--surface-soft, #1E2230);
          color: var(--text-secondary, #D0CCDF);
          font-size: 13px;
          line-height: 1.6;
        }

        @media (max-width: 850px) {
          .pw-layout { grid-template-columns: 1fr; }
          .programming-workspace { padding: 18px 12px; }
          .pw-editor { min-height: 350px; }
        }
      `}</style>

      <div className="pw-container">
        <header className="pw-header">
          <div>
            <h1>Programming Workspace</h1>
            <div className="pw-muted">
              Solve practical programming challenges and build your coding skills.
            </div>
          </div>
          <span className="pw-muted">SkillProof Practice Environment</span>
        </header>

        <div className="pw-badges">
          <span className="pw-badge">Skill: Programming</span>
          <span className="pw-badge">Difficulty: {difficulty}</span>
          <span className="pw-badge">Language: {language}</span>
          <span className="pw-badge">Challenge {taskIndex + 1} of 2</span>
        </div>

        <div className="pw-layout">
          <section className="pw-panel">
            <div className="pw-panel-header">
              <h2>Code Editor</h2>
              <div className="pw-toolbar">
                <select
                  className="pw-select"
                  value={language}
                  onChange={handleLanguageChange}
                  aria-label="Select programming language"
                  disabled={isRunning}
                >
                  {LANGUAGES.map(item => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>

                <button
                  className="pw-button secondary"
                  onClick={handleReset}
                  type="button"
                  disabled={isRunning}
                >
                  Reset Code
                </button>
              </div>
            </div>

            <div className="pw-task-switcher">
              {currentChallenges.map((task, index) => (
                <button
                  type="button"
                  key={task.id}
                  className={`pw-task-button ${taskIndex === index ? 'active' : ''}`}
                  onClick={() => handleTaskChange(index)}
                  aria-pressed={taskIndex === index}
                  disabled={isRunning}
                >
                  Challenge {index + 1}
                  <span>{task.title}</span>
                </button>
              ))}
            </div>

            <textarea
              className="pw-editor"
              value={code}
              onChange={event => setCode(event.target.value)}
              spellCheck="false"
              autoCapitalize="off"
              autoCorrect="off"
              aria-label="Programming code editor"
              placeholder="Write your solution here..."
            />

            <div className="pw-panel-header">
              <span className="pw-muted">Language: {language}</span>
              <div className="pw-toolbar">
                <button
                  className="pw-button"
                  type="button"
                  onClick={handleRun}
                  disabled={isRunning}
                >
                  {isRunning ? 'Running...' : 'Run Code'}
                </button>
              </div>
            </div>
          </section>

          <div>
            <section className="pw-panel">
              <div className="pw-panel-header">
                <h2>Challenge Instructions</h2>
              </div>

              <div className="pw-side-content">
                <h3>{currentTask.title}</h3>
                <div className="pw-muted">Topic: {currentTask.topic}</div>

                <p className="pw-task-description">{currentTask.description}</p>

                <div className="pw-task-detail">
                  <strong>Input Format</strong>
                  <p>{currentTask.input}</p>
                </div>

                <div className="pw-task-detail">
                  <strong>Output Format</strong>
                  <p>{currentTask.output}</p>
                </div>

                <div className="pw-task-detail">
                  <strong>Example Input</strong>
                  <p>{currentTask.exampleInput}</p>
                </div>

                <div className="pw-task-detail">
                  <strong>Example Output</strong>
                  <p>{currentTask.exampleOutput}</p>
                </div>

                <div className="pw-task-detail">
                  <strong>Constraints</strong>
                  <p>{currentTask.constraints}</p>
                </div>
              </div>
            </section>

            <section className="pw-panel" style={{ marginTop: 18 }}>
              <div className="pw-panel-header">
                <h2>Custom Input</h2>
                <button
                  className="pw-button secondary"
                  type="button"
                  onClick={loadExampleInput}
                >
                  Load Example
                </button>
              </div>

              <div className="pw-side-content">
                <textarea
                  className="pw-input"
                  value={customInput}
                  onChange={event => setCustomInput(event.target.value)}
                  placeholder="Enter input for your program here..."
                  aria-label="Custom program input"
                />
                <p className="pw-muted">
                  This input is passed to your program when you run it.
                </p>
              </div>
            </section>

            <section className="pw-panel" style={{ marginTop: 18 }}>
              <div className="pw-panel-header">
                <h2>Execution Output</h2>
              </div>

              <div className="pw-side-content">
                <div className="pw-status">{status}</div>
                <div className="pw-output">
                  {output || 'Program output will appear here after execution.'}
                </div>
                <div className="pw-message" role="status">
                  {message}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
