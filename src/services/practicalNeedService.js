// Satu-satunya tempat halaman mengambil data Practical Needs.
// Saat API sudah ada, cukup ganti isi fungsi ini (mis. dengan fetch). Halaman tidak perlu diubah.
import { practicalNeedItems } from "../data/practicalNeedItems";

export async function daftarPracticalNeed(category) {
  return practicalNeedItems.filter(
    (item) => item.category === category && item.status === "published"
  );
}
