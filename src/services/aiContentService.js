// Ringkasan dan soal latihan AI. Dibuat admin di CMS lalu diterbitkan ke praktikan (FR-12, FR-13).
// SEMENTARA: isi hanya TIRUAN agar alur draft → terbit bisa dicoba. Pemanggilan AI sungguhan
// (OpenRouter) HARUS lewat backend: kunci API tidak boleh ada di kode front end.
import { catatLog } from "./logService";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let content = {};

const empty = { summary: null, quiz: null };

export async function ambilKontenAi(materialId) {
  return content[materialId] ?? empty;
}

function save(materialId, part, value) {
  content = { ...content, [materialId]: { ...empty, ...content[materialId], [part]: value } };
}

export async function buatRingkasan(material) {
  await wait(900);
  save(material.id, "summary", {
    status: "draft",
    text: `[MOCK] ${material.name}: ${material.description}`,
  });
}

export async function terbitkanRingkasan(material) {
  save(material.id, "summary", { ...content[material.id].summary, status: "published" });
  catatLog({ mode: "publish", description: `Published AI summary for "${material.name}"` });
}

export async function buatSoal(material) {
  await wait(900);
  const make = (n) => ({
    id: `q${n}`,
    question: `[MOCK] Question ${n} about ${material.name}?`,
    options: ["A", "B", "C", "D"].map((id) => ({ id, text: `Option ${id}` })),
    answerId: "ABCD"[n % 4],
    explanation: "Mock explanation. The real one is written by the AI and reviewed by the admin.",
  });
  save(material.id, "quiz", { status: "draft", questions: [make(1), make(2), make(3)] });
}

export async function terbitkanSoal(material) {
  save(material.id, "quiz", { ...content[material.id].quiz, status: "published" });
  catatLog({ mode: "publish", description: `Published practice quiz for "${material.name}"` });
}
