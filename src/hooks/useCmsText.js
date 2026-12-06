// Mengambil teks CMS sesuai bahasa yang dipilih di Settings
import { cmsStrings } from "../data/cmsStrings";
import { useCmsLanguage } from "../services/settingsService";

export function useCmsText() {
  const language = useCmsLanguage();
  return (key) => cmsStrings[language][key] ?? cmsStrings.en[key] ?? key;
}
