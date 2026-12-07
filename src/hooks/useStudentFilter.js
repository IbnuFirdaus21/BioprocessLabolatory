// Filter Hari, Kelompok, dan pencarian nama. Dipakai Scores dan Points.
import { useState } from "react";
import { matchName } from "../utils/matchName";

const DAY_ORDER = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function useStudentFilter(data) {
  const [day, setDayValue] = useState("");
  const [group, setGroup] = useState("");
  const [query, setQuery] = useState("");

  // Sistem hanya menyimpan praktikan batch yang sedang berjalan
  const everyone = data?.students ?? [];
  const inDay = everyone.filter((s) => !day || s.day === day);

  const days = DAY_ORDER.filter((d) => everyone.some((s) => s.day === d));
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
    days, groups, students, everyone,
    day, group, query,
    setDay(value) {
      setDayValue(value);
      setGroup("");
    },
    setGroup,
    setQuery,
  };
}
