// Dummy data for charts and content
export const salesTrendData = [
  { name: 'Week 1', sales: 4000 },
  { name: 'Week 2', sales: 3000 },
  { name: 'Week 3', sales: 5000 },
  { name: 'Week 4', sales: 4500 },
];

export const cashflowData = [
  { name: 'Jan', income: 4000, outcome: 2400 },
  { name: 'Feb', income: 3000, outcome: 1398 },
  { name: 'Mar', income: 2000, outcome: 9800 },
  { name: 'Apr', income: 2780, outcome: 3908 },
  { name: 'May', income: 1890, outcome: 4800 },
  { name: 'Jun', income: 2390, outcome: 3800 },
];

export const expenseDistributionData = [
  { name: 'Operasional', value: 400 },
  { name: 'Gaji', value: 300 },
  { name: 'Marketing', value: 300 },
  { name: 'Bahan Baku', value: 200 },
];

export const blogPosts = [
    {
        id: 1,
        title: "5 Tips Manajemen Keuangan Digital untuk UMKM",
        excerpt: "Pelajari cara mengelola keuangan bisnis Anda secara efisien menggunakan alat digital modern...",
        category: "Manajemen Keuangan",
    },
    {
        id: 2,
        title: "Memanfaatkan AI untuk Pertumbuhan Bisnis Skala Kecil",
        excerpt: "Kecerdasan buatan bukan lagi hanya untuk perusahaan besar. Lihat bagaimana UMKM dapat memanfaatkannya...",
        category: "Teknologi AI",
    },
    {
        id: 3,
        title: "Panduan Lengkap Literasi Keuangan untuk Pengusaha Pemula",
        excerpt: "Memahami dasar-dasar keuangan adalah kunci sukses. Mulailah perjalanan Anda di sini...",
        category: "Literasi Keuangan",
    },
];

export const aiInsights = [
    {
        id: 1,
        text: "Pendapatan naik 15% dibanding bulan lalu. Kerja bagus!",
        type: "positive" as const,
    },
    {
        id: 2,
        text: "Pengeluaran operasional tinggi pada minggu ke-2, terutama pada kategori 'Bahan Baku'.",
        type: "warning" as const,
    },
    {
        id: 3,
        text: "Arus kas diprediksi positif untuk 30 hari ke depan.",
        type: "positive" as const,
    },
    {
        id: 4,
        text: "Produk 'Kopi Susu Gula Aren' menjadi best-seller bulan ini, pertimbangkan untuk restock.",
        type: "info" as const,
    },
];

export const aiRecommendations = [
    "Waktu terbaik untuk restock produk terlaris adalah di awal minggu ke-3.",
    "Pertimbangkan untuk mengurangi biaya marketing sebesar 5% dan alihkan ke promosi digital.",
    "Prediksi arus kas 30 hari ke depan menunjukkan surplus, ini adalah waktu yang baik untuk investasi kecil.",
];
