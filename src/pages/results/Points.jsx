import ResultLayout from "../../components/results/ResultLayout";
import StudentFilters from "../../components/results/StudentFilters";
import PointTable from "../../components/results/PointTable";
import GroupTotals from "../../components/results/GroupTotals";
import SpreadsheetFallback from "../../components/results/SpreadsheetFallback";
import {
  daftarPoin,
  daftarPraktikan,
  hitungTotalPoinKelompok,
} from "../../services/resultService";
import { useAsyncData } from "../../hooks/useAsyncData";
import { useStudentFilter } from "../../hooks/useStudentFilter";
import { groupName } from "../../utils/studentGroup";
import { pointSpreadsheetUrl } from "../../data/resultSpreadsheets";

function Points() {
  const people = useAsyncData(daftarPraktikan);
  const points = useAsyncData(daftarPoin);
  const filter = useStudentFilter(people.data);
  const ready = people.data && points.data;
  const published = people.data?.students.length > 0;
  const violations = points.data ?? [];

  const students = filter.students.filter((s) => violations.some((v) => v.studentId === s.id));

  const groupTotals = [...new Set(students.map(groupName))].map((label) => ({
    label,
    total: hitungTotalPoinKelompok(violations, filter.everyone.filter((s) => groupName(s) === label)),
  }));

  return (
    <ResultLayout
      description="Violation points recorded by the assistants. Totals are calculated automatically."
      query={filter.query}
      onQueryChange={filter.setQuery}
    >
      {(people.failed || points.failed) && <p>Could not load the points.</p>}
      {people.data && !published && <SpreadsheetFallback label="Points" href={pointSpreadsheetUrl} />}
      {ready && published && (
        <>
          <StudentFilters filter={filter} />
          {students.length > 0 ? (
            <>
              <PointTable students={students} violations={violations} />
              <GroupTotals items={groupTotals} />
            </>
          ) : (
            <p role="status">No violation record matches these filters.</p>
          )}
        </>
      )}
    </ResultLayout>
  );
}

export default Points;
