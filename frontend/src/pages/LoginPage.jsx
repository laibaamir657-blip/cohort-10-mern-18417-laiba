import { Link } from 'react-router-dom';

// Placeholder: the login form comes in a later step.
export default function LoginPage() {
  return (
    <section className="card card--narrow">
      <h1>Log in</h1>
      <p className="muted">The login form is coming in the next step.</p>
      <p>
        No account yet? <Link to="/signup">Sign up</Link>
      </p>
    </section>
  );
}
