import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import AIInsight from './pages/AIInsight';
import CreditScoring from './pages/CreditScoring';
import Chatbot from './pages/Chatbot';
import Blog from './pages/Blog';
import About from './pages/About';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="ai-insight" element={<AIInsight />} />
        <Route path="kredit" element={<CreditScoring />} />
        <Route path="chatbot" element={<Chatbot />} />
        <Route path="blog" element={<Blog />} />
        <Route path="tentang" element={<About />} />
      </Route>
    </Routes>
  );
}

export default App;
