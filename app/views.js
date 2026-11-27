// Halaman-halaman situs: tiap halaman mengembalikan HTML dan, bila perlu,
// fungsi yang dipanggil setelah HTML terpasang (untuk menggambar grafik dan
// memasang tombol). Semua angka berasal dari data.js.

import { HEADLINE, SERIES, POPULATION, TOP_PROVINCES, PROVINCE_DIRECTORY, ECONOMY, PRICES, PEOPLE, RELEASES } from './data.js';
import { drawBars } from './charts.js';

const idr = (n) => n.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const pct = (n) => String(n).replace('.', ',');

function statCard(s) {
  return `<div class="stat${s.warm ? ' warm' : ''}">
    <div class="label">${s.label}</div>
    <div class="value">${s.value}</div>
    <div class="sub">${s.sub}</div>
    <div class="sub"><span class="delta ${s.dir}">${s.delta}</span></div>
  </div>`;
}

function barRows(rows, maxValue) {
  return rows.map((r) => {
    const w = Math.max(2, (r.value / maxValue) * 100);
    return `<div class="bar-row"><span>${r.label}</span>
      <span class="bar-track"><span class="bar-fill${r.warm ? ' warm' : ''}" style="display:block;width:${w}%"></span></span>
      <span class="bar-num">${pct(r.value)}%</span></div>`;
  }).join('');
}

function sourceLine(text) {
  return `<p class="note">Sumber: ${text}</p>`;
}

export function home() {
  const cards = HEADLINE.map(statCard).join('');
  const releases = RELEASES.map((r) => `<li><a href="${r.link}">${r.text}</a><small>${r.date}</small></li>`).join('');
  return {
    html: `
    <p class="kicker">Indonesia · Data per November 2026</p>
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Penduduk, ekonomi, harga, tenaga kerja, dan pembangunan manusia — angka resmi dari BPS dan Bank Indonesia, disusun agar mudah dibaca di desktop maupun di telepon.</p>
    <div class="stat-grid">${cards}</div>
    <div class="chart-box">
      <h2 style="margin-top:0">Tren utama</h2>
      <div class="btn-row" role="group" aria-label="Pilih deret">
        <button type="button" data-series="growth" class="active">Pertumbuhan PDB</button>
        <button type="button" data-series="inflation">Inflasi</button>
        <button type="button" data-series="poverty">Kemiskinan</button>
        <button type="button" data-series="hdi">IPM</button>
      </div>
      <canvas id="trend-chart" aria-label="Grafik batang deret terpilih"></canvas>
      <p class="chart-caption" id="trend-note"></p>
    </div>
    <div class="two-col">
      <div class="card">
        <h2 style="margin-top:0">Rilis terbaru</h2>
        <ul class="link-list">${releases}</ul>
      </div>
      <div class="card">
        <h2 style="margin-top:0">Jelajahi datanya</h2>
        <ul class="link-list">
          <li><a href="#/penduduk">Penduduk</a><small>281,6 juta jiwa, struktur usia, 10 provinsi terbesar.</small></li>
          <li><a href="#/ekonomi">Ekonomi</a><small>PDB Rp22.139 triliun, sektor, perdagangan luar negeri.</small></li>
          <li><a href="#/harga">Harga</a><small>Inflasi, suku bunga acuan, kurs, garis kemiskinan.</small></li>
          <li><a href="#/masyarakat">Masyarakat</a><small>Pengangguran, kemiskinan, IPM, harapan hidup.</small></li>
          <li><a href="#/provinsi">Provinsi</a><small>38 provinsi beserta ibu kotanya, bisa dicari.</small></li>
        </ul>
      </div>
    </div>`,
    mount(root) {
      const canvas = root.querySelector('#trend-chart');
      const note = root.querySelector('#trend-note');
      const buttons = [...root.querySelectorAll('[data-series]')];
      function show(key) {
        const s = SERIES[key];
        buttons.forEach((b) => b.classList.toggle('active', b.dataset.series === key));
        drawBars(canvas, s.years, s.values, s.unit);
        note.textContent = s.title + ' — ' + s.note;
      }
      buttons.forEach((b) => b.addEventListener('click', () => show(b.dataset.series)));
      show('growth');
      // Gambar ulang saat lebar layar berubah, supaya grafik tetap pas.
      window.addEventListener('resize', () => {
        const active = root.querySelector('[data-series].active');
        if (active) show(active.dataset.series);
      });
    },
  };
}

export function population() {
  const ageMax = Math.max(...POPULATION.ageGroups.map((g) => g.value));
  const ageRows = barRows(POPULATION.ageGroups, ageMax);
  const rows = TOP_PROVINCES.map((p) => {
    const share = ((p.population / 281.6) * 100).toFixed(1).replace('.', ',');
    return `<tr><td>${p.name}</td><td>${p.island}</td><td class="num">${idr(p.population)}</td><td class="num">${share}%</td></tr>`;
  }).join('');
  return {
    html: `
    <p class="kicker">Penduduk</p>
    <h1>281,6 juta jiwa</h1>
    <p class="lede">Indonesia adalah negara berpenduduk terbesar keempat di dunia. Lebih dari separuh penduduknya tinggal di Jawa, dan hampir tiga dari lima tinggal di perkotaan.</p>
    <div class="two-col" style="margin-bottom:16px">
      <div class="card"><h3>Pertumbuhan penduduk</h3><div class="big-number">${POPULATION.growth}</div><p class="note">per tahun (Bank Dunia, 2024)</p></div>
      <div class="card"><h3>Tinggal di perkotaan</h3><div class="big-number">${POPULATION.urban}</div><p class="note">${POPULATION.urbanNote}</p></div>
      <div class="card"><h3>Kepadatan</h3><div class="big-number">${POPULATION.density}</div><p class="note">${POPULATION.densityNote}</p></div>
      <div class="card"><h3>Fertilitas</h3><div class="big-number">${POPULATION.fertility}</div><p class="note">${POPULATION.fertilityNote}</p></div>
    </div>
    <div class="card">
      <h2 style="margin-top:0">Struktur usia, 2024</h2>
      ${ageRows}
      ${sourceLine('Bank Dunia (World Development Indicators, 2024).')}
    </div>
    <div class="card">
      <h2 style="margin-top:0">10 provinsi berpenduduk terbesar</h2>
      <p class="note">Pertengahan 2024, proyeksi BPS. Klik judul kolom untuk mengurutkan.</p>
      <table id="province-table">
        <thead><tr>
          <th><button type="button" class="sort-btn" data-sort="name">Provinsi</button></th>
          <th><button type="button" class="sort-btn" data-sort="island">Pulau</button></th>
          <th class="num"><button type="button" class="sort-btn" data-sort="population">Penduduk (juta)</button></th>
          <th class="num">Pangsa</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
      ${sourceLine('BPS, proyeksi penduduk pertengahan 2024.')}
    </div>`,
    mount(root) {
      const tbody = root.querySelector('#province-table tbody');
      const buttons = [...root.querySelectorAll('[data-sort]')];
      let key = 'population';
      let desc = true;
      function render() {
        const rows = [...TOP_PROVINCES].sort((a, b) => {
          const av = a[key];
          const bv = b[key];
          if (typeof av === 'number') return desc ? bv - av : av - bv;
          return desc ? String(bv).localeCompare(String(av), 'id') : String(av).localeCompare(String(bv), 'id');
        });
        tbody.innerHTML = rows.map((p) => {
          const share = ((p.population / 281.6) * 100).toFixed(1).replace('.', ',');
          return `<tr><td>${p.name}</td><td>${p.island}</td><td class="num">${idr(p.population)}</td><td class="num">${share}%</td></tr>`;
        }).join('');
      }
      buttons.forEach((b) => b.addEventListener('click', () => {
        const k = b.dataset.sort;
        if (k === key) desc = !desc;
        else { key = k; desc = (k === 'population'); }
        render();
      }));
    },
  };
}

export function economy() {
  const gdpYears = ECONOMY.gdpNominal.map((d) => d.year);
  const gdpValues = ECONOMY.gdpNominal.map((d) => d.value);
  const sectorMax = Math.max(...ECONOMY.sectors.map((s) => s.value));
  const sectorRows = barRows(ECONOMY.sectors, sectorMax);
  const tradeRows = ECONOMY.trade.map((t) => `<tr><td>${t.label}</td><td class="num"><strong>${t.value}</strong></td><td>${t.note}</td></tr>`).join('');
  return {
    html: `
    <p class="kicker">Ekonomi</p>
    <h1>PDB Rp22.139 triliun</h1>
    <p class="lede">Ekonomi Indonesia tumbuh 5,03% pada 2024 — melambat sedikit dari 5,05% pada 2023, tetapi tetap di sekitar 5% seperti sebelum pandemi.</p>
    <div class="chart-box">
      <h2 style="margin-top:0">PDB nominal, 2019–2024 (Rp triliun)</h2>
      <canvas id="gdp-chart" aria-label="Grafik batang PDB nominal"></canvas>
      <p class="chart-caption">Harga berlaku. 2024: Rp22.139 triliun, naik dari Rp20.892 triliun pada 2023. Sumber: BPS.</p>
    </div>
    <div class="two-col" style="margin-bottom:16px">
      <div class="card"><h3>PDB per kapita</h3><div class="big-number">${ECONOMY.gdpPerCapita}</div><p class="note">${ECONOMY.gdpPerCapitaNote} — setara ${ECONOMY.gdpPerCapitaUsd}</p></div>
      <div class="card"><h3>PDB per kapita (PPP)</h3><div class="big-number">${ECONOMY.gdpPpp}</div><p class="note">${ECONOMY.gdpPppNote}</p></div>
    </div>
    <div class="card">
      <h2 style="margin-top:0">PDB menurut lapangan usaha, 2024</h2>
      ${sectorRows}
      ${sourceLine('BPS, pangsa PDB harga berlaku 2024 (dibulatkan).')}
    </div>
    <div class="card">
      <h2 style="margin-top:0">Perdagangan luar negeri</h2>
      <table><thead><tr><th>Indikator</th><th class="num">Nilai</th><th>Sumber</th></tr></thead>
      <tbody>${tradeRows}</tbody></table>
    </div>`,
    mount(root) {
      drawBars(root.querySelector('#gdp-chart'), gdpYears, gdpValues, 'Rp T');
    },
  };
}

export function prices() {
  const s = SERIES.inflation;
  return {
    html: `
    <p class="kicker">Harga</p>
    <h1>Inflasi 1,57%</h1>
    <p class="lede">Inflasi Desember 2024 hanya 1,57% (y-on-y) — terendah dalam beberapa tahun — setelah melonjak ke 5,51% pada 2022 saat harga BBM disesuaikan.</p>
    <div class="chart-box">
      <h2 style="margin-top:0">Inflasi Desember, 2019–2024 (% y-on-y)</h2>
      <canvas id="inflation-chart" aria-label="Grafik batang inflasi"></canvas>
      <p class="chart-caption">${s.note}</p>
    </div>
    <div class="stat-grid">
      <div class="stat"><div class="label">Inflasi terbaru</div><div class="value">${PRICES.inflationLatest}</div><div class="sub">${PRICES.inflationLatestNote}</div></div>
      <div class="stat"><div class="label">BI-Rate</div><div class="value">${PRICES.biRate}</div><div class="sub">${PRICES.biRateNote}</div></div>
      <div class="stat warm"><div class="label">Kurs rupiah</div><div class="value">${PRICES.exchange}</div><div class="sub">${PRICES.exchangeNote}</div></div>
    </div>
    <div class="card">
      <h2 style="margin-top:0">Garis kemiskinan</h2>
      <p><strong>${PRICES.povertyLine}</strong> per kapita per bulan — ${PRICES.povertyLineNote}. Garis ini terdiri dari garis kemiskinan makanan Rp454.299 (74,58%) dan bukan makanan Rp154.861 (25,42%).</p>
      ${sourceLine('BPS, Profil Kemiskinan Maret 2025.')}
    </div>`,
    mount(root) {
      drawBars(root.querySelector('#inflation-chart'), s.years, s.values, '%');
    },
  };
}

export function people() {
  const uLabels = PEOPLE.unemployment.map((d) => d.label);
  const uValues = PEOPLE.unemployment.map((d) => d.value);
  const pLabels = PEOPLE.povertyPoints.map((d) => d.label);
  const pValues = PEOPLE.povertyPoints.map((d) => d.value);
  const hdi = SERIES.hdi;
  return {
    html: `
    <p class="kicker">Masyarakat</p>
    <h1>Kerja, kemiskinan, dan pembangunan manusia</h1>
    <p class="lede">Kemiskinan terus turun — 8,47% pada Maret 2025, terendah dalam dua dekade — sementara pengangguran bertahan di kisaran 4,8% dan IPM naik ke 75,90.</p>
    <div class="chart-box">
      <h2 style="margin-top:0">Tingkat pengangguran terbuka (%)</h2>
      <canvas id="unemp-chart" aria-label="Grafik batang pengangguran"></canvas>
      <p class="chart-caption">${PEOPLE.unemploymentNote}</p>
    </div>
    <div class="chart-box">
      <h2 style="margin-top:0">Tingkat kemiskinan (%)</h2>
      <canvas id="poverty-chart" aria-label="Grafik batang kemiskinan"></canvas>
      <p class="chart-caption">${PEOPLE.povertyNote}</p>
    </div>
    <div class="two-col" style="margin-bottom:16px">
      <div class="card"><h3>IPM 2025</h3><div class="big-number">75,90</div><p class="note">Naik 0,88 poin dari 75,02 (2024). Kategori tinggi. Sumber: BPS.</p></div>
      <div class="card"><h3>Rasio gini</h3><div class="big-number">${PEOPLE.gini}</div><p class="note">${PEOPLE.giniNote}</p></div>
      <div class="card"><h3>Harapan hidup</h3><div class="big-number">${PEOPLE.lifeExpectancy}</div><p class="note">${PEOPLE.lifeExpectancyNote}</p></div>
      <div class="card"><h3>Harapan lama sekolah</h3><div class="big-number">${PEOPLE.schooling}</div><p class="note">${PEOPLE.schoolingNote}</p></div>
    </div>
    <div class="card">
      <h2 style="margin-top:0">IPM menurut provinsi, 2024</h2>
      <p>Tertinggi: <strong>${PEOPLE.hdiHighest}</strong>. Terendah: <strong>${PEOPLE.hdiLowest}</strong>.</p>
      <p>${PEOPLE.hdiNote} Kesenjangan antarprovinsi masih lebar: 29 poin memisahkan yang tertinggi dan terendah.</p>
    </div>`,
    mount(root) {
      drawBars(root.querySelector('#unemp-chart'), uLabels, uValues, '%');
      drawBars(root.querySelector('#poverty-chart'), pLabels, pValues, '%');
    },
  };
}

export function provinces() {
  const groups = PROVINCE_DIRECTORY.map((g) => {
    const items = g.items.map(([name, capital]) => `<li data-name="${name.toLowerCase()} ${capital.toLowerCase()}"><strong>${name}</strong> <small>— ${capital}</small></li>`).join('');
    return `<div class="island-group" data-island="${g.island}"><h3>${g.island}</h3><ul class="province-list">${items}</ul></div>`;
  }).join('');
  return {
    html: `
    <p class="kicker">Provinsi</p>
    <h1>38 provinsi</h1>
    <p class="lede">Indonesia terdiri dari 38 provinsi di enam kawasan pulau. Cari nama provinsi atau ibu kotanya pada kotak di bawah — daftar menyaring sendiri saat Anda mengetik.</p>
    <div class="toolbar">
      <label for="province-search">Cari provinsi atau ibu kota</label>
      <input type="search" id="province-search" placeholder="mis. Jawa, Makassar, Sorong…" autocomplete="off">
      <span class="note" id="province-count"></span>
    </div>
    <div id="province-directory">${groups}</div>
    <div class="card">
      <h2 style="margin-top:0">Sepuluh provinsi terbesar</h2>
      <p>Lihat tabel lengkapnya di <a href="#/penduduk">halaman Penduduk</a> — lengkap dengan pangsa penduduk dan tombol urut.</p>
    </div>`,
    mount(root) {
      const input = root.querySelector('#province-search');
      const count = root.querySelector('#province-count');
      const items = [...root.querySelectorAll('#province-directory li')];
      const groupsEls = [...root.querySelectorAll('.island-group')];
      function apply() {
        const q = input.value.trim().toLowerCase();
        let shown = 0;
        items.forEach((li) => {
          const hit = q === '' || li.dataset.name.includes(q);
          li.style.display = hit ? '' : 'none';
          if (hit) shown++;
        });
        groupsEls.forEach((g) => {
          const any = [...g.querySelectorAll('li')].some((li) => li.style.display !== 'none');
          g.style.display = any ? '' : 'none';
        });
        count.textContent = q === '' ? '38 provinsi' : `${shown} dari 38 provinsi cocok`;
      }
      input.addEventListener('input', apply);
      apply();
    },
  };
}

export function about() {
  return {
    html: `
    <p class="kicker">Sumber &amp; metode</p>
    <h1>Dari mana angka-angka ini</h1>
    <p class="lede">Situs ini menyajikan ulang angka resmi yang diterbitkan lembaga statistik. Setiap angka di halaman-halaman situs mencantumkan sumber dan tahun datanya.</p>
    <div class="card">
      <h2 style="margin-top:0">Sumber utama</h2>
      <ul>
        <li><strong>Badan Pusat Statistik (BPS)</strong> — Berita Resmi Statistik: PDB 2024 (5 Feb 2025), Profil Kemiskinan Maret 2025 (25 Jul 2025), Indeks Pembangunan Manusia 2025 (5 Nov 2025), serta proyeksi penduduk pertengahan 2024.</li>
        <li><strong>Bank Indonesia</strong> — BI-Rate, kurs rupiah, dan cadangan devisa.</li>
        <li><strong>Bank Dunia</strong> — World Development Indicators: penduduk perkotaan, kepadatan, fertilitas, struktur usia, dan PDB per kapita PPP.</li>
      </ul>
    </div>
    <div class="card">
      <h2 style="margin-top:0">Metode dan catatan</h2>
      <ul>
        <li>Angka dibulatkan untuk dibaca: penduduk dalam jutaan dengan satu desimal, rupiah dalam triliun, persen dengan dua desimal.</li>
        <li>Tahun pada tiap angka adalah tahun data, bukan tahun rilis. Rilis terbaru BPS yang dipakai tercantum di beranda.</li>
        <li>Seluruh data tersimpan di berkas situs ini sendiri; situs tidak mengambil data dari internet saat dibuka.</li>
        <li>Situs ini adalah sajian independen dan <strong>bukan</strong> situs resmi BPS, serta tidak berafiliasi dengan BPS, Bank Indonesia, atau Bank Dunia.</li>
      </ul>
    </div>
    <div class="card">
      <h2 style="margin-top:0">Koreksi</h2>
      <p>Jika ada angka yang keliru, yang benar adalah angka pada rilis sumber yang tercantum. Data per November 2026.</p>
    </div>`,
  };
}

export function missing() {
  return {
    html: `<div class="card missing">
      <h1>Halaman tidak ditemukan</h1>
      <p>Bagian yang Anda cari tidak ada di situs ini.</p>
      <p><a class="btn" href="#/">Kembali ke beranda</a></p>
    </div>`,
  };
}
