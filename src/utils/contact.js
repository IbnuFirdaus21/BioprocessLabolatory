// Kontak asisten ditulis dalam satu kolom: nomor HP ("0812...") atau "LINE: id".
export function parseContact(text) {
  const value = text.trim();
  const line = value.match(/^line\s*:\s*(\S+)$/i);
  if (line) return { contactType: "line", contactValue: line[1] };
  const digits = value.replace(/[\s-]/g, "");
  if (/^\+?\d{9,15}$/.test(digits)) return { contactType: "whatsapp", contactValue: digits };
  return null;
}

export function formatContact({ contactType, contactValue } = {}) {
  if (!contactValue) return "";
  return contactType === "line" ? `LINE: ${contactValue}` : contactValue;
}
