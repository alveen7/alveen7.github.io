// Kategori tulisan. Untuk menambah kategori, tambah satu nama di daftar ini.
// Build gagal kalau sebuah tulisan memakai kategori yang tidak ada di sini.
export const kategori = ['AI praktis', 'Komunikasi dan presentasi', 'Investasi'];

export const slugKategori = (nama) => nama.toLowerCase().replaceAll(' ', '-');
