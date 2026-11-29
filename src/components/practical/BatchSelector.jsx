import "./Practical.css";

function BatchSelector({ items, selectedId, onSelect }) {
  return (
    <div className="practical-row" role="group" aria-label="Batch">
      <span className="practical-batch-label">Batch</span>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`practical-pill${item.id === selectedId ? " is-active" : ""}`}
          aria-pressed={item.id === selectedId}
          onClick={() => onSelect(item.id)}
        >
          {item.title}
        </button>
      ))}
    </div>
  );
}

export default BatchSelector;
