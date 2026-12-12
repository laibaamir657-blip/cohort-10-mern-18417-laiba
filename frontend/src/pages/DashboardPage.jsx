import { Link } from 'react-router-dom';

import { useAuth } from '../hooks/useAuth';

// Placeholder: the notes list and search come in a later step.
export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <section>
      <div className="page-header">
        <h1>My notes</h1>
        <Link to="/notes/new" className="btn btn--primary">
          New note
        </Link>
      </div>
      <div className="card">
        <p>Welcome, {user.name}!</p>
        <p className="muted">Your notes will be listed here.</p>
      </div>
    </section>
  );
}
