// Satu-satunya tempat halaman Material mengambil data. Nama fungsi mengikuti RTM.
// Saat API sudah ada, ganti isi fungsi di sini. Halaman tidak perlu diubah.
import { materialItems } from "../data/materialItems";
import { getSamples } from "../data/aiContentSamples";

const samples = import.meta.env.DEV ? getSamples() : null;
const summaries = samples?.sampleSummaries ?? {};
const questions = samples?.sampleQuestions ?? {};

function withAssistant(item) {
  if (samples && item.id === "alcohol" && !item.assistant.name) {
    return { ...item, assistant: samples.sampleAssistant };
  }
  return item;
}

export async function daftarMateri() {
  return materialItems.map(withAssistant);
}

export async function detailMateri(materialId) {
  const item = materialItems.find((m) => m.id === materialId);
  return item ? withAssistant(item) : null;
}

// Hanya ringkasan yang sudah diterbitkan admin. null = belum terbit.
export async function ambilRingkasan(materialId) {
  return summaries[materialId] ?? null;
}

// Soal tanpa kunci jawaban, agar sama dengan perilaku backend nanti
export async function ambilSoal(materialId) {
  return (questions[materialId] ?? []).map(({ id, question, options }) => ({ id, question, options }));
}

export async function periksaJawaban(materialId, questionId, optionId) {
  const item = questions[materialId].find((entry) => entry.id === questionId);
  return {
    correct: item.answerId === optionId,
    correctOptionId: item.answerId,
    explanation: item.explanation,
  };
}
