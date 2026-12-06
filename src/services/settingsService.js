// Pengaturan akun asisten: bahasa, notifikasi, perangkat aktif. Nama fungsi belum ada di RTM.
// SEMENTARA: hidup di memori browser.
import { useSyncExternalStore } from "react";
import { getCmsSamples } from "../data/cmsSamples";

const showSamples = import.meta.env.DEV || import.meta.env.VITE_SHOW_SAMPLES === "true";

let language = "en";
const listeners = new Set();
const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

// Hook agar menu dan halaman Pengaturan ikut berganti bahasa
export const useCmsLanguage = () => useSyncExternalStore(subscribe, () => language);

export function setCmsLanguage(next) {
  language = next;
  listeners.forEach((listener) => listener());
}

let notificationPrefs = { messages: true, files: true, weekly: false, security: true };
export async function ambilPrefNotifikasi() {
  return notificationPrefs;
}
export async function simpanPrefNotifikasi(next) {
  notificationPrefs = next;
}

let sessions = showSamples ? getCmsSamples().sessions : [];
export async function daftarPerangkat() {
  return sessions;
}
export async function keluarkanPerangkat(id) {
  sessions = sessions.filter((item) => item.id !== id);
}
export async function keluarkanSemuaLain() {
  sessions = sessions.filter((item) => item.current);
}
