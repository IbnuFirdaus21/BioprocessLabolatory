// Mengambil daftar dokumen satu kategori dan menyimpan batch yang sedang dipilih.
import { useEffect, useState } from "react";
import { daftarPracticalNeed } from "../services/practicalNeedService";

export function usePracticalNeed(category) {
  const [items, setItems] = useState(null);
  const [failed, setFailed] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    let active = true;
    daftarPracticalNeed(category)
      .then((data) => active && setItems(data))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, [category]);

  const selected = items?.find((item) => item.id === selectedId) ?? items?.[0];

  return { items, failed, selected, setSelectedId };
}
