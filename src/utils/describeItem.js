// Teks yang tampil untuk sebuah item di CMS
import { findCategory } from "../data/practicalCategories";
import { formatSize } from "./validateUpload";

export const itemName = (item) =>
  findCategory(item.category).isVideo ? `${findCategory(item.category).label} video` : item.fileName;

export function itemInfo(item) {
  if (findCategory(item.category).isVideo) return "YouTube link";
  if (!item.fileUrl) return "PDF · no file yet";
  return ["PDF", formatSize(item.size)].filter(Boolean).join(" · ");
}
