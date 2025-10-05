import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Card from '../components/ui/Card';
import { salesTrendData, cashflowData, expenseDistributionData } from '../data/mockData';
import { DollarSign, TrendingUp, TrendingDown, FileDown } from 'lucide-react';
import { jsPDF } from 'jspdf';
import Button from '../components/ui/Button';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const Dashboard = () => {

  const generateReport = () => {
    const doc = new jsPDF();
    
    doc.text("Laporan Keuangan Bulanan", 20, 20);
    doc.text("Ringkasan:", 20, 30);
    doc.text("- Pendapatan: Rp 12.000.000", 20, 40);
    doc.text("- Pengeluaran: Rp 7.500.000", 20, 50);
    doc.text("- Laba Bersih: Rp 4.500.000", 20, 60);

    doc.text("AI Insight: Pendapatan naik 15% dibanding bulan lalu.", 20, 80);

    doc.save("laporan-keuangan.pdf");
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard Keuangan</h1>
        <Button onClick={generateReport}>
          <FileDown className="w-4 h-4 mr-2" />
          Generate Laporan
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-full mr-4">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Pendapatan</p>
              <p className="text-2xl font-bold">Rp 12.000.000</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-full mr-4">
              <TrendingDown className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Pengeluaran</p>
              <p className="text-2xl font-bold">Rp 7.500.000</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-full mr-4">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Laba Bersih</p>
              <p className="text-2xl font-bold">Rp 4.500.000</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="font-semibold mb-4">Tren Penjualan Mingguan</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesTrendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sales" fill="#0052FF" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card>
          <h3 className="font-semibold mb-4">Arus Kas (Cash Flow)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={cashflowData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="income" stroke="#10B981" name="Pemasukan" />
              <Line type="monotone" dataKey="outcome" stroke="#EF4444" name="Pengeluaran" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card className="lg:col-span-2">
          <h3 className="font-semibold mb-4">Distribusi Pengeluaran</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={expenseDistributionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {expenseDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
