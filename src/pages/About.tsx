import Card from '../components/ui/Card';
import { Bot, Target, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="text-center">
          <Bot className="mx-auto h-16 w-16 text-primary" />
          <h1 className="text-4xl font-extrabold text-gray-900 mt-4">Tentang AI Finance UMKM</h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
            Memberdayakan Usaha Mikro, Kecil, dan Menengah dengan kekuatan Kecerdasan Buatan.
          </p>
        </div>

        <div className="mt-16 max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <Card>
            <div className="flex items-center gap-4">
              <Target className="h-10 w-10 text-primary" />
              <h2 className="text-2xl font-bold">Misi Kami</h2>
            </div>
            <p className="mt-4 text-gray-600">
              Misi kami adalah menyediakan alat manajemen keuangan yang cerdas, mudah diakses, dan terjangkau bagi pelaku UMKM di Indonesia. Kami percaya bahwa dengan teknologi yang tepat, setiap bisnis memiliki potensi untuk tumbuh dan berkembang secara berkelanjutan.
            </p>
          </Card>
          <Card>
            <div className="flex items-center gap-4">
              <Users className="h-10 w-10 text-primary" />
              <h2 className="text-2xl font-bold">Untuk Siapa Platform Ini?</h2>
            </div>
            <p className="mt-4 text-gray-600">
              Platform ini dirancang khusus untuk pemilik usaha mikro, kecil, dan menengah yang ingin mengambil kendali penuh atas keuangan bisnis mereka, membuat keputusan berbasis data, dan merencanakan masa depan yang lebih cerah tanpa memerlukan latar belakang akuntansi yang rumit.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;
