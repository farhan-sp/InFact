import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { QUESTIONS } from "./data/questions";

const KEY = "faktaquest-v1";

export const AVATARS = [
  { id: "a1", emoji: "🕵️", name: "Detektif", price: 0 },
  { id: "a2", emoji: "🦉", name: "Burung Hantu", price: 80 },
  { id: "a3", emoji: "🦊", name: "Rubah Cerdik", price: 80 },
  { id: "a4", emoji: "🤖", name: "Robot Cek Fakta", price: 150 },
  { id: "a5", emoji: "🧙", name: "Penyihir Data", price: 200 },
];

export const VOUCHERS = [
  { id: "v1", emoji: "📱", name: "Voucher Pulsa Rp5.000 (simulasi)", price: 300 },
  { id: "v2", emoji: "💳", name: "Diskon E-Wallet Rp10.000 (simulasi)", price: 500 },
  { id: "v3", emoji: "📚", name: "Voucher Kelas Digital (simulasi)", price: 700 },
];
export const WEEKLY_VOUCHER_QUOTA = 2;

export const BADGES = [
  { id: "magang", emoji: "🔰", name: "Detektif Magang", desc: "Selesaikan 3 soal pemanasan", test: (s) => s.warmupDone },
  { id: "myth", emoji: "💥", name: "Myth Buster", desc: "10 jawaban benar", test: (s) => s.correct >= 10 },
  { id: "master", emoji: "🏆", name: "Cek Fakta Master", desc: "Akurasi ≥80% dari min. 20 soal", test: (s) => s.total >= 20 && s.correct / s.total >= 0.8 },
  { id: "streak3", emoji: "🔥", name: "Api Kecil", desc: "Streak 3 hari", test: (s) => s.bestStreak >= 3 },
  { id: "streak7", emoji: "🌋", name: "Api Menyala", desc: "Streak 7 hari", test: (s) => s.bestStreak >= 7 },
  { id: "deepfake", emoji: "🎭", name: "Pemburu Deepfake", desc: "Benar di soal twist AI/deepfake", test: (s) => s.twistCorrect >= 1 },
  { id: "maha", emoji: "👑", name: "Maha Detektif Fakta", desc: "Capai level 5", test: (s) => levelOf(s.xp) >= 5 },
];

export const levelOf = (xp) => Math.floor(xp / 100) + 1;
export const CURATOR_LEVEL = 3;

export const todayStr = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const dayDiff = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);
export const weekKey = (d = new Date()) => {
  const t = new Date(d); t.setHours(0, 0, 0, 0);
  t.setDate(t.getDate() - ((t.getDay() + 6) % 7));
  return todayStr(t);
};

const DEFAULT = {
  onboarded: false, name: "", avatar: "a1", ownedAvatars: ["a1"],
  coins: 0, xp: 0, reputation: 100,
  correct: 0, total: 0, twistCorrect: 0,
  streak: 0, bestStreak: 0, lastPlayed: null, protectors: 0,
  badges: [], warmupDone: false, collection: [], completedLessons: [],
  pre: null, post: null,
  dailyDone: null, viralDone: null,
  vouchers: [], voucherWeek: { week: null, count: 0 },
  submissions: [], relaxed: false,
};

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "{}");
    return {
      ...DEFAULT,
      ...parsed,
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
    };
  }
  catch { return { ...DEFAULT }; }
}

// Cek streak saat aplikasi dibuka: jika absen, pakai pelindung atau streak padam.
function settleStreak(s, relaxed) {
  if (!s.lastPlayed || s.streak === 0) return { s, msg: null };
  const gap = dayDiff(s.lastPlayed, todayStr());
  if (gap <= 1) return { s, msg: null };
  const missed = gap - 1;
  if (s.protectors >= missed) {
    return { s: { ...s, protectors: s.protectors - missed, lastPlayed: todayStr(new Date(Date.now() - 86400000)) }, msg: `🛡️ ${missed} pelindung streak terpakai. Streak ${s.streak} hari aman!` };
  }
  if (relaxed) return { s, msg: null };
  return { s: { ...s, streak: 0 }, msg: "💨 Streak padam karena absen. Mulai lagi hari ini!" };
}

export function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function seededShuffle(arr, seed) {
  const a = [...arr]; let x = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export const byIds = (ids) => ids.map((id) => QUESTIONS.find((q) => q.id === id));
export const dailyQuestions = (n = 5) => seededShuffle(QUESTIONS, hashSeed(todayStr())).slice(0, n);
export const viralQuestion = () => seededShuffle(QUESTIONS.filter((q) => q.level >= 2), hashSeed("viral" + todayStr()))[0];
export const twistQuestion = () => {
  const t = QUESTIONS.filter((q) => q.twist);
  return t[Math.floor(Math.random() * t.length)];
};
export const PRE_IDS = [1, 3, 7];
export const POST_IDS = [2, 4, 6, 8, 12];

let pendingMsg = null;
const Ctx = createContext(null);
export const useGame = () => useContext(Ctx);

export function GameProvider({ children }) {
  const [s, setS] = useState(() => {
    const loaded = load();
    const r = settleStreak(loaded, loaded.relaxed);
    pendingMsg = r.msg;
    return r.s;
  });
  const [toasts, setToasts] = useState([]);

  const toast = useCallback((text) => {
    const id = Math.random();
    setToasts((t) => [...t, { id, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(s)); }, [s]);

  useEffect(() => {
    if (pendingMsg) { toast(pendingMsg); pendingMsg = null; }
  }, [toast]);

  // update + cek lencana baru
  const update = useCallback((fn) => {
    setS((prev) => {
      const next = { ...prev, ...fn(prev) };
      next.bestStreak = Math.max(next.bestStreak, next.streak);
      const earned = BADGES.filter((b) => !next.badges.includes(b.id) && b.test(next));
      if (earned.length) {
        next.badges = [...next.badges, ...earned.map((b) => b.id)];
        setTimeout(() => earned.forEach((b) => toast(`🏅 Lencana baru: ${b.name}!`)), 0);
      }
      return next;
    });
  }, [toast]);

  // Panggil setelah menyelesaikan kuis yang memberi hadiah.
  const recordPlay = useCallback(() => {
    update((p) => {
      const t = todayStr();
      if (p.lastPlayed === t) return {};
      const gap = p.lastPlayed ? dayDiff(p.lastPlayed, t) : 99;
      const streak = gap === 1 || (gap > 1 && p.streak > 0) ? p.streak + 1 : 1;
      let bonus = 0;
      if (streak === 3) bonus = 30; if (streak === 7) bonus = 100; if (streak === 30) bonus = 500;
      if (bonus) setTimeout(() => toast(`🔥 Bonus streak ${streak} hari: +${bonus} koin`), 0);
      return { streak, lastPlayed: t, coins: p.coins + bonus };
    });
  }, [update, toast]);

  const reset = () => { localStorage.removeItem(KEY); setS({ ...DEFAULT }); };

  return <Ctx.Provider value={{ s, update, toast, recordPlay, reset }}>
    {children}
    <div className="toasts">{toasts.map((t) => <div key={t.id} className="toast">{t.text}</div>)}</div>
  </Ctx.Provider>;
}

// Efek suara koin sederhana (WebAudio, tanpa file aset).
let ctx;
export function beep(kind = "coin") {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    const now = ctx.currentTime;
    const notes = kind === "coin" ? [988, 1319] : [220, 160];
    o.type = kind === "coin" ? "square" : "sawtooth";
    o.frequency.setValueAtTime(notes[0], now);
    o.frequency.setValueAtTime(notes[1], now + 0.09);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    o.start(now); o.stop(now + 0.3);
  } catch { /* abaikan */ }
}
