// DATA SEMENTARA, penggantinya nanti adalah respons API dari CMS.
// Nama field belum final karena kontrak API belum diputuskan.
//
// Cara mengisi: taruh PDF di public/practical/, lalu isi fileUrl, contoh "/practical/schedule-batch-1.pdf".
// Selama fileUrl kosong, halaman menampilkan tombol ke folder Drive lama.

const item = (category, batch, title, fileName) => ({
  id: `${category}-batch-${batch}`,
  category,
  title,
  fileName,
  fileUrl: "",
  status: "published",
});

// Dokumen yang hanya ada satu selama praktikum berlangsung (tanpa batch)
const singleItem = (category, title, fileName) => ({
  id: category,
  category,
  title,
  fileName,
  fileUrl: "",
  status: "published",
});

export const practicalNeedItems = [
  item("schedules", 1, "Batch 1 Revolutif Practical Schedule", "schedule-batch-1.pdf"),
  item("schedules", 2, "Batch 2 Revolutif Practical Schedule", "schedule-batch-2.pdf"),
  item("teams", 1, "Batch 1 Revolutif Teams", "teams-batch-1.pdf"),
  item("teams", 2, "Batch 2 Revolutif Teams", "teams-batch-2.pdf"),
  singleItem("guidebook", "Guidebook", "guidebook.pdf"),
  singleItem("workbook", "Workbook", "workbook.pdf"),
];
