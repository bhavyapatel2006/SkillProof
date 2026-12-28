
import { useState } from 'react'
import { useLocation } from 'react-router-dom'

const challenges = [
  {
    id: 'easy-1',
    difficulty: 'Easy',
    title: 'Personal Profile Card',
    topic: 'HTML and CSS basics',
    description:
      'Create a personal profile card containing your name, a short introduction, and a button. Style it with CSS so it looks like a simple professional profile.',
    requirements: [
      'Add a heading with your name.',
      'Include a short introduction.',
      'Add a button labelled Contact Me.',
      'Use CSS to create a centered card with rounded corners.',
    ],
    html: `<div class="profile-card">
  <h1>Your Name</h1>
  <p>Welcome to my personal profile!</p>
  <button>Contact Me</button>
</div>`,
    css: `body {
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
}`,
    js: `document.querySelector('button').addEventListener('click', () => {
  alert('Thanks for visiting my profile!')
})`,
  },
  {
    id: 'easy-2',
    difficulty: 'Easy',
    title: 'Interactive To-Do List',
    topic: 'HTML elements and JavaScript events',
    description:
      'Build a basic to-do list where users can enter a task and add it to a visible list.',
    requirements: [
      'Create a text input and an Add Task button.',
      'Add entered tasks to an unordered list.',
      'Clear the input after adding a task.',
      'Do not add an empty task.',
    ],
    html: `<div class="todo-card">
  <h1>My To-Do List</h1>
  <input id="taskInput" placeholder="Enter a task">
  <button id="addButton">Add Task</button>
  <ul id="taskList"></ul>
</div>`,
    css: `body {
  font-family: Arial, sans-serif;
  background: #e0f2fe;
  padding: 40px;
}

.todo-card {
  max-width: 450px;
  margin: auto;
  background: white;
  padding: 25px;
  border-radius: 14px;
}

input {
  padding: 11px;
  width: 60%;
}

button {
  padding: 11px;
  background: #0284c7;
  color: white;
  border: none;
  cursor: pointer;
}

li {
  margin: 12px 0;
}`,
    js: `const input = document.getElementById('taskInput')
const list = document.getElementById('taskList')

document.getElementById('addButton').addEventListener('click', () => {
  const task = input.value.trim()

  if (!task) return

  const item = document.createElement('li')
  item.textContent = task
  list.appendChild(item)
  input.value = ''
})`,
  },
  {
    id: 'medium-1',
    difficulty: 'Medium',
    title: 'Responsive Product Landing Page',
    topic: 'Responsive CSS and layout',
    description:
      'Create a product landing page for a fictional product. It should have a navigation area, a hero section, product information, and a call-to-action button.',
    requirements: [
      'Create a navigation bar with a brand name.',
      'Add a hero heading and product description.',
      'Include a call-to-action button.',
      'Use Flexbox or Grid for the layout.',
      'Make the layout adapt to smaller screens.',
    ],
    html: `<nav class="navbar">
  <strong>TechStore</strong>
  <div>
    <a href="#features">Features</a>
    <a href="#about">About</a>
  </div>
</nav>

<section class="hero">
  <div>
    <h1>Meet Your Next Smart Device</h1>
    <p>Technology designed to make everyday life easier.</p>
    <button id="shopButton">Explore Product</button>
  </div>
  <div class="product-art">PRODUCT</div>
</section>

<section id="features">
  <h2>Why Choose Us?</h2>
  <p>Simple design. Powerful features. Great experience.</p>
</section>`,
    css: `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  color: #172554;
}

.navbar {
  display: flex;
  justify-content: space-between;
  padding: 20px 8%;
  background: #172554;
  color: white;
}

.navbar a {
  color: white;
  margin-left: 18px;
  text-decoration: none;
}

.hero {
  display: flex;
  align-items: center;
  justify-content: space-around;
  gap: 30px;
  padding: 70px 8%;
  background: #dbeafe;
}

.hero h1 {
  font-size: 38px;
}

.product-art {
  background: #2563eb;
  color: white;
  padding: 75px 45px;
  border-radius: 20px;
}

button {
  padding: 13px 22px;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

#features {
  padding: 35px 8%;
}

@media (max-width: 650px) {
  .hero {
    flex-direction: column;
    text-align: center;
  }

  .hero h1 {
    font-size: 28px;
  }
}`,
    js: `document.getElementById('shopButton').addEventListener('click', () => {
  alert('Thanks for exploring our product!')
})`,
  },
  {
    id: 'medium-2',
    difficulty: 'Medium',
    title: 'Student Marks Calculator',
    topic: 'DOM manipulation and calculations',
    description:
      'Create a marks calculator that accepts marks for three subjects and calculates the total, average, and result.',
    requirements: [
      'Provide three numeric input fields.',
      'Calculate total marks and average.',
      'Display Pass if the average is at least 40; otherwise display Needs Improvement.',
      'Validate that all marks are between 0 and 100.',
    ],
    html: `<div class="calculator">
  <h1>Student Marks Calculator</h1>
  <label>Subject 1 <input id="mark1" type="number" min="0" max="100"></label>
  <label>Subject 2 <input id="mark2" type="number" min="0" max="100"></label>
  <label>Subject 3 <input id="mark3" type="number" min="0" max="100"></label>
  <button id="calculate">Calculate Result</button>
  <div id="result"></div>
</div>`,
    css: `body {
  font-family: Arial, sans-serif;
  background: #ecfdf5;
  padding: 25px;
}

.calculator {
  max-width: 420px;
  margin: auto;
  background: white;
  padding: 25px;
  border-radius: 15px;
  box-shadow: 0 5px 20px #0002;
}

label {
  display: block;
  margin: 15px 0;
}

input {
  display: block;
  width: 100%;
  padding: 10px;
  margin-top: 5px;
  box-sizing: border-box;
}

button {
  padding: 12px;
  background: #059669;
  color: white;
  border: none;
  border-radius: 7px;
  cursor: pointer;
}

#result {
  margin-top: 18px;
  line-height: 1.8;
}`,
    js: `document.getElementById('calculate').addEventListener('click', () => {
  const values = [1, 2, 3].map(number =>
    Number(document.getElementById('mark' + number).value)
  )

  const result = document.getElementById('result')

  if (values.some(mark => mark < 0 || mark > 100) ||
      [1, 2, 3].some(number =>
        document.getElementById('mark' + number).value === ''
      )) {
    result.textContent = 'Enter valid marks between 0 and 100.'
    return
  }

  const total = values.reduce((sum, mark) => sum + mark, 0)
  const average = total / values.length
  const status = average >= 40 ? 'Pass' : 'Needs Improvement'

  result.innerHTML =
    'Total: ' + total +
    '<br>Average: ' + average.toFixed(2) +
    '<br>Result: ' + status
})`,
  },
  {
    id: 'hard-1',
    difficulty: 'Hard',
    title: 'Dynamic Expense Tracker',
    topic: 'JavaScript state and dynamic interfaces',
    description:
      'Build an expense tracker that lets users add expenses with a description and amount. Display all expenses and calculate the total automatically.',
    requirements: [
      'Add description and amount input fields.',
      'Add expenses dynamically to a list.',
      'Calculate and display the total expense.',
      'Provide a Delete button for each expense.',
      'Reject empty descriptions and invalid amounts.',
    ],
    html: `<div class="tracker">
  <h1>Expense Tracker</h1>
  <input id="description" placeholder="Expense description">
  <input id="amount" type="number" placeholder="Amount">
  <button id="addExpense">Add Expense</button>
  <ul id="expenses"></ul>
  <h2>Total: ₹<span id="total">0.00</span></h2>
</div>`,
    css: `body {
  font-family: Arial, sans-serif;
  background: #fff7ed;
  padding: 25px;
}

.tracker {
  max-width: 500px;
  margin: auto;
  background: white;
  padding: 25px;
  border-radius: 15px;
}

input {
  padding: 11px;
  margin: 5px 0;
  width: 100%;
  box-sizing: border-box;
}

button {
  padding: 10px 15px;
  background: #ea580c;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

li {
  margin: 12px 0;
}

.delete {
  margin-left: 12px;
  background: #dc2626;
}`,
    js: `let expenses = []

function renderExpenses() {
  const list = document.getElementById('expenses')
  list.innerHTML = ''

  expenses.forEach((expense, index) => {
    const item = document.createElement('li')
    item.textContent = expense.description + ': ₹' + expense.amount.toFixed(2)

    const removeButton = document.createElement('button')
    removeButton.textContent = 'Delete'
    removeButton.className = 'delete'

    removeButton.addEventListener('click', () => {
      expenses.splice(index, 1)
      renderExpenses()
    })

    item.appendChild(removeButton)
    list.appendChild(item)
  })

  const total = expenses.reduce((sum, item) => sum + item.amount, 0)
  document.getElementById('total').textContent = total.toFixed(2)
}

document.getElementById('addExpense').addEventListener('click', () => {
  const description = document.getElementById('description').value.trim()
  const amount = Number(document.getElementById('amount').value)

  if (!description || !Number.isFinite(amount) || amount <= 0) {
    alert('Enter a description and a valid positive amount.')
    return
  }

  expenses.push({ description, amount })
  document.getElementById('description').value = ''
  document.getElementById('amount').value = ''
  renderExpenses()
})`,
  },
  {
    id: 'hard-2',
    difficulty: 'Hard',
    title: 'Searchable Product Catalogue',
    topic: 'Array methods and interactive filtering',
    description:
      'Create a product catalogue that displays products and allows users to search by name and filter by category.',
    requirements: [
      'Display products with their names, prices, and categories.',
      'Add a search field that filters product names.',
      'Add a category filter.',
      'Show a helpful message when no products match.',
      'Update the displayed products whenever a filter changes.',
    ],
    html: `<div class="catalogue">
  <h1>Product Catalogue</h1>
  <input id="search" placeholder="Search products...">
  <select id="category">
    <option value="All">All Categories</option>
    <option value="Electronics">Electronics</option>
    <option value="Accessories">Accessories</option>
  </select>
  <div id="products" class="products"></div>
</div>`,
    css: `body {
  font-family: Arial, sans-serif;
  background: #eff6ff;
  padding: 25px;
}

.catalogue {
  max-width: 800px;
  margin: auto;
}

input, select {
  padding: 12px;
  margin: 5px;
}

.products {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 15px;
  margin-top: 20px;
}

.product {
  background: white;
  padding: 18px;
  border-radius: 12px;
  box-shadow: 0 3px 12px #0001;
}

.product h3 {
  color: #1d4ed8;
}`,
    js: `const products = [
  { name: 'Laptop', price: 55000, category: 'Electronics' },
  { name: 'Headphones', price: 2500, category: 'Accessories' },
  { name: 'Smartphone', price: 30000, category: 'Electronics' },
  { name: 'Keyboard', price: 1800, category: 'Accessories' },
  { name: 'Tablet', price: 22000, category: 'Electronics' }
]

function displayProducts() {
  const search = document.getElementById('search').value.toLowerCase()
  const category = document.getElementById('category').value

  const filtered = products.filter(product =>
    product.name.toLowerCase().includes(search) &&
    (category === 'All' || product.category === category)
  )

  const container = document.getElementById('products')
  container.innerHTML = ''

  if (filtered.length === 0) {
    container.textContent = 'No matching products found.'
    return
  }

  filtered.forEach(product => {
    const card = document.createElement('div')
    card.className = 'product'

    const name = document.createElement('h3')
    name.textContent = product.name

    const price = document.createElement('p')
    price.textContent = 'Price: ₹' + product.price

    const type = document.createElement('p')
    type.textContent = product.category

    card.append(name, price, type)
    container.appendChild(card)
  })
}

document.getElementById('search').addEventListener('input', displayProducts)
document.getElementById('category').addEventListener('change', displayProducts)

displayProducts()`,
  },
]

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
  const location = useLocation()

  const requestedDifficulty = ['Easy', 'Medium', 'Hard'].includes(
    location.state?.difficulty
  )
    ? location.state.difficulty
    : 'Easy'

  const difficultyChallenges = challenges.filter(
    challenge => challenge.difficulty === requestedDifficulty
  )

  const [selectedChallengeId, setSelectedChallengeId] = useState(
    difficultyChallenges[0].id
  )

  const selectedChallenge =
    challenges.find(challenge => challenge.id === selectedChallengeId) ||
    difficultyChallenges[0]

  const [htmlCode, setHtmlCode] = useState(selectedChallenge.html)
  const [cssCode, setCssCode] = useState(selectedChallenge.css)
  const [jsCode, setJsCode] = useState(selectedChallenge.js)

  const [previewDocument, setPreviewDocument] = useState(() =>
    createPreviewDocument(
      selectedChallenge.html,
      selectedChallenge.css,
      selectedChallenge.js
    )
  )

  const [activeEditor, setActiveEditor] = useState('html')
  const [previewMessage, setPreviewMessage] = useState(
    'Preview is ready. Make changes and select Run Preview.'
  )

  const selectChallenge = challenge => {
    setSelectedChallengeId(challenge.id)
    setHtmlCode(challenge.html)
    setCssCode(challenge.css)
    setJsCode(challenge.js)
    setPreviewDocument(
      createPreviewDocument(challenge.html, challenge.css, challenge.js)
    )
    setActiveEditor('html')
    setPreviewMessage('New challenge loaded. Start editing your code.')
  }

  const runPreview = () => {
    setPreviewDocument(createPreviewDocument(htmlCode, cssCode, jsCode))
    setPreviewMessage('Preview updated successfully.')
  }

  const resetWorkspace = () => {
    setHtmlCode(selectedChallenge.html)
    setCssCode(selectedChallenge.css)
    setJsCode(selectedChallenge.js)
    setPreviewDocument(
      createPreviewDocument(
        selectedChallenge.html,
        selectedChallenge.css,
        selectedChallenge.js
      )
    )
    setActiveEditor('html')
    setPreviewMessage('Code restored to the challenge starter code.')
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

        .web-workspace-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 16px;
        }

        .web-workspace-tag {
          padding: 6px 10px;
          border-radius: 20px;
          background: var(--surface-hover, #303548);
          color: var(--text-secondary, #d0ccdf);
          font-size: 12px;
        }

        .web-challenge-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 9px;
          margin-bottom: 16px;
        }

        .web-challenge-list button,
        .web-editor-tabs button,
        .web-workspace-actions button {
          border: 1px solid var(--border, #34384a);
          border-radius: 8px;
          padding: 10px 12px;
          background: var(--surface-hover, #303548);
          color: var(--text-primary, #f5f3ff);
          cursor: pointer;
          font: inherit;
        }

        .web-challenge-list button {
          text-align: left;
          font-size: 13px;
        }

        .web-challenge-list button.active,
        .web-editor-tabs button.active,
        .web-workspace-actions button.primary {
          background: var(--primary, #7655c9);
          border-color: var(--primary, #7655c9);
          color: white;
        }

        .web-task-description {
          padding: 14px;
          border-radius: 10px;
          background: var(--surface-soft, #1e2230);
          margin-bottom: 16px;
        }

        .web-task-description h4 {
          margin: 0 0 8px;
          font-size: 15px;
        }

        .web-task-description p,
        .web-task-description li {
          color: var(--text-secondary, #d0ccdf);
          font-size: 13px;
          line-height: 1.6;
        }

        .web-task-description ul {
          padding-left: 20px;
          margin-bottom: 0;
        }

        .web-editor-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 12px;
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

        @media (max-width: 480px) {
          .web-challenge-list {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section className="web-workspace-panel">
        <div className="web-workspace-heading">
          <h3>Web Development Workspace</h3>
          <span>Practical Challenge</span>
        </div>

        <div className="web-workspace-meta">
          <span className="web-workspace-tag">
            Difficulty: {requestedDifficulty}
          </span>
          <span className="web-workspace-tag">
            Skill: Web Development
          </span>
        </div>

        <div className="web-task-description">
          <h4>{selectedChallenge.title}</h4>
          <p>{selectedChallenge.description}</p>
          <strong>Requirements</strong>
          <ul>
            {selectedChallenge.requirements.map((requirement, index) => (
              <li key={index}>{requirement}</li>
            ))}
          </ul>
        </div>

        <div className="web-workspace-heading">
          <h3>Choose a Challenge</h3>
          <span>2 tasks</span>
        </div>

        <div className="web-challenge-list">
          {difficultyChallenges.map((challenge, index) => (
            <button
              key={challenge.id}
              type="button"
              className={
                selectedChallengeId === challenge.id ? 'active' : ''
              }
              onClick={() => selectChallenge(challenge)}
            >
              Task {index + 1}: {challenge.title}
            </button>
          ))}
        </div>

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
          onChange={event => currentEditor.onChange(event.target.value)}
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
          Your work is currently stored in this browser page. Backend
          submission and scoring will be connected later.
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
