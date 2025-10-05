import { Bot } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <div className="flex items-center gap-2">
                        <Bot className="h-7 w-7 text-primary" />
                        <span className="text-lg font-bold text-gray-800">AI Finance UMKM</span>
                    </div>
                    <p className="text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} AI Finance UMKM. All rights reserved.
                    </p>
                    <div className="text-sm text-gray-500">
                        Solusi Keuangan Cerdas untuk Bisnis Anda
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
