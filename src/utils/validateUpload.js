// Pemeriksaan di sisi admin. Backend TETAP wajib memeriksa ulang (SRS NFR-07).
export async function validatePdf(file) {
  if (!file) return "Choose a PDF file.";
  const looksPdf = file.name.toLowerCase().endsWith(".pdf") && (await file.slice(0, 5).text()) === "%PDF-";
  return looksPdf ? "" : "This is not a valid PDF file.";
}

export function validateYouTube(url) {
  const pattern = /^https?:\/\/((www\.|m\.)?youtube\.com\/(watch\?v=|embed\/)|youtu\.be\/)[\w-]{6,}/;
  return pattern.test(url.trim()) ? "" : "Paste a valid YouTube link.";
}

export function formatSize(bytes) {
  if (!bytes) return "";
  return bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
