// Tampil selama data belum ada di website, agar praktikan tetap bisa melihat data resmi
function SpreadsheetFallback({ label, href }) {
  return (
    <div className="results-card results-empty">
      <p>{label} are not available on this website yet. They are still published in the spreadsheet.</p>
      <a className="results-button" href={href} target="_blank" rel="noopener noreferrer">
        Open {label.toLowerCase()} spreadsheet
      </a>
    </div>
  );
}

export default SpreadsheetFallback;
