// CONTOH untuk pengembangan saja. Hanya dipakai saat `npm run dev`, tidak tampil di situs produksi.
// Isi asli dibuat dan diterbitkan admin lewat CMS.
const q = (id, question, options, answerIndex, explanation) => ({
  id,
  question: `[SAMPLE] ${question}`,
  options: options.map((text, i) => ({ id: "ABCD"[i], text })),
  answerId: "ABCD"[answerIndex],
  explanation,
});

// Dibungkus fungsi agar tidak ikut masuk ke build produksi
export function getSamples() {
  const sampleAssistant = { name: "Sample Assistant", contactType: "line", contactValue: "sample.id" };

  const sampleSummaries = {
    alcohol:
      "[SAMPLE] Alcoholic fermentation is a process in which yeast converts sugars such as glucose into ethanol and carbon dioxide.",
  };

  const sampleQuestions = {
    alcohol: [
      q("q1", "Besides ethanol, which gas is released during alcoholic fermentation?",
        ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], 2,
        "Yeast converts sugar into ethanol and carbon dioxide."),
      q("q2", "Which microorganism is commonly used for alcoholic fermentation?",
        ["Saccharomyces cerevisiae", "Rhizopus oligosporus", "Acetobacter xylinum", "Escherichia coli"], 0,
        "Saccharomyces cerevisiae is the common fermentation yeast."),
      q("q3", "What is the chemical formula of ethanol?",
        ["CH4O", "C2H5OH", "C6H12O6", "C2H4O2"], 1,
        "Ethanol is C2H5OH."),
    ],
  };

  return { sampleAssistant, sampleSummaries, sampleQuestions };
}
