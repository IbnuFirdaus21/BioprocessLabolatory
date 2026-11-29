// Home links point to in-page section anchors.
// "dropdown" type items open a submenu on hover (desktop) or tap (mobile).
// Dropdown items are external links by default (open in new tab);
// set "internal: true" on an item to navigate inside the site instead.
export const navLinks = [
  { label: "Beranda", href: "/", type: "route" },
  {
    label: "Practical Needs",
    type: "dropdown",
    items: [
      { label: "Practical Schedules", href: "/practical-schedules", internal: true },
      { label: "Guidebook", href: "/guidebook", internal: true },
      { label: "Workbook", href: "/workbook", internal: true },
      { label: "Safety Induction", href: "/safety-induction", internal: true },
    ],
  },
  { label: "Material", href: "/material", type: "anchor" },
  {
    label: "Scores and Point",
    type: "dropdown",
    items: [
      { label: "Points", href: "https://docs.google.com/spreadsheets/d/1fHMW_kGht1mgdR_I050OAbVVdUI76iJxLzeT4NQ2JIc/edit?gid=390280799#gid=390280799" },
      { label: "Scores", href: "https://docs.google.com/spreadsheets/d/1SgkO2D4y1iJPIvtJiGJtODyA-Quq4yyLQ_JXYGc4n70/edit?gid=390280799#gid=390280799" },
    ],
  },
];
