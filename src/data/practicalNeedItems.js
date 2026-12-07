// DATA AWAL SEMENTARA, penggantinya nanti adalah respons API.
// Nama field belum final karena kontrak API belum diputuskan.
//
// Cara mengisi: taruh PDF di public/practical/, lalu isi fileUrl, contoh "/practical/schedule.pdf".
// Selama fileUrl kosong, halaman praktikan menampilkan tombol ke folder Drive lama.
import { buildTitle } from "./practicalCategories";
import { safetyInduction } from "./safetyInduction";

const base = {
  description: "",
  fileName: "",
  fileUrl: "",
  videoUrl: "",
  size: null,
  status: "published",
  updatedAt: null,
  history: [],
};

const documentItem = (category, fileName) => ({
  ...base,
  id: category,
  category,
  title: buildTitle(category),
  fileName,
});

export const practicalNeedItems = [
  documentItem("schedules", "schedule.pdf"),
  documentItem("teams", "teams.pdf"),
  documentItem("guidebook", "guidebook.pdf"),
  documentItem("workbook", "workbook.pdf"),
  {
    ...base,
    id: "safety-induction",
    category: "safety-induction",
    title: safetyInduction.title,
    description: safetyInduction.description,
    videoUrl: safetyInduction.videoUrl,
  },
];
