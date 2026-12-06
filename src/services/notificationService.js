// Notifikasi CMS. Nama fungsi belum ada di RTM. SEMENTARA: hanya contoh di memori.
import { getCmsSamples } from "../data/cmsSamples";

const showSamples = import.meta.env.DEV || import.meta.env.VITE_SHOW_SAMPLES === "true";
let items = showSamples ? getCmsSamples().notifications : [];

export async function daftarNotifikasi() {
  return [...items];
}

export async function tandaiDibaca(id) {
  items = items.map((item) => (item.id === id ? { ...item, read: true } : item));
}

export async function tandaiSemuaDibaca() {
  items = items.map((item) => ({ ...item, read: true }));
}
