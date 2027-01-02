import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { kategori } from './kategori.js';
import { jenisKarya } from './jenis-karya.js';
import { ikon } from './ikon-sampul.js';

// Satu file markdown di src/content/tulisan/ = satu tulisan.
// Build gagal kalau judul, tanggal, atau kategori tidak ada.
const tulisan = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tulisan' }),
  schema: ({ image }) =>
    z.object({
      judul: z.string(),
      tanggal: z.coerce.date(),
      kategori: z.enum(kategori),
      // Gambar dari isi tulisan yang paling mewakili; tampil di kartu daftar.
      sampul: image().optional(),
      // Thumbnail wajib (standar artikel): teks pendek (sorot satu kata dengan *...*) dan nama ikon dari src/ikon-sampul.js.
      sampulTeks: z.string(),
      sampulIkon: z.enum(Object.keys(ikon)),
    }),
});

// Satu file markdown di src/content/karya/ = satu karya. Tangkapan layar hanya boleh memakai data rekaan.
const karya = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/karya' }),
  schema: ({ image }) =>
    z.object({
      judul: z.string(),
      jenis: z.enum(Object.keys(jenisKarya)),
      urutan: z.number(),
      ringkas: z.string(),
      // Nama alat yang berjalan langsung di halaman karya (lihat ALAT di pages/karya).
      alat: z.enum(['kalkulator-pensiun']).optional(),
      // Alamat video di public/ tanpa ekstensi; butuh .mp4 dan .jpg (sampul). Tampil di atas tangkapan layar.
      video: z.string().optional(),
      // Gambar pratinjau link (1200x630) di public/; tanpa ini dipakai gambar umum situs.
      pratinjau: z.string().optional(),
      gambar: z.array(z.object({ file: image(), alt: z.string() })).min(1),
    }),
});

export const collections = { tulisan, karya };
