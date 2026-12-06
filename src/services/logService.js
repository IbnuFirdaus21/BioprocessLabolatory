// Catatan aktivitas asisten di CMS. Nama fungsi belum ada di RTM.
// SEMENTARA: hidup di memori browser. Di backend, log HARUS ditulis oleh server, bukan oleh browser.
import { getCmsSamples } from "../data/cmsSamples";
import { readSession } from "../utils/cmsSession";

const showSamples = import.meta.env.DEV || import.meta.env.VITE_SHOW_SAMPLES === "true";
let logs = showSamples ? getCmsSamples().logs : [];
let nextId = 1;

export async function daftarLog() {
  return [...logs].sort((a, b) => b.at.localeCompare(a.at));
}

// mode: login | logout | create | update | publish | delete
export function catatLog({ mode, description, detail = null, assistant }) {
  logs = [
    {
      id: `new-${nextId++}`,
      at: new Date().toISOString(),
      assistant: assistant ?? readSession()?.name ?? "Unknown",
      mode,
      description,
      detail,
    },
    ...logs,
  ];
}
