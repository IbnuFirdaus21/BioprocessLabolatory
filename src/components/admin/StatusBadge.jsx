function StatusBadge({ status }) {
  return (
    <span className={`cms-badge cms-badge-${status}`}>
      {status === "published" ? "Published" : "Draft"}
    </span>
  );
}

export default StatusBadge;
