# Ruang Anggaran — Anggaran Keluarga yang Terlihat Jelas

> "Gaji masuk, tagihan jalan, tabungan tumbuh — semua terlihat dalam satu layar."

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Flowjack94/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Flowjack94/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Entry for the [make.fun](https://make.fun) bounty [best-household-budget-site-20261126-1457](https://make.fun/bounty/best-household-budget-site-20261126-1457).

Ruang Anggaran adalah situs contoh perencana anggaran rumah tangga untuk keluarga empat orang di Jakarta, November 2026, dengan angka rupiah: dasbor ringkas (pemasukan, pengeluaran, sisa, tabungan), pelacak transaksi yang bisa dicari dan disaring, perencana 50/30/20 yang bisa diubah, serta pelacak tujuan menabung dengan progres visual. Semua grafik digambar sendiri sebagai SVG — tanpa pustaka, tanpa jaringan, tanpa cookie.

`main.ts` menyalin `app/` dan `screenshots/` ke direktori output (`MAKEFUN_OUTPUT_DIR`, bawaan `/output`), memeriksa kedua direktori itu ada sebelum menyalin, lalu menulis `dossier.json` melalui `buildDossier` dari `vendor/makefun-frontend.ts` dengan batas gate kompetisi (teks 163.840 byte, maksimal 4 screenshot @ 262.144 byte, app maksimal 993 file / 16 MiB).
