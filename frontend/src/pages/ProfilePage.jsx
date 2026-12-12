import { useAuth } from '../hooks/useAuth';

// Placeholder: more profile details come in a later step.
export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <section className="card card--narrow">
      <h1>Profile</h1>
      <dl className="details">
        <dt>Name</dt>
        <dd>{user.name}</dd>
        <dt>Email</dt>
        <dd>{user.email}</dd>
      </dl>
    </section>
  );
}
