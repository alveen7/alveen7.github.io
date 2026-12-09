---
judul: "Rapikan data Excel dengan Claude, tapi jangan biarkan dia langsung mengedit"
tanggal: 2026-10-13
kategori: AI praktis
sampul: ./gambar/excel-masalah.svg
sampulTeks: "Angka ini ternyata *teks*"
sampulIkon: sel
---

Bayangkan laporan bulanan sudah mau dikirim, lalu totalnya ga cocok dengan hitungan kita. Ditelusuri satu per satu, ternyata ada angka yang tersimpan sebagai teks.

Yang bikin lama saat merapikan laporan Excel seringnya data mentahnya: format nyasar, order dobel, atau filter yang salah.

**Singkatnya:** AI yang mencari masalahnya, kita yang memutuskan mana yang diubah.

![Contoh data rekaan dengan tiga masalah umum](./gambar/excel-masalah.svg)

## Salah kecil yang kebawa sampai presentasi

Cek manual makan waktu. Percaya begitu saja ke laporan lama juga bahaya, apalagi kalau angkanya dibawa ke manajemen.

Tiga hal ini patut dicurigai duluan:

- **Angka tersimpan sebagai teks.** Kelihatannya angka, tapi ga ikut dijumlah.
- **Baris dobel.** Satu order tercatat dua kali.
- **Rentang rumus atau filter lama.** Data bertambah, rentangnya tetap.

## Yang perlu disiapkan

Add-in Claude for Excel membuat Claude bisa membaca sheet langsung di Excel, jadi file ga perlu dipindah ke aplikasi lain.

Menurut [dokumentasi resminya](https://claude.com/docs/office-agents/excel) (saya cek ulang 8 Desember 2026), add-in ini butuh paket Claude berbayar. Excel yang didukung adalah Excel di web dan Excel Microsoft 365 di Windows atau Mac. Excel 2016 dan 2019 versi beli putus belum didukung.

Isi sheet yang dibaca Claude tetap dikirim ke layanan AI. Kalau datanya milik perusahaan, cek aturan kantor sebelum pasang add-in.

Belum punya paket berbayar? Minta AI gratis menjelaskan cara mencari data dobel atau mengubah teks jadi angka, lalu kita jalankan sendiri di Excel. Yang dikirim ke AI cukup nama kolom dan contoh rekaan.

## Periksa dulu, edit belakangan

![Alur aman: salin file, minta temuan, setujui, baru edit](./gambar/excel-alur.svg)

### 1. Simpan salinan

Kerjakan di salinan supaya data asli bisa jadi pembanding.

### 2. Minta daftar temuan

```
Periksa sheet ini. Cari data dobel, angka yang tersimpan sebagai teks,
rentang rumus yang tidak mencakup semua data, dan filter yang menyembunyikan baris.
Buat daftar temuan beserta alamat selnya.
Jangan ubah apa pun sebelum saya setuju.
```

### 3. Cek satu per satu

Buka sel yang disebut Claude. Hasilnya bisa seperti tabel rekaan ini, dan kolom terakhir kita yang isi.

| No | Sel | Temuan | Keputusan kita |
|---|---|---|---|
| 1 | C3 | Angka tersimpan sebagai teks | Perbaiki |
| 2 | A2 dan A4 | Nomor order sama | Cek bukti transaksi |
| 3 | C5 | SUM tidak mencakup baris 4 | Perbaiki setelah nomor 2 beres |

Urutannya penting. Kalau rentang SUM diperbaiki sementara baris 4 ternyata dobel, totalnya malah kelebihan. Nomor order yang sama juga belum tentu salah, bisa jadi satu order memang punya dua baris barang.

### 4. Setujui yang benar saja

```
Baris 4 memang dobel. Perbaiki temuan 1, 2, dan 3.
Taruh hasil bersih di sheet baru.
Catat apa yang diubah dan di sel mana.
```

### 5. Cocokkan totalnya

Bandingkan jumlah baris dan total nilai sebelum dan sesudah. Setiap selisih harus bisa kita jelaskan, soalnya nanti kita yang ditanya.

## Supaya bulan depan ga terulang

```
Dari temuan tadi, apa yang bisa saya ubah di template
supaya kesalahan yang sama tidak muncul lagi?
Jelaskan langkahnya, jangan ubah file ini.
```

Jawabannya bisa berupa data validation (aturan isian sel) atau format tabel supaya rentang rumus ikut bertambah. Membereskan di sumbernya lebih awet daripada bersih-bersih tiap bulan.

## Penutup

Dengan cara ini porsi kerja kita lebih banyak di memeriksa. Coba dulu di laporan yang risikonya kecil.

## Key takeaway

- Curigai data mentahnya dulu.
- Minta daftar temuan beserta alamat sel sebelum ada yang diubah.
- Simpan data asli, taruh hasil bersih di sheet terpisah.
- Cocokkan total sebelum dan sesudah. Angkanya tetap tanggung jawab kita.
