// Memuat semua material untuk CMS dan memuat ulang setelah ada perubahan
import { useCallback, useEffect, useState } from "react";
import { daftarSemuaMateri } from "../services/materialAdminService";

export function useCmsMaterials() {
  const [materials, setMaterials] = useState(undefined);
  const reload = useCallback(() => daftarSemuaMateri().then(setMaterials), []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { materials, reload };
}
