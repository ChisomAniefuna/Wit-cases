import { Link } from 'react-router-dom';

export function LockedCase({ title, reason }: { title?: string; reason?: string }) {
  return (
    <div className="center-pane">
      <h1>{title ? 'Case locked' : 'No case file'}</h1>
      {title && <p>{title}</p>}
      <p>{reason ?? 'There is no case file at this address.'}</p>
      <Link to="/cases" className="btn ghost">Back to cases</Link>
    </div>
  );
}
