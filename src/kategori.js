// Kategori tulisan. Untuk menambah kategori, tambah satu nama di daftar ini.
// Build gagal kalau sebuah tulisan memakai kategori yang tidak ada di sini.
export const kategori = ['AI praktis', 'Komunikasi dan presentasi', 'Investasi'];

// Deskripsi halaman kategori untuk mesin pencari (teksnya sama dengan kotak "Mulai dari mana?" di Beranda).
export const deskripsiKategori = {
  'AI praktis': 'Cara memakai AI untuk pekerjaan kantor sehari-hari, langkah demi langkah.',
  'Komunikasi dan presentasi': 'Menulis, bercerita, dan menyampaikan gagasan supaya dipahami.',
  Investasi: 'Jurnal perjalanan portofolio dan thesis per emiten, lengkap dengan sumber data.',
};

export const slugKategori = (nama) => nama.toLowerCase().replaceAll(' ', '-');
