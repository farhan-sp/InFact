import { useRef, useState } from "react";
import { beep } from "./store";
import { StatusIcon } from "./Illustrations";

const CLUES = [
  { key: "judul", icon: "📰", label: "Analisis Judul" },
  { key: "domain", icon: "🔗", label: "Cek Domain URL" },
  { key: "tanggal", icon: "📅", label: "Cek Tanggal" },
  { key: "foto", icon: "🖼️", label: "Cek Foto/Media" },
  { key: "sumber", icon: "🧾", label: "Cek Sumber" },
];

// Komponen kuis serbaguna bergaya Duolingo.
// props: questions, glow, onAnswer(q, benar, info), onFinish(results), onExit, title, timer
export default function Quiz({ questions, glow = false, onAnswer, onFinish, onExit, title, timer }) {
  const [i, setI] = useState(0);
  const [opened, setOpened] = useState({});
  const [answer, setAnswer] = useState(null);
  const [results, setResults] = useState([]);
  const start = useRef(Date.now());
  const q = questions[i];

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
    start.current = Date.now();
  };

  const progressPct = ((i + (answer ? 1 : 0)) / questions.length) * 100;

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
        {timer}
      </div>

      <div key={q.id} className={`news-card ${answer ? (answer.ok ? "ok" : "bad") : ""}`}>
        {answer && (
          <div className={`stamp ${q.label}`}>
            {q.label === "hoax" ? "HOAKS" : "FAKTA"}
          </div>
        )}
        <div className="news-badges">
          <span className="tag-pill">{q.kategori}</span>
          <span className="diff-pill">{"★".repeat(q.level)}</span>
          {q.twist && <span className="twist-pill">Twist AI</span>}
        </div>
        <h2>{q.judul}</h2>
        <p className="muted small">Periksa bukti dulu sebelum menjawab:</p>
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
                <span>{c.icon}</span>
                <span>{c.label}</span>
                {isGlow && <span className="clue-cue">Cek ini!</span>}
              </button>
            );
          })}
        </div>

        {CLUES.filter((c) => opened[c.key]).map((c) => (
          <div key={c.key} className="evidence-card">
            <div className="evidence-head">
              <span>{c.icon}</span>
              <b>{c.label}</b>
            </div>
            <div className="evidence-raw">{q[c.key]}</div>
            <div className="evidence-hint">💡 {q.clues[c.key]}</div>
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
              <StatusIcon name={answer.ok ? "check" : "close"} size={18} color="#FFFFFF" />
            </div>
            <h3>
              {answer.ok ? "Hebat! Tepat sekali" : "Kurang tepat"} — Ini {q.label === "hoax" ? "HOAKS" : "FAKTA"}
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
