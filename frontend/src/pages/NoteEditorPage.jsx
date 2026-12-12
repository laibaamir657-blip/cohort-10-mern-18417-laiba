import { Link, useParams } from 'react-router-dom';

// Placeholder: the TipTap editor comes in a later step.
// /notes/new -> create, /notes/:id -> edit.
export default function NoteEditorPage() {
  const { id } = useParams();
  const isNew = id === undefined;

  return (
    <section>
      <div className="page-header">
        <h1>{isNew ? 'New note' : `Edit note #${id}`}</h1>
        <Link to="/" className="btn btn--ghost">
          Back to notes
        </Link>
      </div>
      <div className="card">
        <p className="muted">The rich text editor is coming in a later step.</p>
      </div>
    </section>
  );
}
