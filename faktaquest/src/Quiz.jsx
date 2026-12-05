import { useEffect, useRef, useState } from "react";
import { beep, FREE_CLUES, calcInvestigationBonus } from "./store";
import { StatusIcon } from "./Illustrations";

const CLUES = [
  { key: "judul", icon: "news", label: "Analisis Judul" },
  { key: "domain", icon: "link", label: "Cek Domain URL" },
  { key: "tanggal", icon: "calendar", label: "Cek Tanggal" },
  { key: "foto", icon: "image", label: "Cek Foto/Media" },
  { key: "sumber", icon: "doc", label: "Cek Sumber" },
];

// Komponen kuis serbaguna bergaya Duolingo.
// props: questions, glow, showClueBudget, timeLimitSec, onAnswer(q, benar, info), onFinish(results), onExit, title, timer
export default function Quiz({
  questions,
  glow = false,
  showClueBudget = false,
  timeLimitSec = null,
  onAnswer,
  onFinish,
  onExit,
  title,
  timer,
}) {
  const [i, setI] = useState(0);
  const [opened, setOpened] = useState({});
  const [answer, setAnswer] = useState(null);
  const [results, setResults] = useState([]);
  const [timeLeft, setTimeLeft] = useState(timeLimitSec);
  const start = useRef(Date.now());
  const q = questions[i];

  useEffect(() => {
    if (timeLimitSec == null || answer) return;
    if (timeLeft <= 0) {
      const investigated = Object.keys(opened).length;
      const info = { investigated, guess: false, secs: timeLimitSec, timeout: true };
      setAnswer({ pick: null, ok: false, timeout: true });
      setResults((r) => [...r, { id: q.id, ok: false, investigated, guess: false, timeout: true, twist: !!q.twist }]);
      beep("bad");
      onAnswer && onAnswer(q, false, info);
      return;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
  }, [timeLimitSec, timeLeft, answer, opened, q, onAnswer]);

  const open = (k) => setOpened((o) => ({ ...o, [k]: true }));

  const choose = (pick) => {
    if (answer) return;
    const ok = pick === q.label;
    const secs = (Date.now() - start.current) / 1000;
    const investigated = Object.keys(opened).length;
    const guess = secs < 3 && investigated === 0; // tebakan asal
    const info = { investigated, guess, secs };
    setAnswer({ pick, ok });
    setResults((r) => [...r, { id: q.id, ok, investigated, guess, twist: !!q.twist }]);
    beep(ok ? "coin" : "bad");
    onAnswer && onAnswer(q, ok, info);
  };

  const next = () => {
    if (i + 1 >= questions.length) {
      onFinish(results);
      return;
    }
    setI(i + 1);
    setOpened({});
    setAnswer(null);
    if (timeLimitSec != null) setTimeLeft(timeLimitSec);
    start.current = Date.now();
  };

  const progressPct = ((i + (answer ? 1 : 0)) / questions.length) * 100;
  const openedCount = Object.keys(opened).length;
  const freeLeft = Math.max(0, FREE_CLUES - openedCount);
  const estBonus = calcInvestigationBonus(openedCount);

  return (
    <div className="quiz">
      <div className="quiz-top">
        {onExit ? (
          <button type="button" className="icon-close" onClick={onExit} aria-label="Keluar kuis">
            <StatusIcon name="close" size={20} color="#64748B" />
          </button>
        ) : null}
        <div className="progress-track" role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-fill" style={{ width: `${Math.max(8, progressPct)}%` }}>
            <div className="progress-shine" />
          </div>
        </div>
        <span className="quiz-step">{i + 1}/{questions.length}</span>
      </div>

      <div className="quiz-meta">
        <span className="quiz-title">{title}</span>
        {timer || (timeLimitSec != null && (
          <span className={`countdown ${timeLeft <= 10 ? "urgent" : ""}`}>
            <StatusIcon name="clock" size={13} /> {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:{String(timeLeft % 60).padStart(2, "0")}
          </span>
        ))}
      </div>

      <div key={q.id} className={`news-card ${answer ? (answer.ok ? "ok" : "bad") : ""}`}>
        {answer && (
          <div className={`stamp ${q.label}`}>
            {q.label === "hoax" ? "HOAKS" : "FAKTA"}
          </div>
        )}
        <div className="news-badges">
          <span className="tag-pill">{q.kategori}</span>
          <span className="diff-pill" aria-label={`Level ${q.level}`}>
            {Array.from({ length: q.level }, (_, idx) => (
              <StatusIcon key={idx} name="star" size={13} color="#F59E0B" />
            ))}
          </span>
          {q.twist && <span className="twist-pill">Twist AI</span>}
        </div>
        <h2>{q.judul}</h2>
        <div className="clue-header">
          <p className="muted small">Periksa bukti dulu sebelum menjawab:</p>
          {showClueBudget && (
            <span className={`clue-budget ${freeLeft === 0 ? "spent" : ""}`}>
              <StatusIcon name="search" size={13} color={freeLeft === 0 ? "#B45309" : "#2563EB"} />
              <span>
                {freeLeft > 0 ? `${freeLeft}/${FREE_CLUES} bukti gratis` : "Kuota efisien habis"} •{" "}
                {openedCount === 0 ? "Bonus s/d +5 koin" : `Bonus +${estBonus} koin`}
              </span>
            </span>
          )}
        </div>
        <div className="clues">
          {CLUES.map((c) => {
            const isGlow = glow && q.glowing === c.key && !opened[c.key];
            return (
              <button
                key={c.key}
                type="button"
                className={`clue-btn ${opened[c.key] ? "open" : ""} ${isGlow ? "glow" : ""}`}
                onClick={() => open(c.key)}
              >
                <StatusIcon name={c.icon} size={16} color={opened[c.key] ? "#2563EB" : "#475569"} />
                <span>{c.label}</span>
                {isGlow && <span className="clue-cue">Cek ini!</span>}
              </button>
            );
          })}
        </div>

        {CLUES.filter((c) => opened[c.key]).map((c) => (
          <div key={c.key} className="evidence-card">
            <div className="evidence-head">
              <StatusIcon name={c.icon} size={16} color="#2563EB" />
              <b>{c.label}</b>
            </div>
            <div className="evidence-raw">{q[c.key]}</div>
            <div className="evidence-hint">
              <StatusIcon name="bulb" size={15} />
              <span>{q.clues[c.key]}</span>
            </div>
          </div>
        ))}
      </div>

      {!answer ? (
        <div className="answers">
          <button type="button" className="btn btn-hoax" onClick={() => choose("hoax")}>
            HOAKS
          </button>
          <button type="button" className="btn btn-fakta" onClick={() => choose("fakta")}>
            FAKTA
          </button>
        </div>
      ) : (
        <div className={`factcard ${answer.ok ? "ok" : "bad"}`}>
          <div className="factcard-head">
            <div className={`factcard-badge ${answer.ok ? "ok" : "bad"}`}>
              <StatusIcon name={answer.ok ? "check" : answer.timeout ? "clock" : "close"} size={18} color="#FFFFFF" />
            </div>
            <h3>
              {answer.ok ? "Hebat! Tepat sekali" : answer.timeout ? "Waktu habis!" : "Kurang tepat"} — Ini {q.label === "hoax" ? "HOAKS" : "FAKTA"}
            </h3>
          </div>
          <p>{q.penjelasan}</p>
          <button
            type="button"
            className={`btn full ${answer.ok ? "btn-fakta" : "btn-hoax"}`}
            onClick={next}
          >
            {i + 1 >= questions.length ? "LIHAT HASIL" : "LANJUTKAN"}
          </button>
        </div>
      )}
    </div>
  );
}
