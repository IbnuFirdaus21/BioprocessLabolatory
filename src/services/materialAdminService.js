// Material untuk CMS. Nama fungsi mengikuti modul "Practical Needs & Materials" di RTM.
// SEMENTARA: perubahan hanya di memori browser. Halaman praktikan belum membaca perubahan ini.
import { materialItems } from "../data/materialItems";
import { getCmsSamples } from "../data/cmsSamples";
import { catatLog } from "./logService";

const showSamples = import.meta.env.DEV || import.meta.env.VITE_SHOW_SAMPLES === "true";
const assistants = showSamples ? getCmsSamples().materialAssistants : [];

let list = materialItems.map((item, index) => ({
  ...item,
  status: "published",
  pdfName: item.fileUrl ? `${item.id}-module.pdf` : "",
  pdfSize: 0,
  assistant: item.assistant.name ? item.assistant : assistants[index % 2] ?? item.assistant,
}));

const slug = (name) => name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export async function daftarSemuaMateri() {
  return [...list];
}

export async function buatMateri(data) {
  const id = slug(data.name);
  if (list.some((item) => item.id === id)) throw new Error("A material with this name already exists.");
  const number = Math.max(0, ...list.map((item) => item.number)) + 1;
  list = [...list, { id, number, ...data }];
  catatLog({
    mode: "create",
    description: `Added material "${data.name}"`,
    detail: { target: `Material › ${data.name}`, field: "Material", before: "-", after: data.name, openPath: "/admin/material" },
  });
}

export async function ubahMateri(id, changes) {
  const before = list.find((item) => item.id === id);
  list = list.map((item) => (item.id === id ? { ...item, ...changes } : item));
  const statusChanged = changes.status && changes.status !== before.status;
  catatLog({
    mode: statusChanged ? "publish" : "update",
    description: statusChanged
      ? `Set material "${before.name}" to ${changes.status}`
      : `Edited material "${before.name}"`,
    detail: { target: `Material › ${before.name}`, field: Object.keys(changes).join(", "), before: "-", after: "-", openPath: "/admin/material" },
  });
}

export async function hapusMateri(id) {
  const removed = list.find((item) => item.id === id);
  list = list.filter((item) => item.id !== id);
  catatLog({
    mode: "delete",
    description: `Deleted material "${removed.name}"`,
    detail: { target: `Material › ${removed.name}`, field: "Material", before: removed.name, after: "-", openPath: "/admin/material" },
  });
}
