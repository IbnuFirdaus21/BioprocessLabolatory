// Isi halaman Help & Support. Teks panduan masih ringkas dan perlu dilengkapi tim.
export const helpContact = {
  email: "admin@bioprocess-lab.example",
  line: "@bioprocess.admin",
  hours: "Mon–Fri, 08:00–16:00",
};

export const helpGuides = [
  { id: "materials", icon: "book", title: "Materials", summary: "Add, edit and publish learning materials with PDF and video.",
    steps: ["Open Material and choose + Add material.", "Add the PDF, YouTube link, assistant name and contact.", "Set the status to Published and save."] },
  { id: "practical", icon: "upload", title: "Practical Needs files", summary: "Upload schedules, teams, guidebooks and workbooks.",
    steps: ["Open Practical Needs and choose Upload file.", "Pick the category, then choose the PDF.", "Publish it. Only one file per category is shown to students. When a new batch starts, replace the file."] },
  { id: "page", icon: "pencil-square", title: "Page Editor", summary: "Change the text and photos shown on the homepage.",
    steps: ["Open Page Editor and choose a section tab.", "Edit the text or choose a new JPG/PNG photo (max 5 MB).", "Press the Save button of that card."] },
  { id: "scores", icon: "bar-chart-line", title: "Scores and Points", summary: "Enter scores and record violation points.",
    steps: ["Open Scores and Points and pick the material.", "Scores tab: check students, enter one score and press Apply, or turn off Fill batch to type per cell. Scores must be between 0 and 100.", "Violation points tab: check the students, choose a category, points and date, then record."] },
  { id: "log", icon: "clock-history", title: "Activity log", summary: "See who changed what, and when.",
    steps: ["Open Log and choose a date range.", "Filter by assistant or mode.", "Select View to see the before and after values."] },
  { id: "account", icon: "person-circle", title: "Account and login", summary: "Sign in, reset your password and manage your account.",
    steps: ["Use Forgot password on the login page if you cannot sign in.", "Change your password in Settings › Security.", "Log out of other devices in Settings › Active sessions."] },
];

export const helpFaq = [
  { q: "How do I add a new material?", a: "Open Material, choose + Add material, fill in the PDF, video link and assistant details, then select Save material. The material appears on the public Material page once it is published." },
  { q: "Why can’t students see my file?", a: "Only files with the status Published are shown. Check the status in the file’s edit panel. Only one file per category can be published at a time." },
  { q: "How do I replace a PDF?", a: "Open the item, choose Replace, and pick the new PDF. Save the changes." },
  { q: "Can I undo a deleted item?", a: "No. Deleting is permanent, so the CMS asks you to confirm first. Use Draft if you only want to hide something." },
  { q: "Who can see the activity log?", a: "Assistants who have access to the Log page. Access is set per assistant by the Super Admin." },
];
