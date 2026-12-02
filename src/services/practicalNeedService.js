// Satu-satunya tempat data Practical Needs dibaca dan diubah (praktikan dan admin).
// Nama daftar/buat/ubah/hapusPracticalNeed mengikuti RTM; daftarSemuaPracticalNeed belum ada di RTM.
// SEMENTARA: perubahan hanya hidup di memori browser dan hilang saat halaman dimuat ulang.
// Saat API sudah ada, cukup ganti isi fungsi-fungsi ini.
import { practicalNeedItems } from "../data/practicalNeedItems";

let items = practicalNeedItems.map((item) => ({ ...item }));
let nextId = 1;

const now = () => new Date().toISOString();
const log = (item, action) => [{ action, at: now() }, ...item.history];

const sameSlot = (a, b) => a.category === b.category && a.batch === b.batch;

// Hanya boleh ada satu item terbit per kategori+batch, yang lama dikembalikan ke draft
function demoteOthers(published) {
  items = items.map((item) =>
    item.id !== published.id && item.status === "published" && sameSlot(item, published)
      ? { ...item, status: "draft", updatedAt: now(), history: log(item, "Moved to draft (replaced)") }
      : item
  );
}

// Untuk praktikan: hanya yang terbit
export async function daftarPracticalNeed(category) {
  return items
    .filter((item) => item.category === category && item.status === "published")
    .sort((a, b) => (a.batch ?? 0) - (b.batch ?? 0));
}

// Untuk admin: semua, termasuk draft
export async function daftarSemuaPracticalNeed() {
  return [...items];
}

export async function buatPracticalNeed(data) {
  const created = {
    description: "",
    fileName: "",
    fileUrl: "",
    videoUrl: "",
    size: null,
    ...data,
    id: `item-${nextId++}`,
    updatedAt: now(),
    history: [{ action: "Created", at: now() }],
  };
  items = [...items, created];
  if (created.status === "published") demoteOthers(created);
  return created;
}

export async function ubahPracticalNeed(id, changes, action) {
  const current = items.find((item) => item.id === id);
  if (!current) throw new Error("Item not found");
  const updated = { ...current, ...changes, updatedAt: now(), history: log(current, action) };
  if (changes.fileUrl && current.fileUrl.startsWith("blob:")) URL.revokeObjectURL(current.fileUrl);
  items = items.map((item) => (item.id === id ? updated : item));
  if (updated.status === "published") demoteOthers(updated);
  return updated;
}

export async function hapusPracticalNeed(id) {
  const current = items.find((item) => item.id === id);
  if (current?.fileUrl.startsWith("blob:")) URL.revokeObjectURL(current.fileUrl);
  items = items.filter((item) => item.id !== id);
}
