// Memuat semua item untuk CMS dan memuat ulang setelah ada perubahan
import { useCallback, useEffect, useState } from "react";
import { daftarSemuaPracticalNeed } from "../services/practicalNeedService";

export function useCmsPracticalNeed() {
  const [items, setItems] = useState([]);

  const reload = useCallback(() => daftarSemuaPracticalNeed().then(setItems), []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { items, reload };
}
