import { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const CreditScoring = () => {
  const [score, setScore] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const calculateScore = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setScore(null);
    // Simulate API call and realistic random score generation
    setTimeout(() => {
      const randomScore = Math.floor(Math.random() * (95 - 55 + 1)) + 55;
      setScore(randomScore);
      setLoading(false);
    }, 1500);
  };

  const getScoreDescription = (s: number) => {
    if (s >= 85) return { text: 'Sangat Layak', color: 'text-success' };
    if (s >= 70) return { text: 'Layak', color: 'text-green-500' };
    if (s >= 60) return { text: 'Cukup Layak', color: 'text-yellow-500' };
    return { text: 'Perlu Perbaikan', color: 'text-danger' };
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Analisis Kelayakan Kredit (AI Credit Scoring)</h1>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <Card>
          <h2 className="text-xl font-semibold mb-4">Input Data Bisnis</h2>
          <form onSubmit={calculateScore} className="space-y-4">
            <div>
              <label htmlFor="omzet" className="block text-sm font-medium text-gray-700">Omzet Bulanan (Rp)</label>
              <input type="number" id="omzet" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" placeholder="5000000" required />
            </div>
            <div>
              <label htmlFor="transaksi" className="block text-sm font-medium text-gray-700">Rata-rata Transaksi/Bulan</label>
              <input type="number" id="transaksi" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" placeholder="150" required />
            </div>
            <div>
              <label htmlFor="pelanggan" className="block text-sm font-medium text-gray-700">Jumlah Pelanggan Tetap</label>
              <input type="number" id="pelanggan" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" placeholder="25" required />
            </div>
            <div>
              <label htmlFor="pengeluaran" className="block text-sm font-medium text-gray-700">Pengeluaran Rutin (Rp)</label>
              <input type="number" id="pengeluaran" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" placeholder="2000000" required />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Menganalisis...' : 'Analisis Kelayakan'}
            </Button>
          </form>
        </Card>

        <Card className="text-center sticky top-24">
          <h2 className="text-xl font-semibold mb-4">Hasil Analisis</h2>
          <div className="flex flex-col items-center justify-center h-48">
            {loading && <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>}
            {score !== null && !loading && (
              <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                <p className="text-gray-500">Skor Kelayakan Kredit Anda</p>
                <p className={`text-6xl font-bold my-2 ${getScoreDescription(score).color}`}>{score}</p>
                <p className={`text-xl font-semibold ${getScoreDescription(score).color}`}>{getScoreDescription(score).text}</p>
                <div className="flex items-center justify-center mt-3 gap-2 text-sm text-gray-500">
                    <ShieldCheck className="w-4 h-4 text-green-500" />
                    <span>Skor ini adalah estimasi berbasis AI</span>
                </div>
              </motion.div>
            )}
            {!score && !loading && <p className="text-gray-500">Hasil akan muncul di sini setelah analisis.</p>}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default CreditScoring;
