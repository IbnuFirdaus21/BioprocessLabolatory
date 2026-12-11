// Kategori poin pelanggaran. Pilihan tetap supaya rekap tidak terpecah oleh salah ketik.
// `points` hanya nilai awal yang disarankan, admin boleh mengubahnya. Perlu dikonfirmasi ke klien.
export const POINT_CATEGORIES = [
  { id: "Registration", points: 5 },
  { id: "Material", points: 10, needsMaterial: true },
  { id: "Pre-test", points: 10 },
  { id: "Closing", points: 5 },
  { id: "Masteran", points: 5 },
];

export const findPointCategory = (id) => POINT_CATEGORIES.find((c) => c.id === id);
