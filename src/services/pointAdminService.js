// Poin pelanggaran untuk CMS (FR-18). Membungkus resultService agar setiap perubahan tercatat di log.
// SEMENTARA: data hidup di memori browser.
import { hapusPoin, tambahPoin, ubahPoin } from "./resultService";
import { catatLog } from "./logService";

const target = (category) => `Points › ${category}`;

// form = { category, materialId, date, points, note }; students = [{ id, name }]
export async function catatPoin({ students, form }) {
  await tambahPoin(
    students.map((s) => ({
      studentId: s.id,
      category: form.category,
      materialId: form.materialId || null,
      date: form.date,
      points: form.points,
      note: form.note,
    }))
  );
  const who = students.length === 1 ? students[0].name : `${students.length} students`;
  catatLog({
    mode: "create",
    description: `Recorded ${form.points} violation points (${form.category}) for ${who}`,
    detail: { target: target(form.category), field: "Violation points", before: "-", after: String(form.points), openPath: "/admin/scores" },
  });
}

export async function ubahCatatanPoin(record, changes, studentName) {
  await ubahPoin(record.id, changes);
  catatLog({
    mode: "update",
    description: `Edited violation points for ${studentName}`,
    detail: { target: target(changes.category ?? record.category), field: "Violation points", before: String(record.points), after: String(changes.points ?? record.points), openPath: "/admin/scores" },
  });
}

export async function hapusCatatanPoin(record, studentName) {
  await hapusPoin(record.id);
  catatLog({
    mode: "delete",
    description: `Deleted ${record.points} violation points (${record.category}) for ${studentName}`,
    detail: { target: target(record.category), field: "Violation points", before: String(record.points), after: "-", openPath: "/admin/scores" },
  });
}

// Mengembalikan pesan error atau "" jika valid
export function periksaFormPoin(form) {
  const found = {};
  if (!form.category) found.category = "Select a category.";
  if (form.category === "Material" && !form.materialId) found.materialId = "Select the material.";
  const points = Number(form.points);
  if (!Number.isInteger(points) || points < 1 || points > 100) found.points = "Enter whole points from 1 to 100.";
  if (!form.date) found.date = "Choose a date.";
  else if (form.date > new Date().toISOString().slice(0, 10)) found.date = "The date cannot be in the future.";
  if (form.note.length > 200) found.note = "Keep the note under 200 characters.";
  return found;
}
