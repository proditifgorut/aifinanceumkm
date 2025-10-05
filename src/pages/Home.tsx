import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import { TrendingUp, PieChart, BrainCircuit } from 'lucide-react';

const features = [
  {
    icon: <TrendingUp className="h-10 w-10 text-primary" />,
    title: 'Analisis Tren',
    description: 'Pahami tren penjualan dan arus kas bisnis Anda secara otomatis.',
  },
  {
    icon: <PieChart className="h-10 w-10 text-primary" />,
    title: 'Manajemen Keuangan',
    description: 'Catat pemasukan dan pengeluaran dengan mudah, dapatkan ringkasan instan.',
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'Rekomendasi Cerdas',
    description: 'Dapatkan insight dan rekomendasi berbasis AI untuk optimalkan profit.',
  },
];

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight"
          >
            AI Finance UMKM
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Solusi Keuangan Cerdas untuk Bisnis Anda. Analisis, kelola, dan kembangkan bisnis Anda dengan kekuatan AI.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8"
          >
            <Button to="/dashboard">
              Mulai Analisis Keuangan Sekarang
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Fitur Unggulan</h2>
            <p className="mt-2 text-lg text-gray-600">Semua yang Anda butuhkan untuk manajemen keuangan cerdas.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-white p-8 rounded-xl shadow-lg text-center"
              >
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                <p className="mt-2 text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
