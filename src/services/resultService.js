// Satu-satunya tempat halaman Scores dan Points mengambil data.
// Nama daftarNilai, hitungTotalPoinIndividu, hitungTotalPoinKelompok mengikuti RTM.
// daftarPraktikan dan daftarPoin belum ada di RTM.
import { getResultSamples } from "../data/resultSamples";

const showSamples = import.meta.env.DEV || import.meta.env.VITE_SHOW_SAMPLES === "true";
const db = showSamples
  ? getResultSamples()
  : { batches: [], students: [], scores: [], violationPoints: [] };

// batches diurutkan dari yang terbaru
export async function daftarPraktikan() {
  return { batches: db.batches, students: db.students };
}

export async function daftarNilai(materialId) {
  return db.scores.filter((row) => row.materialId === materialId);
}

export async function daftarPoin() {
  return db.violationPoints;
}

const sum = (rows) => rows.reduce((total, row) => total + row.points, 0);

export function hitungTotalPoinIndividu(violations, studentId) {
  return sum(violations.filter((row) => row.studentId === studentId));
}

// members = SEMUA anggota kelompok, bukan hanya yang lolos pencarian
export function hitungTotalPoinKelompok(violations, members) {
  const ids = new Set(members.map((m) => m.id));
  return sum(violations.filter((row) => ids.has(row.studentId)));
}
