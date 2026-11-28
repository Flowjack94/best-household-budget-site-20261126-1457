// Perender empat halaman situs: Dasbor, Pelacak, Perencana, Tujuan.
// Semua keadaan hidup di memori halaman (tanpa cookie, tanpa localStorage).

import {
  CATEGORIES,
  FAMILY,
  GOALS,
  INCOME,
  MONTHLY,
  RULE_503020,
  TRANSACTIONS,
  rupiah,
  shortRupiah,
  spentByCategory,
  spentByGroup,
  totalExpense,
  totalIncome,
} from './data.js';
import { budgetBars, donutChart, monthBars } from './charts.js';

let txns = [...TRANSACTIONS];
let goals = GOALS.map((g) => ({ ...g }));
let filterCat = 'semua';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function fmtDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
}

function catLabel(id) {
  if (id === 'income') return 'Pemasukan';
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

function catColor(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.color : '#14532d';
}

export function renderDashboard(root) {
  const income = totalIncome();
  const expense = totalExpense(txns);
  const left = income - expense;
  const spent = spentByCategory(txns);
  const slices = CATEGORIES.map((c) => ({ label: c.label, value: spent[c.id], color: c.color }));
  const biggest = [...CATEGORIES].sort((a, b) => spent[b.id] - spent[a.id])[0];
  const top = [...txns].filter((t) => t.amount < 0).sort((a, b) => a.amount - b.amount).slice(0, 5);

  root.innerHTML = `
  <section class="hero">
    <p class="eyebrow">Anggaran ${esc(FAMILY.month)} · ${esc(FAMILY.city)}</p>
    <h1>Uang ${esc(FAMILY.name)}<br/>terlihat jelas, tanpa tebak-tebakan.</h1>
    <p class="lede">Pemasukan, pengeluaran, dan sisa uang bulan ini — dihitung dari ${txns.length} transaksi tercatat. ${esc(FAMILY.note)}</p>
  </section>
  <section class="cards">
    <div class="card"><p class="card-label">Pemasukan</p><p class="card-num good">${rupiah(income)}</p><p class="card-sub">${INCOME.map((i) => esc(i.source)).join(' + ')}</p></div>
    <div class="card"><p class="card-label">Pengeluaran</p><p class="card-num warn">${rupiah(expense)}</p><p class="card-sub">${Math.round((expense / income) * 100)}% dari pemasukan bulan ini</p></div>
    <div class="card highlight"><p class="card-label">Sisa untuk ditabung</p><p class="card-num">${rupiah(left)}</p><p class="card-sub">${Math.round((left / income) * 100)}% pemasukan — di atas target 20%</p></div>
    <div class="card"><p class="card-label">Kategori terbesar</p><p class="card-num">${esc(biggest.label)}</p><p class="card-sub">${rupiah(spent[biggest.id])} · ${Math.round((spent[biggest.id] / expense) * 100)}% pengeluaran</p></div>
  </section>
  <section class="grid-2">
    <div class="panel">
      <h2>Ke mana uang pergi</h2>
      <p class="panel-sub">Pengeluaran ${esc(FAMILY.month)} per kategori.</p>
      ${donutChart(slices)}
      <ul class="legend-list">
        ${CATEGORIES.map((c) => `<li><span class="swatch" style="background:${c.color}"></span>${esc(c.label)}<b>${shortRupiah(spent[c.id])}</b></li>`).join('')}
      </ul>
    </div>
    <div class="panel">
      <h2>Tren 6 bulan terakhir</h2>
      <p class="panel-sub">Pemasukan stabil, pengeluaran dijaga di bawah Rp9,2 jt.</p>
      ${monthBars(MONTHLY)}
      <p class="fine">Rata-rata tabungan 6 bulan: <b>${rupiah(MONTHLY.reduce((s, m) => s + (m.income - m.expense), 0) / MONTHLY.length)} / bulan</b> (${Math.round((MONTHLY.reduce((s, m) => s + (m.income - m.expense), 0) / MONTHLY.length / totalIncome()) * 100)}% pemasukan).</p>
    </div>
  </section>
  <section class="panel">
    <h2>Pengeluaran terbesar bulan ini</h2>
    ${top.map((t) => `<div class="tx-row"><span class="tx-date">${fmtDate(t.date)}</span><span class="tx-desc">${esc(t.desc)}</span><span class="tx-cat" style="color:${catColor(t.category)}">${esc(catLabel(t.category))}</span><b class="tx-amt">${rupiah(t.amount)}</b></div>`).join('')}
    <p class="fine"><a href="#/pelacak">Lihat semua ${txns.length} transaksi di Pelacak →</a></p>
  </section>
  <section class="panel">
    <h2>Anggaran vs aktual</h2>
    <p class="panel-sub">Tiap kategori punya pagu sendiri — yang lewat ditandai.</p>
    ${budgetBars(CATEGORIES.map((c) => ({ label: c.label, spent: spent[c.id], budget: c.budget, color: c.color })))}
  </section>`;
}

export function renderTracker(root) {
  const rows = filterCat === 'semua' ? txns : txns.filter((t) => t.category === filterCat);
  const shown = rows.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  root.innerHTML = `
  <section class="hero slim">
    <p class="eyebrow">Pelacak Pengeluaran</p>
    <h1>Setiap rupiah tercatat.</h1>
    <p class="lede">Saring per kategori, tambah transaksi baru, hapus yang salah ketik — semua langsung mengubah total di bawah.</p>
  </section>
  <section class="panel">
    <div class="toolbar">
      <label for="cat-filter">Kategori</label>
      <select id="cat-filter">
        <option value="semua">Semua kategori</option>
        <option value="income">Pemasukan</option>
        ${CATEGORIES.map((c) => `<option value="${c.id}"${filterCat === c.id ? ' selected' : ''}>${esc(c.label)}</option>`).join('')}
      </select>
      <span class="toolbar-total">Menampilkan <b>${shown.length}</b> dari ${txns.length} transaksi · Total tampil: <b>${rupiah(shown.reduce((s, t) => s + t.amount, 0))}</b></span>
    </div>
    <div class="tx-head"><span>Tanggal</span><span>Keterangan</span><span>Kategori</span><span class="r">Jumlah</span><span></span></div>
    ${shown.map((t, i) => `<div class="tx-row grid">
      <span class="tx-date">${fmtDate(t.date)}</span>
      <span class="tx-desc">${esc(t.desc)}</span>
      <span class="tx-cat" style="color:${catColor(t.category)}">${esc(catLabel(t.category))}</span>
      <b class="tx-amt ${t.amount > 0 ? 'pos' : ''}">${rupiah(t.amount)}</b>
      <button class="del" data-idx="${txns.indexOf(t)}" aria-label="Hapus ${esc(t.desc)}">Hapus</button>
    </div>`).join('')}
  </section>
  <section class="panel">
    <h2>Tambah transaksi</h2>
    <form id="add-txn" class="form-grid">
      <label>Tanggal<input type="date" id="f-date" value="2026-11-29" required></label>
      <label>Keterangan<input type="text" id="f-desc" placeholder="cth. Belanja sayur — pasar" maxlength="80" required></label>
      <label>Kategori<select id="f-cat">${CATEGORIES.map((c) => `<option value="${c.id}">${esc(c.label)}</option>`).join('')}<option value="income">Pemasukan</option></select></label>
      <label>Jumlah (Rp)<input type="number" id="f-amount" min="1000" step="1000" placeholder="150000" required></label>
      <label>Jenis<select id="f-kind"><option value="out">Pengeluaran</option><option value="in">Pemasukan</option></select></label>
      <button type="submit" class="btn">+ Tambah ke daftar</button>
    </form>
    <p class="fine">Disimpan di halaman ini saja (tanpa cookie, tanpa akun) — muat ulang halaman akan mengembalikan data contoh.</p>
  </section>`;

  root.querySelector('#cat-filter').addEventListener('change', (e) => {
    filterCat = e.target.value;
    renderTracker(root);
  });
  root.querySelectorAll('.del').forEach((b) =>
    b.addEventListener('click', () => {
      txns.splice(Number(b.dataset.idx), 1);
      renderTracker(root);
    }),
  );
  root.querySelector('#add-txn').addEventListener('submit', (e) => {
    e.preventDefault();
    const desc = root.querySelector('#f-desc').value.trim();
    const amount = Number(root.querySelector('#f-amount').value);
    const kind = root.querySelector('#f-kind').value;
    if (!desc || !amount) return;
    txns.push({
      date: root.querySelector('#f-date').value || '2026-11-29',
      desc,
      category: root.querySelector('#f-cat').value,
      amount: kind === 'in' ? amount : -amount,
    });
    filterCat = 'semua';
    renderTracker(root);
    root.querySelector('#add-txn').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

export function renderPlanner(root) {
  const income = totalIncome();
  const groups = spentByGroup(txns);
  const saved = income - totalExpense(txns);
  const actual = [
    { group: 'Kebutuhan', pct: Math.round((groups.Kebutuhan / income) * 100), amount: groups.Kebutuhan },
    { group: 'Keinginan', pct: Math.round((groups.Keinginan / income) * 100), amount: groups.Keinginan },
    { group: 'Tabungan', pct: Math.round((saved / income) * 100), amount: saved },
  ];
  root.innerHTML = `
  <section class="hero slim">
    <p class="eyebrow">Perencana 50 / 30 / 20</p>
    <h1>Aturan sederhana,<br/>angka yang jujur.</h1>
    <p class="lede">50% kebutuhan, 30% keinginan, 20% tabungan. Geser angkanya dan lihat berapa rupiah tiap kelompok — lalu bandingkan dengan kenyataan bulan ini.</p>
  </section>
  <section class="panel">
    <h2>Coba angkamu sendiri</h2>
    <form id="plan-form" class="form-grid">
      <label>Pemasukan bulanan (Rp)<input type="number" id="p-income" min="1000000" step="50000" value="${income}"></label>
      <label>Kebutuhan (%)<input type="number" id="p-need" min="0" max="100" value="50"></label>
      <label>Keinginan (%)<input type="number" id="p-want" min="0" max="100" value="30"></label>
      <label>Tabungan (%)<input type="number" id="p-save" min="0" max="100" value="20"></label>
      <button type="submit" class="btn">Hitung pembagian</button>
    </form>
    <div id="plan-out" class="plan-out"></div>
    <p class="fine" id="plan-note"></p>
  </section>
  <section class="panel">
    <h2>Anjuran vs kenyataan — ${esc(FAMILY.month)}</h2>
    <p class="panel-sub">Keluarga Mahendra menabung 29% (di atas target), tapi kebutuhan 64% — sewa dan sekolah menekan porsi keinginan sampai 7%.</p>
    <table class="cmp">
      <thead><tr><th>Kelompok</th><th>Anjuran</th><th>Kenyataan</th><th>Selisih</th></tr></thead>
      <tbody>
      ${RULE_503020.map((r, i) => {
        const a = actual[i];
        const diff = a.pct - r.pct;
        return `<tr><td><b>${esc(r.group)}</b><br><span class="fine">${esc(r.desc)}</span></td>
        <td>${r.pct}% · ${rupiah((income * r.pct) / 100)}</td>
        <td>${a.pct}% · ${rupiah(a.amount)}</td>
        <td class="${diff > 0 ? 'over-txt' : 'good-txt'}">${diff > 0 ? '+' : ''}${diff} poin</td></tr>`;
      }).join('')}
      </tbody>
    </table>
    <p class="fine">Rumus: kebutuhan = Hunian + Makanan + Transportasi + Pendidikan + Kesehatan; keinginan = Hiburan + Lain-lain; tabungan = sisa pemasukan.</p>
  </section>
  <section class="panel">
    <h2>Tiga langkah memulai</h2>
    <ol class="steps">
      <li><b>Catat dulu, nilai belakangan.</b> Satu minggu mencatat semua pengeluaran biasanya menemukan Rp300–500 rb yang "hilang".</li>
      <li><b>Bayar tabungan di awal gajian,</b> bukan dari sisa akhir bulan — otomatis lebih konsisten.</li>
      <li><b>Satu kategori saja per bulan.</b> Bulan ini: batasi makan di luar Rp500 rb; bulan depan giliran transportasi.</li>
    </ol>
  </section>`;

  const form = root.querySelector('#plan-form');
  const out = root.querySelector('#plan-out');
  const note = root.querySelector('#plan-note');
  function compute() {
    const inc = Number(root.querySelector('#p-income').value) || 0;
    const need = Number(root.querySelector('#p-need').value) || 0;
    const want = Number(root.querySelector('#p-want').value) || 0;
    const save = Number(root.querySelector('#p-save').value) || 0;
    const sum = need + want + save;
    out.innerHTML = `
      <div class="plan-cards">
        <div class="plan-card"><p>Kebutuhan</p><b>${rupiah((inc * need) / 100)}</b><span>${need}%</span></div>
        <div class="plan-card"><p>Keinginan</p><b>${rupiah((inc * want) / 100)}</b><span>${want}%</span></div>
        <div class="plan-card"><p>Tabungan</p><b>${rupiah((inc * save) / 100)}</b><span>${save}%</span></div>
      </div>`;
    note.textContent =
      sum === 100
        ? `Total 100% — pembagian seimbang untuk pemasukan ${rupiah(inc)}.`
        : `Total ${sum}% — sesuaikan sampai 100% agar semua rupiah punya tempat.`;
    note.className = sum === 100 ? 'fine good-txt' : 'fine over-txt';
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    compute();
  });
  form.addEventListener('input', compute);
  compute();
}

export function renderGoals(root) {
  root.innerHTML = `
  <section class="hero slim">
    <p class="eyebrow">Tujuan Menabung</p>
    <h1>Menabung ada namanya,<br/>bukan sekadar sisa.</h1>
    <p class="lede">Empat tujuan keluarga, masing-masing dengan target, progres, dan setoran bulanan. Tekan "Setor" untuk melihat progres bergerak.</p>
  </section>
  <section class="goals-grid">
    ${goals.map((g) => {
      const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
      const left = g.target - g.saved;
      const months = Math.max(1, Math.ceil(left / g.monthly));
      return `<article class="goal-card">
        <h2>${esc(g.name)}</h2>
        <p class="goal-desc">${esc(g.desc)}</p>
        <p class="goal-nums"><b>${rupiah(g.saved)}</b> dari ${rupiah(g.target)} · ${pct}%</p>
        <div class="goal-track"><div class="goal-fill" style="width:${pct}%"></div></div>
        <p class="fine">Sisa ${rupiah(left)} · setoran ${rupiah(g.monthly)}/bulan → selesai ±${months} bulan lagi.</p>
        <button class="btn small" data-goal="${g.id}">+ Setor ${rupiah(g.monthly)}</button>
      </article>`;
    }).join('')}
  </section>
  <section class="panel">
    <h2>Total tabungan tujuan</h2>
    <p class="big-num">${rupiah(goals.reduce((s, g) => s + g.saved, 0))}</p>
    <p class="panel-sub">dari total target ${rupiah(goals.reduce((s, g) => s + g.target, 0))} — ${Math.round((goals.reduce((s, g) => s + g.saved, 0) / goals.reduce((s, g) => s + g.target, 0)) * 100)}% tercapai. Setoran gabungan ${rupiah(goals.reduce((s, g) => s + g.monthly, 0))} per bulan, pas dengan sisa anggaran ${rupiah(totalIncome() - totalExpense(txns))}.</p>
    <p class="fine">Tips: bila satu tujuan selesai, alihkan setorannya ke tujuan berikutnya — jangan biarkan "uang bebas" menguap ke keinginan.</p>
  </section>`;

  root.querySelectorAll('[data-goal]').forEach((b) =>
    b.addEventListener('click', () => {
      const g = goals.find((x) => x.id === b.dataset.goal);
      if (!g) return;
      g.saved = Math.min(g.target, g.saved + g.monthly);
      renderGoals(root);
    }),
  );
}
