// Grafik SVG buatan sendiri — tanpa pustaka luar, tanpa jaringan.
// Donat kategori, batang tren bulanan, dan batang anggaran vs aktual.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function donutChart(slices, size = 220) {
  const total = slices.reduce((s, x) => s + x.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const inner = r - 26;
  let a0 = -Math.PI / 2;
  const parts = [];
  for (const s of slices) {
    const frac = s.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    if (frac >= 0.999) {
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="26"/>`);
    } else if (frac > 0) {
      parts.push(
        `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${s.color}" stroke-width="26"/>`,
      );
    }
    a0 = a1;
  }
  const pct = Math.round((slices.reduce((s, x) => s + x.value, 0) / total) * 100);
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donat pengeluaran per kategori" class="chart-svg">
    <circle cx="${cx}" cy="${cy}" r="${inner}" fill="#fffdf7"/>
    ${parts.join('')}
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-big">${pct}%</text>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-small">dari pemasukan</text>
  </svg>`;
}

export function monthBars(rows, width = 640, height = 220) {
  const max = Math.max(...rows.map((r) => Math.max(r.income, r.expense)), 1);
  const padL = 8;
  const padB = 26;
  const padT = 12;
  const bw = (width - padL * 2) / rows.length;
  const barW = Math.min(26, bw * 0.32);
  const plotH = height - padB - padT;
  const parts = [];
  rows.forEach((r, i) => {
    const x = padL + i * bw + bw / 2;
    const hI = (r.income / max) * plotH;
    const hE = (r.expense / max) * plotH;
    const y = padT + plotH;
    parts.push(`<rect x="${(x - barW - 3).toFixed(1)}" y="${(y - hI).toFixed(1)}" width="${barW}" height="${hI.toFixed(1)}" rx="3" fill="#14532d"/>`);
    parts.push(`<rect x="${(x + 3).toFixed(1)}" y="${(y - hE).toFixed(1)}" width="${barW}" height="${hE.toFixed(1)}" rx="3" fill="#d97706"/>`);
    parts.push(`<text x="${x.toFixed(1)}" y="${height - 8}" text-anchor="middle" class="bar-label">${esc(r.month)}</text>`);
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Tren pemasukan dan pengeluaran 6 bulan" class="chart-svg">
    <line x1="${padL}" y1="${padT + plotH}" x2="${width - padL}" y2="${padT + plotH}" stroke="#d6d0c2" stroke-width="1"/>
    ${parts.join('')}
  </svg>
  <p class="legend"><span class="swatch" style="background:#14532d"></span>Pemasukan <span class="swatch" style="background:#d97706"></span>Pengeluaran</p>`;
}

export function budgetBars(rows) {
  // rows: {label, spent, budget, color}
  return rows
    .map((r) => {
      const pct = Math.min(100, Math.round((r.spent / r.budget) * 100));
      const over = r.spent > r.budget;
      return `<div class="bbar">
        <div class="bbar-head"><span>${esc(r.label)}</span><span class="bbar-nums">${short(r.spent)} / ${short(r.budget)} · ${pct}%</span></div>
        <div class="bbar-track"><div class="bbar-fill${over ? ' over' : ''}" style="width:${pct}%;background:${r.color}"></div></div>
        ${over ? '<p class="bbar-note">Melewati anggaran — pangkas Rp' + (r.spent - r.budget).toLocaleString('id-ID') + ' bulan depan.</p>' : ''}
      </div>`;
    })
    .join('');
}

function short(n) {
  if (n >= 1000000) return 'Rp' + (n / 1000000).toFixed(2).replace('.', ',') + ' jt';
  return 'Rp' + Math.round(n / 1000) + ' rb';
}
