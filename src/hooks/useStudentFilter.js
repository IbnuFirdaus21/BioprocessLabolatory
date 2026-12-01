// Filter Batch, Hari, Kelompok, dan pencarian nama. Dipakai Scores dan Points.
import { useState } from "react";
import { matchName } from "../utils/matchName";

const DAY_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function useStudentFilter(data) {
  const [batchChoice, setBatchId] = useState("");
  const [day, setDayValue] = useState("");
  const [group, setGroup] = useState("");
  const [query, setQuery] = useState("");

  const batches = data?.batches ?? [];
  // Satu batch selalu terpilih karena nama kelompok berulang di tiap batch
  const batchId = batchChoice || batches[0]?.id || "";
  const inBatch = (data?.students ?? []).filter((s) => s.batchId === batchId);
  const inDay = inBatch.filter((s) => !day || s.day === day);

  const days = DAY_ORDER.filter((d) => inBatch.some((s) => s.day === d));
  const groups = [...new Set(inDay.map((s) => s.groupNumber))].sort((a, b) => a - b);

  const students = inDay
    .filter((s) => !group || s.groupNumber === Number(group))
    .filter((s) => matchName(s.name, query))
    .sort(
      (a, b) =>
        DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day) ||
        a.groupNumber - b.groupNumber ||
        a.name.localeCompare(b.name)
    );

  return {
    batches, days, groups, students, inBatch,
    batchId, day, group, query,
    setBatchId(value) {
      setBatchId(value);
      setDayValue("");
      setGroup("");
    },
    setDay(value) {
      setDayValue(value);
      setGroup("");
    },
    setGroup,
    setQuery,
  };
}
