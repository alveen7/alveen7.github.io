// Ikon untuk thumbnail tulisan (viewBox 64x64). Nama dipakai di field sampulIkon.
// Garis memakai warna tinta, isian putih atau aksen, supaya cocok di semua warna kategori.
const g = 'fill="none" stroke="#1d1d1f" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"';
const p = 'fill="#fff" stroke="#1d1d1f" stroke-width="3.5" stroke-linejoin="round"';
const a = 'fill="#ff6a3d" stroke="#1d1d1f" stroke-width="3.5" stroke-linejoin="round"';

export const ikon = {
  dokumen: `<path d="M12 6h28l12 12v40H12z" ${p}/><path d="M40 6v12h12" ${g}/><circle cx="24" cy="26" r="5" ${a}/><path d="M33 24h11M20 38h24M20 46h18" ${g}/>`,
  pohon: `<path d="M29 58V40h6v18" ${p}/><path d="M18 40a11 11 0 0 1-3-21 14 14 0 0 1 27-5 11 11 0 0 1 6 21 9 9 0 0 1-9 5z" ${p}/><path d="M6 58h52" ${g}/><circle cx="50" cy="50" r="5" ${a}/>`,
  headphone: `<path d="M12 38v-6a20 20 0 0 1 40 0v6" ${g}/><rect x="8" y="36" width="12" height="18" rx="5" ${a}/><rect x="44" y="36" width="12" height="18" rx="5" ${a}/>`,
  tanya: `<path d="M8 12h40a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H26l-12 10V44H8a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6z" ${p}/><path d="M23 23a5 5 0 1 1 7 5c-2 1-2 2-2 4" ${g}/><circle cx="28" cy="38" r="2" fill="#1d1d1f"/><circle cx="54" cy="12" r="7" ${a}/>`,
  topi: `<path d="M32 12 4 26l28 14 28-14z" ${p}/><path d="M16 32v12c0 4 8 8 16 8s16-4 16-8V32" ${g}/><path d="M56 28v16" ${g}/><circle cx="56" cy="48" r="4" ${a}/>`,
  alur: `<rect x="4" y="20" width="20" height="24" rx="4" ${p}/><rect x="40" y="20" width="20" height="24" rx="4" ${a}/><path d="M27 32h10m-5-5 5 5-5 5" ${g}/><path d="M9 28h10M9 34h7" ${g}/>`,
  sel: `<rect x="4" y="10" width="56" height="44" rx="4" ${p}/><path d="M4 25h56M4 40h56M24 10v44" ${g}/><rect x="24" y="25" width="36" height="15" ${a}/><path d="M24 25h36v15H24z" ${g}/>`,
  outline: `<path d="M6 16h18M6 28h14M6 40h18" ${g}/><circle cx="4" cy="16" r="0.5" ${g}/><rect x="32" y="12" width="28" height="22" rx="3" ${p}/><rect x="32" y="38" width="28" height="18" rx="3" ${a}/><path d="M37 19h14M37 25h9" ${g}/>`,
};
