// DATA SEMENTARA, penggantinya nanti adalah respons API dari CMS. Nama field belum final.
// assistant.contactType: "whatsapp" (contactValue = nomor, mis. "0812...") atau "line" (contactValue = LINE ID).
// fileUrl masih link Drive sampai CMS tersedia.

const VIDEO = "https://www.youtube.com/watch?v=xsw1ESdrdaM"; // TODO: ganti dengan video asli tiap materi
const drive = (id) => `https://drive.google.com/uc?export=download&id=${id}`;

const material = (number, id, name, description, driveId) => ({
  id,
  number,
  name,
  description,
  videoUrl: driveId ? VIDEO : "",
  fileUrl: driveId ? drive(driveId) : "",
  assistant: { name: "", contactType: "", contactValue: "" },
});

export const materialItems = [
  material(1, "alcohol", "Alcohol",
    "General overview of alcohol and its benefits, why the raw material is chosen for ethanol, and why the alcohol practicum matters.",
    "1TfFR9vLjc8tZs00A3qYWwtRH9yPw5L9Y"),
  material(2, "citric-acid", "Citric Acid",
    "General overview of citric acid, Aspergillus niger, and the benefits of citric acid in industry.",
    "14RwVEs55du0DfYwoy0CjRoLk9eTtFpyF"),
  material(3, "acetic-acid", "Acetic Acid",
    "General overview of acetic acid, the various production processes, and the reasons for choosing the raw materials.",
    "1eehaNdWN4GL9HX3Vtxv0d7Odaz2_mN0A"),
  material(4, "enzyme-isolation", "Enzyme Isolation",
    "General overview of enzymes and enzyme isolation, industries that use cellulase enzymes, enzymes produced by Aspergillus niger through solid-state fermentation, and substrates.",
    "1wyOoeALbHyjZqg30-H41N-XmZLHd8wWp"),
  material(5, "tempeh", "Tempeh",
    "General overview of tempeh, its benefits, and common types of tempeh.",
    "1J8V_aOXKdsXcc7IB0ndW2ObvLKDLlrLy"),
  material(6, "lactic-acid-bacteria", "Lactic Acid Bacteria",
    "Overview of the concept of fermentation, the definition of Lactic Acid Bacteria (LAB), and the benefits of LAB in application contexts.",
    "1aTQmQaD6idWR_tUpfmmQbUsDegi6LnMH"),
  material(7, "water-testing", "Water Testing & Aseptic Transfer",
    "General overview, importance, and benefits of water testing. Causes of water pollution.",
    "1eSZlmmofppCMjMJ9TPMGXsr9TS2a1Z07"),
  material(8, "oil", "Oil",
    "Overview of the coconut tree and its benefits. Overview of Virgin Coconut Oil: its content, quality standards, and benefits. The methods used in the Virgin Coconut Oil production process.",
    "1XBLKwzhlfXjHuhBimK4aBNC0Q2bc9v_w"),
  material(9, "bacterial-cellulose", "Bacterial Cellulose",
    "General overview of bacterial cellulose, cellulose-producing bacteria (e.g. Acetobacter xylinum), and the process of cellulose formation through fermentation.",
    "1Rx8aHmGTD3Pr2TzfS_cb_ce-U5pcuH6O"),
  material(10, "chemistry", "Chemistry", "", ""),
];
