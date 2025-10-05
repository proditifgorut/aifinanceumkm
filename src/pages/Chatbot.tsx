import { useState, useRef, useEffect } from 'react';
import { Bot, Send, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  text: string;
  sender: 'user' | 'bot';
}

const botResponses: { [key: string]: string } = {
  "default": "Maaf, saya belum mengerti. Bisa coba tanyakan hal lain seputar laporan keuangan, analisis laba, atau strategi bisnis?",
  "laba": "Untuk meningkatkan margin keuntungan, Anda bisa mencoba mengurangi biaya operasional sebesar 10% dan menaikkan harga jual produk terlaris sebesar 5%.",
  "keuntungan": "Untuk meningkatkan margin keuntungan, Anda bisa mencoba mengurangi biaya operasional sebesar 10% dan menaikkan harga jual produk terlaris sebesar 5%.",
  "laporan": "Anda dapat mengunduh laporan keuangan bulanan dari halaman Dashboard dengan menekan tombol 'Generate Laporan'.",
  "strategi": "Strategi yang baik adalah fokus pada produk terlaris Anda, dan lakukan promosi digital untuk menjangkau pelanggan baru. Analisis AI Insight dapat memberikan petunjuk lebih lanjut.",
  "halo": "Halo! Saya Asisten AI Keuangan UMKM. Ada yang bisa saya bantu?",
};

const Chatbot = () => {
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'bot', text: 'Halo! Saya Asisten AI Keuangan UMKM. Tanyakan sesuatu tentang keuangan bisnis Anda.' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<null | HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = () => {
    if (input.trim() === '') return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);

    setTimeout(() => {
      const keyword = Object.keys(botResponses).find(key => input.toLowerCase().includes(key));
      const botResponseText = keyword ? botResponses[keyword] : botResponses['default'];
      const botMessage: Message = { sender: 'bot', text: botResponseText };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);

    setInput('');
  };

  return (
    <div className="container mx-auto p-4 flex flex-col h-[80vh]">
      <h1 className="text-3xl font-bold mb-4 text-center">Chatbot Keuangan Virtual</h1>
      <div className="flex-grow bg-white rounded-xl shadow-lg flex flex-col">
        <div className="p-4 border-b flex items-center gap-3">
          <Bot className="h-8 w-8 text-primary" />
          <div>
            <h2 className="font-semibold text-lg">AI Assistant UMKM</h2>
            <p className="text-sm text-green-500">Online</p>
          </div>
        </div>
        <div className="flex-grow p-4 overflow-y-auto space-y-4">
          <AnimatePresence>
            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : ''}`}
              >
                {msg.sender === 'bot' && <Bot className="h-8 w-8 text-primary flex-shrink-0" />}
                <div className={`max-w-xs md:max-w-md p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                  {msg.text}
                </div>
                {msg.sender === 'user' && <User className="h-8 w-8 text-gray-400 flex-shrink-0" />}
              </motion.div>
            ))}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>
        <div className="p-4 border-t">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ketik pertanyaan Anda..."
              className="flex-grow px-4 py-2 bg-gray-100 border border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button onClick={handleSend} className="bg-primary text-white p-3 rounded-full hover:bg-primary-600 transition-colors">
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
