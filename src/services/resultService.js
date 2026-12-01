// Satu-satunya tempat halaman Scores dan Points mengambil data.
// Nama daftarNilai, hitungTotalPoinIndividu, hitungTotalPoinKelompok mengikuti RTM.
// daftarPoin belum ada di RTM.
import { getResultSamples } from "../data/resultSamples";

const showSamples = import.meta.env.DEV || import.meta.env.VITE_SHOW_SAMPLES === "true";
const db = showSamples ? getResultSamples() : { students: [], scores: [], violationPoints: [] };

const withStudent = (row) => ({ ...row, student: db.students.find((s) => s.id === row.studentId) });

export async function daftarNilai() {
  return db.scores.map(withStudent);
}

export async function daftarPoin() {
  return db.violationPoints.map(withStudent);
}

// Total dihitung dari daftar yang diberikan. Nanti bisa dipindah ke backend.
export function hitungTotalPoinIndividu(rows) {
  const totals = new Map();
  for (const { student, points } of rows) {
    const current = totals.get(student.id) ?? { id: student.id, label: student.name, total: 0 };
    totals.set(student.id, { ...current, total: current.total + points });
  }
  return [...totals.values()];
}

export function hitungTotalPoinKelompok(rows) {
  const totals = new Map();
  for (const { student, points } of rows) {
    const key = `${student.batchId}/${student.groupName}`;
    const current = totals.get(key) ?? { id: key, label: student.groupName, total: 0 };
    totals.set(key, { ...current, total: current.total + points });
  }
  return [...totals.values()];
}
