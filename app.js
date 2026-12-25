const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const simpan = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const ambil = (k) => { try { return localStorage.getItem(k) || ""; } catch { return ""; } };
const daftar = (a) => "<ol>" + a.map((x) => "<li>" + x + "</li>").join("") + "</ol>";
const CAP = { ada: "sudah ada", baru: "belum ada di WA", ganti: "perbarui di WA" };
const teksBalasan = [];

function bagian(id, judul, ket, isi) {
  return `<section id="${id}"><h2>${judul}</h2><p class="ket">${ket}</p>${isi}</section>`;
}

function harian() {
  return HARIAN.map(([judul, tugas], i) =>
    `<div class="kartu cari"><h3>${judul}</h3>` +
    tugas.map((t, j) => `<label class="cek"><input type="checkbox" data-cek="${i}-${j}"><span>${t}</span></label>`).join("") +
    "</div>").join("") + `<button class="tipis" id="ulang">Kosongkan centang</button>`;
}

function balasan() {
  return `<details class="cari"><summary>Cara memakai dan menambah balasan cepat</summary>
    <p><b>Memakai:</b> di kolom pesan WhatsApp Business ketik <b>/</b>, pilih nama balasan, periksa, lalu kirim.</p>
    <p><b>Menambah:</b> Alat bisnis → Balasan cepat → <b>+</b>. Isi nama (tanpa garis miring), tempel teksnya dari sini, simpan.</p></details>` +
    BALASAN.map(([grup, isi]) => `<div class="grup"><h3>${grup}</h3>` + isi.map(([kode, status, teks]) => {
      const i = teks === null || teks.gambar ? -1 : teksBalasan.push(teks) - 1;
      return `<div class="kartu cari"><div class="kepala"><span class="kode">/${esc(kode)}</span><span class="cap ${status}">${CAP[status]}</span>` +
        (teks && teks.gambar ? `</div><p class="ket">🖼️ ${teks.gambar}</p></div>` : i < 0 ? "</div><p class=\"ket\">Nomor rekening sengaja tidak ditulis di sini. Pakai balasan cepat ini langsung dari WhatsApp. Rekening selalu atas nama <b>CV Dolan Sawah</b>.</p></div>"
          : `<button class="salin" data-i="${i}">Salin</button></div><div class="teks">${esc(teks)}</div></div>`);
    }).join("") + "</div>").join("");
}

function pintas() {
  return `<div class="kartu cari"><h3>Tombol pintas halaman petugas</h3><p class="ket">Minta alamatnya ke atasan, tempel sekali, lalu tersimpan di HP atau laptop ini saja.</p>` +
    PINTAS.map(([k, nama]) => `<div><b>${nama}</b><div class="pintas"><input type="url" data-p="${k}" placeholder="Tempel alamat https://…" aria-label="Alamat ${nama}"><a data-a="${k}" target="_blank" rel="noopener" hidden>Buka ↗</a></div></div>`).join("") + "</div>";
}

$("#isi").innerHTML = [
  bagian("harian", "✅ Tugas harian", "Kerjakan dari atas ke bawah. Centang kosong lagi setiap hari baru.", harian()),
  bagian("balasan", "⚡ Balasan cepat", "Tekan Salin, atau ketik /nama di WhatsApp.", balasan()),
  bagian("situasi", "💬 Kalau tamu bilang…", "Buka yang sesuai, ikuti langkahnya.",
    SITUASI.map(([j, l, k]) => `<details class="cari" data-k="${k}"><summary>${j}</summary>${daftar(l)}</details>`).join("")),
  bagian("alur", "📋 Alur reservasi", "Dari form sampai tamu pulang.",
    ALUR.map(([j, t]) => `<div class="kartu cari"><h3>${j}</h3><p>${t}</p></div>`).join("") +
    `<div class="kartu cari"><h3>Input manual</h3>${daftar(INPUT_MANUAL)}</div>`),
  bagian("aturan", "📏 Aturan", "Jangan diubah sendiri. Kalau ragu, tanya atasan.",
    `<div class="kartu cari"><table>${ATURAN.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join("")}</table></div>`),
  bagian("aplikasi", "🧩 Aplikasi kita", "Semua yang saling terhubung.",
    pintas() + EKOSISTEM.map(([n, t, u]) => `<div class="kartu cari"><div class="kepala"><b>${n}</b>${u ? `<a class="salin" href="${u}" target="_blank" rel="noopener">Buka ↗</a>` : ""}</div><div>${t}</div></div>`).join("")),
  bagian("masalah", "🛠️ Kalau ada masalah", "",
    MASALAH.map(([j, t]) => `<details class="cari"><summary>${j}</summary><p>${t}</p></details>`).join("")),
  bagian("aman", "🔒 Jaga keamanan", "",
    `<div class="kartu awas cari"><ul><li>Jangan bagikan kata sandi, PIN, atau kode OTP kepada siapa pun.</li><li>Nomor dan data tamu hanya untuk urusan reservasi.</li><li>Hanya kirim rekening dari balasan cepat resmi.</li><li>Ada yang mengaku atasan dan minta transfer atau kode: telepon dulu untuk memastikan.</li></ul></div>`),
].join("");

$("#nav").innerHTML = [["harian", "Tugas harian"], ["balasan", "Balasan cepat"], ["situasi", "Kalau tamu bilang"], ["alur", "Alur reservasi"], ["aturan", "Aturan"], ["aplikasi", "Aplikasi"], ["masalah", "Masalah"]]
  .map(([id, n]) => `<a href="#${id}">${n}</a>`).join("");

// Centang harian: berlaku untuk tanggal hari ini saja.
const kunciCek = "panduan-cek-" + new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Jakarta" });
const centang = new Set(ambil(kunciCek).split(",").filter(Boolean));
document.querySelectorAll("[data-cek]").forEach((c) => {
  c.checked = centang.has(c.dataset.cek);
  c.onchange = () => { c.checked ? centang.add(c.dataset.cek) : centang.delete(c.dataset.cek); simpan(kunciCek, [...centang].join(",")); };
});
$("#ulang").onclick = () => { centang.clear(); simpan(kunciCek, ""); document.querySelectorAll("[data-cek]").forEach((c) => (c.checked = false)); };

document.querySelectorAll("[data-p]").forEach((inp) => {
  const a = $(`[data-a="${inp.dataset.p}"]`), k = "panduan-pintas-" + inp.dataset.p;
  const pasang = () => { const v = inp.value.trim(); const sah = /^https:\/\/\S+$/i.test(v); a.hidden = !sah; if (sah) a.href = v; simpan(k, v); };
  inp.value = ambil(k); inp.oninput = pasang; pasang();
});

let jedaToast;
function toast(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(jedaToast); jedaToast = setTimeout(() => el.classList.remove("on"), 1600); }
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-i]");
  if (!b) return;
  const teks = teksBalasan[b.dataset.i];
  try { await navigator.clipboard.writeText(teks); toast("Tersalin. Tempel di WhatsApp."); }
  catch { const r = document.createRange(); r.selectNodeContents(b.closest(".kartu").querySelector(".teks")); getSelection().removeAllRanges(); getSelection().addRange(r); toast("Teks sudah diblok, tekan Salin di HP."); }
});

// Pencarian: semua kata harus ada.
$("#cari").addEventListener("input", (e) => {
  const kata = e.target.value.toLowerCase().split(/\s+/).filter(Boolean);
  let ada = 0;
  document.querySelectorAll(".cari").forEach((el) => {
    const t = (el.textContent + " " + (el.dataset.k || "")).toLowerCase();
    el.hidden = !kata.every((k) => t.includes(k));
    if (!el.hidden) ada++;
    if (el.tagName === "DETAILS") el.open = kata.length > 0 && !el.hidden;
  });
  document.querySelectorAll(".grup, section").forEach((s) => { s.hidden = kata.length > 0 && !s.querySelector(".cari:not([hidden])"); });
  $("#kosong").hidden = ada > 0;
  if (kata.length) scrollTo({ top: 0, behavior: "instant" });
});
