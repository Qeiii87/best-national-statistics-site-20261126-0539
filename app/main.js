// Router situs: halaman-halaman di views.js dipetakan ke rute hash.
//   #/                beranda
//   #/penduduk        penduduk
//   #/ekonomi         ekonomi
//   #/harga           harga
//   #/masyarakat      masyarakat
//   #/provinsi        provinsi
//   #/sumber          sumber & metode
//
// window.__shotReady bernilai false selama halaman dirender dan true sesudahnya,
// supaya skrip screenshot tahu kapan menangkap layar.

import { home, population, economy, prices, people, provinces, about, missing } from './views.js';

const app = document.getElementById('app');

const ROUTES = {
  '': home,
  penduduk: population,
  ekonomi: economy,
  harga: prices,
  masyarakat: people,
  provinsi: provinces,
  sumber: about,
};

const NAV = {
  '': 'home',
  penduduk: 'population',
  ekonomi: 'economy',
  harga: 'prices',
  masyarakat: 'people',
  provinsi: 'provinces',
  sumber: 'about',
};

const TITLES = {
  '': 'Statistik Indonesia — Angka Resmi Indonesia',
  penduduk: 'Penduduk | Statistik Indonesia',
  ekonomi: 'Ekonomi | Statistik Indonesia',
  harga: 'Harga | Statistik Indonesia',
  masyarakat: 'Masyarakat | Statistik Indonesia',
  provinsi: 'Provinsi | Statistik Indonesia',
  sumber: 'Sumber & Metode | Statistik Indonesia',
};

function render() {
  window.__shotReady = false;
  const route = (location.hash.match(/^#\/([^/?]+)/) || [])[1] || '';
  const page = (ROUTES[route] || missing)();
  document.title = TITLES[route] || 'Statistik Indonesia — Angka Resmi Indonesia';
  app.innerHTML = page.html;
  document.querySelectorAll('.site-nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === (NAV[route] || ''));
  });
  if (page.mount) page.mount(app);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
