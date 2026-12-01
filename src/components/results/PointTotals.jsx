function TotalCard({ title, items }) {
  return (
    <div className="results-card">
      <h2>{title}</h2>
      <ul className="results-totals">
        {items.map((item) => (
          <li key={item.id}>
            {item.label}: <strong>{item.total}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PointTotals({ individual, group }) {
  return (
    <div className="results-total-grid">
      <TotalCard title="Individual total" items={individual} />
      <TotalCard title="Group total" items={group} />
    </div>
  );
}

export default PointTotals;
