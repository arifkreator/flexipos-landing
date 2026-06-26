// src/content/features.ts
// Daftar fitur unggulan. Tambah/ubah di sini; halaman Fitur & Home membacanya otomatis.

export type Feature = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  // poin pendukung yang muncul di halaman Fitur
  points: string[];
};

export const features: Feature[] = [
  {
    id: 'multi-bisnis',
    title: 'Multi-bisnis dalam satu akun',
    summary:
      'Kelola beberapa usaha sekaligus tanpa pindah aplikasi. Data tiap bisnis terpisah rapi.',
    detail:
      'Punya kafe, toko, sekaligus gudang grosir? Atur semuanya dari satu login. Setiap bisnis punya produk, stok, dan laporan sendiri yang tidak tercampur.',
    points: [
      'Satu login untuk banyak usaha',
      'Data tiap bisnis terisolasi',
      'Pindah konteks bisnis tanpa logout',
    ],
  },
  {
    id: 'akuntansi',
    title: 'Akuntansi lengkap, bukan sekadar catatan',
    summary:
      'Jurnal, buku besar, neraca, dan laba rugi yang langsung terbentuk dari transaksi harian.',
    detail:
      'Setiap penjualan, pembelian, dan pembayaran otomatis menjadi jurnal double-entry. Kamu tinggal baca laporan keuangan yang sudah rapi, kapan saja.',
    points: [
      'Jurnal otomatis dari transaksi',
      'Buku besar & neraca saldo',
      'Laba rugi, neraca, dan arus kas',
      'Bagan akun (CoA) yang bisa disesuaikan',
    ],
  },
  {
    id: 'kasir-kds',
    title: 'Kasir cepat + tampilan dapur (KDS)',
    summary:
      'Antarmuka kasir ringan untuk transaksi cepat, plus layar dapur untuk pesanan restoran.',
    detail:
      'Kasir dirancang untuk ketuk-cepat di jam ramai. Pesanan langsung tampil di layar dapur (Kitchen Display System), jadi tidak ada lagi struk hilang atau salah baca.',
    points: [
      'Kasir ringan & responsif',
      'Kitchen Display untuk restoran',
      'Status pesanan real-time',
      'Split Bill untuk pembayaran terpisah',
    ],
  },
  {
    id: 'multi-gudang',
    title: 'Multi-gudang & transfer stok',
    summary:
      'Lacak stok di banyak lokasi dan pindahkan barang antar gudang dengan jejak yang jelas.',
    detail:
      'Tahu persis berapa stok di tiap gudang dan toko. Transfer barang antar lokasi tercatat, jadi stok selalu cocok dengan kenyataan.',
    points: [
      'Stok per lokasi',
      'Transfer antar gudang tercatat',
      'Hindari kehabisan atau kelebihan stok',
    ],
  },
  {
    id: 'pembelian',
    title: 'Pembelian (PO) & retur',
    summary:
      'Buat pesanan pembelian, terima barang, dan kelola retur ke pemasok dengan rapi.',
    detail:
      'Dari purchase order sampai penerimaan barang dan retur, semuanya terhubung ke stok dan akuntansi. Hutang ke pemasok ikut tercatat otomatis.',
    points: [
      'Purchase order & penerimaan barang',
      'Retur pembelian',
      'Terhubung ke hutang & akuntansi',
    ],
  },
  {
    id: 'stok-serial',
    title: 'Manajemen stok (termasuk serial/IMEI)',
    summary:
      'Lacak barang biasa maupun barang ber-serial seperti elektronik dan ponsel.',
    detail:
      'Untuk barang yang butuh nomor seri atau IMEI, FlexiPOS melacak tiap unit secara individual — pas untuk toko elektronik dan ponsel.',
    points: [
      'Stok satuan & ber-serial',
      'Pelacakan IMEI per unit',
      'Riwayat keluar-masuk barang',
      'Multi Satuan (PCS, Box, dll.) dan Konversi Otomatis',
    ],
  },
  {
    id: 'promosi-voucher',
    title: 'Promosi & voucher',
    summary:
      'Bikin diskon, promo, dan voucher untuk menarik dan menjaga pelanggan.',
    detail:
      'Atur potongan harga, promo bundel, dan voucher dengan aturan yang fleksibel — diterapkan otomatis di kasir saat transaksi.',
    points: [
      'Diskon & promo bundel',
      'Voucher nominal atau persen',
      'Otomatis berlaku di kasir',
      'Program loyalitas pelanggan',

    ],
  },
  {
    id: 'trading',
    title: 'Trading (B2B & B2C)',
    summary:
      'Punya usaha trading? Kelola penjualan ke konsumen akhir (B2C) dan penjualan ke bisnis lain (B2B) dalam satu sistem.',
    detail:
      'Atur harga khusus untuk pelanggan B2B, buat faktur penjualan, dan kelola hubungan dengan pelanggan bisnis tanpa perlu aplikasi terpisah.',
    points: [
      'Sales Order & Faktur Penjualan',
      'Pengiriman & Penerimaan Barang',
      'Buku hutang & piutang',
      'Harga khusus untuk pelanggan B2B',
      
    ],
  },
];
