// Semua isi panduan ada di berkas ini. Ubah teksnya di sini saja.
// JANGAN menaruh nomor rekening, kata sandi, PIN, atau data tamu: website ini bisa dibuka siapa saja.

const WEB = "www.dolansawah.my.id";
const FORM = "www.dolansawah.my.id/reservasimandiri.html";

// status: "ada" = sudah ada di WhatsApp Business, "baru" = usulan (perlu ditambahkan), "ganti" = isi di WhatsApp perlu diperbarui
const BALASAN = [
  ["Menyapa", [
    ["Pagi", "ada", "Selamat pagi kak, mohon maaf kami baru bisa membalas pesannya 🙏"],
    ["Siang", "ada", "Selamat siang kak, mohon maaf kami baru bisa membalas pesannya 🙏"],
    ["sore", "ada", "Selamat sore kak, mohon maaf kami baru bisa membalas pesannya 🙏"],
    ["halo", "ada", "ada yang bisa kami bantu kak"],
    ["terima kasih", "ada", "Terima kasih atas bisnis Anda. Kami harap dapat bekerja sama lagi dengan Anda."],
    ["makasih", "ada", "terimakasih kembali kak 🙏"],
  ]],
  ["Menu, tiket, dan info", [
    ["menureservasi", "ada", { gambar: "Mengirim 5 gambar daftar menu reservasi. Pakai balasan ini langsung di WhatsApp ponsel." }],
    ["tempat", "ada", { gambar: "Mengirim 9 foto tempat. Pakai balasan ini langsung di WhatsApp ponsel." }],
    ["menu", "ada", "untuk menu reservasi dan reguler bisa dilihat di website kami berikut kak\n" + WEB],
    ["website", "ada", "Untuk menu reservasi dan galeri  tempat di area Dolan Sawah,bisa dilihat di website kami berikut \n\n" + WEB],
    ["snack", "ada", "untuk Snack tersedia \n\nbolu gulung \npie buah\nkue sus\nbrownies \nsosis solo. \nrisol mayo.\nrisol rogut \npastel ayam \n\nsemua harga 4 ribuan"],
    ["Sawahsenja", "ada", "Menu sawah senja \nsate taichan 22.000\nsate Maranggi 22.000\nnasi bakar 8.000\nnasi goreng bakar 12.000\nmix platter 22.000\ngorengan saus asam manis/saus kacang 14.00\nTeh 6.000\nJeruk 9.000\nAneka iced coffee 20.000"],
    ["Jeep", "ada", "paket Jeep adventure \n\nshort trip 150.000\noff road sungai 188.000\n\nharga untuk per orang \nextend plus 50rb. \njumlah peserta wajib kelipatan 4"],
    ["Tiket", "ada", "Playground \nweekday 10rb \nweekend 15rb \n\nAviary+MiniZoo\nweekday 15rb \nweekend 20rb"],
    ["buka", "ada", "kami buka setiap hari mulai pukul 6 pagi sampai 10 malam kak. Sawah Senja mulai pukul 3 sore"],
    ["lokasi", "ada", "berikut lokasi kami ya kak, sekitar 10 menit dari exit tol Bawen 🙏\nhttps://maps.app.goo.gl/gCyTugKbGJEdobXs8"],
  ]],
  ["Reservasi", [
    ["Reservasi", "ada", "Mohon dibantu untuk mengisi form reservasi di website kami berikut ya kak 🙏\n" + FORM],
    ["form", "ada", "mohon dibantu untuk mengisi form berikut ya kak 🙏\nuntuk menu dan tempat bisa dilihat melalui link berikut \n\n" + WEB + "\n\nnama :\ntanggal reservasi:\njam reservasi:\njumlah peserta:\npilihan menu:\npilihan tempat:"],
    ["tanya", "ada", "rencananya mau reservasi untuk tanggal berapa dan berapa orang ya kak?"],
    ["minimal", "ada", "mohon maaf sekali untuk reservasi minimal 20 orang dan maksimal di H-3 kak. \nDi bawah itu bisa langsung datang ke lokasi kak, tim kami akan membantu memilihkan tempat. \nUntuk menu bisa langsung memilih di ruang display prasmanan kami 🙏"],
    ["cek", "ada", "untuk itu kami cek dulu ya kak"],
    ["penuh", "ada", "mohon maaf sekali kak, untuk tanggal dan jam tersebut tempatnya sudah terisi. apakah berkenan di jam atau tempat lain kak?"],
    ["mendesak", "ada", "mohon maaf sekali kak, batas reservasi kami H-3. kami cek dulu ketersediaannya ya kak"],
  ]],
  ["Pembayaran", [
    ["rekening", "ada", null],
    ["Pembayaran", "ada", null],
    ["dp", "ada", "DP minimal 50% dari total tagihan ya kak, paling lambat H-3. sebelum DP kami terima, tempat belum bisa kami kunci 🙏"],
    ["bukti", "ada", "baik kak, bukti transfernya kami cek dulu ya"],
    ["pelunasan", "ada", "untuk pelunasan bisa langsung di kasir ya kak"],
  ]],
  ["Perubahan dan hari H", [
    ["telat", "ada", "baik kak, mohon diinformasikan untuk perkiraan jam sampainya ya. makanan kami siapkan sesuai jadwal 🙏"],
    ["undur", "ada", "baik mohon ditunggu ya kak, kami cek dulu ketersediaan jamnya"],
    ["ubah", "ada", "mohon diinformasikan untuk perubahan nya ya kak"],
    ["revisi", "ada", "baik akan kami revisi kak"],
    ["batal", "ada", "untuk pembatalan maksimal H-3 DP kembali penuh ya kak. mohon maaf, batal di H-2, H-1, atau hari H, DP tidak dapat dikembalikan 🙏"],
    ["tunggu", "ada", "baik kak, kami tunggu kedatangannya ya kak 🙏"],
  ]],
];

const SITUASI = [
  ["Tamu mau reservasi", ["Balas <b>/Pagi</b> (atau Siang/sore), lalu <b>/tanya</b>.", "Kirim <b>/menureservasi</b> dan <b>/tempat</b> (gambar), lalu <b>/Reservasi</b> supaya tamu mengisi form sendiri.", "Setelah form masuk ke Inbox Permintaan, lanjutkan di dasbor."], "isi form, mau pesan tempat, booking"],
  ["Rombongan kurang dari 20 orang", ["Tidak bisa prasmanan.", "Tawarkan Paket Rantang (min 10 porsi), Ingkung (1 paket 4 orang), atau Kembulan 1–2 (5 orang) / 3–6 (10 orang).", "Boleh juga langsung datang dan pesan di lokasi."], "sedikit, kecil, porsi"],
  ["Pesan mendadak (kurang dari 3 hari)", ["Jangan langsung menolak, jangan juga menjanjikan.", "Balas <b>/mendesak</b>, cek kalender dan dapur, baru beri jawaban."], "besok, hari ini, H-1, H-2"],
  ["Tamu bilang telat atau masih di jalan", ["Balas <b>/telat</b> dan minta perkiraan jam.", "Beri tahu dapur dan petugas tempat.", "Kalau jamnya menabrak reservasi lain, tawarkan tempat pengganti dan tunggu jawaban tamu."], "macet, otw, terlambat"],
  ["Minta undur jam atau ganti tanggal", ["Reschedule paling lambat H-3.", "Balas <b>/undur</b>, cek kalender.", "Kalau bisa: tekan <b>Edit</b> di reservasi, ubah jam, simpan, lalu kirim konfirmasi yang baru."], "reschedule, mundur"],
  ["Tambah atau ganti menu / jumlah orang", ["Revisi jumlah paling lambat H-2.", "Balas <b>/ubah</b>, tekan <b>Edit</b>, simpan, lalu <b>/revisi</b>.", "Beri tahu dapur."], "gorengan, porsi, revisi"],
  ["Tamu mau batal", ["Balas <b>/batal</b> supaya aturannya jelas.", "Kalau DP harus dikembalikan, laporkan ke atasan.", "Hapus reservasi hanya setelah tamu benar-benar memastikan."], "cancel, DP kembali"],
  ["Tamu kirim bukti transfer", ["Balas <b>/bukti</b>.", "Cek uang benar-benar masuk di mutasi rekening. Foto bukti saja belum cukup.", "Baru tekan <b>Terima</b> di dasbor."], "sudah transfer, DP"],
  ["Tamu tanya DP belum dipotong / tagihan salah", ["Jangan menebak angka.", "Balas <b>/cek</b>, cocokkan nota dengan data DP di reservasi.", "Kalau masih beda, teruskan ke atasan hari itu juga."], "komplain, nota, lunas"],
  ["Tamu tanya diskon, hiburan, atau hal yang belum tahu", ["Balas <b>/cek</b>, tanyakan ke atasan.", "Hiburan solo organ + 1 penyanyi 850rb; jadwalnya dipastikan dulu."], "musik, organ, promo, kru, sopir"],
];

const HARIAN = [
  ["Pagi (mulai jam 09.00)", [
    "Buka Dasbor Admin, tab <b>Asisten Web</b> → “Perlu dibalas”. Balas lewat WhatsApp, lalu tandai selesai.",
    "Tab <b>Permintaan</b> → saring “Belum Chat”. Kirim tagihan ke semua permintaan baru.",
    "Tab <b>Pengingat</b> → kirim pengingat H-3, H-1, dan ucapan terima kasih.",
    "Balas chat WhatsApp yang masuk semalam.",
    "Cek reservasi hari ini, lalu cetak laporan harian dari Dolan Sawah Manager.",
  ]],
  ["Siang", [
    "Cek bukti transfer di mutasi rekening, lalu tekan <b>Terima</b>.",
    "Perhatikan permintaan yang hampir kedaluwarsa (batasnya 48 jam).",
  ]],
  ["Sebelum selesai (jam 16.00)", [
    "Tidak ada chat tamu reservasi yang belum dibalas.",
    "Cek reservasi besok: tempat, jam, jumlah, catatan khusus.",
    "Sampaikan perubahan hari ini ke dapur dan petugas tempat.",
  ]],
];

const ALUR = [
  ["1. Tamu mengisi form", "Tamu mengisi " + FORM + " (bisa juga diarahkan chatbot). Permintaannya muncul di Dasbor Admin, tab <b>Permintaan</b>, dan berlaku 48 jam."],
  ["2. Kirim tagihan", "Tekan tombol <b>Chat</b> pada permintaan. Kalau Asisten AI menemukan pesanan tambahan di catatan, lengkapi dulu harga dan jumlahnya. WhatsApp terbuka dengan rincian, total, dan DP yang sudah terisi. Periksa, lalu kirim. Kartu berubah jadi <b>Sudah Chat</b>."],
  ["3. Tunggu dan cek DP", "DP minimal 50% dari total (termasuk PPN 10%). Pesanan OTS atau menu custom minimal Rp200.000. Cek mutasi rekening, jangan hanya percaya foto."],
  ["4. Terima", "Tekan <b>Terima</b>, isi nominal DP yang benar-benar masuk, pilih cara bayar (BNI, BRI, QRIS, Cash), lalu <b>Simpan &amp; Approve</b>. Kirim konfirmasi ke tamu."],
  ["5. Ubah bila perlu", "Tekan <b>Edit</b> untuk ganti jam, tempat, jumlah, atau menu. Kirim konfirmasi baru ke tamu."],
  ["6. Pengingat", "Tab <b>Pengingat</b> menampilkan siapa yang perlu dikirimi H-3, H-1, dan terima kasih. Tekan <b>Kirim</b> satu per satu."],
  ["Kalau ditolak", "Tekan <b>Tolak</b>. Tamu bisa melihat statusnya, jadi beri tahu alasannya lewat WhatsApp."],
];

const INPUT_MANUAL = [
  "Untuk tamu yang pesan lewat telepon atau datang langsung: buka Dolan Sawah Manager → <b>Input Manual</b>.",
  "Isi tanggal, nama, No. HP, jam, jumlah orang, tempat, DP, cara bayar, menu, dan catatan.",
  "Tekan <b>Simpan</b>. Kalau muncul peringatan melebihi kapasitas, pilih tempat lain.",
];

const ATURAN = [
  ["Jam buka", "06.00–22.00. Sawah Senja mulai 15.00. Jam balas admin 09.00–16.00."],
  ["Batas reservasi", "Paling lambat H-3 (tempat, menu prasmanan, dan DP)."],
  ["DP", "Minimal 50% dari total. Sebelum DP masuk, tempat belum aman."],
  ["Pajak", "Harga paket belum termasuk PPN 10%."],
  ["Prasmanan", "Minimal 20 porsi."],
  ["Batas paket lain", "Kembulan H-1, Ingkung H-2, Rantang bisa mendadak (jam 06.00–10.00). Cek website bila berubah."],
  ["Batal", "Maksimal H-3: DP kembali penuh. H-2, H-1, hari H: DP hangus."],
  ["Reschedule", "Paling lambat H-3."],
  ["Revisi jumlah", "Paling lambat H-2."],
  ["Lama pakai tempat", "Gratis 2,5 jam. Antar reservasi di tempat sama ada jeda 2 jam."],
  ["Overtime per jam", "20–30 orang Rp150.000 · 31–80 orang Rp250.000 · lebih dari 80 orang Rp350.000 · kurang dari 20 orang dinegosiasikan."],
  ["Lantai 1 Full Blok", "Minimal 200 orang."],
  ["Larangan", "Makanan/minuman dari luar (denda Rp200.000) dan hewan peliharaan."],
  ["Parkir", "Muat sampai 10 bus besar. Masuk area hanya bayar parkir."],
];

// Alamat halaman petugas sengaja tidak ditulis; petugas menempelkannya sendiri (tersimpan di perangkatnya).
const PINTAS = [
  ["dasbor", "Dasbor Admin (permintaan, pengingat, Asisten Web)"],
  ["manager", "Dolan Sawah Manager (kalender, input manual, cetak, broadcast)"],
  ["kasir", "Sistem Reservasi / Kasir"],
  ["petugas", "Petugas pesanan Sawah Senja"],
  ["stok", "Stok Sawah Senja"],
];

const EKOSISTEM = [
  ["Website Dolan Sawah", "Menu, paket, tempat, galeri.", "https://" + WEB],
  ["Form reservasi", "Diisi tamu. Hasilnya masuk ke tab Permintaan.", "https://" + FORM],
  ["Asisten reservasi online", "Chatbot yang menjawab tamu di luar jam kerja. Yang tidak bisa dijawab diteruskan ke tab Asisten Web.", "https://" + WEB + "/asisten.html"],
  ["Papan pesanan Sawah Senja", "Tamu melihat pesanannya sudah siap atau belum.", "https://" + WEB + "/pesanan/"],
  ["Dasbor Admin", "Pekerjaan utama petugas reservasi.", ""],
  ["Dolan Sawah Manager", "Kalender, input manual, cetak laporan harian, broadcast, data menu dan tempat.", ""],
  ["Sistem Reservasi / Kasir", "Rincian bayar tamu yang datang.", ""],
  ["Petugas & Stok Sawah Senja", "Dipakai tim Sawah Senja, bukan tugas harian reservasi.", ""],
];

const MASALAH = [
  ["Permintaan tamu tidak muncul", "Tekan <b>Refresh</b>. Cek saringan (Semua) dan tab Kedaluwarsa. Kalau tetap tidak ada, minta tamu kirim tangkapan layar setelah mengisi form, lalu lapor atasan."],
  ["WhatsApp tidak terbuka saat menekan tombol", "Izinkan pop-up untuk halaman dasbor di browser, lalu tekan lagi."],
  ["Tidak bisa masuk", "Cek internet dan huruf email. Jangan meminta atau membagikan kata sandi lewat chat; hubungi atasan."],
  ["Salah tekan Tolak atau Hapus", "Jangan diulang-ulang. Semua tercatat di tab <b>Riwayat</b>; langsung lapor atasan supaya dipulihkan."],
  ["Balasan cepat tidak muncul", "Ketik tanda <b>/</b> di kolom pesan WhatsApp Business. Kalau belum ada, tambahkan dulu (lihat cara di bagian Balasan Cepat)."],
  ["Asisten Web salah menjawab", "Balas tamu dengan jawaban yang benar, lalu beri tahu atasan isi percakapannya."],
];
