// Sitemap untuk Google: semua halaman yang tayang, plus halaman statis di luar Astro.
// Mengikuti bagian.js, jadi bagian yang belum tayang tidak ikut.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { bagian, tampil } from '../bagian.js';
import { kategori, slugKategori } from '../kategori.js';
import { halamanLuar } from '../seo.js';

export const GET: APIRoute = async ({ site }) => {
  const daftar: { jalur: string; ubah?: Date }[] = [];
  for (const b of bagian.filter((b) => b.tampil)) daftar.push({ jalur: b.slug ? `/${b.slug}/` : '/' });
  if (tampil('tulisan')) {
    for (const t of await getCollection('tulisan')) daftar.push({ jalur: `/tulisan/${t.id}/`, ubah: t.data.tanggal });
    for (const k of kategori) daftar.push({ jalur: `/tulisan/kategori/${slugKategori(k)}/` });
  }
  if (tampil('karya')) {
    for (const k of await getCollection('karya')) daftar.push({ jalur: `/karya/${k.id}/` });
  }
  for (const jalur of halamanLuar) daftar.push({ jalur });

  const url = daftar
    .map(({ jalur, ubah }) => {
      const lastmod = ubah ? `<lastmod>${ubah.toISOString().slice(0, 10)}</lastmod>` : '';
      return `  <url><loc>${new URL(jalur, site).href}</loc>${lastmod}</url>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${url}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
