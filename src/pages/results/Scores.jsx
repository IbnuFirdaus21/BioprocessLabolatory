import { useState } from "react";
import ResultLayout from "../../components/results/ResultLayout";
import StudentFilters from "../../components/results/StudentFilters";
import FilterSelect from "../../components/results/FilterSelect";
import ScoreTable from "../../components/results/ScoreTable";
import SpreadsheetFallback from "../../components/results/SpreadsheetFallback";
import { daftarNilai, daftarPraktikan } from "../../services/resultService";
import { useAsyncData } from "../../hooks/useAsyncData";
import { useStudentFilter } from "../../hooks/useStudentFilter";
import { materialItems } from "../../data/materialItems";
import { scoreSpreadsheetUrl } from "../../data/resultSpreadsheets";

function Scores() {
  const [materialId, setMaterialId] = useState(materialItems[0].id);
  const people = useAsyncData(daftarPraktikan);
  const scores = useAsyncData(daftarNilai, materialId);
  const filter = useStudentFilter(people.data);
  const ready = people.data && scores.data;
  const published = people.data?.students.length > 0;

  return (
    <ResultLayout
      description="Scores for each practicum stage. Scores range from 0 to 100."
      query={filter.query}
      onQueryChange={filter.setQuery}
    >
      {(people.failed || scores.failed) && <p>Could not load the scores.</p>}
      {people.data && !published && <SpreadsheetFallback label="Scores" href={scoreSpreadsheetUrl} />}
      {ready && published && (
        <>
          <StudentFilters filter={filter}>
            <FilterSelect label="Material" value={materialId} onChange={setMaterialId}>
              {materialItems.map((m) => (
                <option key={m.id} value={m.id}>Module {m.number} - {m.name}</option>
              ))}
            </FilterSelect>
          </StudentFilters>
          {filter.students.length > 0 ? (
            <ScoreTable
              students={filter.students}
              scores={scores.data.filter((row) => row.materialId === materialId)}
            />
          ) : (
            <p role="status">No student matches these filters.</p>
          )}
        </>
      )}
    </ResultLayout>
  );
}

export default Scores;
