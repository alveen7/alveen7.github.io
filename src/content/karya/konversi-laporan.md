---
judul: Konversi Laporan
jenis: software
urutan: 3
ringkas: Mengubah laporan emiten dan dokumen lain menjadi file .md yang ramah token untuk dianalisa AI.
gambar:
  - file: ./gambar/konversi-menu.png
    alt: "Jendela hitam berisi tiga pilihan mode konversi"
  - file: ./gambar/konversi-sumber.png
    alt: "File Excel laporan keuangan sebelum dikonversi, dengan nama emiten diburamkan"
  - file: ./gambar/konversi-hasil.png
    alt: "Daftar file teks hasil konversi, dengan file indeks di paling atas"
---

Saya membaca laporan keuangan emiten dengan bantuan AI. Satu laporan tahunan bisa ratusan halaman, dan kalau diberikan apa adanya, kuota habis untuk tata letak dan halaman yang tidak saya perlukan. Memotongnya manual juga bukan jawaban: lama, dan bagian penting bisa ikut terbuang.

Alat ini mengubah dokumen menjadi file .md, teks polos yang hemat token (token adalah satuan teks yang dihitung AI). Isinya tetap utuh, tapi jauh lebih ringan. PDF dipecah per 10 halaman, jadi AI cukup membuka bagian yang sedang dicari.

Selain laporan emiten, alat ini juga bisa mengolah PDF lain, Word, Excel, dan CSV. PDF hasil scan belum bisa dibaca.
