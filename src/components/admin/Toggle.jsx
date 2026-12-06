// Saklar on/off. Memakai checkbox asli agar bisa dipakai keyboard dan pembaca layar.
function Toggle({ checked, onChange, label, labelHidden }) {
  return (
    <label className="cms-toggle">
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="cms-toggle-track" aria-hidden="true" />
      <span className={labelHidden ? "cms-sr" : ""}>{label}</span>
    </label>
  );
}

export default Toggle;
