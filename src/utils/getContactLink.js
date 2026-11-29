// Membuat link chat dari data kontak asisten. Mengembalikan null jika belum diisi.
export function getContactLink({ contactType, contactValue } = {}) {
  if (!contactValue) return null;
  if (contactType === "whatsapp") {
    const digits = contactValue.replace(/\D/g, "").replace(/^0/, "62");
    return `https://wa.me/${digits}`;
  }
  if (contactType === "line") return `https://line.me/ti/p/~${encodeURIComponent(contactValue)}`;
  return null;
}
