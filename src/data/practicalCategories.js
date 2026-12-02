// Kategori Practical Needs. hasBatch: dokumen berbeda tiap batch.
// Guidebook, Workbook, dan Safety Induction hanya ada satu selama praktikum.
export const practicalCategories = [
  { id: "schedules", label: "Practical Schedules", hasBatch: true, titleSuffix: "Practical Schedule" },
  { id: "teams", label: "Teams", hasBatch: true, titleSuffix: "Teams" },
  { id: "guidebook", label: "Guidebook", hasBatch: false },
  { id: "workbook", label: "Workbook", hasBatch: false },
  { id: "safety-induction", label: "Safety Induction", hasBatch: false, isVideo: true },
];

export const batches = [1, 2];

export const findCategory = (id) => practicalCategories.find((c) => c.id === id);

export const batchLabel = (batch) => (batch ? `Batch ${batch} Revolutif` : "All batches");

export function buildTitle(categoryId, batch) {
  const category = findCategory(categoryId);
  return category.hasBatch ? `${batchLabel(batch)} ${category.titleSuffix}` : category.label;
}
