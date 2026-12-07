// Kategori Practical Needs. Tiap kategori hanya punya SATU dokumen yang terbit.
// Konsep batch tidak ada di sistem: saat batch baru mulai, admin mengganti filenya.
export const practicalCategories = [
  { id: "schedules", label: "Practical Schedules" },
  { id: "teams", label: "Teams" },
  { id: "guidebook", label: "Guidebook" },
  { id: "workbook", label: "Workbook" },
  { id: "safety-induction", label: "Safety Induction", isVideo: true },
];

export const findCategory = (id) => practicalCategories.find((c) => c.id === id);

export const buildTitle = (categoryId) => findCategory(categoryId).label;
