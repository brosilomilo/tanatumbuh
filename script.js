/* ==========================================================
   Tanatumbuh — script.js (versi elegan, statis)
   Hanya perilaku kecil: navigasi, menu HP, animasi muncul, tautan WhatsApp.
   ========================================================== */

/* Nomor WhatsApp (format 62..., tanpa +). Ganti di sini, semua tombol ikut berubah.
   Nomor ini diambil dari bio Instagram; pastikan itu nomor resmi. */
const WA = "628136728580";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// tautan WhatsApp: tombol bertanda data-wa memakai nomor di atas
$$("[data-wa]").forEach(a => {
  const text = a.hasAttribute("data-wa-text") ? new URL(a.href).searchParams.get("text") : "";
  a.href = `https://wa.me/${WA}` + (text ? `?text=${encodeURIComponent(text)}` : "");
});

$("#yr").textContent = new Date().getFullYear();

// navigasi: transparan di atas hero, krem buram setelah digulir
const nav = $("#nav");
const onScroll = () => {
  const open = $("#sheet").classList.contains("open");
  nav.classList.toggle("solid", scrollY > 40 && !open);
  nav.classList.toggle("menu-open", open);
};
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// menu layar penuh di HP
const burger = $("#burger"), sheet = $("#sheet");
const setSheet = open => {
  sheet.classList.toggle("open", open);
  sheet.setAttribute("aria-hidden", String(!open));
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  document.body.classList.toggle("lock", open);
  onScroll();
};
burger.addEventListener("click", () => setSheet(!sheet.classList.contains("open")));
$$("a", sheet).forEach(a => a.addEventListener("click", () => setSheet(false)));
addEventListener("keydown", e => { if (e.key === "Escape") setSheet(false); });
matchMedia("(min-width: 981px)").addEventListener("change", e => { if (e.matches) setSheet(false); });

// halaman: satu file, tampil sesuai alamat (#suasana, #menu, dst.)
const views = $$("[data-view]");
const route = () => {
  const name = location.hash.slice(1);
  if (name === "top") return;
  const view = views.find(v => v.dataset.view === name) || views[0];
  views.forEach(v => v.hidden = v !== view);
  document.title = "Tanatumbuh | " + view.dataset.title;
  $$(".nav a, .sheet a").forEach(a => a.getAttribute("href") === "#" + view.dataset.view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  setSheet(false);
  scrollTo({ top: 0, behavior: "instant" });
};
addEventListener("hashchange", route);
route();

// saring menu
$$("[data-filter]").forEach(b => b.addEventListener("click", () => {
  $$("[data-filter]").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
  $$("[data-group]").forEach(c => c.hidden = b.dataset.filter !== "Semua" && c.dataset.group !== b.dataset.filter);
}));

// perbesar foto
const zoom = $("#zoom"), shots = $$("[data-zoom] img");
let at = 0;
const show = i => {
  at = (i + shots.length) % shots.length;
  $("img", zoom).src = shots[at].src;
  $("img", zoom).alt = $("p", zoom).textContent = shots[at].alt;
};
$$("[data-zoom]").forEach((b, i) => b.addEventListener("click", () => { show(i); zoom.showModal(); }));
$$("[data-step]").forEach(b => b.addEventListener("click", () => show(at + Number(b.dataset.step))));
$("[data-close]").addEventListener("click", () => zoom.close());

// status buka (jam Padang)
const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: "Asia/Jakarta" }).format(new Date()));
const statusEl = $("#status");
if (statusEl) statusEl.textContent = hour >= 9 ? "Sedang buka, sampai 00.00 WIB" : "Sedang tutup, buka pukul 09.00 WIB";

// reservasi ke WhatsApp
$("#book").addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const text = `Halo Tanatumbuh, saya ingin reservasi.\nNama: ${d.get("nama")}\nTanggal: ${d.get("tgl")}\nJam: ${d.get("jam")}\nJumlah orang: ${d.get("orang")}`;
  open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

// ketuk area gelap di luar laci untuk menutup
addEventListener("click", e => {
  if (!sheet.classList.contains("open") || sheet.contains(e.target) || burger.contains(e.target)) return;
  e.preventDefault();
  e.stopPropagation();
  setSheet(false);
}, true);
