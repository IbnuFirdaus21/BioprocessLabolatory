// DATA AWAL SEMENTARA, penggantinya nanti adalah respons API.
// Nama field belum final karena kontrak API belum diputuskan.
//
// Cara mengisi: taruh PDF di public/practical/, lalu isi fileUrl, contoh "/practical/schedule-batch-1.pdf".
// Selama fileUrl kosong, halaman praktikan menampilkan tombol ke folder Drive lama.
import { buildTitle } from "./practicalCategories";
import { safetyInduction } from "./safetyInduction";

const base = {
  batch: null,
  description: "",
  fileName: "",
  fileUrl: "",
  videoUrl: "",
  size: null,
  status: "published",
  updatedAt: null,
  history: [],
};

const documentItem = (category, batch, fileName) => ({
  ...base,
  id: batch ? `${category}-batch-${batch}` : category,
  category,
  batch,
  title: buildTitle(category, batch),
  fileName,
});

export const practicalNeedItems = [
  documentItem("schedules", 1, "schedule-batch-1.pdf"),
  documentItem("schedules", 2, "schedule-batch-2.pdf"),
  documentItem("teams", 1, "teams-batch-1.pdf"),
  documentItem("teams", 2, "teams-batch-2.pdf"),
  documentItem("guidebook", null, "guidebook.pdf"),
  documentItem("workbook", null, "workbook.pdf"),
  {
    ...base,
    id: "safety-induction",
    category: "safety-induction",
    title: safetyInduction.title,
    description: safetyInduction.description,
    videoUrl: safetyInduction.videoUrl,
  },
];
