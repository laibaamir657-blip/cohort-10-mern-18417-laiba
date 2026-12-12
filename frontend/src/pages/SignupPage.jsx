import { Link } from 'react-router-dom';

// Placeholder: the signup form comes in a later step.
export default function SignupPage() {
  return (
    <section className="card card--narrow">
      <h1>Create an account</h1>
      <p className="muted">The signup form is coming in the next step.</p>
      <p>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </section>
  );
}
