import { useState } from "react";
import Icon from "./Icon";

function PasswordInput({ id, value, onChange, placeholder, autoComplete, invalid }) {
  const [shown, setShown] = useState(false);
  return (
    <div className="cms-password">
      <input
        id={id}
        className="cms-input"
        type={shown ? "text" : "password"}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={invalid || undefined}
        onChange={(e) => onChange(e.target.value)}
      />
      <button type="button" aria-label={shown ? "Hide password" : "Show password"} onClick={() => setShown(!shown)}>
        <Icon name={shown ? "eye-slash" : "eye"} />
      </button>
    </div>
  );
}

export default PasswordInput;
