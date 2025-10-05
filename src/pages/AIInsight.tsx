import Card from '../components/ui/Card';
import { aiInsights, aiRecommendations } from '../data/mockData';
import { BrainCircuit, Lightbulb, CheckCircle, AlertTriangle, Info } from 'lucide-react';

const InsightIcon = ({ type }: { type: 'positive' | 'warning' | 'info' }) => {
  switch (type) {
    case 'positive':
      return <CheckCircle className="h-6 w-6 text-success" />;
    case 'warning':
      return <AlertTriangle className="h-6 w-6 text-danger" />;
    case 'info':
      return <Info className="h-6 w-6 text-primary" />;
    default:
      return <Info className="h-6 w-6 text-primary" />;
  }
};

const AIInsight = () => {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
        <BrainCircuit className="h-8 w-8 text-primary" />
        AI Insight & Rekomendasi
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* AI Analysis Section */}
        <Card className="bg-primary-50">
          <h2 className="text-2xl font-semibold mb-4 text-primary-700">Hasil Analisis AI</h2>
          <div className="space-y-4">
            {aiInsights.map((insight) => (
              <div key={insight.id} className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm">
                <InsightIcon type={insight.type} />
                <p className="text-gray-700">{insight.text}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* AI Recommendations Section */}
        <Card className="bg-yellow-50">
          <h2 className="text-2xl font-semibold mb-4 text-yellow-700">Rekomendasi Otomatis</h2>
          <ul className="space-y-4">
            {aiRecommendations.map((rec, index) => (
              <li key={index} className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm">
                <Lightbulb className="h-6 w-6 text-yellow-500 flex-shrink-0 mt-1" />
                <p className="text-gray-700">{rec}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default AIInsight;
