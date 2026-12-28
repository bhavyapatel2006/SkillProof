
import { Routes, Route } from 'react-router-dom'

// Landing Page
import LandingPage from './features/landing/LandingPage'

// Authentication Pages
import LoginPage from './features/auth/pages/LoginPage'
import RegisterPage from './features/auth/pages/RegisterPage'

// Dashboard Pages
import StudentDashboard from './features/dashboards/student/pages/StudentDashboard'
import FacultyDashboard from './features/dashboards/faculty/pages/FacultyDashboard'

// Practical Workspaces
import ProgrammingWorkspace from './features/workspaces/programming/ProgrammingWorkspace'
import WebDevelopmentWorkspace from './features/workspaces/web-development/WebDevelopmentWorkspace'
import DataAnalysisWorkspace from './features/workspaces/data-analysis/DataAnalysisWorkspace'
import CandidateAssessmentWorkspace from './features/workspaces/CandidateAssessmentWorkspace'

function App() {
  return (
    <Routes>
      {/* Home Page */}
      <Route path="/" element={<LandingPage />} />

      {/* Authentication */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Student Dashboard */}
      <Route
        path="/student/dashboard"
        element={<StudentDashboard />}
      />

      {/* Faculty Dashboard */}
      <Route
        path="/faculty/dashboard"
        element={<FacultyDashboard />}
      />

      {/* Programming Workspace */}
      <Route
        path="/workspace/programming"
        element={<ProgrammingWorkspace />}
      />

      {/* Web Development Workspace */}
      <Route
        path="/workspace/web-development"
        element={<WebDevelopmentWorkspace />}
      />

      {/* Data Analysis Workspace */}
      <Route
        path="/workspace/data-analysis"
        element={<DataAnalysisWorkspace />}
      />

      {/* Candidate Assessment Workspace */}
      <Route
        path="/assessment/demo"
        element={<CandidateAssessmentWorkspace />}
      />

      {/* Page Not Found */}
      <Route
        path="*"
        element={
          <div
            style={{
              minHeight: '100vh',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              background: 'var(--background)',
              color: 'var(--text-primary)',
              textAlign: 'center',
              padding: '20px'
            }}
          >
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
            <a href="/" style={{ color: 'var(--primary)' }}>
              Back to Home
            </a>
          </div>
        }
      />
    </Routes>
  )
}

export default App
