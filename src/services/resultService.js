// Satu-satunya tempat halaman Scores dan Points mengambil data.
// Nama daftarNilai, hitungTotalPoinIndividu, hitungTotalPoinKelompok mengikuti RTM.
// daftarPraktikan dan daftarPoin belum ada di RTM.
import { getResultSamples } from "../data/resultSamples";

const showSamples = import.meta.env.DEV || import.meta.env.VITE_SHOW_SAMPLES === "true";
const db = showSamples
  ? getResultSamples()
  : { students: [], scores: [], violationPoints: [] };

export async function daftarPraktikan() {
  return { students: db.students };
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

// CMS: isi atau hapus nilai satu tahap. value null = hapus nilai.
// SEMENTARA: mengubah data di memori yang sama dengan halaman Scores.
export async function ubahNilai(materialId, studentIds, stage, value) {
  const date = new Date().toISOString().slice(0, 10);
  for (const studentId of studentIds) {
    let row = db.scores.find((r) => r.studentId === studentId && r.materialId === materialId);
    if (!row) {
      row = { studentId, materialId, stages: {} };
      db.scores.push(row);
    }
    const stages = { ...row.stages };
    if (value === null) delete stages[stage];
    else stages[stage] = { value, date };
    row.stages = stages;
  }
}

// CMS: poin pelanggaran. rows = [{ studentId, category, materialId, date, points, note }]
let nextPointId = 1;

export async function tambahPoin(rows) {
  db.violationPoints.push(...rows.map((row) => ({ ...row, id: `new-v${nextPointId++}` })));
}

export async function ubahPoin(id, changes) {
  db.violationPoints = db.violationPoints.map((row) => (row.id === id ? { ...row, ...changes } : row));
}

export async function hapusPoin(id) {
  db.violationPoints = db.violationPoints.filter((row) => row.id !== id);
}
