// Login CMS. INI HANYA DEMO: menerima akun apa saja dengan kata sandi minimal 8 karakter.
// Tidak ada keamanan di sini. Backend nanti wajib memeriksa kata sandi (bcrypt), membuat token,
// dan memeriksa hak akses di SETIAP permintaan (SRS FR-01 sampai FR-04, NFR-05).
import { catatLog } from "./logService";
import { clearSession, readSession, writeSession } from "../utils/cmsSession";

const DEMO_CODE = "123456";
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function nameFrom(identifier) {
  const base = identifier.split("@")[0].replace(/[._-]+/g, " ").trim();
  return base.replace(/\b\w/g, (c) => c.toUpperCase()) || "Assistant";
}

export const sesiAktif = readSession;

export async function masuk({ identifier, password, remember }) {
  await wait(400);
  if (!identifier.trim() || password.length < 8) {
    throw new Error("Wrong email/username or password.");
  }
  const email = identifier.includes("@") ? identifier.trim() : "";
  writeSession({ name: nameFrom(identifier), email, phone: "", role: "Lab Assistant" }, remember);
  catatLog({ mode: "login", description: "Signed in to the CMS" });
}

export async function keluar() {
  catatLog({ mode: "logout", description: "Signed out of the CMS" });
  clearSession();
}

export function ubahProfil(changes) {
  const current = readSession();
  if (current) writeSession({ ...current, ...changes }, false);
}

// Lupa kata sandi: tiga langkah, semuanya tiruan.
export async function kirimKodeReset(email) {
  await wait(400);
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) throw new Error("Enter a valid email address.");
}

export async function verifikasiKodeReset(code) {
  await wait(300);
  if (code !== DEMO_CODE) throw new Error("The code is not correct.");
}

export async function aturKataSandiBaru() {
  await wait(400);
}

export const DEMO_RESET_CODE = DEMO_CODE;
