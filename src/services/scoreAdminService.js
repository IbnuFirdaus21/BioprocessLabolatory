// Input nilai untuk CMS (FR-17). Membungkus resultService agar setiap perubahan tercatat di log.
import { ubahNilai } from "./resultService";
import { catatLog } from "./logService";
import { SCORE_STAGES } from "../data/scoreStages";

const stageLabel = (key) => SCORE_STAGES.find(([k]) => k === key)[1];

// value null = hapus nilai. students = [{ id, name }]
export async function terapkanNilai({ material, students, stage, value }) {
  await ubahNilai(material.id, students.map((s) => s.id), stage, value);
  const who = students.length === 1 ? students[0].name : `${students.length} students`;
  catatLog({
    mode: "update",
    description:
      value === null
        ? `Cleared ${stageLabel(stage)} score for ${who}`
        : `Set ${stageLabel(stage)} score to ${value} for ${who}`,
    detail: {
      target: `Scores › ${material.name}`,
      field: stageLabel(stage),
      before: "-",
      after: value === null ? "-" : String(value),
      openPath: "/admin/scores",
    },
  });
}

export function nilaiValid(text) {
  const number = Number(text);
  return text.trim() !== "" && Number.isFinite(number) && number >= 0 && number <= 100;
}
