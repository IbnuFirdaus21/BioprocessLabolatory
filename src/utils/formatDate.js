// "2026-11-02" menjadi "02/11/26" (format DD/MM/YY sesuai SRS FR-17)
const formatter = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "2-digit",
  year: "2-digit",
  timeZone: "UTC",
});

export const formatDate = (isoDate) => formatter.format(new Date(isoDate));
