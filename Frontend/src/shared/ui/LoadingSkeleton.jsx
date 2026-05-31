import './LoadingSkeleton.css';

export function LoadingSkeleton({ label = 'Loading...', className = '' }) {
  return (
    <div className={`skeleton-card ${className}`}>
      <div className="skeleton-title" />
      <div className="skeleton-line" />
      <div className="skeleton-line short" />
      <div className="skeleton-line" />
      <div className="skeleton-subline" />
      <p>{label}</p>
    </div>
  );
}
