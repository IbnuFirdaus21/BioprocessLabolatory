// CONTOH FIKTIF untuk pengembangan/demo. Jangan isi dengan data praktikan asli:
// repo ini publik dan riwayat git tidak ikut terhapus.
// Dibungkus fungsi agar tidak ikut masuk ke build produksi.
export function getResultSamples() {
  const students = [
    { id: "s1", name: "Sample Student A", batchId: "batch-1", groupName: "1-MONDAY" },
    { id: "s2", name: "Sample Student B", batchId: "batch-1", groupName: "1-MONDAY" },
    { id: "s3", name: "Sample Student C", batchId: "batch-1", groupName: "2-MONDAY" },
    { id: "s4", name: "Sample Student D", batchId: "batch-1", groupName: "2-MONDAY" },
  ];

  // null = belum dinilai
  const score = (studentId, pretest, proposal, data, report, review, oralExam) => ({
    studentId,
    materialId: "alcohol",
    stages: { pretest, proposal, data, report, review, oralExam },
  });
  const scores = [
    score("s1", 95, 88, 85, 90, null, null),
    score("s2", 95, 80, null, null, null, null),
    score("s3", 90, 92, 88, 91, 87, 89),
    score("s4", null, null, null, null, null, null),
  ];

  const point = (id, studentId, category, date, points, note) => ({
    id, studentId, category, date, points, note,
  });
  const violationPoints = [
    point("v1", "s1", "Registration", "2026-10-26", 5, "Late to registration"),
    point("v2", "s2", "Pre-test", "2026-10-27", 10, "Missing safety goggles"),
    point("v3", "s3", "Closing", "2026-11-02", 5, "Late to closing"),
    point("v4", "s3", "Masteran", "2026-11-03", 5, "Late submission"),
  ];

  return { students, scores, violationPoints };
}
