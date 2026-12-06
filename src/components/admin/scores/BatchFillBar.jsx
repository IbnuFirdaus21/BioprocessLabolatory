// Panel "isi massal": pilih kategori dan nilai, lalu terapkan ke semua siswa yang dicentang
import { SCORE_STAGES } from "../../../data/scoreStages";

function BatchFillBar({ count, stage, value, error, onStage, onValue, onApply, busy }) {
  return (
    <div className="cms-fillbar" role="group" aria-label="Fill batch">
      <div>
        <strong>{count} selected</strong>
        <p className="cms-muted">Check names in the table, enter one score, then apply.</p>
      </div>
      <div className="cms-fillbar-fields">
        <div className="cms-field">
          <label className="cms-label" htmlFor="fill-stage">Category</label>
          <select id="fill-stage" className="cms-input" value={stage} onChange={(e) => onStage(e.target.value)}>
            {SCORE_STAGES.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </div>
        <div className="cms-field">
          <label className="cms-label" htmlFor="fill-value">Score (0–100)</label>
          <input id="fill-value" className="cms-input" inputMode="numeric" aria-invalid={error ? true : undefined} value={value} onChange={(e) => onValue(e.target.value)} />
        </div>
        <button type="button" className="cms-button is-primary" disabled={busy} onClick={onApply}>Apply to {count} selected</button>
      </div>
      {error && <p className="cms-error" role="alert">{error}</p>}
    </div>
  );
}

export default BatchFillBar;
