// Isi beranda yang diedit di Page Editor. Nama fungsi belum ada di RTM.
// SEMENTARA: hidup di memori browser. Beranda praktikan belum membaca perubahan ini.
import { hero, whatsHot, getToKnowUs } from "../data/content";
import { getCmsSamples } from "../data/cmsSamples";
import heroBackground from "../assets/images/BGbio.jpeg";
import announcementPhoto from "../assets/images/whatshot.png";
import { catatLog } from "./logService";

const showSamples = import.meta.env.DEV || import.meta.env.VITE_SHOW_SAMPLES === "true";
const galleryFiles = import.meta.glob("../assets/images/gallery/*.png", { eager: true, import: "default" });

const [para1, para2 = ""] = getToKnowUs.description.split(/\n\s*\n/).map((p) => p.trim());

let page = {
  hero: {
    backgroundUrl: heroBackground,
    eyebrow: "Bioprocess Laboratory",
    title: hero.title,
    description: hero.description,
    buttonLabel: hero.ctaLabel,
  },
  announcement: {
    eyebrow: "Announcement",
    title: whatsHot.title,
    description: whatsHot.description,
    linkLabel: "View all announcements →",
    photoUrl: announcementPhoto,
  },
  people: {
    eyebrow: getToKnowUs.eyebrow,
    title: getToKnowUs.title,
    description1: para1,
    description2: para2,
    linkLabel: "View gallery →",
  },
};
let announcements = showSamples ? getCmsSamples().announcements : [];
let gallery = Object.values(galleryFiles).map((url, i) => ({ id: `g${i + 1}`, caption: `Gallery photo ${i + 1}`, photoUrl: url }));
let nextId = 1;
const newId = (prefix) => `${prefix}-new-${nextId++}`;

const note = (description, mode = "update") =>
  catatLog({ mode, description, detail: { target: "Page Editor", field: description, before: "-", after: "-", openPath: "/admin/page-editor" } });

export async function ambilHalaman() {
  return page;
}

export async function ubahBagian(section, changes, label) {
  page = { ...page, [section]: { ...page[section], ...changes } };
  note(label);
}

export async function daftarPengumuman() {
  return announcements;
}

export async function simpanPengumuman(data) {
  if (data.id) {
    announcements = announcements.map((item) => (item.id === data.id ? { ...item, ...data } : item));
    note(`Edited announcement "${data.title}"`);
  } else {
    announcements = [...announcements, { ...data, id: newId("a"), status: "draft" }];
    note(`Added announcement "${data.title}"`, "create");
  }
}

export async function ubahStatusPengumuman(id, status) {
  const target = announcements.find((item) => item.id === id);
  announcements = announcements.map((item) => (item.id === id ? { ...item, status } : item));
  note(`${status === "published" ? "Published" : "Unpublished"} announcement "${target.title}"`, "publish");
}

export async function hapusPengumuman(id) {
  const target = announcements.find((item) => item.id === id);
  announcements = announcements.filter((item) => item.id !== id);
  note(`Deleted announcement "${target.title}"`, "delete");
}

export async function daftarGaleri() {
  return gallery;
}

export async function tambahFotoGaleri(photos, caption) {
  const added = photos.map((photo, i) => ({
    id: newId("g"),
    caption: caption.trim() || photo.name,
    photoUrl: URL.createObjectURL(photo),
    order: i,
  }));
  gallery = [...gallery, ...added];
  note(`Added ${added.length} gallery photo(s)`, "create");
}

export async function ubahFotoGaleri(id, changes) {
  gallery = gallery.map((item) => (item.id === id ? { ...item, ...changes } : item));
  note("Edited a gallery photo");
}

export async function hapusFotoGaleri(id) {
  gallery = gallery.filter((item) => item.id !== id);
  note("Deleted a gallery photo", "delete");
}
