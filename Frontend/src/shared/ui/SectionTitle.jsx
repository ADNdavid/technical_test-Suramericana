import './SectionTitle.css';

export function SectionTitle({ label, description }) {
  return (
    <div className="section-title-block">
      <span className="section-label">{label}</span>
      <h2>{description}</h2>
    </div>
  );
}
