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

const ROAST_BLIND_GUESS = [
  { head: "Asal Tebak & Salah Total!", body: "Satu bukti pun tidak kamu buka, main pencet asal-asalan dalam hitungan detik, lalu salah pula?! Malas baca sekaligus sok tahu itu kombinasi paling memalukan!" },
  { head: "Bukan Detektif, Cuma Tukang Judi!", body: "Otak dipakai buat memeriksa bukti, bukan buat judi tebak kancing! Pantas saja kamu jadi sasaran paling empuk penyebar hoaks!" },
  { head: "Gelar Detektif Tidak Layak Dipakai!", body: "Ngapain menyandang gelar detektif kalau klik satu petunjuk saja malas?! Tebakan ngawurmu bikin malu seluruh markas!" },
  { head: "Alergi Verifikasi!", body: "Asal sambar tombol tanpa baca bukti sedikit pun! Persis kelakuan penyebar berita palsu yang alergi verifikasi!" },
  { head: "Cepat Pencet, Cepat Malu!", body: "Belum sampai tiga detik sudah nekat nebak tanpa membuka satu bukti pun?! Kecepatanmu hanya membuktikan kecerobohanmu!" },
  { head: "Buta Bukti, Sok Yakin!", body: "Lima tombol bukti terpampang jelas di depan mata dan semuanya kamu abaikan! Jangan heran kalau jawabanmu hancur total!" },
  { head: "Modal Jempol Doang!", body: "Mengandalkan insting kosong tanpa investigasi? Ini bukan kuis keberuntungan, ini tes kecerdasan cek fakta!" },
  { head: "Malas Membaca, Rajin Salah!", body: "Bukti tidak dibuka, judul tidak dicerna, langsung tebak lalu gagal! Kalau begini caranya, berita abal-abal pun bakal mengalahkanmu!" },
  { head: "Kecerobohan Tingkat Akut!", body: "Buka satu petunjuk saja tidak sudi, tapi berani-beraninya mengambil kesimpulan?! Sikap cerobohmu adalah musuh terbesar literasi!" },
  { head: "Detektif Palsu Ketahuan!", body: "Aksi tebak buta kurang dari tiga detik langsung terbongkar! Markas tidak butuh penebak asal yang cuma mengandalkan nasib!" },
];

const ROAST_FELL_FOR_HOAX = [
  { head: "Tertipu Mentah-Mentah!", body: "Hoaks murahan seperti ini saja langsung kamu telan bulat-bulat?! Pembuat berita palsu tertawa puas melihat betapa gampangnya kamu dikibuli!" },
  { head: "Copot Lencana Detektifmu!", body: "Payah sekali! Klaim palsu sejelas ini masih kamu anggap fakta?! Copot saja lencana detektifmu sekarang juga!" },
  { head: "Kejanggalan Segede Gajah Lewat!", body: "Logikamu dipakai tidak?! Bukti kejanggalannya sudah ada di depan mata, masih saja tertipu mentah-mentah oleh akal-akalan murahan!" },
  { head: "Korban Paling Lugu!", body: "Memalukan! Berita palsu semudah ini saja lolos dari matamu—kamu bukannya memberantas hoaks, malah jadi korban paling lugu!" },
  { head: "Sasaran Empuk Penipu!", body: "Judul sensasional atau domain abal-abal begini langsung membuatmu percaya?! Penipu online pasti sangat berterima kasih atas kepolosanmu!" },
  { head: "Lulusan Grup Chat Sebelah?!", body: "Cara berpikirmu persis orang yang langsung menyebar pesan berantai tanpa cek sumber! Gagal total menyaring kebohongan!" },
  { head: "Analisis Nihil, Percaya Maksimal!", body: "Tidak ada rujukan sah, bukti janggal semua, tapi kamu masih saja mengangguk percaya?! Kemampuan verifikasimu benar-benar memprihatinkan!" },
  { head: "Dimakan Umpan Palsu!", body: "Umpan murahan seperti ini saja langsung kamu lahap tanpa curiga?! Kalau di dunia nyata, akun dan datamu sudah habis digasak penipu!" },
  { head: "Buta Terhadap Tanda Bahaya!", body: "Bendera merah hoaks berkibar di mana-mana, dan kamu malah menutup mata?! Latihan sekeras apa pun percuma kalau tidak mau kritis!" },
  { head: "Bikin Malu Tim Cek Fakta!", body: "Tugasmu membongkar kebohongan, bukan malah melegitimasinya! Jawabanmu barusan adalah aib terbesar di ruang investigasi!" },
];

const ROAST_DOUBTED_FACT = [
  { head: "Tebakan Ngawur & Memalukan!", body: "Informasi resmi yang jelas rujukannya malah kamu teriaki hoaks?! Bedakan sikap kritis dengan malas membaca bukti!" },
  { head: "Buta Domain Resmi!", body: "Ngawur total! Sumber valid berdomain resmi malah kamu tuduh palsu. Mata detektif macam apa yang buta membedakan rilis resmi?!" },
  { head: "Membuang Fakta ke Tempat Sampah!", body: "Kacau sekali! Fakta valid saja kamu buang ke tempat sampah karena gagal paham bukti sesederhana ini!" },
  { head: "Asal Tuduh Tanpa Dasar!", body: "Asal tuduh hoaks tanpa mencerna sumbernya! Kalau rilis lembaga resmi saja kamu salahkan, kemampuan analisismu benar-benar parah!" },
  { head: "Paranoid Tidak Pada Tempatnya!", body: "Curiga boleh, asal-asalan jangan! Berita faktual dengan sumber otoritatif malah kamu cap bohong—sungguh analisis yang payah!" },
  { head: "Gagal Paham Bukti Sah!", body: "Domain resmi, tanggal jelas, sumber terverifikasi—semuanya ada! Bagaimana bisa otakmu menyimpulkan ini hoaks?!" },
  { head: "Tumpul Membedakan Kebenaran!", body: "Kalau informasi benar saja kamu anggap palsu, berarti tokomu tidak punya standar verifikasi sama sekali! Benar-benar memalukan!" },
  { head: "Fitnah Terhadap Fakta!", body: "Kamu baru saja memfitnah rilis resmi sebagai hoaks! Bukannya meluruskan informasi publik, kamu malah ikut mengacaukan kebenaran!" },
  { head: "Membaca Bukti Setengah Hati!", body: "Pasti cuma melirik judul lalu asal vonis hoaks! Detektif kelas amatir pun masih tahu cara memeriksa domain lembaga resmi!" },
  { head: "Evaluasi Kacau Balau!", body: "Semua indikator keaslian terpenuhi dan kamu masih menjawab hoaks?! Kemampuan membaca datamu perlu diulang dari nol!" },
];

const ROAST_TIMEOUT = [
  { head: "Waktu Habis, Lamban Sekali!", body: "Waktu 60 detik habis cuma dipakai bengong?! Keburu satu negara tertipu hoaks gara-gara detektif lamban sepertimu!" },
  { head: "Kalah Cepat dari Hoaks!", body: "Lelet dan peragu! Berita palsu menyebar dalam hitungan detik, sementara kamu melamun sampai waktu habis!" },
  { head: "Membeku di Ruang Kasus!", body: "Gagal total karena kelamaan mikir! Detektif macam apa yang membeku di depan satu kasus saja?!" },
  { head: "Tidur di Meja Investigasi?!", body: "Satu menit penuh berlalu tanpa satu keputusan pun! Di lapangan nyata, kelambananmu bikin korban berjatuhan!" },
  { head: "Ragu-Ragu Berujung Sia-Sia!", body: "Muter-muter terus tanpa berani menentukan sikap sampai alarm berbunyi! Ragu-ragu seperti itu tidak ada gunanya!" },
  { head: "Keburu Basi Kasusnya!", body: "60 detik terbuang percuma! Saat kamu masih menatap layar dengan tatapan kosong, hoaksnya sudah viral ke ribuan grup!" },
  { head: "Refleks Kura-Kura!", body: "Untuk ukuran kasus darurat 24 jam, kecepatan berpikir kamu jauh di bawah standar! Bangun dan bergerak lebih taktis!" },
  { head: "Tanpa Keputusan Adalah Kekalahan!", body: "Tidak menjawab berarti menyerah sebelum bertanding! Markas tidak membiayai detektif yang cuma diam menatap jam!" },
  { head: "Lumpuh Analisis!", body: "Lima bukti sederhana saja bikin kamu kehabisan 60 detik tanpa hasil?! Latih ketajaman matamu jangan cuma melamun!" },
  { head: "Alarm Bunyi, Nilai Nol!", body: "Waktu habis tanpa satu pun tombol berani kamu tekan! Penakut sekaligus lamban bukan ciri seorang detektif fakta!" },
];

const PRAISE_CAUGHT_HOAX = [
  { head: "Tepat! Hoaks Terbongkar!", body: "Tajam sekali! Celah kebohongannya langsung kamu tangkap sebelum sempat menyesatkan orang lain." },
  { head: "Insting Detektif Kelas Atas!", body: "Klaim palsu itu tidak berkutik di depan analisismu. Pembacaan buktinya bersih dan akurat!" },
  { head: "Sempurna! Jangan Kasih Celah!", body: "Kamu berhasil membongkar tipu dayanya dengan teliti. Satu lagi berita bohong berhasil dihentikan!" },
  { head: "Mata Elang Cek Fakta!", body: "Janggal sedikit langsung terendus! Ketelitianmu memeriksa petunjuk membuat hoaks ini gagal total." },
  { head: "Analisis Mematikan!", body: "Tidak ada ruang bagi rekayasa di hadapanmu. Langkah verifikasimu tepat sasaran dari awal sampai akhir!" },
  { head: "Kebal Umpan Sensasional!", body: "Judul heboh tidak berhasil memancing emosimu. Kamu tetap rasional dan membuktikan kepalsuannya!" },
  { head: "Klaim Palsu Tumbang!", body: "Luar biasa! Kamu membuktikan bahwa pemeriksaan bukti yang cermat selalu mengalahkan propaganda murahan." },
  { head: "Verifikasi Tanpa Cela!", body: "Dari pola kalimat sampai keaslian sumber, semuanya kamu kuliti dengan rapi. Kerja detektif yang brilian!" },
  { head: "Penjaga Gerbang Literasi!", body: "Andai semua pembaca seteliti kamu, penyebar hoaks tidak akan punya panggung lagi. Pertahankan ketajaman ini!" },
  { head: "Skakmat untuk Pembuat Hoaks!", body: "Trik manipulasi di kasus ini langsung terbaca jelas olehmu. Jawaban tepat dan penuh perhitungan!" },
];

const PRAISE_VERIFIED_FACT = [
  { head: "Tepat! Fakta Terverifikasi!", body: "Hebat! Kamu tidak terjebak rasa curiga berlebihan dan mampu mengenali keabsahan rilis resmi." },
  { head: "Kritis Sekaligus Objektif!", body: "Inilah ciri detektif sejati: tahu kapan harus meragukan dan tahu kapan bukti sahih layak dipercaya." },
  { head: "Rujukan Sah Terkonfirmasi!", body: "Bagus sekali! Kamu memvalidasi domain resmi dan kesesuaian sumbernya dengan sangat cermat." },
  { head: "Akurat & Berimbang!", body: "Tidak semua berita perlu dicap hoaks, dan kamu membuktikan mampu membedakan fakta resmi dengan tepat!" },
  { head: "Lolos Uji Objektivitas!", body: "Ketelitianmu membaca konteks dan sumber kredibel membuat verifikasi fakta ini tuntas tanpa keraguan." },
  { head: "Detektif Fakta Sejati!", body: "Kamu berhasil mengonfirmasi kebenaran informasi lewat jejak otoritas dan dokumentasi yang valid. Mantap!" },
  { head: "Terukur & Terpercaya!", body: "Keputusanmu berdasarkan bukti nyata, bukan asumsi kosong. Fakta tervalidasi dengan sempurna!" },
  { head: "Kepekaan Sumber Terbaik!", body: "Mata detektifmu langsung mengenali konsistensi antara judul, tanggal, dan lembaga resminya. Keren!" },
  { head: "Fakta Lolos Verifikasi!", body: "Informasi yang bermanfaat berhasil kamu selamatkan dari tuduhan keliru. Analisis yang sangat matang!" },
  { head: "Standar Markas Terpenuhi!", body: "Cepat mengenali kredibilitas dan tetap memeriksa bukti pendukung—itulah cara kerja verifikator andal!" },
];

const ROAST_LUCKY_GUESS = [
  { head: "Cuma Menang Hoki!", body: "Kebetulan benar padahal asal pencet tanpa buka bukti! Jangan bangga dulu, tebakan buta begini tetap memotong reputasimu!" },
  { head: "Benar Jalur Keberuntungan!", body: "Jangan senyum dulu! Kamu cuma beruntung 50:50 karena menembak membabi buta tanpa membuka satu petunjuk pun!" },
  { head: "Akurasi Semu!", body: "Di kertas memang benar, tapi di meja verifikasi ini memalukan! Detektif tidak bekerja dengan melempar koin!" },
  { head: "Hoki Hari Ini, Tertipu Besok!", body: "Mengandalkan tebakan kilat kurang dari 3 detik itu kebiasaan buruk. Kali ini lolos, kasus berikutnya pasti hancur!" },
  { head: "Reputasi Tetap Terpotong!", body: "Markas tahu kamu tidak membaca buktinya sama sekali! Kemenangan tanpa verifikasi tidak layak dirayakan!" },
  { head: "Menang Nasib, Kalah Etika!", body: "Satu bukti saja tidak disentuh, langsung sambar tombol dalam sekejap! Kebetulan benar bukan bukti kamu jago!" },
  { head: "Jangan Jadikan Kebiasaan!", body: "Jawabannya kebetulan cocok, tapi cara mainmu persis penjudi! Biasakan cek minimal satu bukti sebelum memilih!" },
  { head: "Nyaris Mempermalukan Diri Sendiri!", body: "Cuma beda tipis dari salah total! Menjawab tanpa bukti di bawah 3 detik adalah pelanggaran prosedur detektif!" },
  { head: "Selamat Karena Peluang 50%!", body: "Hanya karena pilihannya ada dua bukan berarti kamu boleh asal klik! Lain kali buka bukti atau siap-siap dikibuli hoaks!" },
  { head: "Peringatan Keras: Cek Buktinya!", body: "Skormu naik karena hoki, tapi reputasimu turun karena ceroboh! Tidak ada penghargaan untuk detektif yang malas memeriksa!" },
];

function pickVariant(arr, lastMapRef, poolKey) {
  const prev = lastMapRef.current[poolKey];
  let idx = Math.floor(Math.random() * arr.length);
  if (arr.length > 1 && idx === prev) {
    idx = (idx + 1 + Math.floor(Math.random() * (arr.length - 1))) % arr.length;
  }
  lastMapRef.current[poolKey] = idx;
  return arr[idx];
}

function buildFeedback(ok, q, { guess, timeout }, lastMapRef) {
  let poolKey, arr, feedbackTone;
  if (!ok) {
    feedbackTone = "roast";
    if (timeout) {
      poolKey = "timeout";
      arr = ROAST_TIMEOUT;
    } else if (guess) {
      poolKey = "blind_guess";
      arr = ROAST_BLIND_GUESS;
    } else if (q.label === "hoax") {
      poolKey = "fell_hoax";
      arr = ROAST_FELL_FOR_HOAX;
    } else {
      poolKey = "doubted_fact";
      arr = ROAST_DOUBTED_FACT;
    }
  } else if (guess) {
    feedbackTone = "warn";
    poolKey = "lucky_guess";
    arr = ROAST_LUCKY_GUESS;
  } else {
    feedbackTone = "praise";
    if (q.label === "hoax") {
      poolKey = "caught_hoax";
      arr = PRAISE_CAUGHT_HOAX;
    } else {
      poolKey = "verified_fact";
      arr = PRAISE_VERIFIED_FACT;
    }
  }
  const picked = pickVariant(arr, lastMapRef, poolKey);
  return { feedbackHead: picked.head, feedbackBody: picked.body, feedbackTone };
}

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
  const lastFeedbackRef = useRef({});
  const q = questions[i];

  useEffect(() => {
    if (timeLimitSec == null || answer) return;
    if (timeLeft <= 0) {
      const investigated = Object.keys(opened).length;
      const info = { investigated, guess: false, secs: timeLimitSec, timeout: true };
      const fb = buildFeedback(false, q, info, lastFeedbackRef);
      setAnswer({ pick: null, ok: false, timeout: true, ...fb });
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
    const fb = buildFeedback(ok, q, info, lastFeedbackRef);
    setAnswer({ pick, ok, ...fb });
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
              {answer.feedbackHead} — Ini {q.label === "hoax" ? "HOAKS" : "FAKTA"}
            </h3>
          </div>
          {answer.feedbackBody && <p className={`roast-text ${answer.feedbackTone || ""}`}>{answer.feedbackBody}</p>}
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
