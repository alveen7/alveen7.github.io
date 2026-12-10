---
judul: "Bikin dokumen Tentang Saya, biar AI ga perlu dijelasin ulang"
tanggal: 2026-12-11
kategori: AI praktis
sampul: ./gambar/tentang-banding.svg
sampulTeks: "Kenalan *sekali* aja sama AI"
sampulIkon: dokumen
---

Tiap buka chat baru, kita ngetik ulang hal yang sama. "Saya kerja di bagian keuangan, jawab singkat aja, jangan pake istilah ribet." Besoknya ngetik lagi.

Padahal AI-nya bisa diminta nyusun sendiri catatan tentang kita.

**Singkatnya:** minta AI menulis dokumen Tentang Saya dari obrolan sejauh ini, rapikan, lalu pasang di pengaturan instruksi supaya kebawa ke tiap chat baru.

![Perbandingan chat baru tanpa dan dengan dokumen Tentang Saya](./gambar/tentang-banding.svg)

## AI ga kenal kita

Di chat baru, AI ga tahu kita kerja apa, lagi pegang project apa, atau mau dijawab kayak gimana. Bagian yang kosong diisi tebakan. Tebakannya biasanya jawaban yang "aman" buat semua orang, makanya terasa umum.

Kita bisa jelasin di awal tiap chat. Masalahnya, ga ada yang sempat ngetik itu tiap hari.

## Tiga langkah bikin dokumennya

![Alur tiga langkah: AI menulis draft, kita cek dan ringkas, lalu simpan dan tempel](./gambar/tentang-alur.svg)

Sebelum mulai: dokumen ini bakal kebawa ke banyak chat. Jangan masukin nama klien, angka internal kantor, atau data pribadi orang lain. Cukup gambaran umum kerjaan kita.

### 1. Minta AI menulis draft

```
Dari semua obrolan sejauh ini, tulis dokumen Tentang Saya.
Isinya kerjaan saya sekarang, project yang lagi penting,
cara saya mau dijawab, dan hal yang harus dihindari.
Tulis cuma yang benar-benar diketahui,
terus ajukan beberapa pertanyaan buat ngisi yang masih kosong.
```

Kalimat "tulis cuma yang benar-benar diketahui" penting. Tanpa itu, AI bisa ngarang detail biar dokumennya kelihatan lengkap.

Kalau AI-nya belum punya riwayat chat kita, misalnya akun baru, dia bakal langsung nanya dari awal. Ga masalah, ujungnya sama.

### 2. Jawab, cek, lalu ringkas

Jawab pertanyaannya. Terus baca draftnya pelan-pelan. Ada yang salah tebak, coret. Ada yang terlalu sensitif, hapus.

Setelah itu minta diringkas:

```
Ringkas dokumen ini jadi maksimal 1.200 karakter.
Pakai poin pendek. Jangan tambah informasi baru.
```

Kenapa 1.200? Di ChatGPT akun gratis, Custom Instructions dibatasi 1.500 karakter. Sisanya buat ruang edit nanti.

### 3. Simpan, lalu tempel

Simpan hasilnya di Google Doc atau notes sendiri. Ini versi utamanya.

Lalu tempel ke pengaturan instruksi:

- **ChatGPT:** Settings, Personalization, Custom instructions.
- **Gemini:** Settings, Personal Intelligence, Instructions for Gemini. Fitur ini cuma ada di akun Google pribadi, ga bisa di akun kantor atau sekolah.

Ini Custom Instructions di akun ChatGPT saya. Isinya lebih ke aturan gaya jawaban: singkat, langsung ke fakta, sebut sumber, dan bilang "unknown" kalau ga yakin daripada nebak.

![Halaman ChatGPT custom instructions berisi aturan gaya jawaban dan nickname](./gambar/tentang-chatgpt.png)

Pindah ke tool AI lain, tinggal tempel lagi dari dokumen yang sama.

## Di Claude, ada dua fitur yang kerjanya mirip

![Dua fitur Claude untuk konteks tetap: Memory di Claude chat dan file CLAUDE.md di Claude Code](./gambar/tentang-claude.svg)

### Memory di Claude chat

Claude bisa ngingat sendiri dari obrolan kita. Fitur ini nyala dari awal, termasuk di akun gratis. Jadi prompt di langkah 1 makin kepake, karena Claude punya bahan dari riwayat chat.

Isinya bisa kita cek: buka Settings, Your Claude, lalu klik Manage di sebelah "Your memory". Yang salah bisa diedit atau dihapus. Bisa juga bilang langsung di chat, "ingat ini ..." atau "lupakan soal ...".

Kalau pakai akun Claude dari kantor (paket Team atau Enterprise), admin yang menentukan fitur ini nyala atau ga.

### CLAUDE.md di Claude Code

Buat yang sudah pake Claude Code, ada file CLAUDE.md. Isinya instruksi biasa dalam bentuk teks, dan Claude membacanya otomatis tiap sesi dimulai.

- File di `~/.claude/CLAUDE.md` berlaku untuk semua project kita.
- File `CLAUDE.md` di folder project berlaku untuk project itu saja.
- Ketik `/init` di folder project, Claude bikin draft CLAUDE.md dari isi folder.

Dokumen Tentang Saya tadi tinggal ditempel ke file CLAUDE.md yang di `~/.claude/`. Saya sendiri pake cara ini sehari-hari, termasuk aturan gaya jawaban dan hal yang ga boleh dikerjain.

## Misalnya hasilnya kayak gini

Misalnya kita staf admin keuangan yang lagi pegang rekap bulanan. Dokumennya bisa jadi seperti ini:

```
Kerjaan: staf admin keuangan, banyak olah data di Excel.
Project penting: rapikan rekap rekonsiliasi bulanan.
Cara jawab: singkat, pakai poin, kasih contoh rumus kalau ada.
Bahasa: Indonesia santai, istilah Excel boleh bahasa Inggris.
Hindari: jawaban panjang tanpa langkah, istilah akuntansi tanpa penjelasan.
```

Jadi waktu kita nanya "gimana cara cari data dobel?", AI langsung jawab pakai Excel, singkat, dengan contoh rumus.

## Yang sering kelewat

- **Ga dicek ulang.** Draft dari AI bisa salah tebak. Kalau dibiarkan, tebakan itu kebawa ke semua chat.
- **Kepanjangan.** Akun gratis ada batasnya. Ringkas dulu sebelum ditempel.
- **Ga pernah diperbarui.** Project ganti, dokumennya juga harus ganti. Ulangi langkah 1 tiap ada perubahan besar.

## Penutup

Intinya, AI ga perlu dikenalin ulang tiap buka chat baru. Cukup satu dokumen Tentang Saya yang disusun sekali: AI nulis draftnya, kita cek dan ringkas, lalu tempel ke pengaturan instruksi. Di ChatGPT lewat Custom Instructions, di Gemini lewat Instructions for Gemini, di Claude lewat Memory atau CLAUDE.md.

Sisihkan 15 menit hari ini. Jalankan prompt di langkah 1 di AI yang paling sering kita pake, jawab pertanyaannya, lalu pasang hasilnya. Besok, tanya hal yang biasa kita tanyain dan lihat apakah jawabannya sudah nyambung tanpa dijelasin ulang.

## Key takeaway

- Dokumen Tentang Saya bikin AI ga perlu dijelasin ulang tiap chat baru.
- Minta AI menulis cuma yang benar-benar diketahui, lalu bertanya untuk sisanya.
- Hapus data sensitif dan ringkas sebelum dipasang.
- Di Claude, pakai Memory di chat atau CLAUDE.md di Claude Code.
- Simpan versi utamanya sendiri, supaya bisa dipakai di tool AI mana pun.
