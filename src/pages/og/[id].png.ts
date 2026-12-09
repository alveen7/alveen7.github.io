// Gambar preview link (og:image) 1200x630 untuk WhatsApp, Threads, LinkedIn, dll.
// Desainnya sama dengan thumbnail kartu: warna kategori, teks sampul, ikon. Dibuat saat build.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { getCollection } from 'astro:content';
import { ikon } from '../../ikon-sampul.js';
import { tampil } from '../../bagian.js';

const SITUS = { teks: 'AI praktis untuk *pekerja kantor*', ikon: 'alur', judul: 'Alvin · catatan AI praktis', kategori: 'AI praktis' };
const warna = { 'AI praktis': '#ffd45c', Investasi: '#bfe8d4', 'Komunikasi dan presentasi': '#d9d2ff' };
const huruf = (berat) =>
  readFileSync(join(process.cwd(), `node_modules/@fontsource/inter/files/inter-latin-${berat}-normal.woff`));

export async function getStaticPaths() {
  const daftar = tampil('tulisan') ? await getCollection('tulisan') : [];
  return [
    { params: { id: 'situs' }, props: SITUS },
    ...daftar.map((t) => ({
      params: { id: t.id },
      props: { teks: t.data.sampulTeks, ikon: t.data.sampulIkon, judul: t.data.judul, kategori: t.data.kategori },
    })),
  ];
}

const el = (type, style, children) => ({ type, props: { style, children } });

export async function GET({ props }) {
  // Pecah per kata supaya teks bisa turun baris; bagian di dalam *...* tetap satu blok berstabilo.
  const kata = [];
  props.teks.replaceAll('‑', '-').split('*').forEach((bagian, i) => {
    if (i % 2 === 1) kata.push({ k: bagian.trim(), sorot: true });
    else bagian.split(' ').filter(Boolean).forEach((k) => kata.push({ k, sorot: false }));
  });
  const svgIkon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="240" height="240">${ikon[props.ikon] ?? ''}</svg>`;
  const judul = props.judul.length > 90 ? props.judul.slice(0, 87) + '...' : props.judul;

  const pohon = el('div', { width: 1056, height: 502, boxSizing: 'content-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: warna[props.kategori] ?? '#f5f5f7', color: '#1d1d1f', fontFamily: 'Inter' }, [
    el('div', { display: 'flex', fontSize: 26, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', opacity: 0.7 }, props.kategori),
    el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between' }, [
      el('div', { display: 'flex', flexWrap: 'wrap', width: 740, fontSize: 92, fontWeight: 800, lineHeight: 1.1, letterSpacing: -3 },
        kata.map(({ k, sorot }) =>
          el('span', { padding: '0 6px', margin: '0 18px 4px -6px', backgroundImage: sorot ? 'linear-gradient(transparent 52%, #ffffff 52%, #ffffff 92%, transparent 92%)' : 'none' }, k),
        )),
      { type: 'img', props: { src: `data:image/svg+xml;base64,${Buffer.from(svgIkon).toString('base64')}`, width: 240, height: 240 } },
    ]),
    el('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 40, fontSize: 28 }, [
      el('div', { display: 'flex', width: 760, fontWeight: 400, lineHeight: 1.3 }, judul),
      el('div', { display: 'flex', fontWeight: 700 }, 'alvinjauhar.com'),
    ]),
  ]);

  const svg = await satori(pohon, {
    width: 1200,
    height: 630,
    fonts: [400, 700, 800].map((w) => ({ name: 'Inter', data: huruf(w), weight: w, style: 'normal' })),
  });
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
}
