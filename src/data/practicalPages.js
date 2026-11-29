// Teks tiap halaman. legacyFolderUrl hanya sementara, hapus setelah semua PDF tersedia.
const SCHEDULE_FOLDER = "https://drive.google.com/drive/folders/1UnDNmwSa5_DTrNJletuIkxcraOje5uPL?usp=drive_link";

export const practicalPages = {
  schedules: {
    title: "Practical Schedules",
    description: "The latest practical schedule for your batch. The PDF opens directly on this page.",
    legacyFolderUrl: SCHEDULE_FOLDER,
    showScheduleTabs: true,
  },
  teams: {
    title: "Practical Schedules",
    description: "The practical teams for your batch. The PDF opens directly on this page.",
    legacyFolderUrl: SCHEDULE_FOLDER,
    showScheduleTabs: true,
  },
  guidebook: {
    title: "Guidebook",
    description: "The latest guidebook for your batch. The PDF opens directly on this page, and you can download it too.",
    legacyFolderUrl: "https://drive.google.com/drive/folders/19fFd7a_8MiaS6ZM6zOEWvAxe5vbQrT3A?usp=drive_link",
  },
  workbook: {
    title: "Workbook",
    description: "The latest workbook for your batch. The PDF opens directly on this page, and you can download it too.",
    legacyFolderUrl: "https://drive.google.com/drive/folders/16C9j7YNM0x4o7MjDEDBnGmjAsc5Zss2c?usp=drive_link",
  },
};
