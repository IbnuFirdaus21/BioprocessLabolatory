// Pencarian nama tanpa membedakan huruf besar/kecil
export function matchName(name, query) {
  return name.toLowerCase().includes(query.trim().toLowerCase());
}
