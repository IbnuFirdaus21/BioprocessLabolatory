// Sesi login DEMO. Hanya nama tampilan yang disimpan, tidak ada kata sandi atau token.
// Ini bukan keamanan. Login sungguhan harus dibuat di backend (FR-01, NFR-05).
const KEY = "cms-demo-session";
let memory = null;

export function readSession() {
  if (memory) return memory;
  for (const store of ["sessionStorage", "localStorage"]) {
    try {
      const raw = window[store].getItem(KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // penyimpanan diblokir: pakai memori saja
    }
  }
  return null;
}

export function writeSession(session, remember) {
  memory = session;
  clearStores();
  try {
    (remember ? window.localStorage : window.sessionStorage).setItem(KEY, JSON.stringify(session));
  } catch {
    // tidak apa-apa, sesi tetap hidup di memori
  }
}

function clearStores() {
  for (const store of ["sessionStorage", "localStorage"]) {
    try {
      window[store].removeItem(KEY);
    } catch {
      // abaikan
    }
  }
}

export function clearSession() {
  memory = null;
  clearStores();
}
