// Ekspor dan impor nilai dalam CSV. Impor mencocokkan baris dengan NIM.
import { SCORE_STAGES } from "../data/scoreStages";
import { parseCsv, toCsv } from "./csv";
import { groupName } from "./studentGroup";

export function buildScoreSheet(students, scores) {
  const header = ["nim", "name", "group", ...SCORE_STAGES.map(([, label]) => label)];
  const rows = students.map((student) => {
    const stages = scores.find((row) => row.studentId === student.id)?.stages ?? {};
    return [student.nim, student.name, groupName(student), ...SCORE_STAGES.map(([key]) => stages[key]?.value ?? "")];
  });
  return toCsv([header, ...rows]);
}

// Mengembalikan { updates: [{ student, stage, value }], skipped: jumlah baris/sel dilewati }
export function readScoreSheet(text, students) {
  const [header, ...rows] = parseCsv(text);
  if (!header) return { updates: [], skipped: 0, error: "The file is empty." };

  const names = header.map((h) => h.trim().toLowerCase());
  const nimColumn = names.indexOf("nim");
  if (nimColumn < 0) return { updates: [], skipped: 0, error: "The first row must include a “nim” column." };

  const stageColumns = SCORE_STAGES.map(([key, label]) => [key, names.findIndex((n) => n === key.toLowerCase() || n === label.toLowerCase())]).filter(([, i]) => i >= 0);
  if (stageColumns.length === 0) return { updates: [], skipped: 0, error: "No score columns found (Pre-test, Proposal, …)." };

  const updates = [];
  let skipped = 0;
  for (const row of rows) {
    const student = students.find((s) => s.nim === row[nimColumn]?.trim());
    if (!student) {
      skipped++;
      continue;
    }
    for (const [stage, index] of stageColumns) {
      const text = row[index]?.trim() ?? "";
      if (text === "") continue;
      const value = Number(text);
      if (Number.isFinite(value) && value >= 0 && value <= 100) updates.push({ student, stage, value });
      else skipped++;
    }
  }
  return { updates, skipped, error: "" };
}
