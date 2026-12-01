import { useState } from "react";
import ResultLayout from "../../components/results/ResultLayout";
import ScoreTable from "../../components/results/ScoreTable";
import SpreadsheetFallback from "../../components/results/SpreadsheetFallback";
import { daftarNilai } from "../../services/resultService";
import { useAsyncData } from "../../hooks/useAsyncData";
import { matchName } from "../../utils/matchName";
import { scoreSpreadsheetUrl } from "../../data/resultSpreadsheets";

function Scores() {
  const [query, setQuery] = useState("");
  const { data, failed } = useAsyncData(daftarNilai);
  const rows = data?.filter((row) => matchName(row.student.name, query)) ?? [];

  return (
    <ResultLayout
      description="Scores for each practicum stage. Scores range from 0 to 100."
      query={query}
      onQueryChange={setQuery}
    >
      {failed && <p>Could not load the scores.</p>}
      {data?.length === 0 && <SpreadsheetFallback label="Scores" href={scoreSpreadsheetUrl} />}
      {data?.length > 0 && rows.length > 0 && <ScoreTable rows={rows} />}
      {data?.length > 0 && rows.length === 0 && <p role="status">No student matches that name.</p>}
    </ResultLayout>
  );
}

export default Scores;
