
import { useState } from 'react'
import { useLocation } from 'react-router-dom'

const LANGUAGES = ['Python', 'C', 'C++', 'Java', 'JavaScript']

const STARTER_CODE = {
  Python: `# Write your Python solution here

def solve():
    # Your solution
    pass

solve()
`,
  C: `#include <stdio.h>

int main() {
    // Your solution

    return 0;
}
`,
  'C++': `#include <iostream>
using namespace std;

int main() {
    // Your solution

    return 0;
}
`,
  Java: `public class Main {
    public static void main(String[] args) {
        // Your solution

    }
}
`,
  JavaScript: `function solve() {
    // Your solution

}

solve();
`,
}

const CHALLENGES = {
  Easy: [
    {
      id: 'easy-1',
      title: 'Sum of Two Numbers',
      topic: 'Basic Input and Arithmetic',
      description:
        'Write a program that accepts two integers and calculates their sum. Display the resulting sum.',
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
      description:
        'Write a program that accepts an integer and determines whether the number is even or odd.',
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
      description:
        'Given an array of integers, find the second largest DISTINCT element. If a second distinct element does not exist, print -1.',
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
      description:
        'Given a string, count how many times each character appears. Display each character and its frequency in the order of its first appearance.',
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
      description:
        'Given a string, find the length of the longest contiguous substring that contains no repeated characters.',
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
      description:
        'Given an n x n matrix, rotate it 90 degrees clockwise and display the resulting matrix.',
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

  const initialLanguage = LANGUAGES.includes(location.state?.language)
    ? location.state.language
    : 'Python'

  const initialDifficulty = CHALLENGES[location.state?.difficulty]
    ? location.state.difficulty
    : 'Easy'

  const [language, setLanguage] = useState(initialLanguage)
  const [difficulty] = useState(initialDifficulty)
  const [taskIndex, setTaskIndex] = useState(0)
  const [code, setCode] = useState(STARTER_CODE[initialLanguage])
  const [customInput, setCustomInput] = useState('')
  const [output, setOutput] = useState('')
  const [status, setStatus] = useState('Not executed')
  const [message, setMessage] = useState(
    'Your workspace is ready. Connect the execution service to run your code.'
  )

  const currentChallenges = CHALLENGES[difficulty]
  const currentTask = currentChallenges[taskIndex]

  const handleLanguageChange = (event) => {
    const selectedLanguage = event.target.value

    setLanguage(selectedLanguage)
    setCode(STARTER_CODE[selectedLanguage])
    setOutput('')
    setStatus('Not executed')
    setMessage('Starter code loaded for ' + selectedLanguage + '.')
  }

  const handleTaskChange = (index) => {
    setTaskIndex(index)
    setCode(STARTER_CODE[language])
    setOutput('')
    setStatus('Not executed')
    setMessage('New challenge loaded. Start writing your solution.')
  }

  const handleRun = () => {
    setOutput('')
    setStatus('Execution unavailable')
    setMessage(
      'The compiler and execution service have not been connected yet. Your code is currently saved in this workspace only.'
    )
  }

  const handleSubmit = () => {
    setStatus('Submission unavailable')
    setMessage(
      'Final submission will be enabled after backend integration. Your current code has not been submitted or evaluated.'
    )
  }

  const handleReset = () => {
    setCode(STARTER_CODE[language])
    setOutput('')
    setStatus('Not executed')
    setMessage('Starter code has been restored.')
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

        .pw-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 24px;
        }

        .pw-header h1 {
          margin: 0 0 7px;
          font-size: 27px;
        }

        .pw-muted {
          color: var(--text-muted, #9A96AC);
          font-size: 13px;
          line-height: 1.6;
        }

        .pw-badges {
          display: flex;
          gap: 9px;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }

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
          grid-template-columns: minmax(0, 1.5fr) minmax(280px, 0.8fr);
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
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          padding: 17px 19px;
          border-bottom: 1px solid var(--border, #34384A);
        }

        .pw-panel-header h2 {
          margin: 0;
          font-size: 16px;
        }

        .pw-toolbar {
          display: flex;
          align-items: center;
          gap: 9px;
          flex-wrap: wrap;
        }

        .pw-select {
          border: 1px solid var(--border, #34384A);
          border-radius: 8px;
          padding: 9px 12px;
          background: var(--background, #171923);
          color: var(--text-primary, #F5F3FF);
          font-size: 13px;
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
          white-space: pre;
          overflow: auto;
        }

        .pw-editor:focus {
          box-shadow: inset 0 0 0 1px var(--primary, #A78BFA);
        }

        .pw-button {
          border: 0;
          border-radius: 8px;
          padding: 10px 15px;
          background: var(--primary, #A78BFA);
          color: #171923;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
        }

        .pw-button.secondary {
          background: var(--surface-hover, #303548);
          border: 1px solid var(--border, #34384A);
          color: var(--text-primary, #F5F3FF);
        }

        .pw-side-content {
          padding: 19px;
        }

        .pw-side-content h3 {
          margin: 0 0 12px;
          font-size: 15px;
        }

        .pw-task-description {
          color: var(--text-secondary, #D0CCDF);
          font-size: 13px;
          line-height: 1.8;
          margin-bottom: 18px;
        }

        .pw-task-detail {
          margin-top: 17px;
        }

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
          margin: 12px 0;
          color: var(--secondary, #5EEAD4);
          font-size: 12px;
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

        .pw-actions {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
          margin-top: 16px;
        }

        @media (max-width: 850px) {
          .pw-layout {
            grid-template-columns: 1fr;
          }

          .programming-workspace {
            padding: 18px 12px;
          }

          .pw-editor {
            min-height: 350px;
          }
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

          <span className="pw-muted">
            SkillProof Practice Environment
          </span>
        </header>

        <div className="pw-badges">
          <span className="pw-badge">
            Skill: Programming
          </span>
          <span className="pw-badge">
            Difficulty: {difficulty}
          </span>
          <span className="pw-badge">
            Language: {language}
          </span>
          <span className="pw-badge">
            Challenge {taskIndex + 1} of 2
          </span>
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
                >
                  {LANGUAGES.map(item => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <button
                  className="pw-button secondary"
                  onClick={handleReset}
                  type="button"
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
                  className={`pw-task-button ${
                    taskIndex === index ? 'active' : ''
                  }`}
                  onClick={() => handleTaskChange(index)}
                  aria-pressed={taskIndex === index}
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
              <span className="pw-muted">
                Language: {language}
              </span>

              <div className="pw-toolbar">
                <button
                  className="pw-button secondary"
                  type="button"
                  onClick={handleRun}
                >
                  Run Code
                </button>

                <button
                  className="pw-button"
                  type="button"
                  onClick={handleSubmit}
                >
                  Submit Solution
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

                <div className="pw-muted">
                  Topic: {currentTask.topic}
                </div>

                <p className="pw-task-description">
                  {currentTask.description}
                </p>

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
                  Your custom input will be passed to the compiler
                  after execution integration.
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
                  {output || 'Program output will appear here after execution is connected.'}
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
