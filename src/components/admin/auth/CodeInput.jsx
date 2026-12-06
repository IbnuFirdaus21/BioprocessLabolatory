// Enam kotak angka. Mendukung ketik, hapus, dan tempel kode sekaligus.
import { useRef } from "react";

const SIZE = 6;

function CodeInput({ value, onChange }) {
  const boxes = useRef([]);
  // Kotak kosong di tengah ditandai spasi supaya posisi angka lain tidak bergeser
  const digits = Array.from({ length: SIZE }, (_, i) => (/\d/.test(value[i] ?? "") ? value[i] : ""));

  function setAt(index, digit) {
    const next = digits.map((d, i) => (i === index ? digit : d) || " ").join("").trimEnd();
    onChange(next);
  }

  function handleChange(index, text) {
    const clean = text.replace(/\D/g, "");
    if (!clean) return setAt(index, "");
    if (clean.length > 1) {
      onChange((value.slice(0, index).padEnd(index, " ") + clean).slice(0, SIZE));
      boxes.current[Math.min(index + clean.length, SIZE - 1)]?.focus();
      return;
    }
    setAt(index, clean);
    if (index < SIZE - 1) boxes.current[index + 1]?.focus();
  }

  return (
    <div className="cms-code" role="group" aria-label="Verification code">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(node) => (boxes.current[index] = node)}
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${index + 1}`}
          value={digit}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => e.key === "Backspace" && !digit && index > 0 && boxes.current[index - 1]?.focus()}
        />
      ))}
    </div>
  );
}

export default CodeInput;
