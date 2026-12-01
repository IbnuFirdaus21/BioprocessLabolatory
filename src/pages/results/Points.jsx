import { useState } from "react";
import ResultLayout from "../../components/results/ResultLayout";
import PointTable from "../../components/results/PointTable";
import PointTotals from "../../components/results/PointTotals";
import SpreadsheetFallback from "../../components/results/SpreadsheetFallback";
import {
  daftarPoin,
  hitungTotalPoinIndividu,
  hitungTotalPoinKelompok,
} from "../../services/resultService";
import { useAsyncData } from "../../hooks/useAsyncData";
import { matchName } from "../../utils/matchName";
import { pointSpreadsheetUrl } from "../../data/resultSpreadsheets";

function Points() {
  const [query, setQuery] = useState("");
  const { data, failed } = useAsyncData(daftarPoin);
  const rows = data?.filter((row) => matchName(row.student.name, query)) ?? [];

  // Total kelompok dihitung dari SEMUA data, bukan hasil pencarian,
  // supaya mencari satu nama tidak mengecilkan total kelompoknya
  const shownGroups = new Set(rows.map((row) => `${row.student.batchId}/${row.student.groupName}`));
  const groupTotals = hitungTotalPoinKelompok(data ?? []).filter((g) => shownGroups.has(g.id));

  return (
    <ResultLayout
      description="Violation points recorded by the assistants. Totals are calculated automatically."
      query={query}
      onQueryChange={setQuery}
    >
      {failed && <p>Could not load the points.</p>}
      {data?.length === 0 && <SpreadsheetFallback label="Points" href={pointSpreadsheetUrl} />}
      {data?.length > 0 && rows.length === 0 && <p role="status">No record matches that name.</p>}
      {rows.length > 0 && (
        <>
          <PointTable rows={rows} />
          <PointTotals individual={hitungTotalPoinIndividu(rows)} group={groupTotals} />
        </>
      )}
    </ResultLayout>
  );
}

export default Points;
