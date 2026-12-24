
import { useState } from 'react'

const initialHTML = `<div class="profile-card">
  <h1>Hello, SkillProof!</h1>
  <p>Welcome to my first web development challenge.</p>
  <button id="welcomeButton">Click Me</button>
  <p id="message"></p>
</div>`

const initialCSS = `body {
  font-family: Arial, sans-serif;
  background: #eef2ff;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
}

.profile-card {
  background: white;
  padding: 35px;
  border-radius: 16px;
  text-align: center;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
}

h1 {
  color: #5141a5;
}

button {
  background: #5141a5;
  color: white;
  border: none;
  padding: 12px 22px;
  border-radius: 8px;
  cursor: pointer;
}`

const initialJS = `document
  .getElementById('welcomeButton')
  .addEventListener('click', () => {
    document.getElementById('message').textContent =
      'Your JavaScript is working!'
  })`

function createPreviewDocument(html, css, js) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SkillProof Preview</title>
  <style>${css}</style>
</head>
<body>
  ${html}
  <script>
    try {
      ${js}
    } catch (error) {
      document.body.insertAdjacentHTML(
        'beforeend',
        '<pre style="color:red;padding:12px">JavaScript error: ' +
        String(error.message) +
        '</pre>'
      )
    }
  <\/script>
</body>
</html>`
}

function WebDevelopmentWorkspace() {
  const [htmlCode, setHtmlCode] = useState(initialHTML)
  const [cssCode, setCssCode] = useState(initialCSS)
  const [jsCode, setJsCode] = useState(initialJS)
  const [previewDocument, setPreviewDocument] = useState(() =>
    createPreviewDocument(initialHTML, initialCSS, initialJS)
  )
  const [activeEditor, setActiveEditor] = useState('html')
  const [previewMessage, setPreviewMessage] = useState(
    'Preview is ready. Make changes and select Run Preview.'
  )

  const runPreview = () => {
    setPreviewDocument(
      createPreviewDocument(htmlCode, cssCode, jsCode)
    )
    setPreviewMessage('Preview updated successfully.')
  }

  const resetWorkspace = () => {
    setHtmlCode(initialHTML)
    setCssCode(initialCSS)
    setJsCode(initialJS)
    setPreviewDocument(
      createPreviewDocument(initialHTML, initialCSS, initialJS)
    )
    setActiveEditor('html')
    setPreviewMessage('Workspace restored to starter code.')
  }

  const editorContent = {
    html: {
      label: 'HTML',
      language: 'HTML',
      value: htmlCode,
      onChange: setHtmlCode,
    },
    css: {
      label: 'CSS',
      language: 'CSS',
      value: cssCode,
      onChange: setCssCode,
    },
    javascript: {
      label: 'JavaScript',
      language: 'JavaScript',
      value: jsCode,
      onChange: setJsCode,
    },
  }

  const currentEditor = editorContent[activeEditor]

  return (
    <div className="web-workspace">
      <style>{`
        .web-workspace {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: 18px;
          width: 100%;
          color: var(--text-primary, #f5f3ff);
        }

        .web-workspace-panel {
          min-width: 0;
          background: var(--surface, #242735);
          border: 1px solid var(--border, #34384a);
          border-radius: 14px;
          padding: 16px;
        }

        .web-workspace-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 14px;
        }

        .web-workspace-heading h3 {
          margin: 0;
          font-size: 17px;
        }

        .web-editor-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 12px;
        }

        .web-editor-tabs button,
        .web-workspace-actions button {
          border: 1px solid var(--border, #34384a);
          border-radius: 8px;
          padding: 9px 13px;
          background: var(--surface-hover, #303548);
          color: var(--text-primary, #f5f3ff);
          cursor: pointer;
          font: inherit;
        }

        .web-editor-tabs button.active,
        .web-workspace-actions button.primary {
          background: var(--primary, #7655c9);
          border-color: var(--primary, #7655c9);
          color: white;
        }

        .web-code-editor {
          display: block;
          width: 100%;
          min-height: 430px;
          resize: vertical;
          box-sizing: border-box;
          padding: 15px;
          border: 1px solid var(--border, #34384a);
          border-radius: 10px;
          background: #171923;
          color: #e7e5f3;
          font-family: Consolas, monospace;
          font-size: 13px;
          line-height: 1.65;
          tab-size: 2;
        }

        .web-code-editor:focus {
          outline: 2px solid var(--primary, #7655c9);
          outline-offset: 2px;
        }

        .web-workspace-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 14px;
        }

        .web-preview-frame {
          width: 100%;
          height: 490px;
          border: 1px solid var(--border, #34384a);
          border-radius: 10px;
          background: white;
        }

        .web-preview-status {
          margin: 12px 0 0;
          color: var(--text-secondary, #d0ccdf);
          font-size: 13px;
        }

        @media (max-width: 850px) {
          .web-workspace {
            grid-template-columns: 1fr;
          }

          .web-code-editor {
            min-height: 350px;
          }

          .web-preview-frame {
            height: 400px;
          }
        }
      `}</style>

      <section className="web-workspace-panel">
        <div className="web-workspace-heading">
          <h3>Code Editor</h3>
          <span>HTML · CSS · JavaScript</span>
        </div>

        <div className="web-editor-tabs">
          {Object.entries(editorContent).map(([key, editor]) => (
            <button
              key={key}
              type="button"
              className={activeEditor === key ? 'active' : ''}
              onClick={() => setActiveEditor(key)}
            >
              {editor.label}
            </button>
          ))}
        </div>

        <label
          htmlFor="web-code-input"
          style={{
            display: 'block',
            marginBottom: '9px',
            color: 'var(--text-secondary)',
            fontSize: '13px',
          }}
        >
          Editing: {currentEditor.language}
        </label>

        <textarea
          id="web-code-input"
          className="web-code-editor"
          spellCheck={false}
          value={currentEditor.value}
          onChange={(event) => currentEditor.onChange(event.target.value)}
        />

        <div className="web-workspace-actions">
          <button
            type="button"
            className="primary"
            onClick={runPreview}
          >
            Run Preview
          </button>

          <button type="button" onClick={resetWorkspace}>
            Reset Code
          </button>
        </div>

        <p className="web-preview-status">
          Edit your code and select Run Preview to see the changes.
        </p>
      </section>

      <section className="web-workspace-panel">
        <div className="web-workspace-heading">
          <h3>Live Website Preview</h3>
          <span>Output</span>
        </div>

        <iframe
          title="Web Development Live Preview"
          className="web-preview-frame"
          srcDoc={previewDocument}
          sandbox="allow-scripts"
        />

        <p className="web-preview-status" aria-live="polite">
          {previewMessage}
        </p>
      </section>
    </div>
  )
}

export default WebDevelopmentWorkspace
