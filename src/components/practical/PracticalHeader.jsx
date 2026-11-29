import "./Practical.css";

function PracticalHeader({ title, description }) {
  return (
    <header>
      <p className="practical-eyebrow">Practical Needs</p>
      <h1 className="practical-title">{title}</h1>
      <p className="practical-description">{description}</p>
    </header>
  );
}

export default PracticalHeader;
