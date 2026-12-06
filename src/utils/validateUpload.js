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

// Foto untuk Page Editor: JPG/PNG, maksimal 5 MB. Diperiksa dari isi file, bukan hanya nama.
export async function validateImage(file) {
  if (!file) return "Choose an image.";
  if (file.size > 5 * 1024 * 1024) return "The image is larger than 5 MB.";
  const head = new Uint8Array(await file.slice(0, 4).arrayBuffer());
  const jpg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
  const png = head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
  return jpg || png ? "" : "Only JPG or PNG images are allowed.";
}

export function validatePassword(password) {
  if (password.length < 8) return "Use at least 8 characters.";
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) return "Use letters and numbers.";
  return "";
}
