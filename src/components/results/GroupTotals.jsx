function GroupTotals({ items }) {
  return (
    <div className="results-card">
      <h2>Group total</h2>
      <ul className="results-totals">
        {items.map((item) => (
          <li key={item.label}>
            {item.label}: <strong>{item.total}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GroupTotals;
