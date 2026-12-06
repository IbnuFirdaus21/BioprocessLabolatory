// CONTOH FIKTIF untuk pengembangan/demo CMS. Jangan isi dengan data asli: repo ini publik.
// Dibungkus fungsi agar tidak ikut masuk ke build produksi.
import whatsHotPhoto from "../assets/images/whatshot.png";

const minutesAgo = (minutes) => new Date(Date.now() - minutes * 60000).toISOString();
const daysAgo = (days, hour = 9, minute = 0) => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
};

export function getCmsSamples() {
  const materialAssistants = [
    { name: "Sample Assistant A", contactType: "line", contactValue: "sample.a" },
    { name: "Sample Assistant B", contactType: "whatsapp", contactValue: "081200000000" },
  ];

  const logs = [
    { id: "l1", at: daysAgo(0, 8, 41), assistant: "Sample Assistant A", mode: "login", description: "Signed in to the CMS (Chrome, macOS)", detail: null },
    { id: "l2", at: daysAgo(0, 8, 44), assistant: "Sample Assistant A", mode: "update", description: 'Edited material "Alcohol" (video link)', detail: { target: "Material › Alcohol", field: "Video link", before: "https://www.youtube.com/watch?v=old0000", after: "https://www.youtube.com/watch?v=new0000", openPath: "/admin/material" } },
    { id: "l3", at: daysAgo(1, 10, 52), assistant: "Sample Assistant A", mode: "publish", description: "Published file Batch1_Schedule.pdf", detail: { target: "Practical Needs › Schedules", field: "Status", before: "Draft", after: "Published", openPath: "/admin/practical-needs" } },
    { id: "l4", at: daysAgo(1, 19, 15), assistant: "Sample Assistant B", mode: "create", description: 'Added announcement "Lab safety reminder"', detail: { target: "Page Editor › Announcement", field: "Announcement", before: "-", after: "Lab safety reminder", openPath: "/admin/page-editor" } },
    { id: "l5", at: daysAgo(2, 19, 2), assistant: "Sample Assistant B", mode: "login", description: "Signed in to the CMS (Safari, macOS)", detail: null },
    { id: "l6", at: daysAgo(3, 16, 30), assistant: "Sample Assistant A", mode: "delete", description: "Deleted file Workbook_old.pdf", detail: { target: "Practical Needs › Workbook", field: "File", before: "Workbook_old.pdf", after: "-", openPath: "/admin/practical-needs" } },
    { id: "l7", at: daysAgo(4, 15, 12), assistant: "Sample Assistant A", mode: "update", description: "Updated the hero photo in Page Editor", detail: { target: "Page Editor › Hero", field: "Background photo", before: "old.jpg", after: "new.jpg", openPath: "/admin/page-editor" } },
    { id: "l8", at: daysAgo(5, 10, 5), assistant: "Sample Assistant B", mode: "update", description: "Changed Pre-test score for Sample Student A", detail: { target: "Scores › Alcohol", field: "Pre-test", before: "80", after: "95", openPath: "/admin/scores" } },
    { id: "l9", at: daysAgo(6, 9, 21), assistant: "Sample Assistant B", mode: "logout", description: "Signed out of the CMS", detail: null },
    { id: "l10", at: daysAgo(40, 8, 56), assistant: "Sample Assistant A", mode: "login", description: "Signed in to the CMS (Chrome, Windows)", detail: null },
  ];

  const notifications = [
    { id: "n1", title: "New message from a student", body: "Sample Student A asked about the fermentation time for Tempeh.", at: minutesAgo(12), read: false },
    { id: "n2", title: "File published: Batch1_Schedule.pdf", body: "Published by Sample Assistant B in Practical Needs › Schedules.", at: minutesAgo(120), read: false },
    { id: "n3", title: "New sign-in to your CMS account", body: "Chrome, macOS, Semarang.", at: minutesAgo(60 * 24), read: false },
    { id: "n4", title: "Weekly summary", body: "14 updates, 3 published files and 5 student messages.", at: minutesAgo(60 * 24 * 3), read: true },
    { id: "n5", title: "File unpublished: Workbook_Batch2.pdf", body: "Set back to Draft in Practical Needs › Workbook.", at: minutesAgo(60 * 24 * 4), read: true },
  ];

  const announcements = [
    { id: "a1", title: "Practicum starts next Monday", description: "Bring your lab coat and guidebook.", photoUrl: whatsHotPhoto, photoName: "practicum-start.jpg", status: "draft" },
    { id: "a2", title: "Lab safety reminder", description: "Read the safety induction before your first session.", photoUrl: whatsHotPhoto, photoName: "lab-safety.jpg", status: "published" },
  ];

  const sessions = [
    { id: "s1", device: "Chrome · macOS", place: "Semarang · 203.0.113.10", current: true },
    { id: "s2", device: "Safari · iPhone", place: "Semarang · 2 days ago", current: false },
  ];

  return { materialAssistants, logs, notifications, announcements, sessions };
}
