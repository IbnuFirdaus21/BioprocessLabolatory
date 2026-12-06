// Label + kolom isian + pesan error. children = elemen input yang memakai id yang sama.
function Field({ id, label, required, error, hint, children }) {
  return (
    <div className="cms-field">
      <label className="cms-label" htmlFor={id}>
        {label}
        {required && " *"}
      </label>
      {children}
      {hint && !error && <p className="cms-muted">{hint}</p>}
      {error && <p className="cms-error" role="alert">{error}</p>}
    </div>
  );
}

export default Field;
