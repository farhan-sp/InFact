import { todayStr } from "../store";

export const PATH_UNITS = [
  {
    id: "unit-1",
    title: "Detektif Pemula",
    subtitle: "Kenali judul sensasional & link palsu",
    theme: "royal",
    mascotMood: "detective",
    mascotSide: "right",
    nodes: [
      {
        id: "u1-1",
        kind: "lesson",
        title: "Judul & Klaim Ajaib",
        desc: "Latih kepekaan pada klaim kesehatan & hadiah palsu.",
        questionIds: [1, 4, 5],
        icon: "sparkle",
        xp: 30,
        coins: 60,
      },
      {
        id: "u1-2",
        kind: "lesson",
        title: "Cek Domain & Link",
        desc: "Bedakan domain resmi go.id dari situs tiruan.",
        questionIds: [2, 3],
        icon: "shield",
        xp: 20,
        coins: 45,
      },
      {
        id: "daily",
        kind: "daily",
        title: "Tantangan Harian",
        desc: "5 soal acak harian + bonus 20 koin & jaga streak.",
        icon: "star",
        xp: 50,
        coins: 95,
      },
    ],
  },
  {
    id: "unit-2",
    title: "Analis Konteks",
    subtitle: "Verifikasi sumber, tanggal & video lama",
    theme: "sky",
    mascotMood: "thinking",
    mascotSide: "left",
    nodes: [
      {
        id: "u2-1",
        kind: "lesson",
        title: "Sumber & Konspirasi",
        desc: "Uji klaim 'sumber dalam' dan penelitian tanpa rujukan.",
        questionIds: [6, 9, 10],
        icon: "book",
        xp: 30,
        coins: 60,
      },
      {
        id: "u2-2",
        kind: "lesson",
        title: "Konteks & Peringatan",
        desc: "Lacak video lama & rilis resmi lembaga negara.",
        questionIds: [7, 8, 16, 17],
        icon: "bolt",
        xp: 40,
        coins: 75,
      },
      {
        id: "versus",
        kind: "versus",
        title: "Duel vs Rina",
        desc: "Adu cepat & akurat 3 soal. Menang +30 koin!",
        icon: "swords",
        xp: 30,
        coins: 75,
      },
    ],
  },
  {
    id: "unit-3",
    title: "Pemburu Deepfake",
    subtitle: "Deteksi rekayasa AI & dokumen palsu",
    theme: "indigo",
    mascotMood: "celebrate",
    mascotSide: "right",
    nodes: [
      {
        id: "u3-1",
        kind: "lesson",
        title: "Foto AI & Deepfake",
        desc: "Temukan kejanggalan jari, bibir, dan bayangan AI.",
        questionIds: [12, 13, 18],
        icon: "crown",
        xp: 30,
        coins: 60,
      },
      {
        id: "u3-2",
        kind: "lesson",
        title: "Dokumen & Surat Resmi",
        desc: "Cek keaslian SKB, portal seleksi, dan surat edaran.",
        questionIds: [11, 14, 15],
        icon: "shield",
        xp: 30,
        coins: 60,
      },
      {
        id: "viral",
        kind: "viral",
        title: "Kasus Viral 24 Jam",
        desc: "Breaking news terbatas hari ini! Bonus +25 koin.",
        icon: "siren",
        xp: 10,
        coins: 40,
      },
    ],
  },
];

export const STORY_ORDER = ["u1-1", "u1-2", "u2-1", "u2-2", "u3-1", "u3-2"];

export function getNodeStatus(node, s) {
  if (node.kind === "daily") {
    return s.dailyDone === todayStr() ? "done" : "special";
  }
  if (node.kind === "viral") {
    return s.viralDone === todayStr() ? "done" : "special";
  }
  if (node.kind === "versus") {
    return "special";
  }
  const done = s.completedLessons || [];
  if (done.includes(node.id)) return "done";
  const nextId = STORY_ORDER.find((id) => !done.includes(id));
  return node.id === nextId ? "active" : "locked";
}
