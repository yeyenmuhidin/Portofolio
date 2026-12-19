window.NPT_SERVICES = {"LYN-01":{"c":"LYN-01","t":"Pembangunan Pabrik & Gudang","catn":"Konstruksi & Sipil","desc":"Pembangunan fasilitas produksi dan penyimpanan secara menyeluruh, mulai dari persiapan lahan hingga bangunan siap beroperasi.","specs":[["Estimasi waktu","4–8 bulan"],["Cakupan","Sipil · Struktur · Arsitektur"],["Skala umum","2.000–20.000 m²"]],"inc":["Pekerjaan tanah, fondasi, dan lantai industri","Struktur baja atau beton bertulang","Atap, dinding, dan finishing bangunan","Drainase kawasan dan jalan internal"],"out":["Gambar kerja dan as-built drawing","Laporan uji material dan mutu beton","Berita acara serah terima","Masa garansi pemeliharaan"]},"LYN-02":{"c":"LYN-02","t":"Struktur Baja & Beton","catn":"Konstruksi & Sipil","desc":"Pekerjaan struktur untuk bangunan baru maupun perluasan, dengan perhitungan dan gambar kerja yang terdokumentasi.","specs":[["Estimasi waktu","2–5 bulan"],["Cakupan","Fabrikasi · Ereksi · Beton"],["Material","Baja WF, H-Beam, beton K-300+"]],"inc":["Perhitungan dan gambar struktur","Fabrikasi komponen di workshop","Ereksi di lokasi dengan prosedur K3","Pengecoran dan perawatan beton"],"out":["Sertifikat material baja","Laporan hasil uji kuat tekan","Dokumentasi ereksi","As-built drawing struktur"]},"LYN-03":{"c":"LYN-03","t":"Instalasi Mekanikal & Elektrikal","catn":"MEP & Kelistrikan","desc":"Pemasangan sistem kelistrikan dan mekanikal yang aman, rapi, dan sesuai standar instalasi yang berlaku.","specs":[["Estimasi waktu","6–14 minggu"],["Cakupan","Listrik TR/TM · Panel · Mekanikal"],["Pengujian","Megger, beban, fungsi"]],"inc":["Panel MDP/SDP dan jalur kabel tray","Instalasi penerangan industri","Sistem pentanahan dan penangkal petir","Pemasangan peralatan mekanikal"],"out":["Single line diagram terbaru","Hasil pengujian instalasi","Pendampingan proses SLO","Manual operasi"]},"LYN-04":{"c":"LYN-04","t":"Tata Udara, Plumbing & Utilitas","catn":"MEP & Kelistrikan","desc":"Perencanaan dan pemasangan utilitas gedung dan pabrik agar lingkungan kerja nyaman dan proses produksi stabil.","specs":[["Estimasi waktu","4–10 minggu"],["Cakupan","HVAC · Plumbing · Utilitas"],["Pengujian","Balancing & uji tekan"]],"inc":["Desain beban pendinginan dan ventilasi","Pemasangan ducting dan unit AHU/AC","Instalasi pipa air bersih dan limbah","Jaringan udara bertekanan"],"out":["Laporan testing & commissioning","Gambar instalasi terpasang","Jadwal perawatan berkala"]},"LYN-05":{"c":"LYN-05","t":"Pengadaan Mesin & Suku Cadang","catn":"Pengadaan Alat","desc":"Pengadaan barang teknik berdasarkan spesifikasi dan kebutuhan pengguna, lengkap dengan dokumen pendukung.","specs":[["Estimasi waktu","2–6 minggu"],["Cakupan","Mesin · Spare part · Tools"],["Dokumen","Datasheet & sertifikat"]],"inc":["Pencocokan spesifikasi teknis","Perbandingan penawaran pemasok","Pemeriksaan barang sebelum kirim","Pengiriman dan instalasi awal"],"out":["Datasheet dan sertifikat produk","Berita acara penerimaan barang","Kartu garansi pabrikan"]},"LYN-06":{"c":"LYN-06","t":"Pengadaan Peralatan K3 & APD","catn":"Pengadaan Alat","desc":"Kelengkapan keselamatan kerja untuk pabrik, proyek konstruksi, dan gedung perkantoran.","specs":[["Estimasi waktu","1–3 minggu"],["Cakupan","APD · APAR · Rambu K3"],["Standar","SNI / standar pabrikan"]],"inc":["Survei kebutuhan perlengkapan K3","Penyusunan daftar kebutuhan per area","Pengadaan dan pelabelan","Pengantaran ke lokasi"],"out":["Daftar inventaris peralatan K3","Dokumen standar produk","Jadwal inspeksi APAR"]},"LYN-07":{"c":"LYN-07","t":"Manajemen Fasilitas Gedung","catn":"Pemeliharaan Fasilitas","desc":"Layanan terpadu untuk menjaga fasilitas perusahaan tetap andal, dengan tim terjadwal dan laporan berkala.","specs":[["Estimasi waktu","Kontrak 12 bulan"],["Cakupan","Gedung · Kawasan · Utilitas"],["Pelaporan","Bulanan"]],"inc":["Penyusunan rencana kerja tahunan","Penempatan teknisi terjadwal","Inspeksi rutin utilitas gedung","Koordinasi vendor spesialis"],"out":["Laporan kinerja bulanan","Log inspeksi dan perbaikan","Rekomendasi efisiensi biaya"]},"LYN-08":{"c":"LYN-08","t":"Perawatan Preventif Utilitas","catn":"Pemeliharaan Fasilitas","desc":"Program perawatan terjadwal yang menjaga keandalan peralatan utilitas dan memperpanjang umur pakainya.","specs":[["Estimasi waktu","Bulanan / triwulan"],["Cakupan","Genset · Panel · Pompa · HVAC"],["Layanan","Termasuk kondisi darurat"]],"inc":["Checklist inspeksi per peralatan","Penggantian komponen aus terjadwal","Pengukuran parameter operasi","Analisis tren kondisi peralatan"],"out":["Laporan hasil perawatan","Riwayat peralatan","Rekomendasi penggantian"]}};
/* Nusantara Prima Teknik — demo interactions */
(function () {
  "use strict";

  /* Mobile menu */
  var burger = document.querySelector(".burger");
  var menu = document.getElementById("menu");
  function setMenu(open) {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    menu.classList.toggle("open", open);
  }
  burger.addEventListener("click", function () {
    setMenu(burger.getAttribute("aria-expanded") !== "true");
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      burger.focus();
    }
  });
  document.addEventListener("click", function (e) {
    if (burger.getAttribute("aria-expanded") === "true" && !e.target.closest(".nav")) setMenu(false);
  });
  var wide = window.matchMedia("(min-width: 961px)");
  wide.addEventListener("change", function (e) { if (e.matches) setMenu(false); });

  /* Active nav link on scroll */
  var links = Array.prototype.slice.call(menu.querySelectorAll('a[href^="#"]'));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + en.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { if (s.id !== "penawaran") io.observe(s); });
  }

  /* Hero dashboard tabs */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  function selectTab(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t); });
    t.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      var next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      selectTab(next); next.focus();
    });
  });

  /* Catalog filter */
  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var cards = Array.prototype.slice.call(document.querySelectorAll("#cards .card"));
  var status = document.getElementById("filter-status");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.dataset.filter;
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
      var shown = 0;
      cards.forEach(function (card) {
        var show = f === "semua" || card.dataset.cat === f;
        card.hidden = !show;
        if (show) shown++;
      });
      var label = chip.childNodes[0].textContent.trim();
      status.innerHTML = "Menampilkan <b>" + shown + "</b> layanan" + (f === "semua" ? "" : " untuk kategori <b>" + label.replace(/&/g, "&amp;") + "</b>");
    });
  });

  /* Service data for dialog */
  var DATA = window.NPT_SERVICES;
  var dlg = document.getElementById("spec-dialog");
  var current = null;
  function fill(id, items) {
    var ul = document.getElementById(id);
    ul.innerHTML = "";
    items.forEach(function (t) { var li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
  }
  function openSpec(code) {
    var s = DATA[code];
    if (!s) return;
    current = code;
    document.getElementById("dlg-code").textContent = s.c;
    document.getElementById("dlg-title").textContent = s.t;
    document.getElementById("dlg-cat").textContent = s.catn;
    document.getElementById("dlg-desc").textContent = s.desc;
    var g = document.getElementById("dlg-specs");
    g.innerHTML = "";
    s.specs.forEach(function (p) {
      var d = document.createElement("div");
      var a = document.createElement("span"); a.textContent = p[0];
      var b = document.createElement("b"); b.textContent = p[1];
      d.appendChild(a); d.appendChild(b); g.appendChild(d);
    });
    fill("dlg-inc", s.inc);
    fill("dlg-out", s.out);
    dlg.showModal();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-spec]");
    if (b) openSpec(b.dataset.spec);
  });
  document.getElementById("dlg-close").addEventListener("click", function () { dlg.close(); });
  document.getElementById("dlg-cancel").addEventListener("click", function () { dlg.close(); });
  /* Fallback: click on backdrop closes (for browsers without closedby) */
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    dlg.addEventListener("click", function (e) {
      if (e.target !== dlg) return;
      var r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
    });
  }
  document.getElementById("dlg-rfq").addEventListener("click", function () {
    dlg.close();
    var sel = document.getElementById("f-service");
    if (current) sel.value = current;
    document.getElementById("penawaran").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    setTimeout(function () { document.getElementById("f-company").focus({ preventScroll: true }); }, 450);
  });

  /* RFQ form validation (demo only, no network) */
  var form = document.getElementById("rfq-form");
  var success = document.getElementById("rfq-success");
  var rules = {
    "f-company": function (v) { return v.trim().length >= 2 ? "" : "Isi nama perusahaan."; },
    "f-name": function (v) { return v.trim().length >= 2 ? "" : "Isi nama PIC."; },
    "f-email": function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "" : "Masukkan email perusahaan yang valid."; },
    "f-phone": function (v) { return !v.trim() || /^[+()\d\s-]{8,20}$/.test(v.trim()) ? "" : "Nomor telepon tidak valid."; },
    "f-service": function (v) { return v ? "" : "Pilih layanan yang dibutuhkan."; },
    "f-detail": function (v) { return v.trim().length >= 10 ? "" : "Jelaskan kebutuhan minimal 10 karakter."; }
  };
  function validateField(id) {
    var el = document.getElementById(id);
    var msg = rules[id](el.value);
    document.getElementById("e-" + id.slice(2)).textContent = msg;
    if (msg) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid");
    return !msg;
  }
  Object.keys(rules).forEach(function (id) {
    var el = document.getElementById(id);
    el.addEventListener("blur", function () { validateField(id); });
    el.addEventListener("input", function () { if (el.getAttribute("aria-invalid")) validateField(id); });
    el.addEventListener("change", function () { if (el.getAttribute("aria-invalid")) validateField(id); });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var firstBad = null;
    Object.keys(rules).forEach(function (id) { if (!validateField(id) && !firstBad) firstBad = document.getElementById(id); });
    var agree = document.getElementById("f-agree");
    var agreeErr = document.getElementById("e-agree");
    if (!agree.checked) { agreeErr.textContent = "Centang pernyataan demo untuk melanjutkan."; if (!firstBad) firstBad = agree; }
    else agreeErr.textContent = "";
    var msg = document.getElementById("form-msg");
    if (firstBad) { msg.textContent = "Periksa kembali kolom yang ditandai."; firstBad.focus(); return; }
    msg.textContent = "";
    var sel = document.getElementById("f-service");
    var rows = [
      ["Nomor referensi", "RFQ-DEMO-" + String(Math.floor(1000 + Math.random() * 9000))],
      ["Perusahaan", document.getElementById("f-company").value.trim()],
      ["PIC", document.getElementById("f-name").value.trim()],
      ["Email", document.getElementById("f-email").value.trim()],
      ["Layanan", sel.options[sel.selectedIndex].text]
    ];
    var dl = document.getElementById("rfq-summary");
    dl.innerHTML = "";
    rows.forEach(function (r) {
      var dt = document.createElement("dt"); dt.textContent = r[0];
      var dd = document.createElement("dd"); dd.textContent = r[1];
      dl.appendChild(dt); dl.appendChild(dd);
    });
    form.hidden = true;
    success.hidden = false;
    success.focus();
  });
  document.getElementById("rfq-reset").addEventListener("click", function () {
    form.reset();
    success.hidden = true;
    form.hidden = false;
    document.getElementById("f-company").focus();
  });
})();
