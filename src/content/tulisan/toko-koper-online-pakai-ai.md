---
judul: "Saya rapikan toko koper online saya pakai AI dalam sehari"
tanggal: 2026-12-13
kategori: AI praktis
sampulTeks: "Toko online *rapi* dalam sehari"
sampulIkon: alur
---

Saya punya toko kecil namanya Siap Trip. Isinya katalog koper, dan pesanannya lewat WhatsApp, kebanyakan dari teman kantor. Webnya sudah jalan sejak beberapa hari lalu, tapi pas saya lihat lagi: tampilannya polos, logonya cuma ikon pesawat, dan kalau dicari di Google ga muncul.

**Singkatnya:** dalam satu hari, saya minta AI mengaudit tampilan web, menerapkan brand, membuat logo dan banner, lalu membenahi SEO. Semua langkahnya saya cek sendiri sebelum tayang.

## Masalahnya bukan di koper

Kopernya ada, harganya jelas, tombol WhatsApp jalan. Yang kurang justru hal yang biasanya dikerjakan desainer dan orang SEO. Buat pekerja kantor yang jualan sampingan, bayar dua orang itu jelas ga masuk hitungan.

Jadi saya coba pecah kerjaannya jadi beberapa permintaan kecil ke AI.

![Alur empat langkah: audit tampilan dengan Claude dan skill desain, terapkan brand dari file brand, logo dan banner dengan ChatGPT, lalu SEO dengan Search Console](./gambar/toko-koper-alur.svg)

## 1. Minta audit dulu, jangan langsung minta "bagusin"

Saya minta Claude mengaudit tampilan web pakai skill desain, dengan skor per aspek. Hasilnya 22 dari 32. Temuan yang paling kena: link web ga punya gambar preview waktu dibagikan di WhatsApp, 47 koper ditampilkan tanpa pintu masuk, dan tombol chat di HP menutupi harga.

Prompt yang bisa kita pakai:

```
Audit tampilan web ini untuk pembeli yang buka dari HP lewat link WhatsApp.
Beri skor per aspek, urutkan masalah dari yang paling berat,
dan jangan ubah kode dulu.
```

Dengan audit, saya jadi tau mana yang dikerjakan duluan. Kalau langsung minta "bagusin", hasilnya sering berubah ke mana-mana.

## 2. Pakai aturan brand yang sudah ada

Saya sudah punya file brand: warna, font, dan aturan "satu titik oranye per tampilan". Saya minta AI menerapkan file itu ke toko. Hasilnya font jadi Inter, warna oranye cuma muncul di titik logo dan tombol pesan.

![Sebelum: tampilan HP toko Siap Trip dengan logo ikon pesawat dan daftar koper tanpa banner](./gambar/siap-trip-sebelum.jpg)

![Sesudah: tampilan HP toko Siap Trip dengan logo ST, banner foto, dan judul Koper kabin mulai Rp220.000](./gambar/siap-trip-sesudah.jpg)

## 3. Logo dan banner dibuat sekaligus, lalu dipilih

Logo saya minta dalam satu gambar berisi 4 opsi. Lebih cepat milih kalau semua opsi kelihatan bareng. Saya pilih monogram "ST". Setelah itu logonya digambar ulang jadi file vektor supaya tajam di semua ukuran.

Banner saya minta foto orang di bandara dengan koper. Versi pertama perempuannya pakai celana. Saya minta ganti jadi dress panjang tertutup, tanpa masker. Jadi jangan ragu minta revisi sampai pas.

![Satu gambar berisi 4 opsi logo Siap Trip dari ChatGPT](./gambar/siap-trip-opsi-logo.png)

## 4. Cek Google dulu sebelum benahi SEO

Saya kira web saya belum terdaftar di Google. Ternyata waktu dicek di Search Console, halamannya sudah terindeks. Masalahnya, judul halaman cuma "Siap Trip · Koper Travel" dan Google ga bisa membaca harga atau ukuran kopernya.

Yang dibenahi: judul dan deskripsi berisi kata yang memang dicari orang (koper kabin, koper bagasi, ukuran inch), data produk terstruktur untuk 47 koper, dan teks foto yang menjelaskan isi gambar. Setelah itu saya tes di Rich Results Test, dan 47 produk terbaca valid.

![Perbandingan SEO. Sebelum: judul Siap Trip · Koper Travel, tanpa data produk. Sesudah: judul Koper Kabin dan Bagasi 18 sampai 28 inch, 47 produk valid di Rich Results Test](./gambar/toko-koper-seo.svg)

## Yang perlu dihindari

- Langsung percaya hasil AI. Saya selalu cek di browser, di HP dan laptop, sebelum tayang.
- Mengarang klaim. AI kadang menulis "murah" atau "bergaransi". Kalau ga benar, buang.
- Berharap langsung halaman 1 untuk kata "koper". Kata itu dikuasai marketplace besar. Target yang masuk akal: pencarian yang lebih spesifik, misalnya "koper kabin 20 inch".

## Penutup

Kalau kita punya web jualan atau portofolio yang sudah lama ga disentuh, coba mulai dari satu prompt audit di atas. Dari hasil audit itu, kita tau langkah pertama yang paling berpengaruh.

Tokonya bisa dilihat di [Siap Trip](/siap-trip/).

## Key takeaway

- Minta audit dulu, baru perbaikan.
- Pakai aturan brand yang sudah ada supaya hasil AI konsisten.
- Minta beberapa opsi gambar sekaligus, lalu revisi sampai pas.
- Cek Search Console sebelum mengubah SEO, karena masalahnya belum tentu di indeks.
