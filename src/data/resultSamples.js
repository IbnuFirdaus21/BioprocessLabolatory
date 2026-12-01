// CONTOH FIKTIF untuk pengembangan/demo. Jangan isi dengan data atau foto praktikan asli:
// repo ini publik dan riwayat git tidak ikut terhapus.
// Dibungkus fungsi agar tidak ikut masuk ke build produksi.
export function getResultSamples() {
  const batches = [
    { id: "batch-2", name: "Batch 2 (sample)" },
    { id: "batch-1", name: "Batch 1 (sample)" },
  ];

  // photoUrl kosong = tampil siluet. Nanti diisi URL pasfoto dari CMS.
  const student = (id, letter, batchId, day, groupNumber) => ({
    id, name: `Sample Student ${letter}`, nim: `000000${id}`, photoUrl: "", batchId, day, groupNumber,
  });
  const students = [
    student("01", "A", "batch-2", "Monday", 1),
    student("02", "B", "batch-2", "Monday", 1),
    student("03", "C", "batch-2", "Monday", 2),
    student("04", "D", "batch-2", "Tuesday", 1),
    student("05", "E", "batch-1", "Monday", 1),
  ];

  const on = (value, date) => ({ value, date });
  const score = (studentId, materialId, stages) => ({ studentId, materialId, stages });
  const scores = [
    score("01", "alcohol", {
      pretest: on(95, "2026-10-26"), proposal: on(88, "2026-10-28"),
      data: on(85, "2026-11-02"), report: on(90, "2026-11-09"),
    }),
    score("02", "alcohol", { pretest: on(95, "2026-10-26"), proposal: on(80, "2026-10-28") }),
    score("03", "alcohol", {
      pretest: on(90, "2026-10-26"), proposal: on(92, "2026-10-28"), data: on(88, "2026-11-02"),
      report: on(91, "2026-11-09"), review: on(87, "2026-11-12"), oralExam: on(89, "2026-11-16"),
    }),
    score("01", "citric-acid", { pretest: on(78, "2026-11-10") }),
    score("05", "alcohol", { pretest: on(84, "2026-09-07") }),
  ];

  // materialId null = pelanggaran non-materi
  const point = (id, studentId, category, materialId, date, points, note) => ({
    id, studentId, category, materialId, date, points, note,
  });
  const violationPoints = [
    point("v1", "01", "Registration", null, "2026-10-19", 5, "Late to registration"),
    point("v2", "01", "Material", "alcohol", "2026-11-02", 10, "Missing safety goggles"),
    point("v3", "02", "Pre-test", null, "2026-10-26", 10, "Late to pre-test"),
    point("v4", "03", "Closing", null, "2026-11-02", 5, "Late to closing"),
    point("v5", "04", "Masteran", null, "2026-11-03", 5, "Late submission"),
    point("v6", "05", "Registration", null, "2026-09-01", 5, "Late to registration"),
  ];

  return { batches, students, scores, violationPoints };
}
