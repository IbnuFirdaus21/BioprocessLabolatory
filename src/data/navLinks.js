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
      { label: "Points", href: "/points", internal: true },
      { label: "Scores", href: "/scores", internal: true },
    ],
  },
];
