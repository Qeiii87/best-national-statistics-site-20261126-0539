// Grafik batang sederhana di atas <canvas>, digambar sendiri tanpa pustaka: tiap
// deret memakai sumbu yang sama, label tahun di bawah, nilai di atas batang.
// Warna batang negatif berbeda supaya penurunan 2020 langsung terlihat.

const TEAL = '#0f4c5c';
const AMBER = '#c25e00';
const NEGATIVE = '#b3261e';
const GRID = '#e3ddd0';
const TEXT = '#5c6b70';

function fmtTick(value) {
  if (Math.abs(value) >= 1000) return Math.round(value).toLocaleString('id-ID');
  return String(Math.round(value * 10) / 10).replace('.', ',');
}

export function drawBars(canvas, labels, values, unit) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);

  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const span = (max - min) || 1;
  // Lebar kiri mengikuti label sumbu terpanjang, supaya angka besar tidak terpotong.
  ctx.font = '12px system-ui, sans-serif';
  const ticks = 4;
  let labelW = 0;
  for (let i = 0; i <= ticks; i++) {
    const v = min + ((max - min) * i) / ticks;
    labelW = Math.max(labelW, ctx.measureText(fmtTick(v)).width);
  }
  const pad = { top: 26, right: 10, bottom: 30, left: Math.ceil(labelW) + 12 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const zeroY = pad.top + ((max - 0) / span) * plotH;
  const yOf = (v) => pad.top + ((max - v) / span) * plotH;

  // Garis grid dan label sumbu.
  ctx.strokeStyle = GRID;
  ctx.fillStyle = TEXT;
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= ticks; i++) {
    const v = min + ((max - min) * i) / ticks;
    const y = yOf(v);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.fillText(fmtTick(Math.round(v * 10) / 10), pad.left - 6, y);
  }
  // Garis nol.
  ctx.strokeStyle = '#9aa5a8';
  ctx.beginPath();
  ctx.moveTo(pad.left, zeroY);
  ctx.lineTo(width - pad.right, zeroY);
  ctx.stroke();

  const slot = plotW / values.length;
  const barW = Math.min(56, slot * 0.58);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  values.forEach((v, i) => {
    const x = pad.left + slot * i + (slot - barW) / 2;
    const y = yOf(v);
    const top = Math.min(y, zeroY);
    const h = Math.max(2, Math.abs(zeroY - y));
    ctx.fillStyle = v < 0 ? NEGATIVE : (i === values.length - 1 ? AMBER : TEAL);
    ctx.beginPath();
    ctx.roundRect(x, top, barW, h, [4, 4, 0, 0]);
    ctx.fill();
    // Nilai di atas (atau di bawah untuk batang negatif).
    ctx.fillStyle = '#10333d';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.fillText(fmtTick(v) + (unit === '%' ? '%' : ''), x + barW / 2, v < 0 ? zeroY + h + 15 : top - 7);
    // Label tahun.
    ctx.fillStyle = TEXT;
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText(String(labels[i]), x + barW / 2, height - 10);
  });
}
