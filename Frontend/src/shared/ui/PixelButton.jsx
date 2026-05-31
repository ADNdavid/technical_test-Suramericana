import './PixelButton.css';

export function PixelButton({ children, onClick, type = 'button' }) {
  return (
    <button className="pixel-button" type={type} onClick={onClick}>
      {children}
    </button>
  );
}
