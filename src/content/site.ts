// src/content/site.ts
// Data global situs. Edit di sini untuk ubah brand, nav, dan kontak.

export const site = {
  name: 'FlexiPOS',
  domain: 'flexi-pos.com',
  appUrl: 'https://app.flexi-pos.com',
  tagline: 'Satu sistem untuk semua bisnismu.',
  description:
    'POS multi-tenant berbasis web: kasir, akuntansi lengkap, dapur restoran, dan multi-gudang dalam satu akun.',
  email: 'support@flexi-pos.com',
  whatsapp: '+62 878-7439-9055',
} as const;

export const nav = [
  { label: 'Fitur', href: '/fitur' },
  { label: 'Harga', href: '/harga' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Kontak', href: '/kontak' },
] as const;
