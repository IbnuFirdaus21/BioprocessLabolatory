// Ringkasan dan soal latihan AI. Dibuat admin di CMS, diperiksa/diedit, lalu diterbitkan ke praktikan (FR-12, FR-13).
// SEMENTARA: isi hanya TIRUAN agar alur buat → edit → terbit bisa dicoba, dan hidup di memori browser.
// Pemanggilan AI sungguhan (OpenRouter) HARUS lewat backend: kunci API tidak boleh ada di kode front end.
import { materialItems } from "../data/materialItems";
import { catatLog } from "./logService";

const showSamples = import.meta.env.DEV || import.meta.env.VITE_SHOW_SAMPLES === "true";
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const now = () => new Date().toISOString();

const mockSummary = (material) => `[MOCK] ${material.name}: ${material.description}`;

const mockQuestions = (material, count) =>
  Array.from({ length: count }, (_, i) => ({
    id: `q${i + 1}`,
    question: `[MOCK] Question ${i + 1} about ${material.name}?`,
    options: ["A", "B", "C", "D"].map((id) => ({ id, text: `Option ${id}` })),
    answerId: "ABCD"[(i + 1) % 4],
    explanation: "Mock explanation. The real one is written by the AI and reviewed by the admin.",
  }));

function build(material, type, count, status = "draft") {
  return {
    id: `${type}-${material.id}`,
    type,
    materialId: material.id,
    materialName: material.name,
    status,
    updatedAt: now(),
    ...(type === "summary" ? { text: mockSummary(material) } : { questions: mockQuestions(material, count) }),
  };
}

function seed() {
  const [first, second] = materialItems;
  return [
    build(first, "summary", 0, "published"),
    build(first, "quiz", 5, "draft"),
    build(second, "summary", 0, "draft"),
  ];
}

let items = showSamples ? seed() : [];

export async function daftarKontenAi() {
  return [...items].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function buatKontenAi({ material, type, count }) {
  await wait(900);
  const created = build(material, type, count);
  items = [created, ...items.filter((item) => item.id !== created.id)];
  catatLog({
    mode: "create",
    description: `Generated ${type === "summary" ? "summary" : `${count}-question quiz`} for "${material.name}"`,
  });
  return created;
}

export async function ubahKontenAi(id, changes) {
  const current = items.find((item) => item.id === id);
  const updated = { ...current, ...changes, updatedAt: now() };
  items = items.map((item) => (item.id === id ? updated : item));
  const published = changes.status === "published" && current.status !== "published";
  catatLog({
    mode: published ? "publish" : "update",
    description: `${published ? "Published" : "Edited"} AI ${current.type === "summary" ? "summary" : "quiz"} for "${current.materialName}"`,
  });
  return updated;
}

export async function hapusKontenAi(id) {
  const current = items.find((item) => item.id === id);
  items = items.filter((item) => item.id !== id);
  catatLog({ mode: "delete", description: `Deleted AI ${current.type} for "${current.materialName}"` });
}
