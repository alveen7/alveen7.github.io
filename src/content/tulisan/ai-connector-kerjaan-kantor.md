---
judul: "AI connector bisa lebih dari sekadar cek jadwal rapat"
tanggal: 2026-10-26
kategori: AI praktis
sampul: ./gambar/connector-banding.svg
sampulTeks: "Stop jadi kurir *copy‑paste*"
sampulIkon: alur
---

Saya sudah pake AI connector (sambungan antara AI dan aplikasi lain) untuk kerjaan sendiri. Lewat Notion, AI bikin catatan dan ngurus kanban board saya. Lewat clasp (alat untuk mengelola kode Google Apps Script), AI langsung mengedit kode Apps Script, jadi saya ga perlu jadi kurir copy paste di tengah.

Banyak yang mengira AI connector cuma buat nyambungin Google Calendar atau nyari jadwal rapat. Menurut saya potensi besarnya ada di kerjaan yang loncat-loncat antar aplikasi.

**Singkatnya:** kalau AI bisa baca sumber kerja kita langsung, kita tinggal fokus memeriksa hasilnya.

![Perbandingan alur tanpa connector dan dengan connector](./gambar/connector-banding.svg)

## Masalahnya ada di pindah-memindah

Bayangkan tim marketing mau bikin presentasi kampanye baru (ini skenario rekaan).

Brief tercatat acak di satu halaman Notion. Tujuan kampanye ada di paragraf atas, target audiens nyempil di tengah, jadwalnya di tabel paling bawah. Desainer harus bolak-balik baca sebelum buka Canva, lalu bikin slide dari nol.

Pake chat AI biasa juga belum banyak menolong. AI ga tahu isi halaman itu, makanya kita tetap harus copy paste, dan mengulang lagi tiap brief berubah.

## Cek dulu sebelum menyambungkan

Connector bisa membaca isi dokumen kita. Jadi sebelum klik tombol sambungkan, jawab dulu tiga pertanyaan ini.

![Daftar cek keamanan sebelum menyambungkan aplikasi](./gambar/connector-cek.svg)

Kalau jawabannya belum jelas, latihan dulu pake akun pribadi dan dokumen rekaan. Alurnya sama, risikonya jauh lebih kecil.

## Cara menyambungkan dan memakainya

Connector umumnya memakai MCP (Model Context Protocol), yaitu standar supaya AI bisa membaca dan memakai aplikasi lain dengan izin kita. Claude misalnya punya connector untuk Notion dan Canva. Ketersediaannya bisa beda tergantung paket dan aturan organisasi.

![Empat langkah dari brief di Notion sampai draf presentasi di Canva](./gambar/connector-alur.svg)

### 1. Sambungkan sumbernya dulu

Buka pengaturan connector di aplikasi AI, pilih Notion, lalu masuk dengan akun kita. Satu sumber dulu, supaya gampang dilacak kalau hasilnya aneh.

### 2. Minta AI membaca saja

```
Baca halaman brief kampanye [nama halaman] di Notion.
Ambil tujuan, target audiens, pesan utama, dan jadwalnya.
Tandai bagian yang datanya belum ada. Jangan dikarang.
```

Di tahap ini kita cek apakah AI membaca halaman yang benar.

### 3. Minta kerangka, lalu setujui

```
Susun jadi kerangka presentasi 6 slide.
Satu slide, satu pesan.
Tunggu saya setuju sebelum membuat desain.
```

Kalimat terakhir itu penting, karena membetulkan kerangka jauh lebih cepat daripada membongkar desain yang sudah jadi.

### 4. Baru sambungkan Canva

Setelah kerangka oke, sambungkan Canva dengan cara yang sama dan minta AI membuat desainnya. Anggap hasilnya draf pertama. Warna, tata letak, dan brand guideline tetap kita periksa sendiri.

## Contoh hasil kerangkanya

Isi tabel ini rekaan, sekadar gambaran bentuk jawaban yang kita cari.

| Slide | Pesan | Catatan AI |
|---|---|---|
| 1 | Kenapa kampanye ini dibuat | Dari paragraf tujuan |
| 2 | Siapa yang disasar | Dari bagian tengah halaman |
| 3 | Pesan utama | Dari paragraf tujuan |
| 4 | Kanal dan materi | Belum lengkap |
| 5 | Jadwal | Dari tabel |
| 6 | Anggaran dan ukuran berhasil | Data belum ada |

Tulisan "data belum ada" itu berguna banget. Kita jadi tahu apa yang harus ditanyakan ke pemilik brief sebelum desain dibuat.

Pola yang sama bisa dipake di kerjaan lain, contohnya dari notulen rapat ke daftar tugas, atau dari email permintaan ke undangan di kalender.

## Yang perlu dihindari

- **Menyambungkan semua aplikasi sekaligus.** Kalau hasilnya salah, kita susah tahu sumber mana yang bikin.
- **Langsung minta hasil jadi.** Salah paham baru ketahuan di akhir.
- **Berharap AI membereskan brief yang bolong.** Keputusan yang belum pernah ditulis tetap harus kita tanyakan.

## Penutup

Pilih satu kerjaan mingguan yang paling banyak copy paste. Coba alur di atas dengan data rekaan, lalu bandingkan: waktu memeriksa hasil AI lebih singkat atau tidak daripada mengerjakan manual.

## Key takeaway

- AI connector membuat AI bisa membaca sumber kerja kita tanpa copy paste.
- Cek aturan kantor dan isi dokumen sebelum menyambungkan.
- Minta AI membaca, lalu menyusun kerangka, baru membuat hasil akhir.
- Hasil AI tetap draf, dan kita yang bertanggung jawab.
