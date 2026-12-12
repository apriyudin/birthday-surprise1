/* =====================================================
   ✏️  EDIT BAGIAN INI SAJA UNTUK MENGGANTI ISI WEBSITE
   ===================================================== */
const CONFIG = {
  name: "DEVI HERDIANA",
  nickname: "from MAHDIAR",
  passcode: "281126",               // 6 digit, ganti dengan kode rahasia kalian
  dateLabel: "DECEMBER 13",
  letterDate: "13 DECEMBER",

  letter: [
    "Selamat bertambah usia yang ke 22, ya. Semoga di umur yang baru ini, banyak hal baik datang menghampirimu, semoga semua yang sedang kamu usahakan bisa tercapai dan segala doa baikmu satu persatu menjadi kenyataan.",
    "Jangan terlalu sering memikirkan hal-hal yang bikin kamu lelah,tetap jadi diri sendiri,dan jangan lupa bahagia.",
    "Semoga senyummu selalu punya alasan untuk hadir setiap harinya, karna tanpa kamu sadari, ada seseorang yang ikut bahagia ketika melihatmu tersenyum .",
    "Oh ya, semoga hari ini kamu sadar kalau ada seseorang yang diam-diam ikut senang melihatmu bahagia :).",
    "Im proud of you, hari ini dan selamanya. 💗"
  ],

  bouquet: [
    { kind: "pink",   x: 150, y: 70,  msg: "Kamu secantik bunga tulip di musim semi, segar dan penuh harapan baru." },
    { kind: "red",    x: 85,  y: 110, msg: "Setiap senyummu membuat duniaku terasa lebih hangat." },
    { kind: "sun",    x: 215, y: 105, msg: "Kamu seperti bunga matahari — selalu membuatku ingin menghadap ke arah cahayamu." },
    { kind: "blue",   x: 50,  y: 170, msg: "Bersamamu, hal-hal biasa jadi terasa luar biasa." },
    { kind: "hibis",  x: 250, y: 165, msg: "Kamu seperti kembang sepatu yang mekar penuh — selalu cerah, selalu memikat." }
  ],

  // taruh foto di assets/photos/ lalu isi nama file-nya. Kosongkan src untuk placeholder.
  photos: [
    { src: "assets/photos/foto1.jpeg", title: "Gaya Tanpa Tara",    caption: "Kesederhanaan adalah keindahan yang paling jujur." },
    { src: "assets/photos/foto2.jpeg", title: "Aura Hangat Mu",     caption: "Kehadiranmu membuat segala hal terasa lebih hidup." },
    { src: "assets/photos/foto3.jpeg", title: "Momen Berharga",     caption: "Sekecil apa pun, bersamamu adalah hari yang tak terlupa." },
    { src: "assets/photos/foto4.jpeg", title: "Pesona Alami",       caption: "Kamu lebih cantik saat tertawa lepas tanpa dibuat-buat." }
  ],

  timeline: [
    { emoji: "👋", title: "Pertemuan yang Tak Pernah Direncanakan", sub: "Awal Segalanya",
      text: "Berawal dari sekolah Smk Nurul Hikmah yang mungkin hanya tahu nama dan muka aja." },
    { emoji: "💗", title: "Takdir Mempertemukan kita kembali", sub: "Yang tidak disengaja",
      text: "Semesta mempertemukan diar dan devi kembali secara tidak sengaja, lewat interview lazato meskipun gak jadi wkwk." },
    { emoji: "💬", title: "Saling Bertukar kabar", sub: "Percakapan Tak Pernah Terasa Cukup",
      text: "Obrolan apapun dan berkabar di setiap harinya." },
    { emoji: "🌷", title: "Hari Ini dan Seterusnya", sub: "Bab Baru Kita",
      text: "Apa pun yang menanti, aku ingin menulis bab-bab selanjutnya bersama anak mamah wati." }
  ],

  // taruh lagu di assets/music/ (mp3)
  songs: [
    { title: "Semua aku Dirayakan", artist: "Nadin Amizah", src: "assets/music/music 2.mp3", kind: "red"  },
    { title: "Mesra-mesraannya kecil-kecilan dulu",     artist: "Sal Priadi",         src: "assets/music/music 1.mp3", kind: "pink" },
    { title: "Shape of my heart",           artist: "Backstreet boys",  src: "assets/music/music 3.mp3", kind: "hibis"}
  ],

  notes: [
    { e: "🌸", t: "Terima kasih sudah menerima hadirnya anak mang haer, di hidupmu." },
    { e: "🌟", t: "Terima kasih telah menjadi pendengar terbaik di setiap harinya." },
    { e: "☀️", t: "Terima kasih karena tawamu selalu berhasil memperbaiki hariku." },
    { e: "🤝", t: "Terima kasih sudah percaya padaku meskipun kadang ngeyel." },
    { e: "🍀", t: "Terima kasih mamah wati telah melahirkan seorang princess yang nyebelin." },
    { e: "🎶", t: "Terima kasih sudah menjadikan hal-hal kecil terasa seperti kenangan besar." },
    { e: "🌙", t: "Terima kasih sudah ada, itu saja sudah lebih dari cukup." },
    { e: "💌", t: "Terima kasih sudah menjadi alasan aku tersenyum sebelum tidur." }
  ]
};

/* =====================================================
   KODE UTAMA
   ===================================================== */
const $ = (s, r = document) => r.querySelector(s);
const rand = (a, b) => Math.random() * (b - a) + a;

/* ---------- bunga SVG ---------- */
const PALETTES = {
  pink:  { p1: "#ff6f9f", p2: "#ffb3cf", c: "#ffd166", n: 8,  rx: 9,   ry: 17 },
  red:   { p1: "#e8344f", p2: "#ff7a8c", c: "#ffd166", n: 7,  rx: 11,  ry: 17 },
  blue:  { p1: "#3d8bff", p2: "#8cc8ff", c: "#ffe27a", n: 6,  rx: 10,  ry: 18 },
  sun:   { p1: "#ffb400", p2: "#ffd84d", c: "#5a2d0c", n: 14, rx: 5,   ry: 17 },
  hibis: { p1: "#ff4f9a", p2: "#ff9ccc", c: "#ffe27a", n: 5,  rx: 13,  ry: 18 },
  white: { p1: "#e9d5ff", p2: "#ffffff", c: "#ffd166", n: 9,  rx: 8,   ry: 17 }
};
function flowerSVG(kind) {
  const f = PALETTES[kind] || PALETTES.pink;
  let petals = "";
  for (let layer = 0; layer < 2; layer++) {
    const color = layer ? f.p2 : f.p1, off = layer ? 180 / f.n : 0, scale = layer ? 0.72 : 1;
    for (let i = 0; i < f.n; i++) {
      petals += `<ellipse cx="0" cy="${-f.ry * scale}" rx="${f.rx * scale}" ry="${f.ry * scale}" fill="${color}"
        transform="rotate(${(i * 360) / f.n + off})"/>`;
    }
  }
  return `<svg viewBox="-40 -40 80 80" xmlns="http://www.w3.org/2000/svg">${petals}
    <circle r="${kind === "sun" ? 11 : 6.5}" fill="${f.c}"/></svg>`;
}
$("#loaderFlower").innerHTML = flowerSVG("pink");
$("#lockIcon").innerHTML = flowerSVG("pink");

/* ---------- bunga jatuh di latar ---------- */
const kinds = Object.keys(PALETTES);
const bg = $("#bg-flowers");
for (let i = 0; i < 18; i++) {
  const d = document.createElement("div");
  d.className = "fall";
  d.innerHTML = flowerSVG(kinds[i % kinds.length]);
  const size = rand(18, 44);
  d.style.cssText = `left:${rand(0, 100)}%;width:${size}px;--dx:${rand(-120, 120)}px;
    animation-duration:${rand(14, 28)}s;animation-delay:${-rand(0, 28)}s`;
  bg.appendChild(d);
}

/* ---------- confetti ---------- */
function confetti(x, y, n = 28, colors = ["#ff8fb8", "#ffd166", "#8cc8ff", "#fff", "#ff6f9f"]) {
  for (let i = 0; i < n; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = x + "px"; c.style.top = y + "px";
    c.style.background = colors[i % colors.length];
    document.body.appendChild(c);
    const a = rand(0, Math.PI * 2), dist = rand(60, 220);
    c.animate([
      { transform: "translate(0,0) rotate(0)", opacity: 1 },
      { transform: `translate(${Math.cos(a) * dist}px,${Math.sin(a) * dist + 120}px) rotate(${rand(200, 720)}deg)`, opacity: 0 }
    ], { duration: rand(900, 1700), easing: "cubic-bezier(.1,.7,.3,1)" }).onfinish = () => c.remove();
  }
}

/* ---------- 2. kode rahasia ---------- */
$("#lockTitle").textContent = `Untuk ${CONFIG.name}, ${CONFIG.nickname}`;
$("#heroName").textContent = CONFIG.name;
$("#heroDate").textContent = `${CONFIG.dateLabel} · THE MOST SPECIAL DAY`;
$("#heroMsg").textContent = `Happy Birthday! ${CONFIG.name} yang ke 22 🌸`;
$("#letterDate").textContent = CONFIG.letterDate;
$("#letterTitle").textContent = `${CONFIG.name}- yang nyebelin, 🌸`;
document.title = `Selamat Ulang Tahun, ${CONFIG.name} 🌸`;

const LEN = CONFIG.passcode.length;
let entered = "";
const dots = $("#dots"), keypad = $("#keypad");
dots.innerHTML = "<span></span>".repeat(LEN);
["1","2","3","4","5","6","7","8","9","x","0","ok"].forEach(k => {
  const b = document.createElement("button");
  b.className = "key" + (k === "ok" ? " enter" : "");
  b.textContent = k === "x" ? "✕" : k === "ok" ? "↵" : k;
  b.onclick = () => press(k);
  keypad.appendChild(b);
});
function renderDots() { [...dots.children].forEach((d, i) => d.classList.toggle("on", i < entered.length)); }
function press(k) {
  if (k === "x") entered = entered.slice(0, -1);
  else if (k === "ok") return check();
  else if (entered.length < LEN) entered += k;
  renderDots();
  if (entered.length === LEN && k !== "x") setTimeout(check, 200);
}
function check() {
  if (entered.length < LEN) return;
  if (entered === CONFIG.passcode) {
    swap($("#lock"), $("#gift"));
  } else {
    dots.classList.add("shake");
    setTimeout(() => { dots.classList.remove("shake"); entered = ""; renderDots(); }, 450);
  }
}
document.addEventListener("keydown", e => {
  if ($("#lock").classList.contains("hidden")) return;
  if (/^\d$/.test(e.key)) press(e.key);
  else if (e.key === "Backspace") press("x");
  else if (e.key === "Enter") press("ok");
});
function swap(from, to) {
  from.classList.add("fade-out");
  setTimeout(() => { from.classList.add("hidden"); to.classList.remove("hidden"); }, 600);
}

/* ---------- 1. loader → kode ---------- */
document.body.classList.add("locked");
window.addEventListener("load", () => {
  setTimeout(() => {
    $("#loader").classList.add("fade-out");
    $("#lock").classList.remove("hidden");
    setTimeout(() => $("#loader").classList.add("hidden"), 800);
  }, 2200);
});

/* ---------- 3. buka hadiah → ledakan bunga → halaman utama ---------- */
$("#giftBox").onclick = () => {
  const burst = $("#burst");
  for (let i = 0; i < 46; i++) {
    const d = document.createElement("div");
    d.className = "bf";
    const s = rand(120, 280);
    d.innerHTML = flowerSVG(kinds[i % kinds.length]);
    d.style.cssText = `left:${rand(-5, 95)}%;top:${rand(-8, 92)}%;width:${s}px;--r:${rand(-90, 90)}deg;animation-delay:${i * 28}ms`;
    burst.appendChild(d);
  }
  startMusic();
  setTimeout(() => {
    $("#gift").classList.add("hidden");
    $("#main").classList.remove("hidden");
    $("#musicFab").classList.remove("hidden");
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    burst.classList.add("out");
    setTimeout(() => { burst.innerHTML = ""; burst.classList.remove("out"); }, 1100);
    initReveal();
  }, 1700);
};

/* ---------- 4. kue ---------- */
const cake = $("#cake");
cake.onclick = e => {
  const blown = cake.classList.toggle("blown");
  $("#cakeHint").textContent = blown ? "Make a wish! 🎉 (tap lagi untuk menyalakan)" : "Tap lilin untuk meniupnya! 🎂";
  if (blown) { const r = cake.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + 20, 60); }
};

/* ---------- surat ---------- */
$("#letterBody").innerHTML = CONFIG.letter.map(t => `<p>${t}</p>`).join("");

/* ---------- buket ---------- */
const stems = $("#stems"), bouquetEl = $("#bouquet");
CONFIG.bouquet.forEach(b => {
  stems.insertAdjacentHTML("beforeend", `<line x1="150" y1="240" x2="${b.x}" y2="${b.y}"/>`);
  const btn = document.createElement("button");
  btn.className = "bloom-btn";
  btn.style.left = b.x + "px"; btn.style.top = b.y + "px";
  btn.style.animationDelay = rand(0, 2) + "s";
  btn.innerHTML = flowerSVG(b.kind);
  btn.onclick = () => {
    document.querySelectorAll(".bloom-btn").forEach(x => x.classList.remove("active"));
    btn.classList.add("active");
    const q = $("#bouquetQuote");
    q.style.opacity = 0;
    setTimeout(() => { q.textContent = `"${b.msg}"`; q.style.opacity = 1; }, 250);
    const r = btn.getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top + r.height / 2, 14);
  };
  bouquetEl.appendChild(btn);
});

/* ---------- foto ---------- */
const grid = $("#photoGrid");
CONFIG.photos.forEach((p, i) => {
  const el = document.createElement("div");
  el.className = "polaroid reveal";
  el.style.setProperty("--tilt", (i % 2 ? 1.5 : -1.5) + "deg");
  const img = p.src ? `style="background-image:url('${p.src}')"` : "";
  el.innerHTML = `<div class="img" ${img}>${p.src ? "" : "🌸"}</div>
    <h4>${p.title}</h4><p>${p.caption}</p>
    <div class="cover"><span>📷</span>Ketuk untuk mengungkap</div>`;
  const cover = $(".cover", el);
  cover.onclick = () => { cover.classList.add("gone"); const r = el.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2, 18); };
  grid.appendChild(el);
});

/* ---------- timeline ---------- */
const tl = $("#timeline");
CONFIG.timeline.forEach((t, i) => {
  const side = i % 2 ? "left" : "right";
  tl.insertAdjacentHTML("beforeend", `
    <div class="t-item ${side} reveal"><div class="t-dot"></div>
      <div class="t-head"><span>${t.emoji}</span><h4>${t.sub}</h4></div>
      <h4 style="font-family:var(--serif)">${t.title}</h4>
      <p>${t.text}</p></div>`);
});

/* ---------- musik ---------- */
const audio = $("#audio"), fab = $("#musicFab"), disc = $("#disc");
let cur = 0, started = false;
const fmt = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";
const list = $("#playlist");
CONFIG.songs.forEach((s, i) => {
  const li = document.createElement("li");
  li.innerHTML = `<span class="no">${i + 1}</span>
    <div class="info"><b>${s.title}</b><small>${s.artist}</small></div>
    <div style="width:22px">${flowerSVG(s.kind)}</div>`;
  li.onclick = () => { load(i); audio.play().catch(() => {}); };
  list.appendChild(li);
});
function load(i) {
  cur = (i + CONFIG.songs.length) % CONFIG.songs.length;
  const s = CONFIG.songs[cur];
  audio.src = s.src;
  $("#songTitle").textContent = s.title;
  $("#songArtist").textContent = s.artist;
  [...list.children].forEach((li, k) => li.classList.toggle("active", k === cur));
}
function syncUI() {
  const playing = !audio.paused;
  $("#playBtn").textContent = playing ? "⏸" : "▶";
  disc.classList.toggle("spin", playing);
  fab.classList.toggle("spin", playing);
}
function startMusic() {
  if (started) return;
  started = true;
  audio.play().catch(() => {});
}
load(0);
audio.addEventListener("play", syncUI);
audio.addEventListener("pause", syncUI);
audio.addEventListener("ended", () => { load(cur + 1); audio.play().catch(() => {}); });
audio.addEventListener("loadedmetadata", () => $("#timeTotal").textContent = fmt(audio.duration));
audio.addEventListener("timeupdate", () => {
  $("#timeNow").textContent = fmt(audio.currentTime);
  if (audio.duration) $("#seek").value = (audio.currentTime / audio.duration) * 100;
});
$("#seek").oninput = e => { if (audio.duration) audio.currentTime = (e.target.value / 100) * audio.duration; };
$("#playBtn").onclick = () => (audio.paused ? audio.play().catch(() => {}) : audio.pause());
$("#prevBtn").onclick = () => { load(cur - 1); audio.play().catch(() => {}); };
$("#nextBtn").onclick = () => { load(cur + 1); audio.play().catch(() => {}); };
fab.onclick = () => (audio.paused ? audio.play().catch(() => {}) : audio.pause());

/* ---------- toples ---------- */
const jarNotes = $("#jarNotes");
const noteColors = ["#ffd166", "#8cc8ff", "#ff9ebd", "#b8f0c8", "#d6b3ff"];
for (let i = 0; i < 12; i++) {
  jarNotes.insertAdjacentHTML("beforeend",
    `<rect x="${rand(26, 80)}" y="${rand(92, 128)}" width="20" height="13" rx="2" fill="${noteColors[i % 5]}"
      transform="rotate(${rand(-50, 50)} 60 110)"/>`);
}
let order = [], jarBusy = false, shown = 0;
$("#shakeBtn").onclick = () => {
  if (jarBusy) return;
  jarBusy = true;
  const jar = $("#jar"), card = $("#noteCard");
  card.classList.remove("show");
  jar.classList.add("shaking");
  const r = jar.getBoundingClientRect();
  confetti(r.left + r.width / 2, r.top + 40, 24, noteColors);
  setTimeout(() => {
    jar.classList.remove("shaking");
    if (!order.length) order = CONFIG.notes.map((_, i) => i).sort(() => Math.random() - 0.5);
    const n = CONFIG.notes[order.pop()];
    shown = (shown % CONFIG.notes.length) + 1;
    $("#noteEmoji").textContent = n.e;
    $("#noteText").textContent = `"${n.t}"`;
    $("#noteCount").textContent = `CATATAN ${shown} DARI ${CONFIG.notes.length}`;
    card.classList.add("show");
    jarBusy = false;
  }, 650);
};

/* ---------- animasi muncul saat scroll ---------- */
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add("show", "on");
      if (en.target.classList.contains("letter")) lightLetter();
    });
  }, { threshold: 0.18 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}
function lightLetter() {
  document.querySelectorAll("#letterBody p").forEach((p, i) => setTimeout(() => p.classList.add("lit"), 900 + i * 1400));
}
