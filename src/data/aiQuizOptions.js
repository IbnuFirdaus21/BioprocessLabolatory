// Pilihan jumlah soal saat membuat kuis. Batas 20 adalah asumsi, belum ada di SRS.
export const QUIZ_COUNTS = [3, 5, 10, 15, 20];
export const DEFAULT_QUIZ_COUNT = 5;
export const AI_TYPES = [
  ["summary", "Summary"],
  ["quiz", "Practice quiz"],
];
export const aiTypeLabel = (type) => AI_TYPES.find(([id]) => id === type)[1];
