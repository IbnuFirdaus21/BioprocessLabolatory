import { useCallback, useEffect, useState } from "react";
import { daftarKontenAi } from "../services/aiContentService";

export function useCmsAiItems() {
  const [items, setItems] = useState(undefined);
  const reload = useCallback(() => daftarKontenAi().then(setItems), []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { items, reload };
}
