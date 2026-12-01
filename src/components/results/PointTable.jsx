const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function PointTable({ rows }) {
  return (
    <div className="results-card results-scroll" tabIndex={0} role="region" aria-label="Points table">
      <table className="results-table">
        <thead>
          <tr>
            {["Name", "Group", "Category", "Date", "Points", "Note"].map((label) => (
              <th scope="col" key={label}>{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <th scope="row">{row.student.name}</th>
              <td>{row.student.groupName}</td>
              <td>{row.category}</td>
              <td>{dateFormat.format(new Date(row.date))}</td>
              <td>{row.points}</td>
              <td className="results-note">{row.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PointTable;
