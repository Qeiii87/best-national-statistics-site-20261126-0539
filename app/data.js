// Angka resmi Indonesia — semua angka di bawah ini berasal dari rilis BPS, Bank
// Indonesia, dan Bank Dunia (lihat Sumber & metode). Satuan dicantumkan di tiap
// angka; tahun adalah tahun data, bukan tahun rilis.

export const META = {
  updated: 'November 2026',
  country: 'Indonesia',
  populationMid2024: 281.6, // juta jiwa, BPS proyeksi pertengahan 2024
};

// Kartu utama di beranda: label, nilai, keterangan, dan arah perubahan.
export const HEADLINE = [
  { label: 'Penduduk', value: '281,6 jt', sub: 'Pertengahan 2024 · BPS', delta: '+0,8% per tahun', dir: 'up' },
  { label: 'PDB nominal', value: 'Rp22.139 T', sub: '2024 · BPS', delta: 'Rp20.892 T pada 2023', dir: 'up' },
  { label: 'Pertumbuhan ekonomi', value: '5,03%', sub: '2024 (y-on-y) · BPS', delta: '5,05% pada 2023', dir: 'down' },
  { label: 'Inflasi', value: '1,57%', sub: 'Des 2024 (y-on-y) · BPS', delta: '2,61% pada Des 2023', dir: 'down' },
  { label: 'Kemiskinan', value: '8,47%', sub: 'Mar 2025 · BPS', delta: '9,03% pada Mar 2024', dir: 'down' },
  { label: 'IPM', value: '75,90', sub: '2025 · BPS', delta: '75,02 pada 2024', dir: 'up', warm: true },
];

// Deret tahunan untuk grafik yang bisa diganti-ganti di beranda.
export const SERIES = {
  growth: {
    title: 'Pertumbuhan ekonomi (% per tahun)',
    unit: '%',
    years: [2019, 2020, 2021, 2022, 2023, 2024],
    values: [5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
    note: 'PDB harga konstan, year-on-year. 2020 merosot karena pandemi; 2021–2024 pulih di sekitar 5%. Sumber: BPS.',
  },
  inflation: {
    title: 'Inflasi (% y-on-y, Desember)',
    unit: '%',
    years: [2019, 2020, 2021, 2022, 2023, 2024],
    values: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
    note: 'Indeks Harga Konsumen, Desember terhadap Desember tahun sebelumnya. 2022 melonjak saat harga BBM disesuaikan. Sumber: BPS.',
  },
  poverty: {
    title: 'Tingkat kemiskinan (% penduduk)',
    unit: '%',
    years: [2021, 2022, 2023, 2024, 2025],
    values: [10.14, 9.54, 9.36, 9.03, 8.47],
    note: 'Maret tiap tahun; 2025 adalah angka Maret 2025 (23,85 juta jiwa). Garis kemiskinan Maret 2025: Rp609.160 per kapita per bulan. Sumber: BPS.',
  },
  hdi: {
    title: 'Indeks Pembangunan Manusia',
    unit: 'poin',
    years: [2020, 2021, 2022, 2023, 2024, 2025],
    values: [72.81, 73.16, 73.77, 74.39, 75.02, 75.9],
    note: 'Kategori pembangunan manusia tinggi sejak 2024. Harapan hidup 2025: 74,47 tahun. Sumber: BPS.',
  },
};

// Penduduk
export const POPULATION = {
  total: '281,6 juta',
  totalNote: 'Pertengahan 2024 (proyeksi BPS)',
  growth: '0,8% per tahun',
  urban: '58,8%',
  urbanNote: 'penduduk tinggal di perkotaan, 2024 (Bank Dunia)',
  density: '149 jiwa/km²',
  densityNote: '2023 (Bank Dunia)',
  fertility: '2,1 anak per perempuan',
  fertilityNote: '2023 (Bank Dunia)',
  ageGroups: [
    { label: '0–14 tahun', value: 24.6 },
    { label: '15–64 tahun', value: 68.1 },
    { label: '65 tahun ke atas', value: 7.3 },
  ],
};

// 10 provinsi terbesar, penduduk pertengahan 2024 (juta jiwa, proyeksi BPS).
export const TOP_PROVINCES = [
  { name: 'Jawa Barat', island: 'Jawa', population: 49.94 },
  { name: 'Jawa Timur', island: 'Jawa', population: 41.81 },
  { name: 'Jawa Tengah', island: 'Jawa', population: 37.89 },
  { name: 'Sumatera Utara', island: 'Sumatera', population: 15.59 },
  { name: 'Banten', island: 'Jawa', population: 12.43 },
  { name: 'DKI Jakarta', island: 'Jawa', population: 10.56 },
  { name: 'Sulawesi Selatan', island: 'Sulawesi', population: 9.36 },
  { name: 'Lampung', island: 'Sumatera', population: 9.28 },
  { name: 'Sumatera Selatan', island: 'Sumatera', population: 8.84 },
  { name: 'Riau', island: 'Sumatera', population: 6.64 },
];

// 38 provinsi dengan ibu kotanya, dikelompokkan per pulau.
export const PROVINCE_DIRECTORY = [
  { island: 'Sumatera', items: [
    ['Aceh', 'Banda Aceh'], ['Sumatera Utara', 'Medan'], ['Sumatera Barat', 'Padang'],
    ['Riau', 'Pekanbaru'], ['Kepulauan Riau', 'Tanjung Pinang'], ['Jambi', 'Jambi'],
    ['Sumatera Selatan', 'Palembang'], ['Bangka Belitung', 'Pangkal Pinang'],
    ['Bengkulu', 'Bengkulu'], ['Lampung', 'Bandar Lampung'],
  ] },
  { island: 'Jawa', items: [
    ['Banten', 'Serang'], ['DKI Jakarta', 'Jakarta'], ['Jawa Barat', 'Bandung'],
    ['Jawa Tengah', 'Semarang'], ['DI Yogyakarta', 'Yogyakarta'], ['Jawa Timur', 'Surabaya'],
  ] },
  { island: 'Kalimantan', items: [
    ['Kalimantan Barat', 'Pontianak'], ['Kalimantan Tengah', 'Palangka Raya'],
    ['Kalimantan Selatan', 'Banjarmasin'], ['Kalimantan Timur', 'Samarinda'],
    ['Kalimantan Utara', 'Tanjung Selor'],
  ] },
  { island: 'Sulawesi', items: [
    ['Sulawesi Utara', 'Manado'], ['Gorontalo', 'Gorontalo'], ['Sulawesi Tengah', 'Palu'],
    ['Sulawesi Barat', 'Mamuju'], ['Sulawesi Selatan', 'Makassar'], ['Sulawesi Tenggara', 'Kendari'],
  ] },
  { island: 'Bali & Nusa Tenggara', items: [
    ['Bali', 'Denpasar'], ['Nusa Tenggara Barat', 'Mataram'], ['Nusa Tenggara Timur', 'Kupang'],
  ] },
  { island: 'Maluku & Papua', items: [
    ['Maluku', 'Ambon'], ['Maluku Utara', 'Sofifi'], ['Papua', 'Jayapura'],
    ['Papua Barat', 'Manokwari'], ['Papua Selatan', 'Merauke'], ['Papua Tengah', 'Nabire'],
    ['Papua Pegunungan', 'Wamena'], ['Papua Barat Daya', 'Sorong'],
  ] },
];

// Ekonomi
export const ECONOMY = {
  gdpNominal: [
    { year: 2019, value: 15833 },
    { year: 2020, value: 15434 },
    { year: 2021, value: 16977 },
    { year: 2022, value: 19588 },
    { year: 2023, value: 20892 },
    { year: 2024, value: 22139 },
  ], // Rp triliun, harga berlaku, BPS
  gdpPerCapita: 'Rp78,62 juta',
  gdpPerCapitaUsd: 'US$4.960',
  gdpPerCapitaNote: '2024 · BPS',
  gdpPpp: 'US$16.448',
  gdpPppNote: 'PDB per kapita PPP, 2024 · Bank Dunia',
  sectors: [
    { label: 'Industri pengolahan', value: 18.7 },
    { label: 'Perdagangan', value: 13.0 },
    { label: 'Pertanian, kehutanan, perikanan', value: 12.5 },
    { label: 'Konstruksi', value: 9.9 },
    { label: 'Pertambangan & penggalian', value: 9.4 },
    { label: 'Lapangan usaha lainnya', value: 36.5 },
  ],
  trade: [
    { label: 'Ekspor', value: 'US$264,7 miliar', note: '2024 · BPS' },
    { label: 'Impor', value: 'US$233,7 miliar', note: '2024 · BPS' },
    { label: 'Neraca perdagangan', value: 'Surplus US$31,0 miliar', note: '2024 · BPS' },
    { label: 'Cadangan devisa', value: 'US$155,7 miliar', note: 'Akhir Des 2024 · Bank Indonesia' },
  ],
};

// Harga
export const PRICES = {
  inflationLatest: '2,86%',
  inflationLatestNote: 'Oktober 2025 (y-on-y) · BPS',
  biRate: '4,75%',
  biRateNote: 'BI-Rate, Oktober 2025 · Bank Indonesia',
  exchange: 'Rp16.625 / US$',
  exchangeNote: 'Rata-rata Oktober 2025 · Bank Indonesia',
  povertyLine: 'Rp609.160',
  povertyLineNote: 'per kapita per bulan, Maret 2025 · BPS',
};

// Masyarakat: ketenagakerjaan, kemiskinan, pembangunan manusia
export const PEOPLE = {
  unemployment: [
    { label: 'Feb 2024', value: 4.82 },
    { label: 'Agu 2024', value: 4.91 },
    { label: 'Feb 2025', value: 4.76 },
    { label: 'Agu 2025', value: 4.85 },
  ],
  unemploymentNote: 'Tingkat Pengangguran Terbuka (TPT). Agustus 2025: 7,46 juta orang menganggur dari angkatan kerja 155,37 juta. Sumber: BPS (Sakernas).',
  povertyPoints: [
    { label: 'Mar 2024', value: 9.03 },
    { label: 'Sep 2024', value: 8.57 },
    { label: 'Mar 2025', value: 8.47 },
    { label: 'Sep 2025', value: 8.25 },
  ],
  povertyNote: 'Maret 2025: 23,85 juta jiwa miskin; perkotaan 6,73%, perdesaan 11,03%. Kemiskinan ekstrem 0,85%. Sumber: BPS.',
  gini: '0,375',
  giniNote: 'Rasio gini, Maret 2025 · BPS',
  hdiHighest: 'DKI Jakarta — 84,15',
  hdiLowest: 'Papua Pegunungan — 54,91',
  hdiNote: 'IPM provinsi tertinggi dan terendah, 2024 · BPS',
  lifeExpectancy: '74,47 tahun',
  lifeExpectancyNote: 'Harapan hidup saat lahir, 2025 · BPS',
  schooling: '13,30 tahun',
  schoolingNote: 'Harapan lama sekolah, 2025 · BPS',
};

// Rilis terbaru (tanggal rilis BPS/BI, bukan tanggal data).
export const RELEASES = [
  { date: '5 Nov 2025', text: 'IPM 2025 mencapai 75,90 — naik 0,88 poin dari 2024.', link: '#/masyarakat' },
  { date: 'Jul 2025', text: 'Kemiskinan Maret 2025: 8,47% (23,85 juta jiwa), terendah dua dekade terakhir.', link: '#/masyarakat' },
  { date: '5 Feb 2025', text: 'PDB 2024 tumbuh 5,03%; PDB per kapita Rp78,62 juta.', link: '#/ekonomi' },
  { date: 'Jan 2025', text: 'Inflasi Desember 2024: 1,57% (y-on-y), terendah dalam beberapa tahun.', link: '#/harga' },
  { date: '2025', text: 'Penduduk pertengahan 2024: 281,6 juta jiwa.', link: '#/penduduk' },
];
