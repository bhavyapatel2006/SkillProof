
import { Link } from 'react-router-dom'
import '../auth.css'

function AuthLayout({ children }) {
  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <Link to="/" className="auth-brand">
          <span className="auth-brand-name">
            Skill<span>Proof</span>
          </span>
          <span className="auth-brand-tagline">PROVE YOUR WORTH</span>
        </Link>

        <div className="auth-brand-content">
          <p className="auth-eyebrow">BEYOND CERTIFICATES</p>

          <h1>
            Your skills.
            <br />
            Your proof.
            <br />
            Your future.
          </h1>

          <p className="auth-brand-description">
            Build practical skills, take real challenges,
            and demonstrate what you can actually do.
          </p>
        </div>

        <p className="auth-brand-footer">
          SkillProof — Prove what you can actually do.
        </p>
      </section>

      <section className="auth-form-panel">
        <div className="auth-form-content">
          {children}
        </div>
      </section>
    </main>
  )
}

export default AuthLayout
