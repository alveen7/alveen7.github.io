// Bahan SEO bersama: nama pemilik, data terstruktur (JSON-LD), dan deskripsi dari paragraf pembuka.
import { ikuti } from './bagian.js';

export const NAMA = 'Alvin Jauhar';

// Halaman statis di public/ atau dari repo lain yang tidak dibangun Astro, tapi perlu masuk sitemap.
export const halamanLuar = ['/game/', '/siap-trip/'];

export const orang = (situs) => ({
  '@type': 'Person',
  '@id': new URL('/#orang', situs).href,
  name: NAMA,
  url: new URL('/tentang/', situs).href,
  sameAs: ikuti.filter((s) => s.href.startsWith('http')).map((s) => s.href),
});

export const situsWeb = (situs) => ({
  '@type': 'WebSite',
  '@id': new URL('/#situs', situs).href,
  name: NAMA,
  url: new URL('/', situs).href,
  inLanguage: 'id-ID',
  publisher: { '@id': new URL('/#orang', situs).href },
});

// Paragraf pertama yang bukan gambar atau subjudul, tanpa tanda markdown, maksimal 160 karakter.
export function pembuka(teks = '') {
  const isi = teks.replace(/^---[\s\S]*?---/, '');
  const p = isi
    .split(/\r?\n\s*\r?\n/)
    .map((b) => b.trim())
    .find((b) => b && !b.startsWith('!') && !b.startsWith('#'))
    ?.replace(/[*_`]/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\s+/g, ' ');
  return p && p.length > 160 ? p.slice(0, 157) + '...' : p;
}
