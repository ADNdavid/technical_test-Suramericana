import './PixelCard.css';

export function PixelCard({ title, children }) {
  return (
    <article className="pixel-card">
      <h3>{title}</h3>
      <div className="pixel-card-body">{children}</div>
    </article>
  );
}
