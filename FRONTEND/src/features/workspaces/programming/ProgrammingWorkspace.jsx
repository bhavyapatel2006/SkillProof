
import { useState } from 'react'

const LANGUAGES = ['Python', 'C', 'C++', 'Java', 'JavaScript']

const STARTER_CODE = {
  Python: `# Write your Python solution here

def solve():
    print("Hello, SkillProof!")

solve()
`,
  C: `#include <stdio.h>

int main() {
    printf("Hello, SkillProof!\\n");
    return 0;
}
`,
  'C++': `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, SkillProof!" << endl;
    return 0;
}
`,
  Java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, SkillProof!");
    }
}
`,
  JavaScript: `function solve() {
    console.log("Hello, SkillProof!");
}

solve();
`
}

export default function ProgrammingWorkspace() {
  const [language, setLanguage] = useState('Python')
  const [code, setCode] = useState(STARTER_CODE.Python)
  const [customInput, setCustomInput] = useState('')
  const [output, setOutput] = useState('')
  const [status, setStatus] = useState('Not executed')
  const [message, setMessage] = useState(
    'The code execution service will be connected in the backend integration phase.'
  )

  const handleLanguageChange = event => {
    const selectedLanguage = event.target.value
    setLanguage(selectedLanguage)
    setCode(STARTER_CODE[selectedLanguage])
    setOutput('')
    setStatus('Not executed')
    setMessage('Starter code loaded. The execution service is not connected yet.')
  }

  const handleRun = () => {
    setOutput('')
    setStatus('Execution unavailable')
    setMessage(
      'Code execution is not connected yet. Your code editor is ready; we will connect it to the backend compiler service next.'
    )
  }

  const handleSubmit = () => {
    setMessage(
      'Submission will be enabled after we connect the assessment API and database.'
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
          background: var(--bg, #171923);
          color: var(--text-primary, #f5f3ff);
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
          color: var(--text-muted, #9a96ac);
          font-size: 14px;
          line-height: 1.6;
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
          border: 1px solid var(--border, #34384a);
          border-radius: 13px;
        }

        .pw-panel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
          padding: 17px 19px;
          border-bottom: 1px solid var(--border, #34384a);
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
          border: 1px solid var(--border, #34384a);
          border-radius: 8px;
          padding: 9px 12px;
          background: var(--bg, #171923);
          color: var(--text-primary, #f5f3ff);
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
          background: var(--bg, #171923);
          color: var(--text-primary, #f5f3ff);
          font-family: Consolas, 'Courier New', monospace;
          font-size: 14px;
          line-height: 1.7;
          tab-size: 4;
          white-space: pre;
          overflow: auto;
        }

        .pw-editor:focus {
          box-shadow: inset 0 0 0 1px var(--primary, #a78bfa);
        }

        .pw-button {
          border: 0;
          border-radius: 8px;
          padding: 10px 15px;
          background: var(--primary, #a78bfa);
          color: #171923;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
        }

        .pw-button.secondary {
          background: var(--surface-hover, #303548);
          border: 1px solid var(--border, #34384a);
          color: var(--text-primary, #f5f3ff);
        }

        .pw-button:disabled {
          opacity: 0.55;
          cursor: not-allowed;
        }

        .pw-side-content {
          padding: 19px;
        }

        .pw-side-content h3 {
          margin: 0 0 12px;
          font-size: 15px;
        }

        .pw-input {
          width: 100%;
          min-height: 110px;
          resize: vertical;
          box-sizing: border-box;
          padding: 12px;
          border: 1px solid var(--border, #34384a);
          border-radius: 8px;
          background: var(--bg, #171923);
          color: var(--text-primary, #f5f3ff);
          font-family: Consolas, 'Courier New', monospace;
          font-size: 13px;
        }

        .pw-output {
          min-height: 150px;
          padding: 14px;
          border: 1px solid var(--border, #34384a);
          border-radius: 8px;
          background: var(--bg, #171923);
          color: var(--text-secondary, #d0ccdf);
          font-family: Consolas, 'Courier New', monospace;
          font-size: 13px;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .pw-status {
          margin: 12px 0;
          color: var(--secondary, #5eead4);
          font-size: 12px;
        }

        .pw-message {
          margin-top: 18px;
          padding: 13px 15px;
          border: 1px solid var(--border, #34384a);
          border-radius: 9px;
          background: var(--surface-soft, #1e2230);
          color: var(--text-secondary, #d0ccdf);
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
              Write, edit and prepare your practical programming solution.
            </div>
          </div>
          <span className="pw-muted">SkillProof Practice Environment</span>
        </header>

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
                  Reset
                </button>
              </div>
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
                  Input will be sent to the execution service when connected.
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
