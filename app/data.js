// Data contoh "Ruang Anggaran" — keluarga 4 orang, Jakarta, November 2026.
// Semua angka adalah contoh realistis (harga mengacu pada survei BPS 2025
// dan tarif umum layanan di Jakarta); bukan data pribadi siapa pun.

export const FAMILY = {
  name: 'Keluarga Mahendra',
  city: 'Jakarta',
  members: 4,
  month: 'November 2026',
  note: 'Angka contoh untuk keluarga 4 orang di Jakarta, November 2026.',
};

export const INCOME = [
  { source: 'Gaji Budi (ayah)', amount: 10000000 },
  { source: 'Usaha sampingan Sari (ibu)', amount: 2500000 },
];

export const CATEGORIES = [
  { id: 'hunian', label: 'Hunian', color: '#14532d', budget: 3000000 },
  { id: 'makanan', label: 'Makanan & Dapur', color: '#b45309', budget: 2500000 },
  { id: 'transport', label: 'Transportasi', color: '#1d4ed8', budget: 1300000 },
  { id: 'pendidikan', label: 'Pendidikan', color: '#7c3aed', budget: 1300000 },
  { id: 'kesehatan', label: 'Kesehatan', color: '#be123c', budget: 400000 },
  { id: 'hiburan', label: 'Hiburan', color: '#0e7490', budget: 800000 },
  { id: 'lain', label: 'Lain-lain', color: '#57534e', budget: 300000 },
];

export const TRANSACTIONS = [
  { date: '2026-11-01', desc: 'Gaji Budi — November', category: 'income', amount: 10000000 },
  { date: '2026-11-02', desc: 'Sewa rumah (bulanan)', category: 'hunian', amount: -2000000 },
  { date: '2026-11-03', desc: 'Belanja mingguan — Pasar Minggu', category: 'makanan', amount: -412000 },
  { date: '2026-11-04', desc: 'Bensin motor (2x isi)', category: 'transport', amount: -150000 },
  { date: '2026-11-05', desc: 'Usaha sampingan Sari — kue kering', category: 'income', amount: 2500000 },
  { date: '2026-11-06', desc: 'SPP anak — SD & TK', category: 'pendidikan', amount: -800000 },
  { date: '2026-11-07', desc: 'Iuran BPJS Kesehatan', category: 'kesehatan', amount: -250000 },
  { date: '2026-11-08', desc: 'Listrik PLN (token)', category: 'hunian', amount: -350000 },
  { date: '2026-11-10', desc: 'Belanja mingguan — supermarket', category: 'makanan', amount: -398000 },
  { date: '2026-11-11', desc: 'Ojek online (seminggu)', category: 'transport', amount: -175000 },
  { date: '2026-11-12', desc: 'Internet rumah (Indihome)', category: 'hunian', amount: -350000 },
  { date: '2026-11-14', desc: 'Les matematika anak', category: 'pendidikan', amount: -250000 },
  { date: '2026-11-15', desc: 'Makan di luar — akhir pekan', category: 'makanan', amount: -265000 },
  { date: '2026-11-16', desc: 'Air PDAM', category: 'hunian', amount: -150000 },
  { date: '2026-11-17', desc: 'Buku & alat tulis anak', category: 'pendidikan', amount: -150000 },
  { date: '2026-11-18', desc: 'Belanja mingguan — pasar', category: 'makanan', amount: -385000 },
  { date: '2026-11-19', desc: 'Bensin mobil (sekali isi)', category: 'transport', amount: -450000 },
  { date: '2026-11-20', desc: 'Langganan streaming (2 layanan)', category: 'hiburan', amount: -150000 },
  { date: '2026-11-21', desc: 'Jajan anak — uang saku', category: 'makanan', amount: -300000 },
  { date: '2026-11-22', desc: 'Tol & parkir', category: 'transport', amount: -250000 },
  { date: '2026-11-23', desc: 'Rekreasi — taman & tiket', category: 'hiburan', amount: -350000 },
  { date: '2026-11-24', desc: 'Obat & vitamin', category: 'kesehatan', amount: -100000 },
  { date: '2026-11-25', desc: 'Belanja mingguan — pasar', category: 'makanan', amount: -390000 },
  { date: '2026-11-26', desc: 'Pulsa & paket data', category: 'lain', amount: -150000 },
  { date: '2026-11-27', desc: 'Nongkrong keluarga — kafe', category: 'hiburan', amount: -150000 },
  { date: '2026-11-28', desc: 'Ojek online (seminggu)', category: 'transport', amount: -125000 },
  { date: '2026-11-29', desc: 'Perawatan rumah — lampu & keran', category: 'lain', amount: -100000 },
];

export const MONTHLY = [
  { month: 'Jun 2026', income: 12500000, expense: 8200000 },
  { month: 'Jul 2026', income: 12500000, expense: 8600000 },
  { month: 'Agu 2026', income: 12500000, expense: 9100000 },
  { month: 'Sep 2026', income: 12500000, expense: 8400000 },
  { month: 'Okt 2026', income: 12500000, expense: 8900000 },
  { month: 'Nov 2026', income: 12500000, expense: 8850000 },
];

export const GOALS = [
  {
    id: 'darurat',
    name: 'Dana Darurat',
    desc: '6× pengeluaran bulanan — bantalan bila pemasukan berhenti.',
    target: 30000000,
    saved: 18500000,
    monthly: 1000000,
  },
  {
    id: 'liburan',
    name: 'Liburan Keluarga',
    desc: 'Liburan 4 hari ke Yogyakarta, Juni 2027 — tiket, hotel, makan.',
    target: 8000000,
    saved: 5200000,
    monthly: 500000,
  },
  {
    id: 'motor',
    name: 'DP Motor Baru',
    desc: 'Uang muka motor matik untuk antar-jemput anak sekolah.',
    target: 6000000,
    saved: 2400000,
    monthly: 400000,
  },
  {
    id: 'sekolah',
    name: 'Pendidikan Anak',
    desc: 'Tabungan masuk SMP si sulung, tahun ajaran 2027/2028.',
    target: 15000000,
    saved: 4800000,
    monthly: 600000,
  },
];

export const RULE_503020 = [
  { group: 'Kebutuhan', pct: 50, desc: 'Sewa, listrik, air, makan, transport, sekolah, kesehatan.' },
  { group: 'Keinginan', pct: 30, desc: 'Hiburan, makan di luar, langganan, nongkrong.' },
  { group: 'Tabungan', pct: 20, desc: 'Dana darurat, tujuan, dan investasi.' },
];

export function rupiah(n) {
  const sign = n < 0 ? '−' : '';
  return sign + 'Rp' + Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function shortRupiah(n) {
  if (Math.abs(n) >= 1000000) return 'Rp' + (n / 1000000).toFixed(1).replace('.', ',') + ' jt';
  if (Math.abs(n) >= 1000) return 'Rp' + Math.round(n / 1000) + ' rb';
  return rupiah(n);
}

export function totalIncome() {
  return INCOME.reduce((s, x) => s + x.amount, 0);
}

export function totalExpense(txns = TRANSACTIONS) {
  return txns.filter((t) => t.amount < 0).reduce((s, t) => s - t.amount, 0);
}

export function spentByCategory(txns = TRANSACTIONS) {
  const out = {};
  for (const c of CATEGORIES) out[c.id] = 0;
  for (const t of txns) {
    if (t.amount < 0 && t.category in out) out[t.category] += -t.amount;
  }
  return out;
}

// Kelompok 50/30/20 dari transaksi: kebutuhan vs keinginan.
export const GROUP_OF_CATEGORY = {
  hunian: 'Kebutuhan',
  makanan: 'Kebutuhan',
  transport: 'Kebutuhan',
  pendidikan: 'Kebutuhan',
  kesehatan: 'Kebutuhan',
  hiburan: 'Keinginan',
  lain: 'Keinginan',
};

export function spentByGroup(txns = TRANSACTIONS) {
  const out = { Kebutuhan: 0, Keinginan: 0 };
  for (const t of txns) {
    if (t.amount >= 0) continue;
    const g = GROUP_OF_CATEGORY[t.category];
    if (g) out[g] += -t.amount;
  }
  return out;
}
