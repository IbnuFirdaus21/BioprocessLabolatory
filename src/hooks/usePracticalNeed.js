// Mengambil dokumen yang terbit untuk satu kategori. Hanya ada satu per kategori.
import { useEffect, useState } from "react";
import { daftarPracticalNeed } from "../services/practicalNeedService";

export function usePracticalNeed(category) {
  const [items, setItems] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    daftarPracticalNeed(category)
      .then((data) => active && setItems(data))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, [category]);

  return { items, failed, selected: items?.[0] };
}
