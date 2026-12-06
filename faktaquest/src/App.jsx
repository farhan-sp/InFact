import { createContext, useContext, useEffect, useMemo, useState } from "react";
import Quiz from "./Quiz";
import { QUESTIONS } from "./data/questions";
import { PATH_UNITS, getNodeStatus } from "./data/path";
import { Mascot, AvatarSvg, NavIcon, StatusIcon, BadgeIcon } from "./Illustrations";
import {
  useGame, AVATARS, VOUCHERS, BADGES, WEEKLY_VOUCHER_QUOTA, levelOf, CURATOR_LEVEL,
  MIN_CURATOR_REP, LESSON_CLEAR_BONUS, minPassCount, calcInvestigationBonus,
  todayStr, weekKey, dailyQuestions, viralQuestion, twistQuestion, randomVersusQuestions,
  encodeDuel, decodeDuel, byIds, PRE_IDS, POST_IDS, beep,
} from "./store";

const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

function shareText(s, extra = "", duelUrl = "") {
  return `Saya ${s.name || "detektif"} di FaktaQuest! Akurasi ${pct(s.correct, s.total)}%, streak ${s.streak} hari. ${extra}${duelUrl ? `Lawan saya di sini: ${duelUrl} ` : ""}Berani lawan saya cek fakta? #FaktaQuest`;
}

function ShareButtons({ text, duelUrl }) {
  const { toast } = useGame();
  return (
    <div className="row">
      <a className="btn btn-wa" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(text)}`}>
        Bagikan ke WhatsApp
      </a>
      <button
        type="button"
        className="btn btn-ghost"
        onClick={() => {
          navigator.clipboard?.writeText(text);
          toast("Teks disalin", "copy");
        }}
      >
        <StatusIcon name="copy" size={16} />
        <span>Salin Teks</span>
      </button>
      {duelUrl && (
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => {
            navigator.clipboard?.writeText(duelUrl);
            toast("Link duel disalin", "link");
          }}
        >
          <StatusIcon name="link" size={16} color="#2563EB" />
          <span>Salin Link Duel</span>
        </button>
      )}
    </div>
  );
}

/* ---------- Alur pertama: Discovery + Onboarding ---------- */
function FirstRun({ duelInvite, onQuickDuel }) {
  const { s, update } = useGame();
  const [stage, setStage] = useState("intro");
  const [name, setName] = useState("");
  const [quickNick, setQuickNick] = useState("");
  const [avatar, setAvatar] = useState("a1");
  const [pre, setPre] = useState(null);

  if (stage === "intro") {
    return (
      <div className="center hero">
        <div className="hero-badge">MISI LITERASI DIGITAL</div>
        <Mascot mood="detective" size={148} className="mascot-float" />
        <h1>FaktaQuest</h1>
        <p className="lead">Seberapa mudah kamu kena prank berita palsu?</p>
        <p className="muted">Uji kejelianmu lewat 3 soal cepat. Tanpa daftar, tanpa ribet.</p>
        {duelInvite && (
          <div className="card duel-banner">
            <h3 className="icon-heading">
              <StatusIcon name="swords" size={20} color="#2563EB" />
              <span>Tantangan Duel dari {duelInvite.from}!</span>
            </h3>
            <p className="muted small">
              {duelInvite.sc != null
                ? `${duelInvite.from} mencetak ${duelInvite.sc}/${duelInvite.q.length}. Berani kalahkan skornya di ${duelInvite.q.length} soal yang sama?`
                : `Jawab ${duelInvite.q.length} soal cek fakta yang sama dan buktikan ketelitianmu!`}
            </p>
            <input
              className="input"
              placeholder="Nama panggilanmu"
              value={quickNick}
              onChange={(e) => setQuickNick(e.target.value)}
              maxLength={16}
            />
            <button
              type="button"
              className="btn btn-sky big"
              onClick={() => onQuickDuel(quickNick.trim() || "Penantang")}
            >
              TERIMA DUEL SEKARANG
            </button>
          </div>
        )}
        <button type="button" className="btn btn-primary big" onClick={() => setStage("pre")}>
          MULAI TES CEPAT
        </button>
      </div>
    );
  }

  if (stage === "pre") {
    return (
      <Quiz
        key="pre"
        title="Tes Cepat"
        questions={byIds(PRE_IDS)}
        onFinish={(r) => {
          const ok = r.filter((x) => x.ok).length;
          setPre({ ok, n: r.length });
          update(() => ({ pre: { ok, n: r.length } }));
          setStage("preResult");
        }}
      />
    );
  }

  if (stage === "preResult") {
    const rate = pct(pre.ok, pre.n);
    return (
      <div className="center">
        <div className="scorecard">
          <Mascot mood={rate >= 67 ? "celebrate" : "angry"} size={120} />
          <h2>Skor kamu {pre.ok}/{pre.n}</h2>
          <p className="muted">
            {rate >= 67
              ? "Lumayan! Tapi hoaks makin canggih. Yuk asah lagi skill detektifmu."
              : "Gampang sekali kamu dikibuli! Baru 3 soal pemanasan saja sudah keok begini, kamu sasaran paling empuk penipu di internet!"}
          </p>
        </div>
        <ShareButtons text={`Saya skor ${pre.ok}/${pre.n} di tes hoaks FaktaQuest. Berani coba? #FaktaQuest`} />
        <button type="button" className="btn btn-primary big" onClick={() => setStage("name")}>
          JADI DETEKTIF FAKTA →
        </button>
      </div>
    );
  }

  if (stage === "name") {
    return (
      <div className="center">
        <Mascot mood="thinking" size={112} />
        <h2>Buat profil detektif</h2>
        <p className="muted">Pilih nama panggilan dan karakter pertamamu.</p>
        <input
          className="input"
          placeholder="Nama panggilan"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={16}
        />
        <p className="muted small">Avatar tambahan tersedia di Toko</p>
        <div className="row">
          {AVATARS.filter((a) => a.price === 0).map((a) => (
            <button
              type="button"
              key={a.id}
              className={`avatar-pick ${avatar === a.id ? "sel" : ""}`}
              onClick={() => setAvatar(a.id)}
              aria-label={a.name}
            >
              <AvatarSvg id={a.id} size={56} />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="btn btn-primary big"
          disabled={!name.trim()}
          onClick={() => setStage("warmup")}
        >
          MULAI PEMANASAN
        </button>
      </div>
    );
  }

  if (stage === "warmup") {
    return (
      <Quiz
        key="warmup"
        title={
          <span className="inline-icon-text">
            Pemanasan: ikuti petunjuk yang menyala
            <StatusIcon name="sparkle" size={15} color="#F59E0B" />
          </span>
        }
        glow
        questions={byIds([5, 4, 2])}
        onAnswer={(q, ok) => update((p) => ({ total: p.total + 1, correct: p.correct + (ok ? 1 : 0) }))}
        onFinish={() => {
          update((p) => ({
            name: name.trim(),
            avatar,
            warmupDone: true,
            coins: p.coins + 100,
            xp: p.xp + 20,
          }));
          setStage("welcome");
        }}
      />
    );
  }

  return (
    <div className="center">
      <div className="scorecard">
        <Mascot mood="celebrate" size={136} className="mascot-float" />
        <h2>Selamat datang, {s.name}!</h2>
        <p className="muted">
          Kamu mendapat <b>100 Fact-Coins</b> dan lencana <b>Detektif Magang</b>.
        </p>
        <div className="reward-pills">
          <span className="reward-pill coin"><StatusIcon name="coin" size={18} /> +100 Koin</span>
          <span className="reward-pill xp"><StatusIcon name="star" size={18} /> +20 XP</span>
        </div>
      </div>
      <button type="button" className="btn btn-primary big" onClick={() => update(() => ({ onboarded: true }))}>
        MASUK MARKAS
      </button>
    </div>
  );
}

/* ---------- Hasil ---------- */
function Result({ results, extra, onDone, onRetry, passed = true, title = "Hasil" }) {
  const ok = results.filter((r) => r.ok).length;
  const good = passed && ok >= results.length / 2;
  return (
    <div className="center">
      <div className="scorecard">
        <Mascot mood={good ? "celebrate" : "angry"} size={124} />
        <h2>{title}</h2>
        <div className="result-score">{ok}/{results.length} Benar</div>
        <div className="result-extra">{extra}</div>
      </div>
      {onRetry ? (
        <>
          <button type="button" className="btn btn-primary big" onClick={onRetry}>
            COBA LAGI
          </button>
          <button type="button" className="btn btn-ghost big" onClick={onDone}>
            KEMBALI
          </button>
        </>
      ) : (
        <button type="button" className="btn btn-primary big" onClick={onDone}>
          LANJUTKAN
        </button>
      )}
    </div>
  );
}

/* ---------- Beranda: Winding Learning Path ---------- */
const CURVE_RIGHT = [160, 102, 186];
const CURVE_LEFT = [160, 218, 134];
const STEP_Y = 108;
const TOP_PAD = 56;

function buildPathSvg(points) {
  let d = "";
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const midY = (a.y + b.y) / 2;
    d += `M ${a.x} ${a.y} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y} `;
  }
  return d;
}

function Home({ startPlay }) {
  const { s, toast } = useGame();
  const [selected, setSelected] = useState(null);

  const handleNodeClick = (node, status) => {
    if (status === "locked") {
      toast("Selesaikan tahap sebelumnya dulu untuk membuka!");
      return;
    }
    setSelected({ node, status });
  };

  const launchNode = () => {
    if (!selected) return;
    const { node } = selected;
    setSelected(null);
    if (node.kind === "lesson") {
      startPlay({ type: "lesson", lessonId: node.id, questionIds: node.questionIds, title: node.title });
    } else {
      startPlay({ type: node.kind });
    }
  };

  return (
    <div className="home-path">
      {PATH_UNITS.map((unit, idx) => {
        const xs = unit.mascotSide === "right" ? CURVE_RIGHT : CURVE_LEFT;
        const points = unit.nodes.map((node, ni) => ({
          x: xs[ni % xs.length],
          y: TOP_PAD + ni * STEP_Y,
          node,
          status: getNodeStatus(node, s),
        }));
        const height = TOP_PAD + (unit.nodes.length - 1) * STEP_Y + 64;
        const doneCount = points.filter((p) => p.status === "done").length;

        return (
          <section key={unit.id} className="unit-section">
            <div className={`unit-banner theme-${unit.theme}`}>
              <div className="unit-info">
                <span className="unit-kicker">UNIT {idx + 1}</span>
                <h2>{unit.title}</h2>
                <p>{unit.subtitle}</p>
              </div>
              <div className="unit-count">{doneCount}/{unit.nodes.length}</div>
            </div>

            <div className="path-canvas" style={{ height }}>
              <svg className="path-svg" viewBox={`0 0 320 ${height}`} fill="none" aria-hidden="true">
                <path
                  d={buildPathSvg(points)}
                  stroke="#DBEAFE"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray="2 18"
                />
              </svg>

              <div className={`path-mascot ${unit.mascotSide}`}>
                <Mascot mood={unit.mascotMood} size={96} />
              </div>

              {points.map(({ x, y, node, status }) => {
                const iconName = status === "done" ? "check" : status === "locked" ? "lock" : node.icon;
                const iconColor = status === "locked" ? "#94A3B8" : "#FFFFFF";
                return (
                  <div
                    key={node.id}
                    className="path-node-wrap"
                    style={{ left: x, top: y }}
                  >
                    {status === "active" && (
                      <div className="node-bubble">MULAI</div>
                    )}
                    <button
                      type="button"
                      className={`path-node-btn ${status}`}
                      onClick={() => handleNodeClick(node, status)}
                      aria-label={node.title}
                    >
                      <StatusIcon name={iconName} size={28} color={iconColor} />
                    </button>
                    <span className={`path-node-label ${status}`}>{node.title}</span>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {selected && (
        <div className="sheet-backdrop" onClick={() => setSelected(null)}>
          <div className="node-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-head">
              <div className={`sheet-icon ${selected.status}`}>
                <StatusIcon name={selected.node.icon} size={26} color="#FFFFFF" />
              </div>
              <div className="grow">
                <h3>{selected.node.title}</h3>
                <p className="muted small">{selected.node.desc}</p>
              </div>
              <button type="button" className="icon-close" onClick={() => setSelected(null)} aria-label="Tutup">
                <StatusIcon name="close" size={18} color="#64748B" />
              </button>
            </div>
            <div className="reward-pills">
              <span className="reward-pill xp"><StatusIcon name="star" size={16} /> Hingga +{selected.node.xp} XP</span>
              <span className="reward-pill coin"><StatusIcon name="coin" size={16} /> Hingga +{selected.node.coins} Koin</span>
              {selected.node.kind === "lesson" && (
                <span className="reward-pill pass">
                  <StatusIcon name="target" size={15} color="#15803D" />
                  <span>Lulus min. {minPassCount(selected.node.questionIds.length)}/{selected.node.questionIds.length}</span>
                </span>
              )}
            </div>
            <button
              type="button"
              className="btn btn-primary big"
              disabled={
                (selected.node.kind === "daily" && s.dailyDone === todayStr()) ||
                (selected.node.kind === "viral" && s.viralDone === todayStr())
              }
              onClick={launchNode}
            >
              {selected.status === "done"
                ? selected.node.kind === "lesson"
                  ? "LATIHAN LAGI"
                  : "SUDAH SELESAI HARI INI"
                : "MULAI MISI"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Tantangan & Peringkat ---------- */
function Countdown() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const f = () => {
      const n = new Date(), e = new Date(n);
      e.setHours(24, 0, 0, 0);
      setT(Math.floor((e - n) / 1000));
    };
    f();
    const id = setInterval(f, 1000);
    return () => clearInterval(id);
  }, []);
  const p = (x) => String(x).padStart(2, "0");
  return (
    <span className="countdown">
      <StatusIcon name="clock" size={13} /> {p(Math.floor(t / 3600))}:{p(Math.floor((t % 3600) / 60))}:{p(t % 60)}
    </span>
  );
}

const DUMMY_CAMPUS = [
  ["Rina (UM)", 820],
  ["Dimas (UB)", 640],
  ["Aulia (UM)", 510],
  ["Fajar (UNESA)", 400],
  ["Salsa (UB)", 260],
  ["Reza (UM)", 150],
];
const DUMMY_CITY = [
  ["Nadia (Malang)", 1100],
  ["Kevin (Surabaya)", 900],
  ["Putri (Jakarta)", 760],
  ["Bagas (Bandung)", 520],
  ["Mita (Malang)", 300],
];

function Arena({ startPlay }) {
  const { s, update, toast } = useGame();
  const [sub, setSub] = useState("missions");
  const [scope, setScope] = useState("campus");

  const dailyDone = s.dailyDone === todayStr();
  const viralDone = s.viralDone === todayStr();

  const meLabel = `${s.name} (kamu)`;
  const list = useMemo(() => {
    const base = scope === "campus" ? DUMMY_CAMPUS : DUMMY_CITY;
    return [...base, [meLabel, s.xp]].sort((a, b) => b[1] - a[1]);
  }, [scope, s.xp, meLabel]);

  return (
    <div>
      <div className="tabs">
        <button type="button" className={sub === "missions" ? "on" : ""} onClick={() => setSub("missions")}>
          Misi & Duel
        </button>
        <button type="button" className={sub === "board" ? "on" : ""} onClick={() => setSub("board")}>
          Peringkat
        </button>
      </div>

      {sub === "missions" ? (
        <div>
          <div className="card challenge-card">
            <div className="card-head">
              <div className="card-icon sky"><StatusIcon name="star" size={24} color="#FFFFFF" /></div>
              <div className="grow">
                <h3>Daily Fact-Check Challenge</h3>
                <p className="muted small">5 soal baru tiap hari. Bonus +20 koin saat selesai.</p>
              </div>
            </div>
            {!dailyDone && s.streak > 0 && s.lastPlayed !== todayStr() && !s.relaxed && (
              <p className="warn-box">
                <StatusIcon name="alert" size={17} color="#D97706" />
                <span>Selesaikan hari ini atau streak {s.streak} hari bisa padam.</span>
              </p>
            )}
            <button type="button" className="btn btn-primary big" disabled={dailyDone} onClick={() => startPlay({ type: "daily" })}>
              {dailyDone ? "SELESAI HARI INI" : "MULAI TANTANGAN"}
            </button>
          </div>

          <div className="card challenge-card urgent">
            <div className="card-head">
              <div className="card-icon red"><StatusIcon name="siren" size={24} color="#FFFFFF" /></div>
              <div className="grow">
                <h3>Kasus Viral 24 Jam <Countdown /></h3>
                <p className="muted small">"Breaking News: Fakta atau Mitos? Cek dalam 60 detik!" Bonus +25 koin.</p>
              </div>
            </div>
            <button type="button" className="btn btn-hoax big" disabled={viralDone} onClick={() => startPlay({ type: "viral" })}>
              {viralDone ? "SUDAH DIMAINKAN" : "SELIDIKI SEKARANG"}
            </button>
          </div>

          <div className="card challenge-card">
            <div className="card-head">
              <div className="card-icon gold"><StatusIcon name="gift" size={24} /></div>
              <div className="grow">
                <h3>Mystery News Box</h3>
                <p className="muted small">Soal twist AI/deepfake. Biaya 30 koin, hadiah acak hingga 80 koin.</p>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-sky big"
              disabled={s.coins < 30}
              onClick={() => {
                update((p) => ({ coins: p.coins - 30 }));
                startPlay({ type: "mystery" });
              }}
            >
              BUKA BOX (30 KOIN){s.coins < 30 ? " — KOIN KURANG" : ""}
            </button>
          </div>

          <div className="card challenge-card">
            <div className="card-head">
              <div className="card-icon royal"><StatusIcon name="swords" size={24} color="#FFFFFF" /></div>
              <div className="grow">
                <h3>Versus: Tantang Teman</h3>
                <p className="muted small">Duel 3 soal acak melawan <b>Rina</b> atau tantang teman lewat link! Menang = +30 koin.</p>
              </div>
            </div>
            <button type="button" className="btn btn-primary big" onClick={() => startPlay({ type: "versus" })}>
              MULAI DUEL
            </button>
            <button
              type="button"
              className="btn btn-ghost big"
              onClick={() => {
                const qs = randomVersusQuestions(3);
                const url = encodeDuel({ from: s.name || "Detektif", q: qs.map((x) => x.id) });
                navigator.clipboard?.writeText(url);
                toast("Link duel 3 soal disalin! Kirim ke temanmu", "link");
              }}
            >
              <StatusIcon name="link" size={16} color="#2563EB" />
              <span>SALIN LINK TANTANG TEMAN</span>
            </button>
          </div>
        </div>
      ) : (
        <div>
          <div className="subtabs">
            <button type="button" className={scope === "campus" ? "on" : ""} onClick={() => setScope("campus")}>Kampus</button>
            <button type="button" className={scope === "city" ? "on" : ""} onClick={() => setScope("city")}>Kota</button>
          </div>
          <div className="card">
            {list.map(([n, xp], i) => {
              const isMe = n === meLabel;
              return (
                <div key={n} className={`lb ${isMe ? "me" : ""}`}>
                  <span className={`rank-pill rank-${i + 1}`}>
                    {i < 3 ? <StatusIcon name="medal" size={20} color={["#FFC800", "#94A3B8", "#D97706"][i]} /> : i + 1}
                  </span>
                  <span className="grow inline-icon-text">
                    <span>{n}</span>
                    {isMe && s.reputation >= 90 && <StatusIcon name="star" size={15} color="#F59E0B" />}
                  </span>
                  <b className="xp-tag">{xp} XP</b>
                </div>
              );
            })}
          </div>
          <p className="muted small center-text">Data pesaing adalah simulasi untuk keperluan prototype.</p>
          <div className="card share-card">
            <h3>Bagikan Kartu Fakta</h3>
            <p className="muted small">Ajak temanmu ikut menguji kemampuan cek fakta!</p>
            {(() => {
              const boardDuelUrl = encodeDuel({ from: s.name || "Detektif", q: dailyQuestions(3).map((x) => x.id) });
              return <ShareButtons text={shareText(s, "", boardDuelUrl)} duelUrl={boardDuelUrl} />;
            })()}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Toko ---------- */
function Shop() {
  const { s, update, toast } = useGame();
  const [tab, setTab] = useState("avatar");
  const wk = weekKey();
  const used = s.voucherWeek.week === wk ? s.voucherWeek.count : 0;

  const buyAvatar = (a) => {
    if (s.ownedAvatars.includes(a.id)) return update(() => ({ avatar: a.id }));
    if (s.coins < a.price) return toast("Koin belum cukup", "coin");
    update((p) => ({ coins: p.coins - a.price, ownedAvatars: [...p.ownedAvatars, a.id], avatar: a.id }));
    beep("coin");
    toast(`Avatar ${a.name} didapat!`, "check-circle");
  };

  const claim = (v) => {
    if (used >= WEEKLY_VOUCHER_QUOTA) return toast("Kuota klaim voucher minggu ini habis", "clock");
    if (s.coins < v.price) return toast("Koin belum cukup", "coin");
    const code = "SIM-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    update((p) => ({
      coins: p.coins - v.price,
      vouchers: [{ ...v, code, at: todayStr() }, ...p.vouchers],
      voucherWeek: { week: wk, count: used + 1 },
    }));
    beep("coin");
    toast("Voucher simulasi berhasil diklaim", "gift");
  };

  const buyProtector = () => {
    if (s.coins < 50) return toast("Koin belum cukup", "coin");
    update((p) => ({ coins: p.coins - 50, protectors: p.protectors + 1 }));
    toast("Pelindung streak +1", "shield");
  };

  return (
    <div>
      <div className="wallet-banner">
        <StatusIcon name="coin" size={32} />
        <div className="grow">
          <div className="muted small">Saldo Dompet</div>
          <div className="wallet-amount">{s.coins} Fact-Coins</div>
        </div>
      </div>

      <div className="tabs">
        {[["avatar", "Avatar"], ["voucher", "Voucher"], ["item", "Item"]].map(([k, l]) => (
          <button type="button" key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      {tab === "avatar" && AVATARS.map((a) => {
        const owned = s.ownedAvatars.includes(a.id);
        const equipped = s.avatar === a.id;
        return (
          <div className="card shop-row" key={a.id}>
            <AvatarSvg id={a.id} size={50} />
            <div className="grow">
              <b>{a.name}</b>
              <div className="muted small">
                {equipped ? "Sedang dipakai" : owned ? "Dimiliki" : `${a.price} Koin`}
              </div>
            </div>
            <button
              type="button"
              className={`btn small ${equipped ? "btn-ghost" : owned ? "btn-sky" : "btn-primary"}`}
              disabled={equipped}
              onClick={() => buyAvatar(a)}
            >
              {equipped ? "DIPAKAI" : owned ? "PAKAI" : "BELI"}
            </button>
          </div>
        );
      })}

      {tab === "voucher" && (
        <>
          <div className="info-banner">
            Kuota klaim minggu ini: <b>{used}/{WEEKLY_VOUCHER_QUOTA}</b>. Voucher bersifat <b>simulasi</b> (tanpa sponsor).
          </div>
          {VOUCHERS.map((v) => (
            <div className="card shop-row" key={v.id}>
              <div className="shop-emoji-box">
                <StatusIcon name={v.icon} size={26} color="#2563EB" />
              </div>
              <div className="grow">
                <b>{v.name}</b>
                <div className="muted small">{v.price} Koin</div>
              </div>
              <button type="button" className="btn small btn-primary" onClick={() => claim(v)}>
                KLAIM
              </button>
            </div>
          ))}
          {s.vouchers.length > 0 && (
            <div className="card">
              <h3>Voucher Saya</h3>
              {s.vouchers.map((v, i) => (
                <div key={i} className="lb">
                  <StatusIcon name={v.icon || VOUCHERS.find((x) => x.id === v.id)?.icon || "gift"} size={20} color="#2563EB" />
                  <span className="grow">{v.name}</span>
                  <code className="code-pill">{v.code}</code>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {tab === "item" && (
        <div className="card shop-row">
          <div className="shop-icon-circle"><StatusIcon name="shield" size={28} /></div>
          <div className="grow">
            <b>Pelindung Streak</b>
            <div className="muted small">Menyelamatkan streak 1 hari absen • 50 Koin (punya {s.protectors})</div>
          </div>
          <button type="button" className="btn small btn-primary" onClick={buyProtector}>
            BELI
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- Profil ---------- */
function Profile() {
  const { s } = useGame();
  const [tab, setTab] = useState("lencana");
  const lvl = levelOf(s.xp);
  const acc = pct(s.correct, s.total);

  return (
    <div>
      <div className="card profile-hero">
        <AvatarSvg id={s.avatar} size={64} />
        <div className="grow">
          <h2>{s.name}</h2>
          <div className="muted small">Level {lvl} • {s.xp} XP • {s.total} soal dijawab</div>
          <div className="bar"><div style={{ width: `${s.xp % 100}%` }} /></div>
          <div className="muted small">{s.xp % 100}/100 XP menuju Level {lvl + 1}</div>
        </div>
      </div>

      <div className="grid2">
        <div className="card stat-card">
          <div className="muted small">Akurasi Cek Fakta</div>
          <div className="stat blue">{acc}%</div>
          <div className="bar"><div style={{ width: `${acc}%` }} /></div>
        </div>
        <div className="card stat-card">
          <div className="muted small">Reputasi Detektif</div>
          <div className="stat gold">{s.reputation}</div>
          <div className="bar rep"><div style={{ width: `${s.reputation}%` }} /></div>
          <div className="muted small inline-icon-text">
            {s.reputation >= 90 ? (
              <>
                <StatusIcon name="star" size={14} color="#F59E0B" />
                <span>Sangat Tepercaya</span>
              </>
            ) : s.reputation >= MIN_CURATOR_REP ? (
              <>
                <StatusIcon name="check-circle" size={14} color="#58CC02" />
                <span>Kredibel • Jawab teliti +1/+2 rep</span>
              </>
            ) : (
              <>
                <StatusIcon name="alert" size={14} color="#D97706" />
                <span>Di bawah 70 (Kurator dibekukan)</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="tabs">
        {[["lencana", "Lencana"], ["koleksi", "Koleksi"], ["kurator", "Kurator"], ["setelan", "Setelan"]].map(([k, l]) => (
          <button type="button" key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{l}</button>
        ))}
      </div>

      {tab === "lencana" && (
        <div className="grid2">
          {BADGES.map((b) => {
            const unlocked = s.badges.includes(b.id);
            return (
              <div key={b.id} className={`card badge-card ${unlocked ? "" : "locked"}`}>
                <BadgeIcon id={b.id} unlocked={unlocked} size={52} />
                <b>{b.name}</b>
                <div className="muted small">{b.desc}</div>
              </div>
            );
          })}
        </div>
      )}

      {tab === "koleksi" && <HoaxBook />}
      {tab === "kurator" && <Curator lvl={lvl} />}
      {tab === "setelan" && <Settings />}
    </div>
  );
}

function HoaxBook() {
  const { s } = useGame();
  return (
    <div>
      <p className="muted small">Hoax Encyclopedia: <b>{s.collection.length}/{QUESTIONS.length}</b> kasus terpecahkan.</p>
      {QUESTIONS.map((q) =>
        s.collection.includes(q.id) ? (
          <div key={q.id} className="card">
            <div className="news-badges">
              <span className={`verdict-pill ${q.label}`}>{q.label === "hoax" ? "HOAKS" : "FAKTA"}</span>
              <span className="tag-pill">{q.kategori}</span>
            </div>
            <b>{q.judul}</b>
            <p className="muted small">{q.penjelasan}</p>
          </div>
        ) : (
          <div key={q.id} className="card locked row-left">
            <StatusIcon name="lock" size={18} />
            <span className="muted small">Kasus #{q.id} (belum terpecahkan)</span>
          </div>
        )
      )}
    </div>
  );
}

function Curator({ lvl }) {
  const { s, update, toast } = useGame();
  const [url, setUrl] = useState("");
  const [why, setWhy] = useState("");
  if (lvl < CURATOR_LEVEL) {
    return (
      <div className="card locked center-text">
        <StatusIcon name="lock" size={28} />
        <h3>Komisi Kurator Terkunci</h3>
        <p className="muted small">Terbuka di Level {CURATOR_LEVEL}. Saat ini kamu di Level {lvl}.</p>
      </div>
    );
  }
  if (!s.relaxed && s.reputation < MIN_CURATOR_REP) {
    return (
      <div className="card locked center-text">
        <StatusIcon name="shield" size={28} color="#94A3B8" />
        <h3>Reputasi Belum Memenuhi Syarat</h3>
        <p className="muted small">
          Dewan Verifikator butuh Reputasi minimal {MIN_CURATOR_REP} (saat ini {s.reputation}/100). Jawab soal dengan teliti &amp; periksa bukti (+2 reputasi/benar) untuk memulihkan!
        </p>
      </div>
    );
  }
  return (
    <div>
      <div className="card">
        <h3 className="icon-heading">
          <StatusIcon name="building" size={20} color="#2563EB" />
          <span>Dewan Verifikator</span>
        </h3>
        <p className="muted small">Ajukan berita mencurigakan untuk dijadikan soal kuis. Tim akan mengkurasi.</p>
        <input className="input" placeholder="Tautan atau judul berita" value={url} onChange={(e) => setUrl(e.target.value)} />
        <textarea className="input" placeholder="Kenapa mencurigakan?" value={why} onChange={(e) => setWhy(e.target.value)} />
        <button
          type="button"
          className="btn btn-primary big"
          disabled={!url.trim()}
          onClick={() => {
            update((p) => ({ submissions: [{ url, why, at: todayStr() }, ...p.submissions], coins: p.coins + 15 }));
            setUrl("");
            setWhy("");
            toast("Terkirim! +15 koin kontribusi", "coin");
          }}
        >
          KIRIM KE KURATOR
        </button>
      </div>
      {s.submissions.map((x, i) => (
        <div key={i} className="card">
          <b>{x.url}</b>
          <div className="muted small inline-icon-text">
            <span>{x.at} •</span>
            <StatusIcon name="clock" size={13} color="#64748B" />
            <span>Menunggu kurasi</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function Settings() {
  const { s, update, reset } = useGame();
  const { startPost } = useSettingsCtx();
  const diff = s.pre && s.post ? pct(s.post.ok, s.post.n) - pct(s.pre.ok, s.pre.n) : 0;
  return (
    <div>
      <div className="card">
        <h3 className="icon-heading">
          <StatusIcon name="chart-up" size={20} color="#2563EB" />
          <span>Uji Dampak (Pre/Post-test)</span>
        </h3>
        <div className="grid2">
          <div className="mini-stat">
            <div className="muted small">Pre-test</div>
            <div className="stat blue">{s.pre ? pct(s.pre.ok, s.pre.n) + "%" : "-"}</div>
          </div>
          <div className="mini-stat">
            <div className="muted small">Post-test</div>
            <div className="stat blue">{s.post ? pct(s.post.ok, s.post.n) + "%" : "-"}</div>
          </div>
        </div>
        {s.pre && s.post && (
          <p className="muted small inline-icon-text">
            <StatusIcon name={diff >= 0 ? "chart-up" : "chart-down"} size={15} color={diff >= 0 ? "#16A34A" : "#DC2626"} />
            <span>Selisih: <b>{diff} poin</b></span>
          </p>
        )}
        <button type="button" className="btn btn-primary big" onClick={startPost}>
          AMBIL POST-TEST (5 SOAL)
        </button>
      </div>

      <div className="card">
        <label className="switch">
          <input type="checkbox" checked={s.relaxed} onChange={(e) => update(() => ({ relaxed: e.target.checked }))} />
          <span>
            <b>Mode Santai</b>
            <div className="muted small">Matikan pengurangan reputasi dan streak padam.</div>
          </span>
        </label>
      </div>

      <div className="card">
        <button
          type="button"
          className="btn btn-ghost big"
          onClick={() => {
            if (confirm("Hapus semua progres?")) reset();
          }}
        >
          RESET DATA PROGRES
        </button>
      </div>
    </div>
  );
}

const SettingsCtx = createContext({});
const useSettingsCtx = () => useContext(SettingsCtx);

/* ---------- Root ---------- */
const NAV = [
  ["home", "Belajar"],
  ["arena", "Tantangan"],
  ["shop", "Toko"],
  ["me", "Profil"],
];

export default function App() {
  const { s, update, recordPlay, toast } = useGame();
  const [tab, setTab] = useState("home");
  const [play, setPlay] = useState(null);
  const [result, setResult] = useState(null);
  const [duelInvite, setDuelInvite] = useState(() => decodeDuel());

  const dismissDuel = () => {
    setDuelInvite(null);
    if (window.location.search.includes("duel=")) {
      window.history.replaceState({}, "", window.location.pathname + window.location.hash);
    }
  };

  const startPlay = (cfg) => {
    let questions, title;
    let opponentName = cfg.opponentName || "Rina";
    let opponentScore = cfg.opponentScore ?? null;
    if (cfg.type === "lesson") {
      questions = byIds(cfg.questionIds);
      title = cfg.title;
    } else if (cfg.type === "daily") {
      questions = dailyQuestions();
      title = "Daily Fact-Check";
    } else if (cfg.type === "viral") {
      questions = [viralQuestion()];
      title = "Kasus Viral 24 Jam";
    } else if (cfg.type === "mystery") {
      questions = [twistQuestion()];
      title = "Mystery News Box";
    } else if (cfg.type === "versus") {
      questions = cfg.questionIds ? byIds(cfg.questionIds) : randomVersusQuestions(3);
      title = `Versus vs ${opponentName}`;
    } else if (cfg.type === "post") {
      questions = byIds(POST_IDS);
      title = "Post-test";
    }
    setPlay({ ...cfg, questions, title, opponentName, opponentScore, key: Date.now() });
  };

  const acceptDuel = (invite) => {
    dismissDuel();
    startPlay({
      type: "versus",
      opponentName: invite.from,
      opponentScore: invite.sc,
      questionIds: invite.q,
    });
  };

  if (!s.onboarded) {
    return (
      <Shell>
        <FirstRun
          duelInvite={duelInvite}
          onQuickDuel={(nick) => {
            update((p) => ({
              onboarded: true,
              name: nick,
              coins: p.coins + 50,
            }));
            acceptDuel(duelInvite);
          }}
        />
      </Shell>
    );
  }

  const reward = (q, ok, info, bonus = 0) => {
    update((p) => {
      let coins = p.coins, xp = p.xp, rep = p.reputation, notes = [];
      if (ok) {
        coins += 10 + calcInvestigationBonus(info.investigated) + bonus;
        xp += 10;
        if (!info.guess && rep < 100) {
          const gain = info.investigated > 0 ? 2 : 1;
          const prevRep = rep;
          rep = Math.min(100, rep + gain);
          if (prevRep < MIN_CURATOR_REP && rep >= MIN_CURATOR_REP) {
            setTimeout(() => toast("Reputasi pulih ≥70! Komisi Kurator aktif kembali", "check-circle"), 0);
          }
        }
      } else if (!p.relaxed) {
        rep -= 5;
        if (info.guess) {
          rep -= 3;
          notes.push("Memalukan! Salah total & asal tebak (-8 reputasi)");
        } else if (info.timeout) {
          notes.push("Lelet sekali! Waktu habis tanpa jawaban (-5 reputasi)");
        } else {
          notes.push("Payah! Tertipu soal ini (-5 reputasi)");
        }
      }
      if (ok && info.guess && !p.relaxed) {
        rep -= 3;
        notes.push("Cuma modal hoki! Asal tebak tanpa cek bukti (-3 reputasi)");
      }
      if (notes.length) setTimeout(() => toast(notes.join(", "), "alert"), 0);
      return {
        coins,
        xp,
        reputation: Math.min(100, Math.max(0, rep)),
        total: p.total + 1,
        correct: p.correct + (ok ? 1 : 0),
        twistCorrect: p.twistCorrect + (ok && q.twist ? 1 : 0),
        collection: ok && !p.collection.includes(q.id) ? [...p.collection, q.id] : p.collection,
      };
    });
  };

  const finish = (results) => {
    const ok = results.filter((r) => r.ok).length;
    const t = play.type;
    let extra = null;
    let passed = true;
    let retryCfg = null;

    if (t === "lesson") {
      const minOk = minPassCount(results.length);
      passed = ok >= minOk;
      if (!passed) {
        extra = (
          <p className="muted inline-icon-text">
            <StatusIcon name="target" size={16} color="#DC2626" />
            <span>Gagal total! Skor hancur begini jangan harap bisa lanjut. Butuh minimal <b>{minOk}/{results.length} benar</b> — buka mata, baca bukti, dan ulangi!</span>
          </p>
        );
        retryCfg = { type: "lesson", lessonId: play.lessonId, questionIds: play.questionIds, title: play.title };
      } else {
        const firstClear = !(s.completedLessons || []).includes(play.lessonId);
        if (firstClear) {
          update((p) => ({
            completedLessons: [...(p.completedLessons || []), play.lessonId],
            coins: p.coins + LESSON_CLEAR_BONUS,
          }));
          extra = (
            <p className="muted inline-icon-text">
              <StatusIcon name="coin" size={16} />
              <span>Tahap lulus! Bonus +{LESSON_CLEAR_BONUS} Fact-Coins</span>
            </p>
          );
        } else {
          extra = <p className="muted">Latihan ulang lulus!</p>;
        }
        recordPlay();
      }
    }
    if (t === "daily") {
      update((p) => ({ dailyDone: todayStr(), coins: p.coins + 20 }));
      recordPlay();
      extra = (
        <p className="muted inline-icon-text">
          <StatusIcon name="coin" size={16} />
          <span>+20 koin bonus penyelesaian</span>
        </p>
      );
    }
    if (t === "viral") {
      update(() => ({ viralDone: todayStr() }));
      recordPlay();
    }
    if (t === "mystery") {
      const r = ok ? [20, 30, 50, 80][Math.floor(Math.random() * 4)] : 0;
      update((p) => ({ coins: p.coins + r }));
      extra = r ? (
        <p className="muted inline-icon-text">
          <StatusIcon name="gift" size={16} />
          <span>Hadiah box: +{r} koin!</span>
        </p>
      ) : (
        <p className="muted">30 koin hangus sia-sia gara-gara tebakan ngawurmu! Sudah bayar mahal, masih saja gagal!</p>
      );
    }
    if (t === "versus") {
      const oppName = play.opponentName || "Rina";
      const bot = typeof play.opponentScore === "number"
        ? play.opponentScore
        : results.map(() => Math.random() < 0.6).filter(Boolean).length;
      const win = ok > bot;
      const draw = ok === bot;
      if (win) update((p) => ({ coins: p.coins + 30 }));
      else if (draw) update((p) => ({ coins: p.coins + 10 }));
      const duelUrl = encodeDuel({ from: s.name || "Detektif", q: play.questions.map((x) => x.id), sc: ok });
      const duelText = `Saya skor ${ok}/${results.length} di Duel Cek Fakta FaktaQuest! Berani kalahkan skor saya di ${results.length} soal yang sama? ${duelUrl} #FaktaQuest`;
      extra = (
        <>
          <p className="muted inline-icon-text">
            {win && <StatusIcon name="trophy" size={16} />}
            {draw && <StatusIcon name="swords" size={16} color="#2563EB" />}
            <span>
              Kamu {ok} vs {oppName} {bot}.{" "}
              {win
                ? "Menang! +30 koin"
                : draw
                  ? "Seri (+10 koin)"
                  : `Dipermalukan oleh ${oppName}! Jangan sok menantang duel kalau cek fakta dasar saja masih hancur!`}
            </span>
          </p>
          <ShareButtons text={duelText} duelUrl={duelUrl} />
        </>
      );
      recordPlay();
    }
    if (t === "post") {
      update(() => ({ post: { ok, n: results.length } }));
      extra = <p className="muted">Post-test tersimpan. Lihat perbandingan di Profil → Setelan.</p>;
    }
    setPlay(null);
    setResult({ results, extra, passed, retryCfg, title: play.title });
  };

  if (play) {
    const rewarded = play.type !== "post";
    return (
      <Shell>
        <Quiz
          key={play.key}
          title={play.title}
          questions={play.questions}
          glow={false}
          showClueBudget={rewarded}
          timeLimitSec={play.type === "viral" ? 60 : null}
          onExit={() => setPlay(null)}
          onAnswer={(q, ok, info) => rewarded && reward(q, ok, info, play.type === "viral" && ok ? 25 : 0)}
          onFinish={finish}
        />
      </Shell>
    );
  }
  if (result) {
    return (
      <Shell>
        <Result
          results={result.results}
          extra={result.extra}
          passed={result.passed}
          title={result.title}
          onRetry={
            result.retryCfg
              ? () => {
                  const cfg = result.retryCfg;
                  setResult(null);
                  startPlay(cfg);
                }
              : undefined
          }
          onDone={() => setResult(null)}
        />
      </Shell>
    );
  }

  return (
    <SettingsCtx.Provider value={{ startPost: () => startPlay({ type: "post" }) }}>
      <Shell
        header={<Header onOpenProfile={() => setTab("me")} onOpenShop={() => setTab("shop")} />}
        nav={
          <nav className="bottom-nav" aria-label="Navigasi utama">
            {NAV.map(([k, l]) => (
              <button
                type="button"
                key={k}
                className={`nav-item ${tab === k ? "on" : ""}`}
                onClick={() => setTab(k)}
              >
                <span className="nav-icon-box">
                  <NavIcon name={k} active={tab === k} />
                </span>
                <span className="nav-label">{l}</span>
              </button>
            ))}
          </nav>
        }
      >
        {duelInvite && (
          <div className="card duel-banner">
            <h3 className="icon-heading">
              <StatusIcon name="swords" size={20} color="#2563EB" />
              <span>Tantangan Duel dari {duelInvite.from}!</span>
            </h3>
            <p className="muted small">
              {duelInvite.sc != null
                ? `${duelInvite.from} mendapat ${duelInvite.sc}/${duelInvite.q.length}. Mainkan ${duelInvite.q.length} soal yang sama untuk melampauinya!`
                : `Jawab ${duelInvite.q.length} soal cek fakta yang sama!`}
            </p>
            <div className="row">
              <button type="button" className="btn btn-primary small" onClick={() => acceptDuel(duelInvite)}>
                TERIMA TANTANGAN
              </button>
              <button type="button" className="btn btn-ghost small" onClick={dismissDuel}>
                Abaikan
              </button>
            </div>
          </div>
        )}
        {tab === "home" && <Home startPlay={startPlay} />}
        {tab === "arena" && <Arena startPlay={startPlay} />}
        {tab === "shop" && <Shop />}
        {tab === "me" && <Profile />}
      </Shell>
    </SettingsCtx.Provider>
  );
}

function Header({ onOpenProfile, onOpenShop }) {
  const { s } = useGame();
  return (
    <header className="topbar">
      <button type="button" className="top-user" onClick={onOpenProfile} aria-label="Buka profil">
        <AvatarSvg id={s.avatar} size={36} />
        <span className="lvl-pill">Lv {levelOf(s.xp)}</span>
      </button>
      <div className="status-group">
        <div className="status-pill streak" title="Streak harian">
          <StatusIcon name="flame" size={20} />
          <span>{s.streak}</span>
        </div>
        <div className="status-pill points" title="Poin XP">
          <StatusIcon name="star" size={20} />
          <span>{s.xp}</span>
        </div>
        <button type="button" className="status-pill coins" onClick={onOpenShop} title="Fact-Coins">
          <StatusIcon name="coin" size={20} />
          <span>{s.coins}</span>
        </button>
      </div>
    </header>
  );
}

function Shell({ header, nav, children }) {
  return (
    <div className="app">
      {header}
      <main>{children}</main>
      {nav}
    </div>
  );
}
