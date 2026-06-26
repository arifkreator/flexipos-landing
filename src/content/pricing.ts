// src/content/pricing.ts
// Model langganan berdurasi (bukan tier fitur).
// Dua produk: Basic, dan Add Module (Accounting + Trading) yang menambah ke Basic.
// "normal" = harga coret, "promo" = harga berlaku sekarang. Semua dalam Rupiah.

export type Duration = {
  id: string;
  label: string; // mis. "1 bulan", "Lifetime"
  normal: string; // harga coret, mis. "Rp125.000"
  promo: string; // harga berlaku, mis. "Rp50.000"
  best?: boolean; // tandai sebagai pilihan paling hemat
};

export type Product = {
  id: string;
  name: string;
  blurb: string;
  includes: string[];
  durations: Duration[];
  cta: string;
  href: string;
  note?: string;
  bonus?: string; // penawaran bonus (mis. konsultasi gratis), tampil sebagai badge hadiah
};

export const products: Product[] = [
  {
    id: 'basic',
    name: 'Basic',
    blurb: 'Inti FlexiPOS untuk operasi harian — kasir, stok, dan restoran.',
    includes: [
      'Kasir (POS) + promosi & voucher',
      'Manajemen stok termasuk serial/IMEI',
      'Tampilan dapur (KDS) untuk restoran',
      'Multi-bisnis dalam satu akun',
      'Pembelian (PO) & retur, hutang/piutang',
      'Multi-gudang + transfer stok',
      'Import dan ekspor data via Excel',
    ],
    durations: [
      { id: 'b1', label: '1 bulan', normal: 'Rp125.000', promo: 'Rp50.000' },
      { id: 'b3', label: '3 bulan', normal: 'Rp350.000', promo: 'Rp130.000' },
      { id: 'b6', label: '6 bulan', normal: 'Rp700.000', promo: 'Rp250.000' },
      { id: 'b12', label: '1 tahun', normal: 'Rp1.300.000', promo: 'Rp400.000', best: true },
      { id: 'blife', label: 'Lifetime', normal: 'Rp3.000.000', promo: 'Rp700.000' },
    ],
    cta: 'Mulai dengan Basic',
    href: 'https://wa.me/6287874399055?text=Hallo%20tim%20FlexiPOS,%20saya%20tertarik%20untuk%20berlangganan%20paket%20Basic.%20Mohon%20dibantu%20informasi%20mengenai%20proses%20aktivasi%20dan%20pembayarannya.%20Terima%20kasih.',
  },
  {
    id: 'add-module',
    name: 'Add Module — Accounting + Trading (Include Basic)',
    blurb: 'Tambahan di atas Basic: pembukuan lengkap dan modul trading.',
    includes: [
      'COA standar untuk UKM Indonesia',
      'Akuntansi lengkap (jurnal, buku besar, neraca, laba rugi)',
      'Modul trading (sales order, pengiriman, faktur, AR)',
    ],
    durations: [
      { id: 'a1', label: '1 bulan', normal: 'Rp175.000', promo: 'Rp80.000' },
      { id: 'a3', label: '3 bulan', normal: 'Rp500.000', promo: 'Rp200.000' },
      { id: 'a6', label: '6 bulan', normal: 'Rp950.000', promo: 'Rp350.000' },
      { id: 'a12', label: '1 tahun', normal: 'Rp1.700.000', promo: 'Rp650.000', best: true },
      { id: 'alife', label: 'Lifetime', normal: 'Rp5.000.000', promo: 'Rp1.200.000' },
    ],
    cta: 'Tambahkan modul ini',
    href: 'https://wa.me/6287874399055?text=Hallo%20tim%20FlexiPOS,%20saya%20tertarik%20untuk%20berlangganan%20paket%20FlexiPOS%20Basic%20%2B%20Accounting%20%26%20Trading%20sesuai%20informasi%20yang%20saya%20lihat%20di%20website.%20Mohon%20dibantu%20informasi%20mengenai%20proses%20pendaftaran,%20aktivasi,%20dan%20pembayarannya.%20Terima%20kasih.',
    note: 'Modul tambahan — diaktifkan di atas langganan Basic.',
    bonus: 'Gratis konsultasi accounting bersama tim kami untuk setiap pembelian modul ini.',
  },
];

export const pricingNote =
  'Harga promo berlaku terbatas; harga coret adalah harga normal. Semua paket termasuk pembaruan otomatis dan akses dari perangkat mana saja.';