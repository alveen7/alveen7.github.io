---
judul: Data Masking Tool
jenis: software
urutan: 1
ringkas: Menyamarkan data rahasia sebelum diolah AI, lalu mengembalikannya setelah selesai.
gambar:
  - file: ./gambar/masking-periksa.png
    alt: "Layar periksa: daftar data rekaan yang akan diganti kode samaran"
  - file: ./gambar/masking-hasil.png
    alt: "Slide PowerPoint setelah nama dan kontak rekaan diganti kode samaran"
  - file: ./gambar/masking-kamus.png
    alt: "Halaman Kamus: daftar nama yang harus selalu disamarkan"
  - file: ./gambar/masking-browser.png
    alt: "Data Masking Tool terbuka sebagai satu file di browser"
---

AI sangat membantu untuk mengolah Excel, Word, dan PowerPoint. Masalahnya, file kerja hampir selalu berisi nama orang, nama perusahaan, dan data yang tidak boleh keluar. Mengganti semuanya secara manual sebelum dikirim ke AI itu lama, dan cukup satu nama terlewat untuk jadi masalah.

Jadi saya buat alat yang mengganti data rahasia dengan kode samaran sebelum file masuk ke AI, lalu mengembalikan data aslinya di file hasil. Versi pertamanya berupa program .exe. Ternyata di PC kantor, memasang program sendiri tidak selalu bisa dan tidak selalu boleh.

Akhirnya seluruh aplikasi saya ubah menjadi satu file HTML yang dibuka di Chrome. Tampilan, logika, dan pustakanya ada di file itu. Membuka dan menyimpan file memakai fitur bawaan browser. Tidak perlu install, tidak perlu internet, tidak ada server.

Cocok untuk pekerja kantor yang mau memakai AI tanpa mengirim data sensitif.
