import { useState } from "react";
import { RANGE_PRESETS, endOfDay, fromInputDate, presetRange, rangeLabel, toInputDate } from "../../../utils/dateRange";
import Icon from "../Icon";

function DateRangeMenu({ range, onChange }) {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState("last30");

  function choose(id) {
    setPreset(id);
    if (id === "custom") return;
    onChange(presetRange(id));
    setOpen(false);
  }

  function custom(key, text) {
    if (!text) return;
    const date = fromInputDate(text);
    onChange(key === "from" ? { ...range, from: date } : { ...range, to: endOfDay(date) });
  }

  return (
    <div className="cms-menu-pop">
      <button type="button" className="cms-button cms-range-button" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Icon name="calendar3" /> {rangeLabel(range)} <Icon name="chevron-down" />
      </button>
      {open && (
        <div className="cms-pop" role="menu">
          {RANGE_PRESETS.map(([id, label]) => (
            <button key={id} type="button" role="menuitemradio" aria-checked={preset === id} className={preset === id ? "is-on" : ""} onClick={() => choose(id)}>
              {label}
            </button>
          ))}
          {preset === "custom" && (
            <div className="cms-pop-custom">
              <label>From <input type="date" className="cms-input" value={toInputDate(range.from)} max={toInputDate(range.to)} onChange={(e) => custom("from", e.target.value)} /></label>
              <label>To <input type="date" className="cms-input" value={toInputDate(range.to)} min={toInputDate(range.from)} onChange={(e) => custom("to", e.target.value)} /></label>
              <button type="button" className="cms-button is-small is-primary" onClick={() => setOpen(false)}>Done</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default DateRangeMenu;
